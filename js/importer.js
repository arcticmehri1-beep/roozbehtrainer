// ماژول ایمپورت و همگام‌سازی برنامه ورزشی (ماهانه چندهفته‌ای JSON، پرامپت جمینای، لینک گیت‌هاب/URL، متن آزاد و CSV)
import { EXERCISES, matchExerciseByName, findExerciseById } from './exercises.js';

export const DEFAULT_GITHUB_REPO = 'https://github.com/arcticmehri1-beep/roozbehtrainer';
export const DEFAULT_GITHUB_PLAN_URL = 'https://raw.githubusercontent.com/arcticmehri1-beep/roozbehtrainer/main/plan.json';

function normalizeDigits(str) {
  return String(str)
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
}

// تبدیل لینک عادی گیت‌هاب / Gist به لینک raw قابل fetch
export function normalizeRemoteUrl(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) throw new Error('لینک خالی است.');

  // github.com/owner/repo/blob/branch/path -> raw.githubusercontent.com/owner/repo/branch/path
  const ghBlob = url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
  if (ghBlob) {
    return `https://raw.githubusercontent.com/${ghBlob[1]}/${ghBlob[2]}/${ghBlob[3]}`;
  }

  // gist.github.com/user/id -> gist.githubusercontent.com/user/id/raw
  const gist = url.match(/^https?:\/\/gist\.github\.com\/([^/]+)\/([^/?#]+)\/?$/i);
  if (gist) {
    return `https://gist.githubusercontent.com/${gist[1]}/${gist[2]}/raw`;
  }

  return url;
}

export async function fetchPlanFromUrl(rawUrl) {
  const resolvedUrl = normalizeRemoteUrl(rawUrl);
  let res;
  try {
    res = await fetch(resolvedUrl, { cache: 'no-store' });
  } catch (err) {
    throw new Error('امکان ارتباط با لینک وجود ندارد (بررسی اینترنت یا CORS).');
  }

  if (!res.ok) {
    throw new Error(`خطا در دریافت فایل از لینک (کد ${res.status}).`);
  }

  const text = await res.text();
  let parsed;
  try {
    parsed = parseJSONPlan(text);
  } catch (e) {
    // Fallback: maybe it's plain text or CSV
    if (resolvedUrl.endsWith('.csv')) {
      parsed = parseCSVPlan(text);
    } else {
      throw new Error('محتوای لینک JSON معتبر نیست: ' + e.message);
    }
  }

  parsed.plan.source = 'لینک گیت‌هاب / URL';
  parsed.plan.sourceUrl = rawUrl.trim();
  parsed.plan.resolvedUrl = resolvedUrl;
  parsed.plan.lastSyncedAt = new Date().toISOString();
  return parsed;
}

function normalizeExerciseItem(ex, counters) {
  counters.totalCount++;
  let matched = null;
  if (ex.exerciseId && findExerciseById(ex.exerciseId)) {
    matched = findExerciseById(ex.exerciseId);
  } else {
    matched = matchExerciseByName(ex.name || ex.nameFa || ex.customName || '');
  }
  if (matched) counters.matchedCount++;

  return {
    exerciseId: matched ? matched.id : null,
    customName: matched ? null : ex.name || ex.nameFa || ex.customName || 'حرکت سفارشی',
    sets: Number(ex.sets) || 3,
    reps: String(ex.reps || '10-12'),
    restSec: Number(ex.restSec) || 60,
    note: ex.note ? String(ex.note) : '',
    targetWeight: ex.targetWeight !== undefined ? String(ex.targetWeight) : '',
    technique: ['superset', 'dropset'].includes(ex.technique) ? ex.technique : 'normal',
    supersetGroup: ex.supersetGroup ? String(ex.supersetGroup).toUpperCase().slice(0, 2) : ''
  };
}

function normalizeDaysList(rawDays, counters) {
  return (Array.isArray(rawDays) ? rawDays : []).map((d, idx) => ({
    title: d.title || `جلسه ${idx + 1}`,
    focus: d.focus || 'برنامه واردشده',
    exercises: (Array.isArray(d.exercises) ? d.exercises : []).map((ex) =>
      normalizeExerciseItem(ex, counters)
    )
  })).filter((d) => d.exercises.length > 0);
}

// تبدیل یک برنامه (قدیمی یا جدید) به ساختار استاندارد دارای weeks
export function normalizePlanStructure(plan) {
  if (Array.isArray(plan.weeks) && plan.weeks.length > 0) {
    return plan;
  }
  const days = Array.isArray(plan.days) ? plan.days : [];
  return {
    ...plan,
    weeks: [
      {
        weekNumber: 1,
        title: 'هفته ۱',
        notes: '',
        days
      }
    ],
    days
  };
}

export function parseJSONPlan(jsonText) {
  // حذف markdown code fences در صورتی که کاربر خروجی جمینای را با ```json پیست کند
  const cleaned = String(jsonText)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const data = JSON.parse(cleaned);
  if (!data || typeof data !== 'object') {
    throw new Error('ساختار فایل JSON معتبر نیست.');
  }

  const counters = { totalCount: 0, matchedCount: 0 };
  let weeks = [];

  if (Array.isArray(data.weeks) && data.weeks.length > 0) {
    weeks = data.weeks.map((w, wIdx) => ({
      weekNumber: Number(w.weekNumber) || wIdx + 1,
      title: w.title || `هفته ${wIdx + 1}`,
      notes: w.notes ? String(w.notes) : '',
      days: normalizeDaysList(w.days, counters)
    })).filter((w) => w.days.length > 0);
  } else if (Array.isArray(data.days) && data.days.length > 0) {
    const days = normalizeDaysList(data.days, counters);
    weeks = [
      {
        weekNumber: 1,
        title: 'هفته ۱',
        notes: data.notes ? String(data.notes) : '',
        days
      }
    ];
  } else {
    throw new Error('فایل JSON باید فیلد weeks (برنامه ماهانه) یا days (آرایه جلسات) داشته باشد.');
  }

  if (!weeks.length) {
    throw new Error('هیچ جلسه یا حرکت معتبری در JSON پیدا نشد.');
  }

  const totalDays = weeks.reduce((s, w) => s + w.days.length, 0);

  return {
    plan: {
      id: 'json_' + Date.now(),
      name: data.name || 'برنامه ایمپورت‌شده',
      description: data.description || '',
      source: weeks.length > 1 ? `برنامه ${weeks.length} هفته‌ای JSON` : 'فایل JSON',
      createdAt: new Date().toISOString(),
      meta: data.meta || { goal: 'custom', level: 'custom', days: weeks[0].days.length, weeks: weeks.length },
      weeks,
      days: weeks[0].days
    },
    stats: {
      totalCount: counters.totalCount,
      matchedCount: counters.matchedCount,
      weekCount: weeks.length,
      sessionCount: totalDays
    }
  };
}

export function parseFreeTextPlan(text, planName = 'برنامه واردشده') {
  const rawLines = normalizeDigits(text)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (!rawLines.length) throw new Error('متن برنامه خالی است.');

  const weeks = [];
  let currentWeek = null;
  let currentDay = null;
  let matchedCount = 0;
  let totalCount = 0;

  const isWeekHeader = (line) => /^(هفته|week)\s*\d*/i.test(line);
  const isDayHeader = (line) =>
    /^(روز|day|جلسه|session)\s*\d*/i.test(line) || (line.endsWith(':') && !/\d\s*[x×*]\s*\d/i.test(line));

  const ensureWeek = () => {
    if (!currentWeek) {
      currentWeek = { weekNumber: weeks.length + 1, title: `هفته ${weeks.length + 1}`, notes: '', days: [] };
      weeks.push(currentWeek);
    }
  };

  for (const line of rawLines) {
    if (isWeekHeader(line)) {
      currentWeek = {
        weekNumber: weeks.length + 1,
        title: line.replace(/:$/, '').trim(),
        notes: '',
        days: []
      };
      weeks.push(currentWeek);
      currentDay = null;
      continue;
    }

    if (isDayHeader(line)) {
      ensureWeek();
      currentDay = { title: line.replace(/:$/, '').trim(), focus: 'برنامه واردشده', exercises: [] };
      currentWeek.days.push(currentDay);
      continue;
    }

    ensureWeek();
    if (!currentDay) {
      currentDay = { title: 'جلسه ۱', focus: 'سفارشی', exercises: [] };
      currentWeek.days.push(currentDay);
    }

    let sets = 3;
    let reps = '10-12';
    let restSec = 60;
    let cleanName = line.replace(/^[-•*\d.)\s]+/, '').trim();

    const xMatch = cleanName.match(/(\d+)\s*[x×*]\s*([0-9]+(?:\s*-\s*[0-9]+)?)/i);
    const faMatch = cleanName.match(/(\d+)\s*ست(?:\s*[,،\-]?\s*(\d+(?:\s*-\s*\d+)?)\s*(?:تکرار|تکراری|ثانیه)?)?/i);
    const restMatch = cleanName.match(/استراحت\s*(\d+)/i);

    if (xMatch) {
      sets = parseInt(xMatch[1], 10) || 3;
      reps = xMatch[2].replace(/\s+/g, '');
      cleanName = cleanName.replace(xMatch[0], '').replace(/[-–—،,]+$/, '').trim();
    } else if (faMatch) {
      sets = parseInt(faMatch[1], 10) || 3;
      if (faMatch[2]) reps = faMatch[2].replace(/\s+/g, '');
      cleanName = cleanName.replace(faMatch[0], '').replace(/[-–—،,]+$/, '').trim();
    }

    if (restMatch) {
      restSec = parseInt(restMatch[1], 10) || 60;
      cleanName = cleanName.replace(restMatch[0], '').trim();
    }

    if (!cleanName) continue;
    totalCount++;
    const matched = matchExerciseByName(cleanName);
    if (matched) matchedCount++;

    currentDay.exercises.push({
      exerciseId: matched ? matched.id : null,
      customName: matched ? null : cleanName,
      sets,
      reps,
      restSec,
      note: '',
      targetWeight: ''
    });
  }

  const validWeeks = weeks
    .map((w) => ({ ...w, days: w.days.filter((d) => d.exercises.length > 0) }))
    .filter((w) => w.days.length > 0);

  if (!validWeeks.length) throw new Error('هیچ حرکتی در متن واردشده پیدا نشد.');

  const totalSessions = validWeeks.reduce((s, w) => s + w.days.length, 0);

  return {
    plan: {
      id: 'imp_' + Date.now(),
      name: planName.trim() || 'برنامه واردشده',
      source: validWeeks.length > 1 ? `متن ${validWeeks.length} هفته‌ای` : 'ایمپورت متنی',
      createdAt: new Date().toISOString(),
      meta: { goal: 'custom', level: 'custom', days: validWeeks[0].days.length, weeks: validWeeks.length },
      weeks: validWeeks,
      days: validWeeks[0].days
    },
    stats: { totalCount, matchedCount, weekCount: validWeeks.length, sessionCount: totalSessions }
  };
}

export function parseCSVPlan(csvText) {
  const lines = normalizeDigits(csvText)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error('فایل CSV باید حداقل یک ردیف هدر و یک ردیف حرکت داشته باشد.');
  }

  const dayMap = new Map();
  let totalCount = 0;
  let matchedCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    if (cols.length < 2) continue;
    const [dayTitle, exName, setsStr = '3', reps = '10-12', restStr = '60'] = cols;
    if (!dayMap.has(dayTitle)) {
      dayMap.set(dayTitle, { title: dayTitle, focus: 'فایل CSV', exercises: [] });
    }
    totalCount++;
    const matched = matchExerciseByName(exName);
    if (matched) matchedCount++;
    dayMap.get(dayTitle).exercises.push({
      exerciseId: matched ? matched.id : null,
      customName: matched ? null : exName,
      sets: parseInt(setsStr, 10) || 3,
      reps: reps || '10-12',
      restSec: parseInt(restStr, 10) || 60,
      note: '',
      targetWeight: ''
    });
  }

  const days = Array.from(dayMap.values());
  if (!days.length) throw new Error('ردیف معتبری در فایل CSV پیدا نشد.');

  return {
    plan: {
      id: 'csv_' + Date.now(),
      name: 'برنامه ایمپورت‌شده CSV',
      source: 'فایل CSV',
      createdAt: new Date().toISOString(),
      meta: { goal: 'custom', level: 'custom', days: days.length, weeks: 1 },
      weeks: [{ weekNumber: 1, title: 'هفته ۱', notes: '', days }],
      days
    },
    stats: { totalCount, matchedCount, weekCount: 1, sessionCount: days.length }
  };
}

