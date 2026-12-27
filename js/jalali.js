// مبدل دقیق تاریخ میلادی <-> شمسی (جلالی) بدون وابستگی به کتابخانه خارجی

export const JALALI_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

export const JALALI_WEEKDAYS_SHORT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

function div(a, b) { return Math.floor(a / b); }

export function gregorianToJalali(gy, gm, gd) {
  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let gy2 = gm > 2 ? gy + 1 : gy;
  let days = 355666 + 365 * gy + div(gy2 + 3, 4) - div(gy2 + 99, 100) + div(gy2 + 399, 400) + gd + g_d_m[gm - 1];
  let jy = -1595 + 33 * div(days, 12053);
  days %= 12053;
  jy += 4 * div(days, 1461);
  days %= 1461;
  if (days > 365) {
    jy += div(days - 1, 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + div(days, 31) : 7 + div(days - 186, 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return { jy, jm, jd };
}

export function jalaliToGregorian(jy, jm, jd) {
  jy += 1595;
  let days = -355668 + 365 * jy + div(jy, 33) * 8 + div((jy % 33) + 3, 4) + jd + (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  let gy = 400 * div(days, 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * div(--days, 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * div(days, 1461);
  days %= 1461;
  if (days > 365) {
    gy += div(days - 1, 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const sal_a = [0, 31, (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  for (gm = 0; gm < 13 && gd > sal_a[gm]; gm++) gd -= sal_a[gm];
  return { gy, gm, gd };
}

export function isJalaliLeap(jy) {
  const g1 = jalaliToGregorian(jy, 12, 30);
  const back = gregorianToJalali(g1.gy, g1.gm, g1.gd);
  return back.jy === jy && back.jm === 12 && back.jd === 30;
}

export function jalaliMonthLength(jy, jm) {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return isJalaliLeap(jy) ? 30 : 29;
}

export function dateToJalali(dateObj = new Date()) {
  const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
  return gregorianToJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

export function jalaliToKey(jy, jm, jd) {
  return `${jy}-${String(jm).padStart(2, '0')}-${String(jd).padStart(2, '0')}`;
}

export function dateToJalaliKey(dateOrIso) {
  const { jy, jm, jd } = dateToJalali(dateOrIso);
  return jalaliToKey(jy, jm, jd);
}

export function formatJalaliFull(dateOrIso) {
  const { jy, jm, jd } = dateToJalali(dateOrIso);
  return `${jd} ${JALALI_MONTHS[jm - 1]} ${jy}`;
}

export function jalaliKeyToISO(key) {
  const [jy, jm, jd] = key.split('-').map(Number);
  const { gy, gm, gd } = jalaliToGregorian(jy, jm, jd);
  return new Date(gy, gm - 1, gd, 12, 0, 0).toISOString();
}

// روز اول ماه شمسی در هفته ایرانی (۰ = شنبه ... ۶ = جمعه)
export function firstWeekdayOfJalaliMonth(jy, jm) {
  const { gy, gm, gd } = jalaliToGregorian(jy, jm, 1);
  const jsDay = new Date(gy, gm - 1, gd).getDay(); // 0=Sun..6=Sat
  return (jsDay + 1) % 7; // 0=Sat, 1=Sun, ..., 6=Fri
}

export const JALALI_WEEKDAYS_FULL = [
  'شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'
];

export function jalaliKeyToDate(key) {
  const [jy, jm, jd] = String(key).split('-').map(Number);
  const { gy, gm, gd } = jalaliToGregorian(jy, jm, jd);
  return new Date(gy, gm - 1, gd, 12, 0, 0);
}

export function getIranianWeekday(dateOrKey) {
  const d = typeof dateOrKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateOrKey)
    ? jalaliKeyToDate(dateOrKey)
    : (dateOrKey instanceof Date ? dateOrKey : new Date(dateOrKey));
  return (d.getDay() + 1) % 7; // 0=Sat..6=Fri
}

export function addDaysToJalaliKey(key, daysToAdd) {
  const d = jalaliKeyToDate(key);
  d.setDate(d.getDate() + daysToAdd);
  return dateToJalaliKey(d);
}

export function formatJalaliShort(key) {
  const { jm, jd } = (() => {
    const [, m, d] = String(key).split('-').map(Number);
    return { jm: m, jd: d };
  })();
  return `${jd} ${JALALI_MONTHS[jm - 1]}`;
}

// نگاشت تمام جلسات برنامه چندهفته‌ای روی تاریخ‌های واقعی شمسی
export function buildPlanScheduleMap(plan, startDateKey, weekdays) {
  const weeks = plan.weeks && plan.weeks.length ? plan.weeks : [{ days: plan.days || [] }];
  const sortedWds = [...new Set(weekdays)].sort((a, b) => a - b);
  if (!sortedWds.length) sortedWds.push(0, 2, 4);

  const map = {}; // key: "w_d" -> { dateKey, shortDate, weekdayIdx, weekdayFull, weekdayShort }
  const byDate = {}; // key: "YYYY-MM-DD" -> { weekIdx, dayIdx, weekTitle, dayTitle, focus }

  let cursorKey = startDateKey;
  let guard = 0;

  for (let wIdx = 0; wIdx < weeks.length; wIdx++) {
    const days = weeks[wIdx].days || [];
    for (let dIdx = 0; dIdx < days.length; dIdx++) {
      // پیدا کردن نزدیک‌ترین روز هفته مجاز از cursorKey به بعد
      while (!sortedWds.includes(getIranianWeekday(cursorKey)) && guard < 400) {
        cursorKey = addDaysToJalaliKey(cursorKey, 1);
        guard++;
      }
      const wd = getIranianWeekday(cursorKey);
      const info = {
        dateKey: cursorKey,
        shortDate: formatJalaliShort(cursorKey),
        weekdayIdx: wd,
        weekdayFull: JALALI_WEEKDAYS_FULL[wd],
        weekdayShort: JALALI_WEEKDAYS_SHORT[wd],
        weekIdx: wIdx,
        dayIdx: dIdx,
        weekTitle: weeks[wIdx].title || `هفته ${wIdx + 1}`,
        dayTitle: days[dIdx].title || `جلسه ${dIdx + 1}`,
        focus: days[dIdx].focus || ''
      };
      map[`${wIdx}_${dIdx}`] = info;
      byDate[cursorKey] = info;
      cursorKey = addDaysToJalaliKey(cursorKey, 1);
    }
  }
  return { map, byDate };
}
