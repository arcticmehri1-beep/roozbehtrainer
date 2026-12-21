import { EXERCISES, MUSCLE_GROUPS, EQUIPMENT_LABELS, findExerciseById } from './exercises.js';
import {
  getExerciseAnimationMarkup,
  startExerciseAnimationLoop,
  getMuscleDiagramSVG
} from './animations.js';
import { generateWorkoutPlan, getDefaultSeedPlan } from './generator.js';
import {
  parseFreeTextPlan,
  parseJSONPlan,
  parseCSVPlan,
  normalizePlanStructure,
  fetchPlanFromUrl,
  getSampleMonthlyJSON,
  getGeminiMonthlyPrompt,
  DEFAULT_GITHUB_REPO,
  DEFAULT_GITHUB_PLAN_URL
} from './importer.js';

const STORAGE_KEY = 'fit_trainer_fa_state_v2';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('fit_trainer_fa_state_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.plans) && parsed.plans.length) {
        parsed.plans = parsed.plans.map(normalizePlanStructure);
        return {
          activeWeekIndex: 0,
          activeDayIndex: 0,
          history: [],
          sessionLogs: {},
          sessionMeta: {},
          savedUrls: [DEFAULT_GITHUB_PLAN_URL],
          ...parsed
        };
      }
    }
  } catch (e) {}

  const seed = normalizePlanStructure(getDefaultSeedPlan());
  return {
    plans: [seed],
    activePlanId: seed.id,
    activeWeekIndex: 0,
    activeDayIndex: 0,
    history: [],
    sessionLogs: {},
    sessionMeta: {},
    savedUrls: [DEFAULT_GITHUB_PLAN_URL]
  };
}

let state = loadState();
let currentTab = 'home';
let exSearch = '';
let exFilter = 'all';
let importMode = 'gemini'; // 'gemini' | 'github' | 'text' | 'file'
let expandedHistoryIds = new Set();
let activeAnimController = null;
let builderForm = {
  goal: 'muscle',
  level: 'intermediate',
  days: 3,
  equipment: 'gym'
};

// Rest timer state
let restTimer = {
  interval: null,
  remaining: 0,
  total: 60
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function getActivePlan() {
  const p = state.plans.find((pl) => pl.id === state.activePlanId) || state.plans[0];
  return normalizePlanStructure(p);
}

function getCurrentWeekAndDay(plan) {
  const weeks = plan.weeks && plan.weeks.length ? plan.weeks : [{ weekNumber: 1, title: 'هفته ۱', days: plan.days || [] }];
  if (state.activeWeekIndex >= weeks.length) state.activeWeekIndex = 0;
  const week = weeks[state.activeWeekIndex];
  const days = week.days || [];
  if (state.activeDayIndex >= days.length) state.activeDayIndex = 0;
  const day = days[state.activeDayIndex];
  return { weeks, week, days, day };
}

function getSessionKey(planId, weekIdx, dayIdx) {
  return `${planId}_w${weekIdx}_d${dayIdx}`;
}

function isSessionCompletedInHistory(planId, weekTitle, dayTitle) {
  return state.history.some(
    (h) => h.planId === planId && h.weekTitle === weekTitle && h.dayTitle === dayTitle
  );
}

function getPreviousPerformance(exerciseId, fallbackName) {
  for (const h of state.history) {
    if (!Array.isArray(h.exercises)) continue;
    const found = h.exercises.find(
      (e) => (exerciseId && e.exerciseId === exerciseId) || (!exerciseId && e.name === fallbackName)
    );
    if (found && Array.isArray(found.sets)) {
      const doneSets = found.sets.filter((s) => s.done && s.weight);
      if (doneSets.length) {
        const best = doneSets.reduce((a, b) => (parseFloat(b.weight) > parseFloat(a.weight) ? b : a));
        return `${toFaDigits(best.weight)} kg × ${best.reps || '-'}`;
      }
    }
  }
  return null;
}

function toFaDigits(num) {
  return String(num).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
}

function formatShamsiDate(iso) {
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(successMsg);
  }
}

function setTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  const titles = {
    home: 'پرسونال ترینر شخصی',
    workout: 'ثبت کامل جلسه تمرین',
    builder: 'ساخت برنامه هوشمند',
    import: 'ایمپورت ماهانه و گیت‌هاب',
    exercises: 'بانک آموزش تصویری حرکات',
    history: 'تاریخچه کامل جلسات'
  };
  document.getElementById('headerSubtitle').textContent = titles[tab] || 'مربی من';
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Rest Timer Controls
function startRestTimer(seconds = 60) {
  stopRestTimer();
  restTimer.total = seconds;
  restTimer.remaining = seconds;
  document.getElementById('restTimerBar').classList.remove('hidden');
  updateRestTimerUI();

  restTimer.interval = setInterval(() => {
    restTimer.remaining--;
    if (restTimer.remaining <= 0) {
      stopRestTimer();
      showToast('⏱ زمان استراحت تموم شد! آماده ست بعدی هستی؟');
      return;
    }
    updateRestTimerUI();
  }, 1000);
}

function updateRestTimerUI() {
  const mins = String(Math.floor(restTimer.remaining / 60)).padStart(2, '0');
  const secs = String(restTimer.remaining % 60).padStart(2, '0');
  document.getElementById('restTimerValue').textContent = toFaDigits(`${mins}:${secs}`);
  const pct = Math.max(0, (restTimer.remaining / restTimer.total) * 100);
  document.getElementById('restTimerFill').style.width = `${pct}%`;
}

function stopRestTimer() {
  if (restTimer.interval) clearInterval(restTimer.interval);
  restTimer.interval = null;
  document.getElementById('restTimerBar').classList.add('hidden');
}