export function getSampleMonthlyJSON() {
  const buildWeek = (num, title, note, extraSet = 0, repsMain = '8-12') => ({
    weekNumber: num,
    title,
    notes: note,
    days: [
      {
        title: 'جلسه ۱ — فشار (Push)',
        focus: 'سینه، سرشانه، پشت بازو',
        exercises: [
          { exerciseId: 'bench_press', name: 'پرس سینه هالتر', sets: 3 + extraSet, reps: repsMain, restSec: 90, note: 'تمرکز روی فرم صحیح' },
          { exerciseId: 'incline_db_press', name: 'پرس بالاسینه دمبل', sets: 3, reps: '10-12', restSec: 75 },
          { exerciseId: 'ohp', name: 'پرس سرشانه هالتر/دمبل', sets: 3, reps: '8-10', restSec: 75 },
          { exerciseId: 'tricep_pushdown', name: 'پشت بازو سیم‌کش', sets: 3, reps: '12', restSec: 60 }
        ]
      },
      {
        title: 'جلسه ۲ — کشش (Pull)',
        focus: 'زیربغل، پشت، جلو بازو',
        exercises: [
          { exerciseId: 'lat_pulldown', name: 'زیربغل سیم‌کش دست‌باز', sets: 3 + extraSet, reps: '10-12', restSec: 75 },
          { exerciseId: 'barbell_row', name: 'زیربغل هالتر خم', sets: 3, reps: '8-10', restSec: 90 },
          { exerciseId: 'bicep_curl', name: 'جلو بازو دمبل ایستاده', sets: 3, reps: '10-12', restSec: 60 },
          { exerciseId: 'plank', name: 'پلانک (ثابت)', sets: 3, reps: '45 ثانیه', restSec: 45 }
        ]
      },
      {
        title: 'جلسه ۳ — پا و شکم (Legs)',
        focus: 'چهارسر، همسترینگ، مرکزی',
        exercises: [
          { exerciseId: 'squat', name: 'اسکوات هالتر', sets: 3 + extraSet, reps: repsMain, restSec: 90 },
          { exerciseId: 'rdl', name: 'ددلیفت رومانیایی', sets: 3, reps: '10', restSec: 90 },
          { exerciseId: 'leg_press', name: 'پرس پا دستگاه', sets: 3, reps: '12', restSec: 75 },
          { exerciseId: 'crunch', name: 'کرانچ شکم', sets: 3, reps: '15-20', restSec: 45 }
        ]
      }
    ]
  });

  return JSON.stringify(
    {
      name: 'برنامه ۱ ماهه نمونه (۴ هفته)',
      description: 'برنامه ۴ هفته‌ای با اضافه بار تدریجی از هفته ۱ تا ۴',
      weeks: [
        buildWeek(1, 'هفته ۱ — عادت و فرم', 'وزنه متوسط با تمرکز کامل روی کنترل حرکت', 0, '10-12'),
        buildWeek(2, 'هفته ۲ — افزایش حجم', 'اضافه شدن ۱ ست به حرکات اصلی', 1, '10-12'),
        buildWeek(3, 'هفته ۳ — اوج فشار', 'افزایش وزن ۲.۵ تا ۵ کیلوگرم در صورت تسلط', 1, '8-10'),
        buildWeek(4, 'هفته ۴ — دیلود / تثبیت', 'کاهش فشار برای ریکاوری عضلات', 0, '12-15')
      ]
    },
    null,
    2
  );
}

