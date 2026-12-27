// موتور هوشمند تولید برنامه ورزشی بر اساس هدف، سطح، تعداد روز و تجهیزات

const PRESCRIPTIONS = {
  muscle: {
    label: 'عضله‌سازی (هایپرتروفی)',
    sets: { beginner: 3, intermediate: 4, advanced: 4 },
    reps: '8-12',
    rest: 75
  },
  fatloss: {
    label: 'چربی‌سوزی و فرم‌دهی',
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: '12-15',
    rest: 45
  },
  strength: {
    label: 'افزایش قدرت',
    sets: { beginner: 3, intermediate: 4, advanced: 5 },
    reps: '5-8',
    rest: 120
  },
  general: {
    label: 'تناسب اندام عمومی',
    sets: { beginner: 3, intermediate: 3, advanced: 4 },
    reps: '10-12',
    rest: 60
  }
};

export function generateWorkoutPlan({ goal = 'muscle', level = 'intermediate', days = 3, equipment = 'gym' }) {
  const rx = PRESCRIPTIONS[goal] || PRESCRIPTIONS.muscle;
  const baseSets = rx.sets[level] || 3;

  const item = (exerciseId, customReps = rx.reps, customSets = baseSets, customRest = rx.rest) => ({
    exerciseId,
    sets: customSets,
    reps: customReps,
    restSec: customRest
  });

  // Home / Bodyweight plans
  if (equipment === 'bodyweight') {
    const bwDays = [
      {
        title: 'روز ۱ — بالاتنه و شکم',
        focus: 'سینه، پشت، مرکزی',
        exercises: [
          item('pushup', '10-15', baseSets, rx.rest),
          item('pullup', '6-10', Math.max(2, baseSets - 1), rx.rest),
          item('plank', '45 ثانیه', 3, 45),
          item('crunch', '15-20', 3, 45)
        ]
      },
      {
        title: 'روز ۲ — پایین‌تنه و پایداری',
        focus: 'پا، باسن، شکم',
        exercises: [
          item('squat', '15-20', baseSets, rx.rest),
          item('lunges', '12 (هر پا)', baseSets, rx.rest),
          item('plank', '45 ثانیه', 3, 45),
          item('crunch', '15-20', 3, 45)
        ]
      },
      {
        title: 'روز ۳ — فول‌بادی استقامتی',
        focus: 'کل بدن',
        exercises: [
          item('pushup', '12-15', baseSets, 45),
          item('squat', '15-20', baseSets, 45),
          item('pullup', '6-10', 3, 60),
          item('plank', '60 ثانیه', 3, 45)
        ]
      }
    ];
    return {
      id: 'plan_' + Date.now(),
      name: `برنامه خانگی ${rx.label}`,
      source: 'هوشمند',
      createdAt: new Date().toISOString(),
      meta: { goal, level, days: Math.min(days, 3), equipment },
      days: bwDays.slice(0, Math.min(days, 3))
    };
  }

  // Dumbbell only plans
  if (equipment === 'dumbbell') {
    const dbDays = [
      {
        title: 'روز ۱ — بالاتنه (فشاری + کششی)',
        focus: 'سینه، سرشانه، پشت',
        exercises: [
          item('incline_db_press'),
          item('db_row'),
          item('ohp'),
          item('lateral_raise', '12-15', 3, 50),
          item('bicep_curl', '10-12', 3, 50)
        ]
      },
      {
        title: 'روز ۲ — پایین‌تنه و شکم',
        focus: 'پا، باسن، مرکزی',
        exercises: [
          item('squat'),
          item('lunges', '10-12 (هر پا)', baseSets, rx.rest),
          item('rdl'),
          item('plank', '45 ثانیه', 3, 45),
          item('crunch', '15-20', 3, 45)
        ]
      },
      {
        title: 'روز ۳ — فول‌بادی قدرتی',
        focus: 'کل بدن',
        exercises: [
          item('incline_db_press'),
          item('db_row'),
          item('lunges', '10 (هر پا)', 3, rx.rest),
          item('lateral_raise', '12-15', 3, 45),
          item('bicep_curl', '10-12', 3, 45)
        ]
      }
    ];
    return {
      id: 'plan_' + Date.now(),
      name: `برنامه دمبل ${rx.label}`,
      source: 'هوشمند',
      createdAt: new Date().toISOString(),
      meta: { goal, level, days: Math.min(days, 3), equipment },
      days: dbDays.slice(0, Math.min(days, 3))
    };
  }

  // Full Gym Plans
  let planDays = [];
  if (Number(days) === 3) {
    planDays = [
      {
        title: 'روز ۱ — فشار (Push)',
        focus: 'سینه، سرشانه، پشت بازو',
        exercises: [
          item('bench_press'),
          item('incline_db_press'),
          item('ohp'),
          item('lateral_raise', '12-15', 3, 50),
          item('tricep_pushdown', '10-12', 3, 50)
        ]
      },
      {
        title: 'روز ۲ — کشش (Pull)',
        focus: 'زیربغل، پشت، جلو بازو',
        exercises: [
          item('lat_pulldown'),
          item('barbell_row'),
          item('db_row'),
          item('bicep_curl', '10-12', 3, 50),
          item('plank', '45 ثانیه', 3, 45)
        ]
      },
      {
        title: 'روز ۳ — پا و مرکزی (Legs)',
        focus: 'چهارسر، همسترینگ، شکم',
        exercises: [
          item('squat'),
          item('rdl'),
          item('leg_press'),
          item('lunges', '10-12 (هر پا)', 3, rx.rest),
          item('crunch', '15-20', 3, 45)
        ]
      }
    ];
  } else if (Number(days) === 4) {
    planDays = [
      {
        title: 'روز ۱ — بالاتنه A (سنگین)',
        focus: 'سینه، پشت، سرشانه',
        exercises: [
          item('bench_press'),
          item('barbell_row'),
          item('ohp'),
          item('lat_pulldown'),
          item('tricep_pushdown', '10-12', 3, 50)
        ]
      },
      {
        title: 'روز ۲ — پایین‌تنه A',
        focus: 'چهارسر، باسن، شکم',
        exercises: [
          item('squat'),
          item('rdl'),
          item('leg_press'),
          item('plank', '50 ثانیه', 3, 45)
        ]
      },
      {
        title: 'روز ۳ — بالاتنه B (فرم‌دهی)',
        focus: 'بالاسینه، زیربغل، بازو',
        exercises: [
          item('incline_db_press'),
          item('cable_crossover', '12-15', 3, 50),
          item('db_row'),
          item('lateral_raise', '12-15', 3, 45),
          item('bicep_curl', '10-12', 3, 50)
        ]
      },
      {
        title: 'روز ۴ — پایین‌تنه B و شکم',
        focus: 'همسترینگ، باسن، مرکزی',
        exercises: [
          item('rdl'),
          item('lunges', '12 (هر پا)', baseSets, rx.rest),
          item('leg_press'),
          item('crunch', '15-20', 3, 45),
          item('plank', '60 ثانیه', 3, 45)
        ]
      }
    ];
  } else {
    planDays = [
      {
        title: 'روز ۱ — سینه و پشت بازو',
        focus: 'سینه، سه‌سر بازویی',
        exercises: [
          item('bench_press'),
          item('incline_db_press'),
          item('cable_crossover', '12-15', 3, 50),
          item('tricep_pushdown', '10-12', 3, 50)
        ]
      },
      {
        title: 'روز ۲ — پشت و جلو بازو',
        focus: 'زیربغل، دوسر بازویی',
        exercises: [
          item('lat_pulldown'),
          item('barbell_row'),
          item('db_row'),
          item('bicep_curl', '10-12', 3, 50)
        ]
      },
      {
        title: 'روز ۳ — پا (چهارسر و باسن)',
        focus: 'چهارسر ران، سرینی',
        exercises: [
          item('squat'),
          item('leg_press'),
          item('lunges', '10-12 (هر پا)', 3, rx.rest),
          item('crunch', '15-20', 3, 45)
        ]
      },
      {
        title: 'روز ۴ — سرشانه و شکم',
        focus: 'دلتوئید، مرکزی',
        exercises: [
          item('ohp'),
          item('lateral_raise', '12-15', 4, 45),
          item('pushup', '12-15', 3, 45),
          item('plank', '60 ثانیه', 3, 45)
        ]
      },
      {
        title: 'روز ۵ — پشت پا و فول‌بادی',
        focus: 'همسترینگ، پشت، بالاتنه',
        exercises: [
          item('rdl'),
          item('pullup', '6-10', 3, 75),
          item('incline_db_press'),
          item('bicep_curl', '12', 3, 45)
        ]
      }
    ];
  }

  return {
    id: 'plan_' + Date.now(),
    name: `${rx.label} (${days} روزه)`,
    source: 'هوشمند',
    createdAt: new Date().toISOString(),
    meta: { goal, level, days: Number(days), equipment },
    days: planDays
  };
}

export function getDefaultSeedPlan() {
  return generateWorkoutPlan({
    goal: 'muscle',
    level: 'intermediate',
    days: 3,
    equipment: 'gym'
  });
}