// Modal: Exercise Visual Tutorial (with real RAF animation loop)
function openExerciseModal(exerciseId) {
  const ex = findExerciseById(exerciseId);
  if (!ex) {
    showToast('آموزش تصویری این حرکت سفارشی هنوز در بانک ثبت نشده.');
    return;
  }

  if (activeAnimController) {
    activeAnimController.stop();
    activeAnimController = null;
  }

  document.getElementById('modalExTitle').textContent = ex.nameFa;
  document.getElementById('modalExEn').textContent = ex.nameEn;

  const groupInfo = MUSCLE_GROUPS[ex.muscleGroup] || { label: ex.muscleGroup };
  const body = document.getElementById('modalExBody');
  body.innerHTML = `
    ${getExerciseAnimationMarkup(ex.animType)}
    <div class="anim-controls">
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" id="toggleAnimBtn">⏸ توقف</button>
        <button class="btn btn-secondary btn-sm" id="toggleSlowBtn">🐢 حرکت آهسته</button>
      </div>
      <span class="pill-badge" style="margin:0;">${groupInfo.label} • ${EQUIPMENT_LABELS[ex.equipment] || ex.equipment}</span>
    </div>

    <div class="muscle-row">
      ${getMuscleDiagramSVG(ex.highlightIds, ex.bodyView)}
      <div style="flex:1;">
        <div class="form-label">عضلات اصلی درگیر:</div>
        <div class="tag-list">
          ${ex.primaryMuscles.map((m) => `<span class="tag">${m}</span>`).join('')}
        </div>
        <div class="form-label" style="margin-top:10px;">عضلات کمکی:</div>
        <div class="tag-list">
          ${ex.secondaryMuscles.map((m) => `<span class="tag sec">${m}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="card" style="padding:13px 14px;">
      <div class="form-label" style="color:var(--cyan); margin-bottom:4px;">🫁 راهنمای تنفس</div>
      <p style="font-size:12.5px; line-height:1.7;">${ex.breathing}</p>
    </div>

    <div>
      <div class="section-title" style="margin-bottom:6px;">مراحل اجرای صحیح</div>
      <ol class="step-list">
        ${ex.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
    </div>

    <div class="mistake-box">
      <h4>⚠️ اشتباهات رایج</h4>
      <ul style="padding-inline-start:18px;">
        ${ex.mistakes.map((m) => `<li>${m}</li>`).join('')}
      </ul>
    </div>
  `;

  document.getElementById('exerciseModal').classList.remove('hidden');

  // Start live JS-driven articulated SVG animation
  activeAnimController = startExerciseAnimationLoop(ex.animType);

  document.getElementById('toggleAnimBtn').onclick = (e) => {
    const isPaused = activeAnimController.togglePause();
    e.currentTarget.textContent = isPaused ? '▶️ پخش' : '⏸ توقف';
  };
  document.getElementById('toggleSlowBtn').onclick = (e) => {
    const isSlow = activeAnimController.toggleSlow();
    e.currentTarget.textContent = isSlow ? '⚡ سرعت عادی' : '🐢 حرکت آهسته';
  };
}

function closeExerciseModal() {
  if (activeAnimController) {
    activeAnimController.stop();
    activeAnimController = null;
  }
  document.getElementById('exerciseModal').classList.add('hidden');
}

// Render Router
function render() {
  const main = document.getElementById('appMain');
  if (currentTab === 'home') renderHome(main);
  else if (currentTab === 'workout') renderWorkout(main);
  else if (currentTab === 'builder') renderBuilder(main);
  else if (currentTab === 'import') renderImport(main);
  else if (currentTab === 'exercises') renderExercises(main);
  else if (currentTab === 'history') renderHistory(main);
}

function renderHome(main) {
  const plan = getActivePlan();
  const { weeks, week, day } = getCurrentWeekAndDay(plan);
  const totalSessionsInPlan = weeks.reduce((s, w) => s + w.days.length, 0);
  const totalSessionsDone = state.history.length;
  const totalVolume = state.history.reduce((sum, h) => sum + (h.totalVolume || 0), 0);

  main.innerHTML = `
    <div class="hero-card">
      <div class="pill-badge">برنامه فعال • ${plan.source}</div>
      <div class="hero-title">${plan.name}</div>
      <div class="hero-desc">
        ${weeks.length > 1 ? `<strong>${week.title}</strong> • ` : ''}جلسه بعدی: <strong>${day ? day.title : 'نامشخص'}</strong><br/>
        ${day ? `شامل ${toFaDigits(day.exercises.length)} حرکت • تمرکز: ${day.focus}` : ''}
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" id="startTodayBtn">
          <span>شروع این جلسه</span>
          <span>←</span>
        </button>
        ${
          plan.sourceUrl
            ? `<button class="btn btn-secondary btn-sm" id="syncActivePlanBtn" title="بروزرسانی از لینک">🔄 همگام‌سازی</button>`
            : ''
        }
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-val">${toFaDigits(totalSessionsDone)}</div>
        <div class="stat-lbl">جلسات ثبت‌شده</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${toFaDigits(Math.round(totalVolume))}</div>
        <div class="stat-lbl">حجم کل (kg)</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${toFaDigits(totalSessionsInPlan)}</div>
        <div class="stat-lbl">${weeks.length > 1 ? `جلسه (${toFaDigits(weeks.length)} هفته)` : 'جلسه برنامه'}</div>
      </div>
    </div>

    <div class="section-title">
      <span>دسترسی سریع</span>
    </div>
    <div class="btn-row">
      <button class="btn btn-secondary" id="goBuilderBtn">✨ برنامه هوشمند</button>
      <button class="btn btn-secondary" id="goImportBtn">📥 ماهانه / گیت‌هاب</button>
    </div>

    <div class="card" style="padding:13px 15px; border-color:rgba(34,211,238,0.28);">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div style="min-width:0;">
          <div style="font-size:13px; font-weight:700; color:var(--cyan);">🔗 متصل به گیت‌هاب من</div>
          <div class="muted" style="direction:ltr; text-align:right; font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">arcticmehri1-beep/roozbehtrainer/plan.json</div>
        </div>
        <button class="btn btn-secondary btn-sm" id="syncRepoQuickBtn">🔄 خواندن</button>
      </div>
    </div>

    <div class="section-title">
      <span>برنامه‌های من</span>
      <small>${toFaDigits(state.plans.length)} برنامه</small>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">
      ${state.plans
        .map((p) => {
          const wCount = (p.weeks && p.weeks.length) || 1;
          const dCount = (p.weeks || [{ days: p.days || [] }]).reduce((s, w) => s + w.days.length, 0);
          return `
        <div class="plan-item ${p.id === plan.id ? 'active' : ''}" data-select-plan="${p.id}">
          <div>
            <h4>${p.name}</h4>
            <p>${p.source} • ${toFaDigits(wCount)} هفته • ${toFaDigits(dCount)} جلسه</p>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            ${p.id === plan.id ? '<span class="pill-badge" style="margin:0;">فعال</span>' : ''}
            ${
              state.plans.length > 1
                ? `<button class="icon-btn" style="width:32px;height:32px;" data-delete-plan="${p.id}" title="حذف">🗑</button>`
                : ''
            }
          </div>
        </div>`;
        })
        .join('')}
    </div>
  `;

  document.getElementById('startTodayBtn').onclick = () => setTab('workout');
  document.getElementById('goBuilderBtn').onclick = () => setTab('builder');
  document.getElementById('goImportBtn').onclick = () => setTab('import');

  const quickRepoBtn = document.getElementById('syncRepoQuickBtn');
  if (quickRepoBtn) {
    quickRepoBtn.onclick = async () => {
      quickRepoBtn.textContent = '⏳...';
      quickRepoBtn.disabled = true;
      try {
        const res = await fetchPlanFromUrl(DEFAULT_GITHUB_PLAN_URL);
        const existingIdx = state.plans.findIndex((p) => p.sourceUrl === DEFAULT_GITHUB_PLAN_URL);
        if (existingIdx >= 0) {
          res.plan.id = state.plans[existingIdx].id;
          state.plans[existingIdx] = res.plan;
        } else {
          state.plans.unshift(res.plan);
        }
        state.activePlanId = res.plan.id;
        state.activeWeekIndex = 0;
        state.activeDayIndex = 0;
        saveState();
        render();
        showToast(`✅ برنامه از ریپازیتوری گیت‌هاب خوانده شد (${toFaDigits(res.stats.weekCount)} هفته)`);
      } catch (err) {
        showToast('⚠️ هنوز فایل plan.json داخل ریپازیتوری گیت‌هاب قرار داده نشده یا قابل دسترسی نیست.');
        quickRepoBtn.textContent = '🔄 خواندن';
        quickRepoBtn.disabled = false;
      }
    };
  }

  const syncBtn = document.getElementById('syncActivePlanBtn');
  if (syncBtn) {
    syncBtn.onclick = async () => {
      syncBtn.textContent = '⏳...';
      try {
        const res = await fetchPlanFromUrl(plan.sourceUrl);
        res.plan.id = plan.id;
        state.plans = state.plans.map((pl) => (pl.id === plan.id ? res.plan : pl));
        saveState();
        render();
        showToast('✅ برنامه از لینک با موفقیت بروزرسانی شد!');
      } catch (err) {
        showToast('⚠️ ' + err.message);
        syncBtn.textContent = '🔄 همگام‌سازی';
      }
    };
  }

  main.querySelectorAll('[data-select-plan]').forEach((el) => {
    el.onclick = (e) => {
      if (e.target.closest('[data-delete-plan]')) return;
      state.activePlanId = el.dataset.selectPlan;
      state.activeWeekIndex = 0;
      state.activeDayIndex = 0;
      saveState();
      render();
      showToast('برنامه فعال تغییر کرد.');
    };
  });

  main.querySelectorAll('[data-delete-plan]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const id = btn.dataset.deletePlan;
      state.plans = state.plans.filter((p) => p.id !== id);
      if (state.activePlanId === id) {
        state.activePlanId = state.plans[0].id;
        state.activeWeekIndex = 0;
        state.activeDayIndex = 0;
      }
      saveState();
      render();
      showToast('برنامه حذف شد.');
    };
  });
}

function renderWorkout(main) {
  const plan = getActivePlan();
  const { weeks, week, days, day } = getCurrentWeekAndDay(plan);
  if (!day) {
    main.innerHTML = `<div class="card empty-state">این برنامه هنوز جلسه‌ای ندارد.</div>`;
    return;
  }

  const sKey = getSessionKey(plan.id, state.activeWeekIndex, state.activeDayIndex);
  if (!state.sessionLogs[sKey]) state.sessionLogs[sKey] = {};
  if (!state.sessionMeta[sKey]) state.sessionMeta[sKey] = { startedAt: new Date().toISOString(), notes: '' };
  const dayLog = state.sessionLogs[sKey];
  const sMeta = state.sessionMeta[sKey];

  let doneSets = 0;
  let totalSets = 0;
  let liveVolume = 0;
  day.exercises.forEach((item, exIdx) => {
    const setsArr = dayLog[exIdx] || [];
    totalSets += item.sets;
    setsArr.forEach((s) => {
      if (s && s.done) {
        doneSets++;
        const w = parseFloat(s.weight) || 0;
        const r = parseFloat(String(s.reps || item.reps).replace(/[^\d.]/g, '')) || 10;
        liveVolume += w * r;
      }
    });
  });

  const sessionDoneBefore = isSessionCompletedInHistory(plan.id, week.title, day.title);

  main.innerHTML = `
    ${
      weeks.length > 1
        ? `<div class="day-chips">
            ${weeks
              .map(
                (w, wi) =>
                  `<button class="chip ${wi === state.activeWeekIndex ? 'active' : ''}" data-week-idx="${wi}">${w.title.split('—')[0].trim()}</button>`
              )
              .join('')}
          </div>`
        : ''
    }

    <div class="day-chips">
      ${days
        .map((d, i) => {
          const completed = isSessionCompletedInHistory(plan.id, week.title, d.title);
          return `
        <button class="chip ${i === state.activeDayIndex ? 'active' : ''}" data-day-idx="${i}">
          ${d.title.split('—')[0].trim()} ${completed ? '✓' : ''}
        </button>`;
        })
        .join('')}
    </div>

    <div class="card" style="padding:13px 16px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div>
          <div style="font-size:14.5px; font-weight:800;">
            ${day.title}
            ${sessionDoneBefore ? '<span class="session-status-badge">قبلاً ثبت شده ✓</span>' : ''}
          </div>
          <div class="muted" style="margin-top:2px;">
            ${week.title} • ${day.focus}
          </div>
          ${week.notes ? `<div class="muted" style="color:var(--cyan); margin-top:4px;">💡 ${week.notes}</div>` : ''}
        </div>
        <span class="pill-badge cyan" style="margin:0;">${toFaDigits(Math.round((doneSets / Math.max(1, totalSets)) * 100))}%</span>
      </div>
      <div class="muted" style="margin-top:8px; display:flex; gap:12px;">
        <span>ست‌ها: <strong>${toFaDigits(doneSets)}/${toFaDigits(totalSets)}</strong></span>
        <span>حجم فعلی: <strong>${toFaDigits(Math.round(liveVolume))} kg</strong></span>
      </div>
    </div>

    ${day.exercises
      .map((item, exIdx) => {
        const ex = item.exerciseId ? findExerciseById(item.exerciseId) : null;
        const name = ex ? ex.nameFa : item.customName || 'حرکت سفارشی';
        const setsLog = dayLog[exIdx] || [];
        const prev = getPreviousPerformance(item.exerciseId, name);
        return `
        <div class="wo-card">
          <div class="wo-head">
            <div>
              <div class="wo-title">${name}</div>
              <div class="wo-meta">${toFaDigits(item.sets)} ست × ${item.reps} تکرار • استراحت ${toFaDigits(item.restSec || 60)} ثانیه</div>
              ${item.note ? `<div class="muted" style="color:var(--cyan); margin-top:2px;">${item.note}</div>` : ''}
              ${prev ? `<div class="prev-weight-hint">📈 رکورد جلسه قبل: ${prev}</div>` : ''}
            </div>
            ${
              ex
                ? `<button class="guide-btn" data-open-ex="${ex.id}">🎬 آموزش</button>`
                : `<span class="muted" style="font-size:11px;">سفارشی</span>`
            }
          </div>
          ${Array.from({ length: item.sets })
            .map((_, sIdx) => {
              const entry = setsLog[sIdx] || { weight: item.targetWeight || '', reps: '', done: false };
              return `
              <div class="set-row ${entry.done ? 'done' : ''}">
                <div class="set-num">ست ${toFaDigits(sIdx + 1)}</div>
                <input class="set-input" type="number" step="0.5" placeholder="وزن (kg)" value="${entry.weight}"
                  data-log-weight="${exIdx}:${sIdx}" />
                <input class="set-input" type="text" placeholder="تکرار (${item.reps})" value="${entry.reps}"
                  data-log-reps="${exIdx}:${sIdx}" />
                <button class="set-check" data-toggle-set="${exIdx}:${sIdx}:${item.restSec || 60}">
                  ${entry.done ? '✓' : '○'}
                </button>
              </div>`;
            })
            .join('')}
        </div>`;
      })
      .join('')}

    <div class="card">
      <label class="form-label" for="sessionNotesInput">📝 یادداشت پایان جلسه (اختیاری)</label>
      <input class="form-input" style="margin-top:6px;" id="sessionNotesInput"
        placeholder="مثلاً: انرژی عالی بود، جلسه بعد پرس سینه ۲.۵ کیلو بیشتر"
        value="${sMeta.notes || ''}" />
    </div>

    <button class="btn btn-primary" id="finishWorkoutBtn">🏁 پایان و ثبت کامل جلسه در تاریخچه</button>
  `;

  main.querySelectorAll('[data-week-idx]').forEach((btn) => {
    btn.onclick = () => {
      state.activeWeekIndex = Number(btn.dataset.weekIdx);
      state.activeDayIndex = 0;
      saveState();
      render();
    };
  });

  main.querySelectorAll('[data-day-idx]').forEach((btn) => {
    btn.onclick = () => {
      state.activeDayIndex = Number(btn.dataset.dayIdx);
      saveState();
      render();
    };
  });

  main.querySelectorAll('[data-open-ex]').forEach((btn) => {
    btn.onclick = () => openExerciseModal(btn.dataset.openEx);
  });

  const notesInp = document.getElementById('sessionNotesInput');
  if (notesInp) {
    notesInp.oninput = () => {
      sMeta.notes = notesInp.value;
      saveState();
    };
  }

  const ensureSet = (exIdx, sIdx) => {
    if (!dayLog[exIdx]) dayLog[exIdx] = [];
    if (!dayLog[exIdx][sIdx]) dayLog[exIdx][sIdx] = { weight: '', reps: '', done: false };
    return dayLog[exIdx][sIdx];
  };

  main.querySelectorAll('[data-log-weight]').forEach((inp) => {
    inp.oninput = () => {
      const [exIdx, sIdx] = inp.dataset.logWeight.split(':').map(Number);
      ensureSet(exIdx, sIdx).weight = inp.value;
      saveState();
    };
  });

  main.querySelectorAll('[data-log-reps]').forEach((inp) => {
    inp.oninput = () => {
      const [exIdx, sIdx] = inp.dataset.logReps.split(':').map(Number);
      ensureSet(exIdx, sIdx).reps = inp.value;
      saveState();
    };
  });

  main.querySelectorAll('[data-toggle-set]').forEach((btn) => {
    btn.onclick = () => {
      const [exIdx, sIdx, restSec] = btn.dataset.toggleSet.split(':').map(Number);
      const entry = ensureSet(exIdx, sIdx);
      entry.done = !entry.done;
      saveState();
      if (entry.done) startRestTimer(restSec || 60);
      render();
    };
  });

  document.getElementById('finishWorkoutBtn').onclick = () => {
    let completedSets = 0;
    let totalVolume = 0;
    const recordedExercises = day.exercises.map((item, exIdx) => {
      const ex = item.exerciseId ? findExerciseById(item.exerciseId) : null;
      const name = ex ? ex.nameFa : item.customName || 'حرکت سفارشی';
      const arr = dayLog[exIdx] || [];
      const sets = Array.from({ length: item.sets }).map((_, sIdx) => {
        const s = arr[sIdx] || { weight: '', reps: '', done: false };
        if (s.done) {
          completedSets++;
          const w = parseFloat(s.weight) || 0;
          const r = parseFloat(String(s.reps || item.reps).replace(/[^\d.]/g, '')) || 10;
          totalVolume += w * r;
        }
        return { weight: s.weight || '', reps: s.reps || item.reps, done: !!s.done };
      });
      return {
        exerciseId: item.exerciseId || null,
        name,
        targetSets: item.sets,
        targetReps: item.reps,
        sets
      };
    });

    if (completedSets === 0) {
      showToast('ابتدا حداقل یک ست را تیک بزنید!');
      return;
    }

    const durationMin = Math.max(
      1,
      Math.round((Date.now() - new Date(sMeta.startedAt || Date.now()).getTime()) / 60000)
    );

    const newRecord = {
      id: 'h_' + Date.now(),
      planId: plan.id,
      date: new Date().toISOString(),
      planName: plan.name,
      weekTitle: week.title,
      dayTitle: day.title,
      durationMin,
      notes: sMeta.notes || '',
      completedSets,
      totalSets,
      totalVolume,
      exercises: recordedExercises
    };

    state.history.unshift(newRecord);
    expandedHistoryIds.add(newRecord.id);
    state.sessionLogs[sKey] = {};
    state.sessionMeta[sKey] = { startedAt: new Date().toISOString(), notes: '' };
    stopRestTimer();
    saveState();
    showToast('💪 جلسه کامل با تمام حرکات و وزن‌ها در تاریخچه ثبت شد!');
    setTab('history');
  };
}

function renderBuilder(main) {
  const optBtn = (group, value, label) =>
    `<button class="opt-card ${builderForm[group] === value ? 'selected' : ''}" data-bgroup="${group}" data-bval="${value}">${label}</button>`;

  main.innerHTML = `
    <div class="card">
      <div class="pill-badge">تولید خودکار مربی</div>
      <h3 style="font-size:16px; margin-bottom:4px;">ساخت برنامه ورزشی اختصاصی</h3>
      <p class="muted" style="margin-bottom:16px;">هدف و شرایطت رو انتخاب کن تا برنامه کامل به همراه آموزش تصویری حرکات برات ساخته بشه.</p>

      <div class="form-group">
        <div class="form-label">هدف اصلی</div>
        <div class="option-grid">
          ${optBtn('goal', 'muscle', '💪 عضله‌سازی')}
          ${optBtn('goal', 'fatloss', '🔥 چربی‌سوزی')}
          ${optBtn('goal', 'strength', '🏋️ افزایش قدرت')}
          ${optBtn('goal', 'general', '⚡ تناسب عمومی')}
        </div>
      </div>

      <div class="form-group">
        <div class="form-label">سطح تجربه</div>
        <div class="option-grid cols-3">
          ${optBtn('level', 'beginner', 'مبتدی')}
          ${optBtn('level', 'intermediate', 'متوسط')}
          ${optBtn('level', 'advanced', 'حرفه‌ای')}
        </div>
      </div>

      <div class="form-group">
        <div class="form-label">تعداد روز تمرین در هفته</div>
        <div class="option-grid cols-3">
          ${optBtn('days', 3, '۳ روز')}
          ${optBtn('days', 4, '۴ روز')}
          ${optBtn('days', 5, '۵ روز')}
        </div>
      </div>

      <div class="form-group">
        <div class="form-label">تجهیزات در دسترس</div>
        <div class="option-grid cols-3">
          ${optBtn('equipment', 'gym', 'باشگاه کامل')}
          ${optBtn('equipment', 'dumbbell', 'دمبل')}
          ${optBtn('equipment', 'bodyweight', 'وزن بدن')}
        </div>
      </div>

      <button class="btn btn-primary" id="generatePlanBtn" style="margin-top:8px;">
        ✨ ساخت و فعال‌سازی برنامه
      </button>
    </div>
  `;

  main.querySelectorAll('[data-bgroup]').forEach((btn) => {
    btn.onclick = () => {
      const g = btn.dataset.bgroup;
      builderForm[g] = g === 'days' ? Number(btn.dataset.bval) : btn.dataset.bval;
      renderBuilder(main);
    };
  });

  document.getElementById('generatePlanBtn').onclick = () => {
    const newPlan = normalizePlanStructure(generateWorkoutPlan(builderForm));
    state.plans.unshift(newPlan);
    state.activePlanId = newPlan.id;
    state.activeWeekIndex = 0;
    state.activeDayIndex = 0;
    saveState();
    showToast(`برنامه «${newPlan.name}» ساخته و فعال شد!`);
    setTab('workout');
  };
}

function renderImport(main) {
  const sampleText = `هفته 1
روز 1 - سینه و پشت بازو
پرس سینه هالتر 4x10
پرس بالاسینه دمبل 3x12
پشت بازو سیم کش 3x12

هفته 2
روز 1 - سینه و پشت بازو
پرس سینه هالتر 4x8
پرس بالاسینه دمبل 4x10
پشت بازو سیم کش 3x12`;

  main.innerHTML = `
    <div class="day-chips">
      <button class="chip ${importMode === 'gemini' ? 'active' : ''}" data-impmode="gemini">✨ جمینای / JSON ماهانه</button>
      <button class="chip ${importMode === 'github' ? 'active' : ''}" data-impmode="github">🔗 لینک گیت‌هاب / Gist</button>
      <button class="chip ${importMode === 'text' ? 'active' : ''}" data-impmode="text">📝 متن ساده</button>
      <button class="chip ${importMode === 'file' ? 'active' : ''}" data-impmode="file">📂 فایل</button>
    </div>

    ${
      importMode === 'gemini'
        ? `
      <div class="card">
        <div class="pill-badge">برنامه کامل ۱ ماهه (۴ هفته)</div>
        <h3 style="font-size:15px; margin-bottom:6px;">ایمپورت خروجی جمینای (JSON)</h3>
        <p class="muted" style="margin-bottom:12px;">
          پرامپت آماده رو کپی کن، به جمینای بده، و خروجی JSON برنامه ۱ ماهه‌ات رو این پایین بچسبون! حرکات به‌صورت خودکار به آموزش تصویری متصل می‌شن.
        </p>
        <div class="btn-row" style="margin-bottom:12px;">
          <button class="btn btn-secondary" id="copyGeminiPromptBtn">📋 کپی پرامپت آماده جمینای</button>
          <button class="btn btn-secondary btn-sm" id="fillSampleJsonBtn">نمونه ۱ ماهه</button>
        </div>
        <div class="form-group">
          <textarea class="form-textarea" id="impJsonText" style="direction:ltr; text-align:left; font-family:monospace; font-size:11.5px;" placeholder='{"name":"برنامه ۱ ماهه","weeks":[...]}'></textarea>
        </div>
        <button class="btn btn-primary" id="parseJsonBtn">📥 تبدیل و فعال‌سازی برنامه ماهانه</button>
      </div>`
        : ''
    }

    ${
      importMode === 'github'
        ? `
      <div class="card">
        <div class="pill-badge cyan">اتصال آنلاین به ریپازیتوری</div>
        <h3 style="font-size:15px; margin-bottom:6px;">خواندن برنامه از گیت‌هاب / Gist / URL</h3>
        <p class="muted" style="margin-bottom:12px;">
          لینک فایل JSON روی <strong>GitHub</strong>، <strong>Gist</strong> یا هر لینک مستقیم دیگری رو وارد کن (تبدیل خودکار لینک <code>blob</code> به <code>raw</code> انجام می‌شه).
        </p>
        <div class="form-group">
          <label class="form-label" for="githubUrlInput">آدرس فایل برنامه (.json)</label>
          <input class="form-input" id="githubUrlInput" style="direction:ltr; text-align:left;"
            placeholder="https://github.com/arcticmehri1-beep/roozbehtrainer/blob/main/plan.json"
            value="${state.savedUrls[0] || DEFAULT_GITHUB_PLAN_URL}" />
        </div>
        <button class="btn btn-primary" id="fetchUrlBtn">🔗 دریافت و همگام‌سازی برنامه</button>
        ${
          state.savedUrls.length
            ? `<div style="margin-top:14px;">
                <div class="form-label" style="margin-bottom:6px;">لینک‌های قبلی:</div>
                ${state.savedUrls
                  .map(
                    (u) =>
                      `<div class="plan-item" style="margin-bottom:6px;" data-pick-url="${u}">
                        <span style="direction:ltr; font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u}</span>
                      </div>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>`
        : ''
    }

    ${
      importMode === 'text'
        ? `
      <div class="card">
        <div class="pill-badge cyan">ایمپورت متنی هوشمند</div>
        <h3 style="font-size:15px; margin-bottom:4px;">برنامه خودت رو بچسبون</h3>
        <p class="muted" style="margin-bottom:12px;">از تیتر «هفته ۱» و «روز ۱» هم پشتیبانی می‌کنه!</p>
        <div class="form-group">
          <label class="form-label" for="impName">نام برنامه</label>
          <input class="form-input" id="impName" value="برنامه اختصاصی من" />
        </div>
        <div class="form-group">
          <textarea class="form-textarea" id="impText" placeholder="هفته 1\nروز 1 - سینه\nپرس سینه هالتر 4x10"></textarea>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="parseTextBtn">📥 تبدیل و ذخیره برنامه</button>
          <button class="btn btn-secondary btn-sm" id="fillSampleTextBtn">نمونه</button>
        </div>
      </div>`
        : ''
    }

    ${
      importMode === 'file'
        ? `
      <div class="card">
        <div class="pill-badge">فایل JSON / CSV / TXT</div>
        <h3 style="font-size:15px; margin-bottom:6px;">آپلود یا خروجی گرفتن از فایل</h3>
        <p class="muted" style="margin-bottom:12px;">می‌تونی فایل برنامه ماهانه JSON یا CSV رو آپلود کنی یا از برنامه فعلی خروجی بگیری.</p>
        <input type="file" id="importFileInput" accept=".json,.csv,.txt" class="hidden" />
        <div class="btn-row" style="flex-wrap:wrap;">
          <button class="btn btn-secondary" id="chooseFileBtn">📂 انتخاب فایل</button>
          <button class="btn btn-secondary" id="exportPlanBtn">📤 خروجی JSON برنامه فعلی</button>
          <button class="btn btn-secondary" id="downloadSampleBtn">📄 دانلود نمونه ۱ ماهه JSON</button>
        </div>
      </div>`
        : ''
    }
  `;

  main.querySelectorAll('[data-impmode]').forEach((btn) => {
    btn.onclick = () => {
      importMode = btn.dataset.impmode;
      renderImport(main);
    };
  });

  const activateImportedPlan = (res) => {
    state.plans.unshift(res.plan);
    state.activePlanId = res.plan.id;
    state.activeWeekIndex = 0;
    state.activeDayIndex = 0;
    saveState();
    showToast(
      `✅ «${res.plan.name}» ثبت شد (${toFaDigits(res.stats.weekCount)} هفته، ${toFaDigits(res.stats.sessionCount)} جلسه • ${toFaDigits(res.stats.matchedCount)}/${toFaDigits(res.stats.totalCount)} حرکت با آموزش)`
    );
    setTab('workout');
  };

  if (importMode === 'gemini') {
    document.getElementById('copyGeminiPromptBtn').onclick = () =>
      copyText(getGeminiMonthlyPrompt(), '📋 پرامپت آماده کپی شد! حالا توی جمینای پیستش کن.');
    document.getElementById('fillSampleJsonBtn').onclick = () => {
      document.getElementById('impJsonText').value = getSampleMonthlyJSON();
    };
    document.getElementById('parseJsonBtn').onclick = () => {
      try {
        const res = parseJSONPlan(document.getElementById('impJsonText').value);
        activateImportedPlan(res);
      } catch (err) {
        showToast('⚠️ JSON نامعتبر: ' + err.message);
      }
    };
  }

  if (importMode === 'github') {
    main.querySelectorAll('[data-pick-url]').forEach((el) => {
      el.onclick = () => {
        document.getElementById('githubUrlInput').value = el.dataset.pickUrl;
      };
    });
    document.getElementById('fetchUrlBtn').onclick = async () => {
      const btn = document.getElementById('fetchUrlBtn');
      const url = document.getElementById('githubUrlInput').value.trim();
      btn.textContent = '⏳ در حال دریافت از لینک...';
      btn.disabled = true;
      try {
        const res = await fetchPlanFromUrl(url);
        if (!state.savedUrls.includes(url)) {
          state.savedUrls.unshift(url);
          state.savedUrls = state.savedUrls.slice(0, 5);
        }
        activateImportedPlan(res);
      } catch (err) {
        showToast('⚠️ ' + err.message);
        btn.textContent = '🔗 دریافت و همگام‌سازی برنامه';
        btn.disabled = false;
      }
    };
  }

  if (importMode === 'text') {
    document.getElementById('fillSampleTextBtn').onclick = () => {
      document.getElementById('impText').value = sampleText;
    };
    document.getElementById('parseTextBtn').onclick = () => {
      try {
        const res = parseFreeTextPlan(
          document.getElementById('impText').value,
          document.getElementById('impName').value
        );
        activateImportedPlan(res);
      } catch (err) {
        showToast('⚠️ ' + err.message);
      }
    };
  }

  if (importMode === 'file') {
    const fileInput = document.getElementById('importFileInput');
    document.getElementById('chooseFileBtn').onclick = () => fileInput.click();
    fileInput.onchange = () => {
      const file = fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const content = String(reader.result || '');
          const ext = file.name.split('.').pop().toLowerCase();
          const res =
            ext === 'json'
              ? parseJSONPlan(content)
              : ext === 'csv'
              ? parseCSVPlan(content)
              : parseFreeTextPlan(content, file.name.replace(/\.[^.]+$/, ''));
          activateImportedPlan(res);
        } catch (err) {
          showToast('⚠️ خطا در خواندن فایل: ' + err.message);
        }
      };
      reader.readAsText(file, 'utf-8');
    };

    const downloadBlob = (filename, content, type = 'application/json') => {
      const blob = new Blob([content], { type });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
    };

    document.getElementById('exportPlanBtn').onclick = () => {
      const plan = getActivePlan();
      downloadBlob(`${plan.name.replace(/\s+/g, '_')}.json`, JSON.stringify(plan, null, 2));
      showToast('خروجی JSON دانلود شد.');
    };

    document.getElementById('downloadSampleBtn').onclick = () => {
      downloadBlob('monthly-sample-plan.json', getSampleMonthlyJSON());
      showToast('فایل نمونه ۱ ماهه دانلود شد.');
    };
  }
}

function renderExercises(main) {
  const icons = {
    chest: '🫁',
    back: '🦅',
    legs: '🦵',
    shoulders: '🛡️',
    arms: '💪',
    core: '🔥'
  };

  const filtered = EXERCISES.filter((ex) => {
    const matchGroup = exFilter === 'all' || ex.muscleGroup === exFilter;
    const q = exSearch.trim().toLowerCase();
    const matchQuery =
      !q ||
      ex.nameFa.toLowerCase().includes(q) ||
      ex.nameEn.toLowerCase().includes(q) ||
      ex.aliases.some((a) => a.toLowerCase().includes(q));
    return matchGroup && matchQuery;
  });

  main.innerHTML = `
    <input class="form-input" id="exSearchInput" placeholder="🔍 جستجوی حرکت (فارسی یا انگلیسی)..." value="${exSearch}" />

    <div class="day-chips">
      <button class="chip ${exFilter === 'all' ? 'active' : ''}" data-ex-filter="all">همه (${toFaDigits(EXERCISES.length)})</button>
      ${Object.entries(MUSCLE_GROUPS)
        .map(
          ([k, v]) =>
            `<button class="chip ${exFilter === k ? 'active' : ''}" data-ex-filter="${k}">${v.label}</button>`
        )
        .join('')}
    </div>

    <div style="display:flex; flex-direction:column; gap:9px;">
      ${
        filtered.length
          ? filtered
              .map(
                (ex) => `
          <div class="ex-card" data-open-ex="${ex.id}">
            <div class="ex-dot">${icons[ex.muscleGroup] || '🏋️'}</div>
            <div class="ex-info">
              <h4>${ex.nameFa}</h4>
              <p>${MUSCLE_GROUPS[ex.muscleGroup].label} • ${EQUIPMENT_LABELS[ex.equipment]} • سطح ${ex.difficulty}</p>
            </div>
            <span style="color:var(--accent); font-size:12px; font-weight:700;">آموزش ◀</span>
          </div>`
              )
              .join('')
          : `<div class="empty-state">حرکتی با این فیلتر پیدا نشد.</div>`
      }
    </div>
  `;

  const sInp = document.getElementById('exSearchInput');
  sInp.oninput = () => {
    exSearch = sInp.value;
    renderExercises(main);
    const nextInp = document.getElementById('exSearchInput');
    if (nextInp) {
      nextInp.focus();
      nextInp.setSelectionRange(exSearch.length, exSearch.length);
    }
  };

  main.querySelectorAll('[data-ex-filter]').forEach((btn) => {
    btn.onclick = () => {
      exFilter = btn.dataset.exFilter;
      renderExercises(main);
    };
  });

  main.querySelectorAll('[data-open-ex]').forEach((card) => {
    card.onclick = () => openExerciseModal(card.dataset.openEx);
  });
}

function renderHistory(main) {
  main.innerHTML = `
    <div class="section-title">
      <span>تاریخچه کامل جلسات</span>
      <small>${toFaDigits(state.history.length)} جلسه ثبت‌شده</small>
    </div>
    ${
      state.history.length
        ? state.history
            .map((h) => {
              const isOpen = expandedHistoryIds.has(h.id);
              const exList = Array.isArray(h.exercises) ? h.exercises : [];
              return `
        <div class="card history-card" data-toggle-history="${h.id}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong style="font-size:14px;">${h.dayTitle}</strong>
            <span class="pill-badge" style="margin:0;">${formatShamsiDate(h.date)}</span>
          </div>
          <p class="muted" style="margin-top:6px;">
            ${h.weekTitle ? `${h.weekTitle} • ` : ''}${h.planName}<br/>
            ${toFaDigits(h.completedSets)} ست • حجم کل: <strong>${toFaDigits(Math.round(h.totalVolume || 0))} kg</strong>
            ${h.durationMin ? ` • ${toFaDigits(h.durationMin)} دقیقه` : ''}
          </p>
          <div class="muted" style="color:var(--accent); margin-top:6px; font-size:11.5px;">
            ${isOpen ? '▲ بستن جزئیات حرکات' : '▼ مشاهده حرکات و وزن‌های ثبت‌شده'}
          </div>
          ${
            isOpen
              ? `<div class="history-detail">
                  ${h.notes ? `<div class="muted" style="color:var(--cyan);">📝 ${h.notes}</div>` : ''}
                  ${
                    exList.length
                      ? exList
                          .map(
                            (ex) => `
                        <div class="history-ex-block">
                          <h5>${ex.name}</h5>
                          <div class="history-set-pills">
                            ${ex.sets
                              .map(
                                (s, idx) =>
                                  `<span class="history-set-pill" style="${s.done ? 'border:1px solid rgba(52,211,153,0.45);' : 'opacity:0.5;'}">
                                    ست ${toFaDigits(idx + 1)}: ${s.weight ? `${toFaDigits(s.weight)} kg` : '-'} × ${s.reps || '-'}
                                  </span>`
                              )
                              .join('')}
                          </div>
                        </div>`
                          )
                          .join('')
                      : `<div class="muted">جزئیات ست‌ها برای این جلسه قدیمی ذخیره نشده است.</div>`
                  }
                </div>`
              : ''
          }
        </div>`;
            })
            .join('')
        : `<div class="card empty-state">هنوز هیچ جلسه تمرینی ثبت نشده.<br/>برو به تب «تمرین» و اولین جلسه‌ات رو کامل ثبت کن!</div>`
    }
    ${
      state.history.length
        ? `<button class="btn btn-danger btn-sm" id="clearHistoryBtn" style="align-self:flex-start;">پاک کردن تاریخچه</button>`
        : ''
    }
  `;

  main.querySelectorAll('[data-toggle-history]').forEach((card) => {
    card.onclick = () => {
      const id = card.dataset.toggleHistory;
      if (expandedHistoryIds.has(id)) expandedHistoryIds.delete(id);
      else expandedHistoryIds.add(id);
      renderHistory(main);
    };
  });

  const clearBtn = document.getElementById('clearHistoryBtn');
  if (clearBtn) {
    clearBtn.onclick = () => {
      state.history = [];
      saveState();
      render();
      showToast('تاریخچه پاک شد.');
    };
  }
}

// Event Wiring
document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.onclick = () => setTab(btn.dataset.tab);
});
document.getElementById('openHistoryBtn').onclick = () => setTab('history');
document.getElementById('closeModalBtn').onclick = closeExerciseModal;
document.getElementById('exerciseModal').onclick = (e) => {
  if (e.target.id === 'exerciseModal') closeExerciseModal();
};
document.getElementById('timerAddBtn').onclick = () => {
  restTimer.remaining += 15;
  restTimer.total = Math.max(restTimer.total, restTimer.remaining);
  updateRestTimerUI();
};
document.getElementById('timerSkipBtn').onclick = stopRestTimer;

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

render();