export function getGeminiMonthlyPrompt(opts = {}) {
  const {
    goal = 'عضله‌سازی و تناسب اندام',
    level = 'متوسط',
    daysPerWeek = 4,
    sessionMinutes = 60,
    equipment = 'باشگاه کامل (دستگاه، هالتر، دمبل، هوازی)',
    includeCardio = true,
    includeBodyweight = true,
    notes = ''
  } = opts;

  const grouped = {};
  for (const e of EXERCISES) {
    if (!grouped[e.muscleGroup]) grouped[e.muscleGroup] = [];
    grouped[e.muscleGroup].push(`${e.id} (${e.nameFa})`);
  }
  const groupNames = {
    chest: 'سینه',
    back: 'پشت و زیربغل',
    legs: 'پا و باسن',
    shoulders: 'سرشانه',
    arms: 'بازو',
    core: 'شکم و مرکزی',
    cardio: 'هوازی و HIIT'
  };
  const catalog = Object.entries(grouped)
    .map(([k, list]) => `- ${groupNames[k] || k}: ${list.join(', ')}`)
    .join('\n');

  const prefs = [
    `• هدف اصلی: ${goal}`,
    `• سطح تجربه: ${level}`,
    `• تعداد روز تمرین در هفته: ${daysPerWeek} روز`,
    `• مدت زمان تقریبی هر جلسه: حدود ${sessionMinutes} دقیقه`,
    `• تجهیزات در دسترس: ${equipment}`,
    `• حرکات هوازی / HIIT: ${includeCardio ? 'حتماً در برنامه گنجانده شود' : 'اختیاری / حداقلی'}`,
    `• حرکات وزن بدن / فانکشنال: ${includeBodyweight ? 'ترکیب خوبی از حرکات وزن بدن هم وجود داشته باشد' : 'ترجیحاً تمرکز روی وزنه و دستگاه'}`
  ];
  if (notes && notes.trim()) {
    prefs.push(`• توضیحات، آسیب‌دیدگی‌ها یا ترجیحات خاص: ${notes.trim()}`);
  }

  return `به‌عنوان مربی حرفه‌ای بدنسازی و علوم تمرین، یک برنامه کامل و اصولی ۱ ماهه (۴ هفته‌ای) با ساختار و متدولوژی تمرینی دلخواه خودت (هر نوع اسپلیت، مدل تمرین، شدت، ست/تکرار، زمان استراحت و روند پیشرفتی که برای هدف من بهترین است) طراحی کن. هیچ محدودیتی در انتخاب مدل تمرین یا چیدمان جلسات نیست — فقط خود حرکات را تا جای ممکن از لیست استاندارد زیر انتخاب کن تا آموزش تصویری و گیف واقعی آن‌ها داخل اپلیکیشن من به‌طور خودکار نمایش داده شود.

مشخصات و ترجیحات من:
${prefs.join('\n')}

خروجی را فقط و فقط به صورت یک JSON معتبر مطابق این ساختار بده:

{
  "name": "نام برنامه",
  "description": "توضیح کوتاه درباره منطق و مدل تمرین انتخاب‌شده",
  "weeks": [
    {
      "weekNumber": 1,
      "title": "هفته ۱ — عنوان",
      "notes": "راهنمای شدت، ریکاوری و هدف این هفته",
      "days": [
        {
          "title": "جلسه ۱ — عنوان آزاد",
          "focus": "تمرکز جلسه",
          "exercises": [
            {
              "exerciseId": "شناسه از لیست زیر",
              "name": "نام فارسی حرکت",
              "sets": 4,
              "reps": "8-12 یا 20 دقیقه",
              "restSec": 75,
              "targetWeight": "",
              "technique": "normal یا superset یا dropset",
              "supersetGroup": "در صورت سوپرست مثلاً A یا B",
              "note": "نکته اجرایی، تمپو یا RPE"
            }
          ]
        }
      ]
    }
  ]
}

لیست کامل ${EXERCISES.length} حرکت استاندارد (بدنسازی، وزن بدن و هوازی) متصل به گیف و آموزش تصویری در اپ من:
${catalog}`;
}

