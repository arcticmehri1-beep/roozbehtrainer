// بانک اطلاعاتی حرکات ورزشی استاندارد باشگاه و خانه (فارسی / انگلیسی)
export const MUSCLE_GROUPS = {
  chest: { label: 'سینه', color: '#ff6b6b' },
  back: { label: 'پشت و زیربغل', color: '#38bdf8' },
  legs: { label: 'پا و باسن', color: '#c6ff4a' },
  shoulders: { label: 'سرشانه', color: '#f59e0b' },
  arms: { label: 'بازو', color: '#a78bfa' },
  core: { label: 'شکم و مرکزی', color: '#34d399' }
};

export const EQUIPMENT_LABELS = {
  barbell: 'هالتر',
  dumbbell: 'دمبل',
  machine: 'دستگاه / سیم‌کش',
  bodyweight: 'وزن بدن'
};

export const EXERCISES = [
  {
    id: 'bench_press',
    nameFa: 'پرس سینه هالتر',
    nameEn: 'Barbell Bench Press',
    aliases: ['پرس سینه', 'بنچ پرس', 'پرس هالتر', 'bench press', 'barbell bench'],
    muscleGroup: 'chest',
    primaryMuscles: ['عضله سینه بزرگ'],
    secondaryMuscles: ['سرشانه جلویی', 'پشت بازو'],
    equipment: 'barbell',
    difficulty: 'متوسط',
    animType: 'bench_press',
    bodyView: 'front',
    highlightIds: ['chest'],
    breathing: 'هنگام پایین آوردن هالتر دم (نفس داخل) و هنگام پرس کردن به بالا بازدم.',
    steps: [
      'روی نیمکت صاف دراز بکشید و کف پاها را محکم روی زمین بگذارید.',
      'کتف‌ها را به هم نزدیک و به سمت پایین جمع کنید تا قوس طبیعی کمر حفظ شود.',
      'میله را کمی بازتر از عرض شانه بگیرید و با کنترل تا نزدیکی وسط سینه پایین بیاورید.',
      'با فشار یکنواخت و بدون قفل کردن کامل آرنج، هالتر را به بالا پرس کنید.'
    ],
    mistakes: [
      'باز کردن بیش‌ازحد آرنج‌ها (زاویه ۹۰ درجه) که به مفصل شانه فشار می‌آورد.',
      'ضربه زدن هالتر به سینه یا بلند کردن باسن از روی نیمکت.'
    ]
  },
  {
    id: 'incline_db_press',
    nameFa: 'پرس بالاسینه دمبل',
    nameEn: 'Incline Dumbbell Press',
    aliases: ['بالاسینه دمبل', 'پرس بالاسینه', 'incline press', 'incline dumbbell'],
    muscleGroup: 'chest',
    primaryMuscles: ['بخش بالایی سینه'],
    secondaryMuscles: ['سرشانه جلویی', 'پشت بازو'],
    equipment: 'dumbbell',
    difficulty: 'مبتدی',
    animType: 'bench_press',
    bodyView: 'front',
    highlightIds: ['chest', 'shoulders'],
    breathing: 'هنگام پایین آمدن دمبل‌ها دم و هنگام بالا بردن بازدم.',
    steps: [
      'زاویه نیمکت را روی ۳۰ تا ۴۵ درجه تنظیم کنید.',
      'دمبل‌ها را بالای سینه نگه دارید و کتف‌ها را به پشتی نیمکت بچسبانید.',
      'آرنج‌ها را با زاویه تقریبی ۴۵ درجه به پایین بیاورید تا کشش خوبی در بالاسینه حس شود.',
      'دمبل‌ها را بدون برخورد شدید در بالای حرکت به هم نزدیک کنید.'
    ],
    mistakes: [
      'تنظیم زاویه نیمکت خیلی زیاد (بالای ۶۰ درجه) که فشار را به سرشانه می‌برد.',
      'انجام حرکت خیلی سریع و بدون کنترل.'
    ]
  },
  {
    id: 'pushup',
    nameFa: 'شنا سوئدی',
    nameEn: 'Push-Up',
    aliases: ['شنا', 'پوش آپ', 'push up', 'pushup', 'push-up'],
    muscleGroup: 'chest',
    primaryMuscles: ['سینه', 'پشت بازو'],
    secondaryMuscles: ['سرشانه جلویی', 'عضلات شکم'],
    equipment: 'bodyweight',
    difficulty: 'مبتدی',
    animType: 'pushup',
    bodyView: 'front',
    highlightIds: ['chest', 'arms', 'core'],
    breathing: 'موقع پایین رفتن دم و موقع هل دادن زمین به بالا بازدم.',
    steps: [
      'بدن را در یک خط مستقیم از سر تا پاشنه پا قرار دهید.',
      'کف دست‌ها را کمی بازتر از عرض شانه روی زمین بگذارید.',
      'عضلات شکم و باسن را سفت کنید و سینه را تا نزدیکی زمین پایین بیاورید.',
      'با قدرت زمین را هل دهید و به وضعیت شروع برگردید.'
    ],
    mistakes: [
      'افتادن کمر به سمت پایین یا بالا بردن بیش‌ازحد باسن.',
      'انجام حرکت نصفه و نرساندن سینه نزدیک زمین.'
    ]
  },
  {
    id: 'cable_fly',
    nameFa: 'قفسه سینه سیم‌کش (فلای)',
    nameEn: 'Cable Chest Fly',
    aliases: ['فلای سینه', 'قفسه سینه', 'کراس اور', 'cable fly', 'crossover'],
    muscleGroup: 'chest',
    primaryMuscles: ['سینه (بخش داخلی و میانی)'],
    secondaryMuscles: ['سرشانه جلویی'],
    equipment: 'machine',
    difficulty: 'مبتدی',
    animType: 'fly',
    bodyView: 'front',
    highlightIds: ['chest'],
    breathing: 'هنگام باز کردن دست‌ها دم و هنگام جمع کردن دست‌ها مقابل سینه بازدم.',
    steps: [
      'یک پا را کمی جلوتر بگذارید و بالا‌تنه را با زاویه کم رو به جلو نگه دارید.',
      'آرنج‌ها را کمی خم نگه دارید و در کل حرکت این زاویه را ثابت کنید.',
      'دست‌ها را به صورت قوسی جلوی سینه به هم نزدیک کنید و ۱ ثانیه مکث کنید.',
      'با کنترل کامل به حالت کشش اولیه برگردید.'
    ],
    mistakes: [
      'تبدیل حرکت قفسه به پرس سینه با خم و راست کردن زیاد آرنج.',
      'استفاده از وزنه‌های خیلی سنگین و تاب دادن کمر.'
    ]
  },
  {
    id: 'lat_pulldown',
    nameFa: 'زیربغل سیم‌کش دست‌باز',
    nameEn: 'Lat Pulldown',
    aliases: ['زیربغل سیم کش', 'لت پولدان', 'زیربغل', 'lat pulldown', 'pulldown'],
    muscleGroup: 'back',
    primaryMuscles: ['عضله پشتی بزرگ (زیربغل)'],
    secondaryMuscles: ['جلو بازو', 'پشت سرشانه'],
    equipment: 'machine',
    difficulty: 'مبتدی',
    animType: 'pulldown',
    bodyView: 'back',
    highlightIds: ['back'],
    breathing: 'هنگام کشیدن میله به سمت پایین بازدم و هنگام برگشت دم.',
    steps: [
      'میله را بازتر از عرض شانه بگیرید و روی صندلی دستگاه ثابت بنشینید.',
      'سینه را کمی بالا و کمر را صاف نگه دارید (انحراف جزئی به عقب مجاز است).',
      'با پایین کشیدن کتف‌ها، میله را تا بالای قفسه سینه بکشید.',
      'با کنترل کامل و کشش در زیربغل، میله را به آرامی به بالا برگردانید.'
    ],
    mistakes: [
      'کشیدن میله به پشت گردن (ریسک آسیب شانه و گردن).',
      'تاب خوردن شدید به عقب برای جبران سنگینی وزنه.'
    ]
  },
  {
    id: 'barbell_row',
    nameFa: 'زیربغل هالتر خم',
    nameEn: 'Barbell Bent-Over Row',
    aliases: ['هالتر خم', 'زیربغل هالتر', 'رو هالتر', 'barbell row', 'bent over row'],
    muscleGroup: 'back',
    primaryMuscles: ['پشت میانی', 'زیربغل'],
    secondaryMuscles: ['جلو بازو', 'فیله کمر', 'همسترینگ'],
    equipment: 'barbell',
    difficulty: 'متوسط',
    animType: 'row',
    bodyView: 'back',
    highlightIds: ['back'],
    breathing: 'هنگام کشیدن هالتر به سمت شکم بازدم و هنگام پایین آوردن دم.',
    steps: [
      'زانوها را کمی خم کنید و بالا‌تنه را با کمر کاملاً صاف حدود ۴۵ درجه خم کنید.',
      'میله را نزدیک بدن نگه دارید و آرنج‌ها را به سمت عقب و بالا بکشید.',
      'هالتر را تا ناحیه ناف یا پایین قفسه سینه بالا بیاورید و کتف‌ها را منقبض کنید.',
      'با کنترل به سمت پایین برگردانید بدون اینکه کمر قوز کند.'
    ],
    mistakes: [
      'قوز کردن کمر و گرد شدن ستون فقرات.',
      'بلند کردن بیش‌ازحد بالاتنه و کمک گرفتن از ضربه زانوها.'
    ]
  },
  {
    id: 'pullup',
    nameFa: 'بارفیکس دست‌باز',
    nameEn: 'Pull-Up',
    aliases: ['بارفیکس', 'پول آپ', 'pull up', 'pullup', 'pull-up'],
    muscleGroup: 'back',
    primaryMuscles: ['زیربغل', 'پشت بالایی'],
    secondaryMuscles: ['جلو بازو', 'ساعد', 'شکم'],
    equipment: 'bodyweight',
    difficulty: 'حرفه‌ای',
    animType: 'pulldown',
    bodyView: 'back',
    highlightIds: ['back', 'arms'],
    breathing: 'هنگام بالا کشیدن بدن بازدم و هنگام پایین آمدن دم.',
    steps: [
      'میله را کمی بازتر از عرض شانه بگیرید و کاملاً آویزان شوید.',
      'ابتدا کتف‌ها را به پایین و عقب بکشید، سپس سینه را به سمت میله بالا ببرید.',
      'وقتی چانه از میله عبور کرد، لحظه‌ای مکث کنید.',
      'به آرامی و بدون رها کردن بدن به وضعیت اولیه برگردید.'
    ],
    mistakes: [
      'ضربه زدن با پاها (تاب خوردن) برای بالا رفتن.',
      'انجام حرکت در دامنه ناقص.'
    ]
  },
  {
    id: 'db_row',
    nameFa: 'زیربغل دمبل تک‌خم',
    nameEn: 'Single-Arm Dumbbell Row',
    aliases: ['دمبل تک خم', 'زیربغل دمبل', 'dumbbell row', 'db row'],
    muscleGroup: 'back',
    primaryMuscles: ['زیربغل', 'پشت میانی'],
    secondaryMuscles: ['جلو بازو', 'پشت سرشانه'],
    equipment: 'dumbbell',
    difficulty: 'مبتدی',
    animType: 'row',
    bodyView: 'back',
    highlightIds: ['back'],
    breathing: 'موقع بالا کشیدن دمبل بازدم و موقع پایین آوردن دم.',
    steps: [
      'یک زانو و کف دست مخالف را روی نیمکت قرار دهید تا کمر صاف بماند.',
      'دمبل را به سمت پهلو و لگن بکشید، نه مستقیم به سمت شانه.',
      'در بالای حرکت یک ثانیه عضله زیربغل را منقبض کنید.',
      'به آرامی دمبل را پایین بیاورید تا کشش کامل حس شود.'
    ],
    mistakes: [
      'چرخاندن زیاد تنه هنگام بالا کشیدن دمبل.',
      'کشیدن وزنه صرفاً با قدرت بازو به جای آرنج و زیربغل.'
    ]
  },
  {
    id: 'squat',
    nameFa: 'اسکوات هالتر',
    nameEn: 'Barbell Back Squat',
    aliases: ['اسکوات', 'اسکوات هالتر', 'اسکات', 'squat', 'barbell squat'],
    muscleGroup: 'legs',
    primaryMuscles: ['چهارسر ران', 'باسن (سرینی)'],
    secondaryMuscles: ['همسترینگ', 'مرکز بدن (Core)', 'فیله کمر'],
    equipment: 'barbell',
    difficulty: 'متوسط',
    animType: 'squat',
    bodyView: 'front',
    highlightIds: ['legs'],
    breathing: 'قبل از نشستن دم عمیق بگیرید، شکم را سفت کنید و هنگام بالا آمدن بازدم کنید.',
    steps: [
      'پاها را به اندازه عرض شانه یا کمی بیشتر باز کنید و پنجه پا کمی رو به بیرون باشد.',
      'هالتر را روی عضلات ذوزنقه پشت قرار دهید و سینه را بالا نگه دارید.',
      'لگن را به عقب و پایین ببرید تا حداقل ران‌ها موازی زمین شوند.',
      'با فشار از کل کف پا (به‌ویژه پاشنه و میانه پا) به بالا برگردید.'
    ],
    mistakes: [
      'جمع شدن زانوها به سمت داخل هنگام بالا آمدن.',
      'بلند شدن پاشنه پا از روی زمین یا قوز کردن کمر.'
    ]
  },
  {
    id: 'rdl',
    nameFa: 'ددلیفت رومانیایی',
    nameEn: 'Romanian Deadlift (RDL)',
    aliases: ['ددلیفت', 'ددلیفت رومانیایی', 'پشت پا هالتر', 'deadlift', 'rdl'],
    muscleGroup: 'legs',
    primaryMuscles: ['همسترینگ (پشت پا)', 'باسن'],
    secondaryMuscles: ['فیله کمر', 'ساعد'],
    equipment: 'barbell',
    difficulty: 'متوسط',
    animType: 'deadlift',
    bodyView: 'back',
    highlightIds: ['legs', 'back'],
    breathing: 'هنگام پایین بردن وزنه دم و هنگام برگشت به حالت ایستاده بازدم.',
    steps: [
      'پاها را به اندازه عرض لگن باز کنید و زانوها را کمی خم ثابت نگه دارید.',
      'لگن را به سمت عقب هل دهید و هالتر را نزدیک به ران‌ها و ساق پا پایین ببرید.',
      'تا جایی پایین بروید که کشش عمیقی در پشت پا حس شود بدون اینکه کمر گرد شود.',
      'با انقباض باسن، لگن را به جلو بیاورید و صاف بایستید.'
    ],
    mistakes: [
      'خم کردن بیش‌ازحد زانوها (تبدیل به اسکوات).',
      'فاصله گرفتن هالتر از بدن که به کمر فشار زیادی می‌آورد.'
    ]
  },
  {
    id: 'lunges',
    nameFa: 'لانچ دمبل (جلو پا قدم)',
    nameEn: 'Dumbbell Lunges',
    aliases: ['لانچ', 'لانگز', 'لانج دمبل', 'lunge', 'lunges'],
    muscleGroup: 'legs',
    primaryMuscles: ['چهارسر ران', 'باسن'],
    secondaryMuscles: ['همسترینگ', 'تعادل مرکزی'],
    equipment: 'dumbbell',
    difficulty: 'مبتدی',
    animType: 'squat',
    bodyView: 'front',
    highlightIds: ['legs'],
    breathing: 'هنگام پایین رفتن دم و هنگام بازگشت به بالا بازدم.',
    steps: [
      'دمبل‌ها را در کنار بدن نگه دارید و یک قدم بلند به جلو بردارید.',
      'بدن را عمودی پایین ببرید تا هر دو زانو زاویه حدود ۹۰ درجه بگیرند.',
      'زانوی عقب را نزدیک زمین نگه دارید اما به آن نکوبید.',
      'با فشار پاشنه پای جلو به حالت ایستاده برگردید و پا را عوض کنید.'
    ],
    mistakes: [
      'برخورد شدید زانوی عقب با زمین.',
      'انحراف زانوی جلو به سمت داخل.'
    ]
  },
  {
    id: 'leg_press',
    nameFa: 'پرس پا دستگاه',
    nameEn: 'Leg Press',
    aliases: ['پرس پا', 'لگ پرس', 'leg press'],
    muscleGroup: 'legs',
    primaryMuscles: ['چهارسر ران', 'باسن'],
    secondaryMuscles: ['همسترینگ'],
    equipment: 'machine',
    difficulty: 'مبتدی',
    animType: 'squat',
    bodyView: 'front',
    highlightIds: ['legs'],
    breathing: 'موقع پایین آمدن صفحه دستگاه دم و موقع هل دادن بازدم.',
    steps: [
      'کمر و باسن را کاملاً به تکیه‌گاه دستگاه بچسبانید.',
      'پاها را به اندازه عرض شانه روی صفحه دستگاه قرار دهید.',
      'صفحه را با کنترل تا زاویه ۹۰ درجه زانو پایین بیاورید.',
      'با فشار پاها صفحه را بالا ببرید اما زانوها را در انتها قفل نکنید.'
    ],
    mistakes: [
      'قفل کردن کامل زانوها در بالاترین نقطه (بسیار خطرناک).',
      'جدا شدن باسن از صندلی در انتهای حرکت.'
    ]
  },
  {
    id: 'ohp',
    nameFa: 'پرس سرشانه هالتر/دمبل',
    nameEn: 'Overhead Press',
    aliases: ['پرس سرشانه', 'سرشانه دمبل', 'سرشانه هالتر', 'overhead press', 'shoulder press', 'ohp'],
    muscleGroup: 'shoulders',
    primaryMuscles: ['سرشانه جلویی و میانی'],
    secondaryMuscles: ['پشت بازو', 'عضلات مرکزی'],
    equipment: 'dumbbell',
    difficulty: 'متوسط',
    animType: 'ohp',
    bodyView: 'front',
    highlightIds: ['shoulders'],
    breathing: 'هنگام پرس کردن به بالای سر بازدم و هنگام پایین آوردن دم.',
    steps: [
      'شکم و باسن را منقبض کنید تا کمر گود نشود.',
      'دمبل‌ها یا هالتر را در راستای سرشانه نگه دارید.',
      'وزنه را مستقیم به سمت بالای سر پرس کنید.',
      'با کنترل کامل به وضعیت اولیه در سطح شانه برگردانید.'
    ],
    mistakes: [
      'ایجاد قوس بیش‌ازحد در کمر به جای انقباض شکم.',
      'ضربه زدن با زانوها در پرس ایستاده.'
    ]
  },
  {
    id: 'lateral_raise',
    nameFa: 'نشر از جانب دمبل',
    nameEn: 'Dumbbell Lateral Raise',
    aliases: ['نشر از جانب', 'نشر جانب', 'lateral raise', 'side raise'],
    muscleGroup: 'shoulders',
    primaryMuscles: ['سرشانه میانی (جانبی)'],
    secondaryMuscles: ['ذوزنقه'],
    equipment: 'dumbbell',
    difficulty: 'مبتدی',
    animType: 'fly',
    bodyView: 'front',
    highlightIds: ['shoulders'],
    breathing: 'هنگام بالا بردن دمبل‌ها بازدم و هنگام پایین آوردن دم.',
    steps: [
      'صاف بایستید و دمبل‌ها را در کنار ران‌ها نگه دارید.',
      'با خمیدگی بسیار جزئی در آرنج، دست‌ها را تا هم‌سطح شانه به طرفین بالا ببرید.',
      'بالای حرکت یک لحظه مکث کنید تا سرشانه میانی کاملاً درگیر شود.',
      'با کنترل آهسته دمبل‌ها را پایین بیاورید.'
    ],
    mistakes: [
      'بالا انداختن شانه‌ها به سمت گوش‌ها.',
      'استفاده از وزنه‌های سنگین و تاب دادن بالاتنه.'
    ]
  },
  {
    id: 'bicep_curl',
    nameFa: 'جلو بازو دمبل ایستاده',
    nameEn: 'Dumbbell Bicep Curl',
    aliases: ['جلو بازو', 'جلو بازو دمبل', 'جلوبازو', 'bicep curl', 'curl'],
    muscleGroup: 'arms',
    primaryMuscles: ['جلو بازو (دوسر بازویی)'],
    secondaryMuscles: ['ساعد'],
    equipment: 'dumbbell',
    difficulty: 'مبتدی',
    animType: 'curl',
    bodyView: 'front',
    highlightIds: ['arms'],
    breathing: 'هنگام بالا آوردن دمبل بازدم و هنگام پایین بردن دم.',
    steps: [
      'آرنج‌ها را نزدیک به پهلوها ثابت نگه دارید.',
      'کف دست‌ها رو به جلو باشد و دمبل‌ها را با کنترل به سمت شانه بالا بیاورید.',
      'در نقطه اوج ۱ ثانیه عضله جلو بازو را منقبض کنید.',
      'به آرامی دمبل‌ها را تا باز شدن تقریباً کامل آرنج پایین ببرید.'
    ],
    mistakes: [
      'حرکت دادن آرنج‌ها به جلو و عقب یا کمک گرفتن از کمر.',
      'رها کردن سریع وزنه هنگام پایین آمدن.'
    ]
  },
  {
    id: 'tricep_pushdown',
    nameFa: 'پشت بازو سیم‌کش',
    nameEn: 'Tricep Cable Pushdown',
    aliases: ['پشت بازو', 'پشت بازو سیم کش', 'پشت بازو طناب', 'tricep pushdown', 'pushdown'],
    muscleGroup: 'arms',
    primaryMuscles: ['پشت بازو (سه‌سر بازویی)'],
    secondaryMuscles: ['ساعد'],
    equipment: 'machine',
    difficulty: 'مبتدی',
    animType: 'curl',
    bodyView: 'back',
    highlightIds: ['arms'],
    breathing: 'هنگام فشار به پایین بازدم و هنگام برگشت دم.',
    steps: [
      'رو به دستگاه سیم‌کش بایستید و کمی از لگن به جلو متمایل شوید.',
      'آرنج‌ها را کاملاً به پهلو بچسبانید و ثابت نگه دارید.',
      'دستگیره را تا صاف شدن کامل آرنج‌ها به پایین فشار دهید.',
      'با کنترل تا زاویه ۹۰ درجه آرنج به بالا برگردید.'
    ],
    mistakes: [
      'جدا کردن آرنج از بدن و تبدیل حرکت به پرس.',
      'تاب دادن تنه روی دستگیره.'
    ]
  },
  {
    id: 'plank',
    nameFa: 'پلانک (ثابت)',
    nameEn: 'Forearm Plank',
    aliases: ['پلانک', 'plank'],
    muscleGroup: 'core',
    primaryMuscles: ['شکم عمقی', 'عضلات مرکزی'],
    secondaryMuscles: ['سرشانه', 'باسن', 'کمر'],
    equipment: 'bodyweight',
    difficulty: 'مبتدی',
    animType: 'plank',
    bodyView: 'front',
    highlightIds: ['core'],
    breathing: 'تنفس منظم، آرام و عمیق در تمام مدت نگه‌داشتن حرکت.',
    steps: [
      'ساعدها را روی زمین بگذارید به‌طوری که آرنج دقیقاً زیر شانه باشد.',
      'بدن را در یک خط مستقیم از سر تا پاشنه پا نگه دارید.',
      'عضلات شکم و باسن را کاملاً منقبض کنید.',
      'نگاهتان به زمین باشد تا گردن در راستای ستون فقرات بماند.'
    ],
    mistakes: [
      'افتادن لگن به سمت پایین (فشار به گودی کمر).',
      'حبس کردن نفس.'
    ]
  },
  {
    id: 'crunch',
    nameFa: 'کرانچ شکم',
    nameEn: 'Abdominal Crunch',
    aliases: ['کرانچ', 'دراز نشست', 'شکم', 'crunch', 'abs'],
    muscleGroup: 'core',
    primaryMuscles: ['عضله راست شکمی'],
    secondaryMuscles: ['عضلات مورب شکم'],
    equipment: 'bodyweight',
    difficulty: 'مبتدی',
    animType: 'crunch',
    bodyView: 'front',
    highlightIds: ['core'],
    breathing: 'هنگام بالا آمدن و انقباض شکم بازدم و هنگام برگشت دم.',
    steps: [
      'به پشت دراز بکشید و زانوها را خم کنید.',
      'دست‌ها را کنار گوش‌ها یا ضربدری روی سینه بگذارید.',
      'با منقبض کردن عضلات شکم، فقط سر و کتف‌ها را از زمین بلند کنید.',
      'کمر را روی زمین نگه دارید و به آرامی پایین بیایید.'
    ],
    mistakes: [
      'کشیدن گردن با دست‌ها به سمت جلو.',
      'بلند کردن سریع کل تنه با ضربه.'
    ]
  }
];

export function findExerciseById(id) {
  return EXERCISES.find((e) => e.id === id) || null;
}

export function matchExerciseByName(rawName) {
  if (!rawName) return null;
  const clean = rawName
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Exact match
  for (const ex of EXERCISES) {
    if (
      ex.nameFa.toLowerCase().replace(/\u200c/g, ' ') === clean ||
      ex.nameEn.toLowerCase() === clean ||
      ex.aliases.some((a) => a.toLowerCase().replace(/[\u200c\-_]/g, ' ') === clean)
    ) {
      return ex;
    }
  }
  // Substring match
  for (const ex of EXERCISES) {
    const names = [ex.nameFa, ex.nameEn, ...ex.aliases];
    if (
      names.some((n) => {
        const nc = n.toLowerCase().replace(/[\u200c\-_]/g, ' ').trim();
        return clean.includes(nc) || (nc.length > 3 && nc.includes(clean));
      })
    ) {
      return ex;
    }
  }
  return null;
}