// === تولید مستقیم برنامه با Gemini API و ثبت خودکار در GitHub ===
export async function generatePlanWithGeminiAPI(apiKey, promptText) {
  const key = String(apiKey || '').trim();
  if (!key) throw new Error('لطفاً Gemini API Key را وارد کن.');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`;
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: 'application/json'
        }
      })
    });
  } catch {
    throw new Error('خطا در اتصال به Gemini API (اینترنت یا محدودیت شبکه را بررسی کن).');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `خطای Gemini API (کد ${res.status}).`);
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!text) throw new Error('پاسخ خالی از جمینای دریافت شد.');
  return text;
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

export async function commitPlanToGitHub({
  token,
  ownerRepo = 'arcticmehri1-beep/roozbehtrainer',
  filePath = 'plan.json',
  jsonContent,
  message = 'Update workout plan from Fit Trainer PWA'
}) {
  const t = String(token || '').trim();
  if (!t) throw new Error('لطفاً GitHub Token را وارد کن.');

  const apiUrl = `https://api.github.com/repos/${ownerRepo}/contents/${filePath}`;
  const headers = {
    Authorization: `Bearer ${t}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };

  // گرفتن sha فعلی فایل (اگر وجود داشته باشد)
  let sha = null;
  const getRes = await fetch(apiUrl, { headers });
  if (getRes.ok) {
    const existing = await getRes.json();
    sha = existing.sha || null;
  } else if (getRes.status !== 404) {
    const err = await getRes.json().catch(() => ({}));
    throw new Error(err.message || `خطا در خواندن فایل از گیت‌هاب (کد ${getRes.status}).`);
  }

  const body = {
    message,
    content: utf8ToBase64(jsonContent)
  };
  if (sha) body.sha = sha;

  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify(body)
  });

  if (!putRes.ok) {
    const err = await putRes.json().catch(() => ({}));
    throw new Error(err.message || `خطا در ذخیره روی گیت‌هاب (کد ${putRes.status}).`);
  }

  return await putRes.json();
}
