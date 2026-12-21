// بانک اطلاعاتی جامع حرکات استاندارد باشگاهی (69 حرکت با تصاویر واقعی شروع و اوج حرکت)
export const MUSCLE_GROUPS = {
  chest: { label: 'سینه', color: '#ff6b6b' },
  back: { label: 'پشت و زیربغل', color: '#38bdf8' },
  legs: { label: 'پا و باسن', color: '#c6ff4a' },
  shoulders: { label: 'سرشانه', color: '#f59e0b' },
  arms: { label: 'بازو', color: '#a78bfa' },
  core: { label: 'شکم و مرکزی', color: '#34d399' },
  cardio: { label: 'هوازی و HIIT', color: '#f43f5e' }
};

export const EQUIPMENT_LABELS = {
  barbell: 'هالتر',
  dumbbell: 'دمبل',
  machine: 'دستگاه / سیم‌کش',
  bodyweight: 'وزن بدن'
};

export const EXERCISES = [
  {
    "id": "bench_press",
    "nameFa": "پرس سینه هالتر",
    "nameEn": "Barbell Bench Press",
    "aliases": [
      "پرس سینه",
      "بنچ پرس",
      "bench press",
      "flat barbell bench"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "عضله سینه بزرگ"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی",
      "پشت بازو"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "bench_press",
    "bodyView": "front",
    "highlightIds": [
      "chest"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Bench_Press_-_Medium_Grip/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Bench_Press_-_Medium_Grip/1.jpg"
    ],
    "breathing": "هنگام پایین آوردن هالتر دم و هنگام پرس به بالا بازدم.",
    "steps": [
      "روی نیمکت صاف دراز بکشید و کف پاها را محکم روی زمین بگذارید.",
      "کتف‌ها را به هم نزدیک کنید و قوس طبیعی کمر را حفظ نمایید.",
      "هالتر را با کنترل تا وسط سینه پایین بیاورید و سپس به بالا پرس کنید."
    ],
    "mistakes": [
      "باز کردن بیش‌ازحد آرنج‌ها (۹۰ درجه).",
      "ضربه زدن میله به سینه یا بلند شدن باسن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0025-EIeI8Vf.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0025-EIeI8Vf.jpg"
  },
  {
    "id": "incline_db_press",
    "nameFa": "پرس بالاسینه دمبل",
    "nameEn": "Incline Dumbbell Press",
    "aliases": [
      "بالاسینه دمبل",
      "incline dumbbell press",
      "incline db press"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "بخش بالایی سینه"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی",
      "پشت بازو"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "incline_press",
    "bodyView": "front",
    "highlightIds": [
      "chest",
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Incline_Dumbbell_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Incline_Dumbbell_Press/1.jpg"
    ],
    "breathing": "هنگام پایین آوردن دمبل‌ها دم و هنگام بالا بردن بازدم.",
    "steps": [
      "زاویه نیمکت را روی ۳۰ تا ۴۵ درجه تنظیم کنید.",
      "آرنج‌ها را با زاویه حدود ۴۵ درجه به پایین بیاورید تا کشش در بالاسینه حس شود.",
      "دمبل‌ها را بدون کوبیدن به هم در بالا پرس کنید."
    ],
    "mistakes": [
      "تنظیم شیب نیمکت خیلی تند (فشار بیش‌ازحد روی سرشانه).",
      "انجام حرکت سریع و بدون کنترل."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0314-ns0SIbU.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0314-ns0SIbU.jpg"
  },
  {
    "id": "incline_bb_press",
    "nameFa": "پرس بالاسینه هالتر",
    "nameEn": "Incline Barbell Press",
    "aliases": [
      "بالاسینه هالتر",
      "incline barbell press",
      "incline bench"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "بخش بالایی سینه"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی",
      "پشت بازو"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "incline_bb_press",
    "bodyView": "front",
    "highlightIds": [
      "chest",
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Incline_Bench_Press_-_Medium_Grip/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Incline_Bench_Press_-_Medium_Grip/1.jpg"
    ],
    "breathing": "پایین آوردن هالتر با دم و پرس کردن با بازدم.",
    "steps": [
      "نیمکت را ۳۰ تا ۴۵ درجه تنظیم کنید و کتف‌ها را قفل نمایید.",
      "هالتر را با کنترل به سمت بالای قفسه سینه پایین بیاورید.",
      "بدون قفل کامل آرنج به بالا پرس کنید."
    ],
    "mistakes": [
      "جدا شدن شانه از پشتی نیمکت.",
      "ضربه زدن میله به قفسه سینه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0047-3TZduzM.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0047-3TZduzM.jpg"
  },
  {
    "id": "decline_bb_press",
    "nameFa": "پرس زیرسینه هالتر",
    "nameEn": "Decline Barbell Press",
    "aliases": [
      "زیرسینه هالتر",
      "زیر سینه",
      "decline bench press"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "بخش پایینی سینه"
    ],
    "secondaryMuscles": [
      "پشت بازو",
      "سرشانه جلویی"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "decline_press",
    "bodyView": "front",
    "highlightIds": [
      "chest"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Decline_Barbell_Bench_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Decline_Barbell_Bench_Press/1.jpg"
    ],
    "breathing": "هنگام پایین آوردن دم و هنگام پرس بازدم.",
    "steps": [
      "پاها را زیر بالشتک نیمکت شیب‌منفی ثابت کنید.",
      "هالتر را با کنترل به بخش پایین سینه پایین بیاورید.",
      "مستقیم به سمت بالا پرس کنید."
    ],
    "mistakes": [
      "استفاده از وزنه خیلی سنگین بدون مراقب.",
      "قفل شدید آرنج‌ها."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0033-GrO65fd.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0033-GrO65fd.jpg"
  },
  {
    "id": "flat_db_press",
    "nameFa": "پرس سینه دمبل",
    "nameEn": "Flat Dumbbell Press",
    "aliases": [
      "پرس سینه دمبل",
      "dumbbell bench press",
      "flat db press"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "عضله سینه بزرگ"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی",
      "پشت بازو"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "flat_db_press",
    "bodyView": "front",
    "highlightIds": [
      "chest"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Bench_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Bench_Press/1.jpg"
    ],
    "breathing": "پایین آوردن دمبل با دم و فشار به بالا با بازدم.",
    "steps": [
      "روی نیمکت صاف دراز بکشید و دمبل‌ها را کنار سینه نگه دارید.",
      "با دامنه حرکتی کامل دمبل‌ها را پایین بیاورید.",
      "با کنترل به بالا پرس کنید."
    ],
    "mistakes": [
      "افتادن بیش‌ازحد مچ دست‌ها به عقب.",
      "کوبیدن دمبل‌ها در بالای حرکت."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0289-SpYC0Kp.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0289-SpYC0Kp.jpg"
  },
  {
    "id": "db_fly",
    "nameFa": "قفسه سینه دمبل",
    "nameEn": "Dumbbell Flyes",
    "aliases": [
      "قفسه دمبل",
      "فلای دمبل",
      "dumbbell fly",
      "flyes"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "سینه (بخش داخلی و کشش)"
    ],
    "secondaryMuscles": "[سرشانه جلویی]",
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "fly",
    "bodyView": "front",
    "highlightIds": [
      "chest"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Flyes/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Flyes/1.jpg"
    ],
    "breathing": "باز کردن دست‌ها با دم و جمع کردن با بازدم.",
    "steps": [
      "آرنج‌ها را کمی خم ثابت نگه دارید.",
      "دمبل‌ها را با قوس نرم تا هم‌سطح سینه باز کنید.",
      "با انقباض سینه دست‌ها را بالا جمع کنید."
    ],
    "mistakes": [
      "پایین آوردن بیش‌ازحد دست‌ها و آسیب شانه.",
      "تبدیل حرکت به پرس سینه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0308-yz9nUhF.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0308-yz9nUhF.jpg"
  },
  {
    "id": "cable_crossover",
    "nameFa": "قفسه سینه سیم‌کش (کراس‌اور)",
    "nameEn": "Cable Crossover",
    "aliases": [
      "کراس اور",
      "فلای سیم کش",
      "cable crossover",
      "cable fly"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "سینه (میانی و داخلی)"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "cable_crossover",
    "bodyView": "front",
    "highlightIds": [
      "chest"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crossover/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crossover/1.jpg"
    ],
    "breathing": "باز کردن دست‌ها دم و جمع کردن مقابل سینه بازدم.",
    "steps": [
      "یک پا را جلوتر بگذارید و بالاتنه را کمی متمایل کنید.",
      "آرنج‌ها را کمی خم نگه دارید.",
      "دستگیره‌ها را جلوی سینه به هم نزدیک و ۱ ثانیه مکث کنید."
    ],
    "mistakes": [
      "تاب دادن کمر برای کشیدن وزنه سنگین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0227-Pr9Rhf4.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0227-Pr9Rhf4.jpg"
  },
  {
    "id": "pec_deck",
    "nameFa": "فلای دستگاه (پک‌دک)",
    "nameEn": "Pec Deck Machine Fly",
    "aliases": [
      "پک دک",
      "قفسه دستگاه",
      "butterfly",
      "pec deck"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "عضله سینه"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "pec_deck",
    "bodyView": "front",
    "highlightIds": [
      "chest"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Butterfly/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Butterfly/1.jpg"
    ],
    "breathing": "باز شدن دسته‌ها دم و نزدیک شدن بازدم.",
    "steps": [
      "ارتفاع صندلی را طوری تنظیم کنید که دسته‌ها هم‌سطح وسط سینه باشند.",
      "دست‌ها را با کنترل جلوی سینه جمع کنید.",
      "در برگشت اجازه کشش کنترل‌شده بدهید."
    ],
    "mistakes": [
      "بالا انداختن شانه‌ها هنگام انقباض."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0596-v3xmPAR.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0596-v3xmPAR.jpg"
  },
  {
    "id": "pushup",
    "nameFa": "شنا سوئدی",
    "nameEn": "Push-Up",
    "aliases": [
      "شنا",
      "پوش آپ",
      "push up",
      "pushup"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "سینه",
      "پشت بازو"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "pushup",
    "bodyView": "front",
    "highlightIds": [
      "chest",
      "arms",
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pushups/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pushups/1.jpg"
    ],
    "breathing": "پایین رفتن دم و هل دادن زمین به بالا بازدم.",
    "steps": [
      "بدن را در یک خط مستقیم از سر تا پاشنه نگه دارید.",
      "آرنج‌ها حدود ۴۵ درجه باز شوند و سینه تا نزدیک زمین برود.",
      "با قدرت زمین را هل دهید."
    ],
    "mistakes": [
      "افتادن کمر یا بالا بردن زیاد باسن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0662-I4hDWkc.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0662-I4hDWkc.jpg"
  },
  {
    "id": "chest_dips",
    "nameFa": "پارالل سینه (دیپ)",
    "nameEn": "Chest Dips",
    "aliases": [
      "پارالل",
      "دیپ سینه",
      "dips"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "بخش پایینی سینه",
      "پشت بازو"
    ],
    "secondaryMuscles": [
      "سرشانه جلویی"
    ],
    "equipment": "bodyweight",
    "difficulty": "متوسط",
    "animType": "dips",
    "bodyView": "front",
    "highlightIds": [
      "chest",
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dips_-_Chest_Version/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dips_-_Chest_Version/1.jpg"
    ],
    "breathing": "پایین آمدن دم و بالا آمدن بازدم.",
    "steps": [
      "بالاتنه را کمی به جلو متمایل کنید تا فشار بیشتر روی سینه باشد.",
      "با کنترل تا زاویه ۹۰ درجه آرنج پایین بیایید.",
      "با انقباض سینه و پشت بازو بالا بروید."
    ],
    "mistakes": [
      "پایین رفتن بیش‌ازحد و فشار روی مفصل شانه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0251-9WTm7dq.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0251-9WTm7dq.jpg"
  },
  {
    "id": "lat_pulldown",
    "nameFa": "زیربغل سیم‌کش دست‌باز",
    "nameEn": "Wide-Grip Lat Pulldown",
    "aliases": [
      "زیربغل سیم کش",
      "لت پولدان",
      "lat pulldown"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "زیربغل (لت)"
    ],
    "secondaryMuscles": [
      "جلو بازو",
      "پشت سرشانه"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "pulldown",
    "bodyView": "back",
    "highlightIds": [
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Wide-Grip_Lat_Pulldown/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Wide-Grip_Lat_Pulldown/1.jpg"
    ],
    "breathing": "کشیدن میله پایین بازدم و بازگشت دم.",
    "steps": [
      "میله را بازتر از عرض شانه بگیرید و سینه را بالا نگه دارید.",
      "کتف‌ها را پایین بکشید و میله را تا بالای سینه بیاورید.",
      "با کنترل کامل به بالا برگردانید."
    ],
    "mistakes": [
      "کشیدن میله به پشت گردن.",
      "تاب خوردن شدید به عقب."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2330-LEprlgG.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/2330-LEprlgG.jpg"
  },
  {
    "id": "close_lat_pulldown",
    "nameFa": "زیربغل سیم‌کش دست‌جمع",
    "nameEn": "Close-Grip Lat Pulldown",
    "aliases": [
      "زیربغل دست جمع",
      "لت دست جمع",
      "close grip pulldown"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "زیربغل (بخش پایینی)"
    ],
    "secondaryMuscles": [
      "جلو بازو"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "close_lat_pulldown",
    "bodyView": "back",
    "highlightIds": [
      "back",
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Close-Grip_Front_Lat_Pulldown/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Close-Grip_Front_Lat_Pulldown/1.jpg"
    ],
    "breathing": "کشیدن به پایین بازدم و برگشت دم.",
    "steps": [
      "دستگیره V شکل را بگیرید و بالاتنه را ثابت نگه دارید.",
      "آرنج‌ها را نزدیک پهلو به سمت پایین بکشید.",
      "در پایین ۱ ثانیه مکث کنید."
    ],
    "mistakes": [
      "قوز کردن شانه یا استفاده از ضربه کمر."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2616-4c9BhzB.gif",
    "thumbUrl": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Close-Grip_Front_Lat_Pulldown/0.jpg"
  },
  {
    "id": "barbell_row",
    "nameFa": "زیربغل هالتر خم",
    "nameEn": "Bent-Over Barbell Row",
    "aliases": [
      "هالتر خم",
      "زیربغل هالتر",
      "barbell row"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "پشت میانی",
      "زیربغل"
    ],
    "secondaryMuscles": [
      "جلو بازو",
      "فیله کمر"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "barbell_row",
    "bodyView": "back",
    "highlightIds": [
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Barbell_Row/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Barbell_Row/1.jpg"
    ],
    "breathing": "کشیدن به سمت شکم بازدم و پایین آوردن دم.",
    "steps": [
      "کمر کاملاً صاف و بالاتنه حدود ۴۵ درجه خم باشد.",
      "هالتر را نزدیک بدن به سمت ناف بکشید.",
      "کتف‌ها را منقبض کرده و با کنترل پایین بیاورید."
    ],
    "mistakes": [
      "قوز کردن کمر و گرد شدن ستون فقرات."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0027-eZyBC3j.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0027-eZyBC3j.jpg"
  },
  {
    "id": "db_row",
    "nameFa": "زیربغل دمبل تک‌خم",
    "nameEn": "Single-Arm Dumbbell Row",
    "aliases": [
      "دمبل تک خم",
      "زیربغل دمبل",
      "dumbbell row",
      "db row"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "زیربغل",
      "پشت میانی"
    ],
    "secondaryMuscles": [
      "جلو بازو"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "db_row",
    "bodyView": "back",
    "highlightIds": [
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/One-Arm_Dumbbell_Row/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/One-Arm_Dumbbell_Row/1.jpg"
    ],
    "breathing": "بالا کشیدن دمبل بازدم و پایین آوردن دم.",
    "steps": [
      "یک دست و زانو روی نیمکت باشد تا کمر کاملاً صاف بماند.",
      "آرنج را به سمت لگن عقب بکشید.",
      "با کنترل به پایین برگردانید."
    ],
    "mistakes": [
      "چرخاندن زیاد تنه هنگام بالا کشیدن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0293-BJ0Hz5L.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0293-BJ0Hz5L.jpg"
  },
  {
    "id": "seated_cable_row",
    "nameFa": "زیربغل قایقی (سیم‌کش نشسته)",
    "nameEn": "Seated Cable Row",
    "aliases": [
      "قایقی",
      "سیم کش نشسته",
      "seated row",
      "cable row"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "پشت میانی",
      "زیربغل"
    ],
    "secondaryMuscles": [
      "جلو بازو",
      "پشت سرشانه"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "seated_row",
    "bodyView": "back",
    "highlightIds": [
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Cable_Rows/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Cable_Rows/1.jpg"
    ],
    "breathing": "کشیدن دستگیره به سمت شکم بازدم و برگشت دم.",
    "steps": [
      "کمر را صاف و سینه را بالا نگه دارید.",
      "آرنج‌ها را نزدیک بدن عقب بکشید و کتف‌ها را به هم فشار دهید.",
      "با کشش کنترل‌شده به جلو برگردید."
    ],
    "mistakes": [
      "خم و راست کردن بیش‌ازحد کمر به عقب و جلو."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0861-fUBheHs.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0861-fUBheHs.jpg"
  },
  {
    "id": "t_bar_row",
    "nameFa": "زیربغل تی‌بار (T-Bar)",
    "nameEn": "T-Bar Row",
    "aliases": [
      "تی بار",
      "t-bar row",
      "t bar row"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "ضخامت پشت",
      "زیربغل"
    ],
    "secondaryMuscles": [
      "جلو بازو",
      "فیله کمر"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "t_bar_row",
    "bodyView": "back",
    "highlightIds": [
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/T-Bar_Row_with_Handle/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/T-Bar_Row_with_Handle/1.jpg"
    ],
    "breathing": "کشیدن وزنه بالا بازدم و پایین آوردن دم.",
    "steps": [
      "پاها را ثابت و کمر را صاف نگه دارید.",
      "وزنه را با قدرت پشت و عقب کشیدن آرنج بالا بیاورید.",
      "در اوج انقباض مکث کوتاه کنید."
    ],
    "mistakes": [
      "گرد شدن کمر در انتهای ست."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0606-aaXr7ld.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0606-aaXr7ld.jpg"
  },
  {
    "id": "pullup",
    "nameFa": "بارفیکس دست‌باز",
    "nameEn": "Pull-Up",
    "aliases": [
      "بارفیکس",
      "پول آپ",
      "pullup",
      "pull up"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "زیربغل",
      "پشت بالایی"
    ],
    "secondaryMuscles": [
      "جلو بازو",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "حرفه‌ای",
    "animType": "pullup",
    "bodyView": "back",
    "highlightIds": [
      "back",
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pullups/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pullups/1.jpg"
    ],
    "breathing": "بالا کشیدن بدن بازدم و پایین آمدن دم.",
    "steps": [
      "ابتدا کتف‌ها را پایین بکشید، سپس سینه را به سمت میله بالا ببرید.",
      "تا عبور چانه از میله ادامه دهید.",
      "با کنترل کامل پایین بیایید."
    ],
    "mistakes": [
      "تاب خوردن با پاها.",
      "دامنه حرکتی ناقص."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0652-lBDjFxJ.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0652-lBDjFxJ.jpg"
  },
  {
    "id": "straight_arm_pulldown",
    "nameFa": "زیربغل پول‌اور سیم‌کش (دست‌صاف)",
    "nameEn": "Straight-Arm Pulldown",
    "aliases": [
      "پول اور سیم کش",
      "زیربغل دست صاف",
      "straight arm pulldown"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "زیربغل (ایزوله)"
    ],
    "secondaryMuscles": [
      "پشت بازو",
      "شکم"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "straight_arm_pd",
    "bodyView": "back",
    "highlightIds": [
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Straight-Arm_Pulldown/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Straight-Arm_Pulldown/1.jpg"
    ],
    "breathing": "کشیدن به پایین بازدم و بالا رفتن دم.",
    "steps": [
      "آرنج‌ها را تقریباً صاف با خمیدگی جزئی ثابت نگه دارید.",
      "میله را به صورت قوسی تا جلوی ران پایین بکشید.",
      "در برگشت کشش کامل زیربغل را حس کنید."
    ],
    "mistakes": [
      "خم کردن زیاد آرنج و درگیر کردن پشت بازو."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0238-x69MAlq.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0238-x69MAlq.jpg"
  },
  {
    "id": "face_pull",
    "nameFa": "فیس‌پول سیم‌کش",
    "nameEn": "Face Pull",
    "aliases": [
      "فیس پول",
      "face pull",
      "rear delt cable"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "پشت سرشانه",
      "پشت بالایی"
    ],
    "secondaryMuscles": [
      "ذوزنقه"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "face_pull",
    "bodyView": "back",
    "highlightIds": [
      "shoulders",
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Face_Pull/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Face_Pull/1.jpg"
    ],
    "breathing": "کشیدن طناب سمت صورت بازدم و برگشت دم.",
    "steps": [
      "طناب را هم‌سطح پیشانی قرار دهید.",
      "آرنج‌ها را بالا و عقب بکشید و طناب را به طرفین صورت باز کنید.",
      "۱ ثانیه در پشت شانه مکث کنید."
    ],
    "mistakes": [
      "استفاده از وزنه‌های سنگین و افتادن کمر به عقب."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0202-yUdIGNs.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0202-yUdIGNs.jpg"
  },
  {
    "id": "squat",
    "nameFa": "اسکوات هالتر",
    "nameEn": "Barbell Back Squat",
    "aliases": [
      "اسکوات",
      "اسکات",
      "اسکوات هالتر",
      "barbell squat",
      "squat"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران",
      "باسن"
    ],
    "secondaryMuscles": [
      "همسترینگ",
      "مرکز بدن"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "squat",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Squat/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Squat/1.jpg"
    ],
    "breathing": "قبل از نشستن دم عمیق بگیرید و هنگام بالا آمدن بازدم.",
    "steps": [
      "پاها کمی بازتر از عرض شانه و پنجه‌ها کمی رو به بیرون.",
      "لگن را به عقب و پایین ببرید تا ران حداقل موازی زمین شود.",
      "با فشار کل کف پا به بالا برگردید."
    ],
    "mistakes": [
      "جمع شدن زانوها به داخل یا بلند شدن پاشنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0043-qXTaZnJ.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0043-qXTaZnJ.jpg"
  },
  {
    "id": "front_squat",
    "nameFa": "اسکوات از جلو هالتر",
    "nameEn": "Front Barbell Squat",
    "aliases": [
      "اسکوات جلو",
      "فرانت اسکوات",
      "front squat"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران"
    ],
    "secondaryMuscles": [
      "مرکز بدن",
      "باسن"
    ],
    "equipment": "barbell",
    "difficulty": "حرفه‌ای",
    "animType": "front_squat",
    "bodyView": "front",
    "highlightIds": [
      "legs",
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Front_Barbell_Squat/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Front_Barbell_Squat/1.jpg"
    ],
    "breathing": "دم در بالا، بازدم هنگام برخاستن.",
    "steps": [
      "هالتر را روی سرشانه جلویی نگه دارید و آرنج‌ها را بالا بیاورید.",
      "بالاتنه را تا حد ممکن عمودی نگه دارید و پایین بنشینید.",
      "با قدرت از زمین بلند شوید."
    ],
    "mistakes": [
      "افتادن آرنج‌ها و گرد شدن پشت."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0042-zG0zs85.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0042-zG0zs85.jpg"
  },
  {
    "id": "goblet_squat",
    "nameFa": "گابلت اسکوات دمبل",
    "nameEn": "Goblet Squat",
    "aliases": [
      "گابلت اسکوات",
      "اسکوات دمبل",
      "goblet squat"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران",
      "باسن"
    ],
    "secondaryMuscles": [
      "مرکز بدن"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "goblet_squat",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Goblet_Squat/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Goblet_Squat/1.jpg"
    ],
    "breathing": "پایین رفتن دم و بالا آمدن بازدم.",
    "steps": [
      "یک دمبل را عمودی نزدیک سینه نگه دارید.",
      "سینه بالا و زانوها هم‌راستا با پنجه‌ها پایین بنشینید.",
      "با کنترل برخیزید."
    ],
    "mistakes": [
      "قوز کردن کمر به جلو."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1760-yn8yg1r.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1760-yn8yg1r.jpg"
  },
  {
    "id": "leg_press",
    "nameFa": "پرس پا دستگاه",
    "nameEn": "Leg Press",
    "aliases": [
      "پرس پا",
      "لگ پرس",
      "leg press"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران",
      "باسن"
    ],
    "secondaryMuscles": [
      "همسترینگ"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "leg_press",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Leg_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Leg_Press/1.jpg"
    ],
    "breathing": "پایین آمدن صفحه دم و هل دادن بازدم.",
    "steps": [
      "کمر و باسن را کاملاً به تکیه‌گاه بچسبانید.",
      "صفحه را تا زاویه ۹۰ درجه زانو پایین بیاورید.",
      "بدون قفل کردن زانوها به بالا هل دهید."
    ],
    "mistakes": [
      "قفل کردن کامل زانوها یا جدا شدن باسن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1463-2Qh2J1e.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1463-2Qh2J1e.jpg"
  },
  {
    "id": "rdl",
    "nameFa": "ددلیفت رومانیایی",
    "nameEn": "Romanian Deadlift",
    "aliases": [
      "ددلیفت رومانیایی",
      "پشت پا هالتر",
      "rdl",
      "romanian deadlift"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "همسترینگ",
      "باسن"
    ],
    "secondaryMuscles": [
      "فیله کمر"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "rdl",
    "bodyView": "back",
    "highlightIds": [
      "legs",
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Romanian_Deadlift/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Romanian_Deadlift/1.jpg"
    ],
    "breathing": "پایین رفتن دم و بالا آمدن بازدم.",
    "steps": [
      "زانوها را کمی خم ثابت نگه دارید و لگن را عقب هل دهید.",
      "میله را نزدیک ران‌ها و ساق پایین ببرید تا کشش همسترینگ حس شود.",
      "با انقباض باسن صاف بایستید."
    ],
    "mistakes": [
      "قوز کردن کمر یا فاصله گرفتن هالتر از بدن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0085-wQ2c4XD.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0085-wQ2c4XD.jpg"
  },
  {
    "id": "deadlift",
    "nameFa": "ددلیفت کلاسیک هالتر",
    "nameEn": "Barbell Deadlift",
    "aliases": [
      "ددلیفت",
      "ددلیفت کلاسیک",
      "conventional deadlift",
      "deadlift"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "پشت پا",
      "باسن",
      "فیله کمر"
    ],
    "secondaryMuscles": [
      "پشت",
      "ساعد",
      "شکم"
    ],
    "equipment": "barbell",
    "difficulty": "حرفه‌ای",
    "animType": "deadlift",
    "bodyView": "back",
    "highlightIds": [
      "legs",
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Deadlift/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Deadlift/1.jpg"
    ],
    "breathing": "قبل از بلند کردن دم عمیق بگیرید و در بالا بازدم کنید.",
    "steps": [
      "میله دقیقاً روی میانه کف پا باشد و کمر کاملاً صاف شود.",
      "با فشار پاها به زمین و نزدیک نگه داشتن میله به بدن بلند شوید.",
      "با کنترل روی زمین برگردانید."
    ],
    "mistakes": [
      "کشیدن وزنه با کمر گرد."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0032-ila4NZS.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0032-ila4NZS.jpg"
  },
  {
    "id": "lunges",
    "nameFa": "لانچ دمبل (جلو پا قدم)",
    "nameEn": "Dumbbell Lunges",
    "aliases": [
      "لانچ",
      "لانگز",
      "لانج دمبل",
      "lunge",
      "lunges"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران",
      "باسن"
    ],
    "secondaryMuscles": [
      "همسترینگ"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "lunges",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Lunges/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Lunges/1.jpg"
    ],
    "breathing": "پایین رفتن دم و برگشت به بالا بازدم.",
    "steps": [
      "یک قدم بلند بردارید و بدن را عمودی پایین ببرید.",
      "هر دو زانو زاویه حدود ۹۰ درجه بگیرند.",
      "با فشار پاشنه پای جلو برگردید."
    ],
    "mistakes": [
      "برخورد شدید زانوی عقب به زمین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0336-RRWFUcw.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0336-RRWFUcw.jpg"
  },
  {
    "id": "leg_extension",
    "nameFa": "جلو پا دستگاه",
    "nameEn": "Leg Extension",
    "aliases": [
      "جلو پا",
      "اکستنشن پا",
      "leg extension"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران (ایزوله)"
    ],
    "secondaryMuscles": [
      "-"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "leg_extension",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Leg_Extensions/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Leg_Extensions/1.jpg"
    ],
    "breathing": "بالا آوردن پا بازدم و پایین آوردن دم.",
    "steps": [
      "پشت زانو را دقیقاً لب صندلی تنظیم کنید.",
      "پاها را تا صاف شدن کامل بالا بیاورید و ۱ ثانیه منقبض کنید.",
      "با کنترل پایین ببرید."
    ],
    "mistakes": [
      "ضربه زدن سریع برای بالا بردن وزنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0585-my33uHU.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0585-my33uHU.jpg"
  },
  {
    "id": "lying_leg_curl",
    "nameFa": "پشت پا دستگاه خوابیده",
    "nameEn": "Lying Leg Curl",
    "aliases": [
      "پشت پا خوابیده",
      "پشت پا دستگاه",
      "leg curl",
      "lying leg curl"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "همسترینگ (پشت پا)"
    ],
    "secondaryMuscles": [
      "ساق پا"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "leg_curl",
    "bodyView": "back",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lying_Leg_Curls/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lying_Leg_Curls/1.jpg"
    ],
    "breathing": "جمع کردن پاها بازدم و برگشت دم.",
    "steps": [
      "لگن را کاملاً روی تشک بچسبانید.",
      "پاشنه‌ها را به سمت باسن جمع کنید.",
      "با کنترل کامل پایین بیاورید."
    ],
    "mistakes": [
      "بلند کردن باسن از روی تشک دستگاه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0586-17lJ1kr.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0586-17lJ1kr.jpg"
  },
  {
    "id": "seated_leg_curl",
    "nameFa": "پشت پا دستگاه نشسته",
    "nameEn": "Seated Leg Curl",
    "aliases": [
      "پشت پا نشسته",
      "seated leg curl"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "همسترینگ"
    ],
    "secondaryMuscles": [
      "ساق پا"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "seated_leg_curl",
    "bodyView": "back",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Leg_Curl/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Leg_Curl/1.jpg"
    ],
    "breathing": "خم کردن پا بازدم و باز کردن دم.",
    "steps": [
      "بالشتک روی ران را محکم قفل کنید.",
      "با کنترل پاشنه‌ها را به سمت زیر صندلی جمع کنید.",
      "کشش آرامی در برگشت بدهید."
    ],
    "mistakes": [
      "رها کردن ناگهانی وزنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0599-Zg3XY7P.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0599-Zg3XY7P.jpg"
  },
  {
    "id": "hip_thrust",
    "nameFa": "هیپ‌تراست هالتر (باسن)",
    "nameEn": "Barbell Hip Thrust",
    "aliases": [
      "هیپ تراست",
      "باسن هالتر",
      "hip thrust",
      "glute bridge"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "باسن (سرینی)"
    ],
    "secondaryMuscles": [
      "همسترینگ"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "hip_thrust",
    "bodyView": "back",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Hip_Thrust/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Hip_Thrust/1.jpg"
    ],
    "breathing": "بالا آوردن لگن بازدم و پایین آمدن دم.",
    "steps": [
      "تیغه شانه روی نیمکت و پاها به عرض لگن روی زمین باشد.",
      "با فشار پاشنه‌ها لگن را تا هم‌راستا شدن بدن بالا ببرید.",
      "در اوج ۲ ثانیه باسن را منقبض نگه دارید."
    ],
    "mistakes": [
      "قوس بیش‌ازحد کمر به جای انقباض باسن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1409-qKBpF7I.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1409-qKBpF7I.jpg"
  },
  {
    "id": "standing_calf_raise",
    "nameFa": "ساق پا ایستاده",
    "nameEn": "Standing Calf Raise",
    "aliases": [
      "ساق پا",
      "ساق ایستاده",
      "calf raise"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "دوقلوی ساق پا"
    ],
    "secondaryMuscles": [
      "-"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "calf_raise",
    "bodyView": "back",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Calf_Raises/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Calf_Raises/1.jpg"
    ],
    "breathing": "بالا رفتن روی پنجه بازدم و پایین آمدن دم.",
    "steps": [
      "پاشنه‌ها را با کنترل تا حداکثر کشش پایین بیاورید.",
      "تا بالاترین نقطه روی پنجه بالا بروید و مکث کنید."
    ],
    "mistakes": [
      "انجام حرکت با ضربه و پرش سریع."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0605-ykUOVze.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0605-ykUOVze.jpg"
  },
  {
    "id": "seated_calf_raise",
    "nameFa": "ساق پا نشسته",
    "nameEn": "Seated Calf Raise",
    "aliases": [
      "ساق نشسته",
      "seated calf raise"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "نعل‌اسبی ساق پا"
    ],
    "secondaryMuscles": [
      "-"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "seated_calf_raise",
    "bodyView": "back",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Calf_Raise/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Calf_Raise/1.jpg"
    ],
    "breathing": "بالا آوردن پاشنه بازدم و پایین آوردن دم.",
    "steps": [
      "زانوها را زیر بالشتک قرار دهید.",
      "با دامنه حرکتی کامل پاشنه را پایین و بالا ببرید."
    ],
    "mistakes": [
      "حرکت نصفه و خیلی سریع."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0594-bOOdeyc.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0594-bOOdeyc.jpg"
  },
  {
    "id": "ohp",
    "nameFa": "پرس سرشانه هالتر ایستاده",
    "nameEn": "Standing Military Press",
    "aliases": [
      "پرس سرشانه",
      "سرشانه هالتر",
      "military press",
      "overhead press",
      "ohp"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "سرشانه جلویی و میانی"
    ],
    "secondaryMuscles": [
      "پشت بازو",
      "مرکز بدن"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "ohp",
    "bodyView": "front",
    "highlightIds": [
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Military_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Military_Press/1.jpg"
    ],
    "breathing": "پرس به بالا بازدم و پایین آوردن دم.",
    "steps": [
      "شکم و باسن را سفت کنید تا کمر گود نشود.",
      "هالتر را مستقیم به بالای سر پرس کنید.",
      "با کنترل تا سطح ترقوه پایین بیاورید."
    ],
    "mistakes": [
      "خم کردن بیش‌ازحد کمر به عقب."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0091-kTbSH9h.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0091-kTbSH9h.jpg"
  },
  {
    "id": "db_shoulder_press",
    "nameFa": "پرس سرشانه دمبل",
    "nameEn": "Dumbbell Shoulder Press",
    "aliases": [
      "سرشانه دمبل",
      "پرس سرشانه دمبل",
      "shoulder press"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "سرشانه جلویی و میانی"
    ],
    "secondaryMuscles": [
      "پشت بازو"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "db_shoulder_press",
    "bodyView": "front",
    "highlightIds": [
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Shoulder_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Shoulder_Press/1.jpg"
    ],
    "breathing": "بالا بردن دمبل‌ها بازدم و پایین آوردن دم.",
    "steps": [
      "پشتی صندلی را عمودی یا کمی متمایل کنید.",
      "دمبل‌ها را از کنار گوش مستقیم به بالا پرس کنید.",
      "با کنترل پایین بیاورید."
    ],
    "mistakes": [
      "قفل کردن شدید آرنج در بالای حرکت."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0405-znQUdHY.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0405-znQUdHY.jpg"
  },
  {
    "id": "arnold_press",
    "nameFa": "پرس سرشانه آرنولدی",
    "nameEn": "Arnold Dumbbell Press",
    "aliases": [
      "آرنولدی",
      "سرشانه آرنولدی",
      "arnold press"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "سرشانه جلویی و میانی"
    ],
    "secondaryMuscles": [
      "پشت بازو"
    ],
    "equipment": "dumbbell",
    "difficulty": "متوسط",
    "animType": "arnold_press",
    "bodyView": "front",
    "highlightIds": [
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Arnold_Dumbbell_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Arnold_Dumbbell_Press/1.jpg"
    ],
    "breathing": "چرخاندن و پرس کردن به بالا بازدم.",
    "steps": [
      "شروع حرکت کف دست رو به صورت باشد.",
      "هنگام پرس به بالا دست‌ها را بچرخانید تا کف دست رو به جلو شود.",
      "برعکس به حالت شروع برگردید."
    ],
    "mistakes": [
      "تاب خوردن گردن و کمر."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2137-Xy4jlWA.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/2137-Xy4jlWA.jpg"
  },
  {
    "id": "lateral_raise",
    "nameFa": "نشر از جانب دمبل",
    "nameEn": "Dumbbell Lateral Raise",
    "aliases": [
      "نشر جانب",
      "نشر از جانب",
      "lateral raise",
      "side raise"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "سرشانه میانی (جانبی)"
    ],
    "secondaryMuscles": [
      "ذوزنقه"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "lateral_raise",
    "bodyView": "front",
    "highlightIds": [
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Side_Lateral_Raise/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Side_Lateral_Raise/1.jpg"
    ],
    "breathing": "بالا بردن دست‌ها بازدم و پایین آوردن دم.",
    "steps": [
      "با خمیدگی جزئی آرنج دمبل‌ها را تا سطح شانه به طرفین ببرید.",
      "مکث کوتاه در اوج انقباض.",
      "با کنترل آهسته پایین بیاورید."
    ],
    "mistakes": [
      "بالا انداختن شانه یا تاب دادن بالاتنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0334-DsgkuIt.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0334-DsgkuIt.jpg"
  },
  {
    "id": "front_raise",
    "nameFa": "نشر از جلو دمبل",
    "nameEn": "Front Dumbbell Raise",
    "aliases": [
      "نشر جلو",
      "نشر از جلو",
      "front raise"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "سرشانه جلویی"
    ],
    "secondaryMuscles": [
      "بالاسینه"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "front_raise",
    "bodyView": "front",
    "highlightIds": [
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Front_Dumbbell_Raise/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Front_Dumbbell_Raise/1.jpg"
    ],
    "breathing": "بالا بردن بازدم و پایین آوردن دم.",
    "steps": [
      "دمبل‌ها را تا هم‌سطح شانه مستقیم به جلو بالا ببرید.",
      "بدون ضربه کمر پایین برگردانید."
    ],
    "mistakes": [
      "بالا بردن بیش‌ازحد وزنه با ضربه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0310-3eGE2JC.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0310-3eGE2JC.jpg"
  },
  {
    "id": "rear_delt_raise",
    "nameFa": "نشر خم دمبل (پشت سرشانه)",
    "nameEn": "Rear Delt Raise",
    "aliases": [
      "پشت سرشانه دمبل",
      "نشر خم",
      "rear delt fly",
      "bent over raise"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "پشت سرشانه"
    ],
    "secondaryMuscles": [
      "پشت بالایی"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "rear_delt_raise",
    "bodyView": "back",
    "highlightIds": [
      "shoulders",
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Bent-Over_Rear_Delt_Raise/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Bent-Over_Rear_Delt_Raise/1.jpg"
    ],
    "breathing": "باز کردن دست‌ها بازدم و برگشت دم.",
    "steps": [
      "بالاتنه را رو به جلو خم کنید.",
      "دمبل‌ها را با قوس نرم به طرفین بالا ببرید.",
      "روی پشت سرشانه تمرکز کنید."
    ],
    "mistakes": [
      "استفاده از وزنه‌های سنگین و بالا آمدن تنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0380-v1qBec9.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0380-v1qBec9.jpg"
  },
  {
    "id": "shrug",
    "nameFa": "شراگ هالتر (کول)",
    "nameEn": "Barbell Shrug",
    "aliases": [
      "شراگ",
      "کول هالتر",
      "shrug",
      "barbell shrug"
    ],
    "muscleGroup": "shoulders",
    "primaryMuscles": [
      "ذوزنقه (کول)"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "barbell",
    "difficulty": "مبتدی",
    "animType": "shrug",
    "bodyView": "back",
    "highlightIds": [
      "shoulders",
      "back"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Shrug/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Shrug/1.jpg"
    ],
    "breathing": "بالا کشیدن شانه‌ها بازدم و پایین آوردن دم.",
    "steps": [
      "بازوها صاف باشند و فقط شانه‌ها را مستقیم به سمت گوش‌ها بالا بکشید.",
      "۱ ثانیه در اوج مکث کنید."
    ],
    "mistakes": [
      "چرخاندن دایره‌ای شانه‌ها."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0095-dG7tG5y.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0095-dG7tG5y.jpg"
  },
  {
    "id": "barbell_curl",
    "nameFa": "جلو بازو هالتر ایستاده",
    "nameEn": "Barbell Bicep Curl",
    "aliases": [
      "جلو بازو هالتر",
      "جلوبازو هالتر",
      "barbell curl"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "جلو بازو (دوسر)"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "barbell",
    "difficulty": "مبتدی",
    "animType": "barbell_curl",
    "bodyView": "front",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Curl/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Curl/1.jpg"
    ],
    "breathing": "بالا آوردن هالتر بازدم و پایین آوردن دم.",
    "steps": [
      "آرنج‌ها را کنار پهلو ثابت نگه دارید.",
      "هالتر را تا انقباض کامل جلو بازو بالا بیاورید.",
      "آرام پایین ببرید."
    ],
    "mistakes": [
      "تاب دادن کمر برای بالا بردن وزنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0031-25GPyDY.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0031-25GPyDY.jpg"
  },
  {
    "id": "bicep_curl",
    "nameFa": "جلو بازو دمبل ایستاده",
    "nameEn": "Dumbbell Bicep Curl",
    "aliases": [
      "جلو بازو",
      "جلو بازو دمبل",
      "bicep curl",
      "curl"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "جلو بازو"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "curl",
    "bodyView": "front",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Bicep_Curl/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Bicep_Curl/1.jpg"
    ],
    "breathing": "بالا آوردن دمبل بازدم و پایین آوردن دم.",
    "steps": [
      "آرنج‌ها نزدیک پهلو ثابت بمانند.",
      "دمبل‌ها را با کنترل به سمت شانه بچرخانید و بالا ببرید.",
      "با کنترل کامل پایین بیاورید."
    ],
    "mistakes": [
      "حرکت دادن آرنج به جلو و عقب."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1651-1VpF8db.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1651-1VpF8db.jpg"
  },
  {
    "id": "hammer_curl",
    "nameFa": "جلو بازو دمبل چکشی",
    "nameEn": "Hammer Curls",
    "aliases": [
      "چکشی",
      "جلو بازو چکشی",
      "hammer curl"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "جلو بازو",
      "بازویی (براکیالیس)"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "dumbbell",
    "difficulty": "مبتدی",
    "animType": "hammer_curl",
    "bodyView": "front",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Hammer_Curls/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Hammer_Curls/1.jpg"
    ],
    "breathing": "بالا آوردن بازدم و پایین آوردن دم.",
    "steps": [
      "کف دست‌ها در طول حرکت رو به هم باشند.",
      "دمبل‌ها را تا سطح سینه بالا بیاورید.",
      "آرام برگردانید."
    ],
    "mistakes": [
      "تاب دادن بالاتنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0313-slDvUAU.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0313-slDvUAU.jpg"
  },
  {
    "id": "preacher_curl",
    "nameFa": "جلو بازو لاری",
    "nameEn": "Preacher Curl",
    "aliases": [
      "لاری",
      "جلو بازو لاری",
      "preacher curl"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "جلو بازو (ایزوله)"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "barbell",
    "difficulty": "مبتدی",
    "animType": "preacher_curl",
    "bodyView": "front",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Preacher_Curl/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Preacher_Curl/1.jpg"
    ],
    "breathing": "جمع کردن بازو بازدم و برگشت دم.",
    "steps": [
      "زیر بغل و پشت بازو کاملاً روی میز لاری فیکس شود.",
      "با کنترل پایین ببرید اما آرنج را ناگهانی قفل نکنید."
    ],
    "mistakes": [
      "رها کردن سریع وزنه در پایین‌ترین نقطه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0070-qOgPVf6.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0070-qOgPVf6.jpg"
  },
  {
    "id": "tricep_pushdown",
    "nameFa": "پشت بازو سیم‌کش میله",
    "nameEn": "Triceps Cable Pushdown",
    "aliases": [
      "پشت بازو سیم کش",
      "پشت بازو",
      "tricep pushdown",
      "pushdown"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "پشت بازو (سه‌سر)"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "tricep_pushdown",
    "bodyView": "back",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Triceps_Pushdown/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Triceps_Pushdown/1.jpg"
    ],
    "breathing": "فشار به پایین بازدم و بازگشت دم.",
    "steps": [
      "آرنج‌ها کاملاً به پهلو چسبیده باشند.",
      "دستگیره را تا صاف شدن کامل دست پایین فشار دهید.",
      "تا زاویه ۹۰ درجه برگردید."
    ],
    "mistakes": [
      "جدا کردن آرنج از بدن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0201-3ZflifB.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0201-3ZflifB.jpg"
  },
  {
    "id": "rope_pushdown",
    "nameFa": "پشت بازو طنابی سیم‌کش",
    "nameEn": "Rope Triceps Pushdown",
    "aliases": [
      "پشت بازو طناب",
      "پشت بازو طنابی",
      "rope pushdown"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "پشت بازو (سر جانبی)"
    ],
    "secondaryMuscles": [
      "ساعد"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "rope_pushdown",
    "bodyView": "back",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Triceps_Pushdown_-_Rope_Attachment/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Triceps_Pushdown_-_Rope_Attachment/1.jpg"
    ],
    "breathing": "فشار به پایین بازدم و بازگشت دم.",
    "steps": [
      "در انتهای حرکت طناب را به طرفین باز کنید.",
      "آرنج‌ها را ثابت نگه دارید."
    ],
    "mistakes": [
      "خم شدن بیش‌ازحد روی طناب."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0200-dU605di.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0200-dU605di.jpg"
  },
  {
    "id": "overhead_tricep",
    "nameFa": "پشت بازو دمبل بالای سر",
    "nameEn": "Overhead Tricep Extension",
    "aliases": [
      "پشت بازو بالای سر",
      "پشت بازو دمبل",
      "overhead tricep"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "پشت بازو (سر بلند)"
    ],
    "secondaryMuscles": [
      "-"
    ],
    "equipment": "dumbbell",
    "difficulty": "متوسط",
    "animType": "overhead_tricep",
    "bodyView": "back",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Dumbbell_Triceps_Extension/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Dumbbell_Triceps_Extension/1.jpg"
    ],
    "breathing": "بالا بردن دمبل بازدم و پایین آوردن دم.",
    "steps": [
      "آرنج‌ها را نزدیک به گوش‌ها ثابت نگه دارید.",
      "دمبل را پشت سر پایین ببرید و با انقباض پشت بازو بالا بیاورید."
    ],
    "mistakes": [
      "باز شدن بیش‌ازحد آرنج‌ها به طرفین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0430-PdmaD0N.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0430-PdmaD0N.jpg"
  },
  {
    "id": "skull_crusher",
    "nameFa": "پشت بازو هالتر خوابیده (اسکال‌کراشر)",
    "nameEn": "Lying Triceps Press (Skull Crusher)",
    "aliases": [
      "پشت بازو خوابیده",
      "اسکال کراشر",
      "skull crusher",
      "lying tricep"
    ],
    "muscleGroup": "arms",
    "primaryMuscles": [
      "پشت بازو (سه‌سر)"
    ],
    "secondaryMuscles": [
      "-"
    ],
    "equipment": "barbell",
    "difficulty": "متوسط",
    "animType": "skull_crusher",
    "bodyView": "back",
    "highlightIds": [
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lying_Triceps_Press/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lying_Triceps_Press/1.jpg"
    ],
    "breathing": "پایین آوردن دم و پرس به بالا بازدم.",
    "steps": [
      "روی نیمکت صاف دراز بکشید و هالتر را بالای سینه نگه دارید.",
      "فقط از آرنج خم کنید و میله را با کنترل سمت پیشانی پایین بیاورید."
    ],
    "mistakes": [
      "باز شدن زیاد آرنج‌ها و فشار به مفصل."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0060-h8LFzo9.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0060-h8LFzo9.jpg"
  },
  {
    "id": "plank",
    "nameFa": "پلانک (ثابت)",
    "nameEn": "Forearm Plank",
    "aliases": [
      "پلانک",
      "plank"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "شکم عمقی",
      "مرکز بدن"
    ],
    "secondaryMuscles": [
      "سرشانه",
      "باسن"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "plank",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Plank/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Plank/1.jpg"
    ],
    "breathing": "تنفس منظم و آرام در تمام مدت.",
    "steps": [
      "آرنج دقیقاً زیر شانه باشد و بدن در یک خط مستقیم بماند.",
      "شکم و باسن را کاملاً منقبض کنید."
    ],
    "mistakes": [
      "افتادن لگن به پایین یا حبس نفس."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0464-CosupLu.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0464-CosupLu.jpg"
  },
  {
    "id": "side_plank",
    "nameFa": "پلانک پهلو",
    "nameEn": "Side Plank",
    "aliases": [
      "پلانک پهلو",
      "side plank",
      "side bridge"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "عضلات مورب شکم"
    ],
    "secondaryMuscles": [
      "سرشانه",
      "لگن"
    ],
    "equipment": "bodyweight",
    "difficulty": "متوسط",
    "animType": "side_plank",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Side_Bridge/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Side_Bridge/1.jpg"
    ],
    "breathing": "تنفس منظم و کنترل‌شده.",
    "steps": [
      "روی یک ساعد قرار بگیرید و بدن را در یک خط مستقیم صاف کنید.",
      "برای هر دو سمت به‌صورت مساوی اجرا نمایید."
    ],
    "mistakes": [
      "افتادن لگن به سمت زمین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3544-5VXmnV5.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/3544-5VXmnV5.jpg"
  },
  {
    "id": "crunch",
    "nameFa": "کرانچ شکم",
    "nameEn": "Abdominal Crunch",
    "aliases": [
      "کرانچ",
      "شکم",
      "دراز نشست",
      "crunch",
      "abs"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "راست شکمی"
    ],
    "secondaryMuscles": [
      "مورب شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "crunch",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Crunches/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Crunches/1.jpg"
    ],
    "breathing": "بالا آمدن بازدم و برگشت دم.",
    "steps": [
      "با انقباض شکم فقط سر و کتف‌ها را از زمین جدا کنید.",
      "کمر روی زمین باقی بماند."
    ],
    "mistakes": [
      "کشیدن گردن با دست‌ها."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0274-TFqbd8t.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0274-TFqbd8t.jpg"
  },
  {
    "id": "hanging_leg_raise",
    "nameFa": "زیرشکم آویزان (لگ‌ریز بارفیکس)",
    "nameEn": "Hanging Leg Raise",
    "aliases": [
      "زیرشکم آویزان",
      "لگ ریز",
      "hanging leg raise",
      "leg raise"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "بخش پایینی شکم"
    ],
    "secondaryMuscles": [
      "خم‌کننده‌های لگن",
      "ساعد"
    ],
    "equipment": "bodyweight",
    "difficulty": "حرفه‌ای",
    "animType": "hanging_leg_raise",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Hanging_Leg_Raise/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Hanging_Leg_Raise/1.jpg"
    ],
    "breathing": "بالا آوردن پاها بازدم و پایین آوردن دم.",
    "steps": [
      "از میله آویزان شوید و بدون تاب خوردن، پاها یا زانوها را به سمت سینه بالا ببرید.",
      "با کنترل پایین بیاورید."
    ],
    "mistakes": [
      "تاب خوردن و استفاده از شتاب بدن."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0472-I3tsCnC.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0472-I3tsCnC.jpg"
  },
  {
    "id": "russian_twist",
    "nameFa": "چرخش روسی شکم",
    "nameEn": "Russian Twist",
    "aliases": [
      "چرخش روسی",
      "شکم مورب",
      "russian twist"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "عضلات مورب شکم"
    ],
    "secondaryMuscles": [
      "راست شکمی"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "russian_twist",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Russian_Twist/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Russian_Twist/1.jpg"
    ],
    "breathing": "تنفس ریتمیک در هر چرخش.",
    "steps": [
      "بنشینید، تنه را حدود ۴۵ درجه عقب ببرید و به چپ و راست بچرخید.",
      "می‌توانید برای شدت بیشتر دمبل یا صفحه نگه دارید."
    ],
    "mistakes": [
      "فقط دست‌ها را حرکت دادن بدون چرخش تنه."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0687-XVDdcoj.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0687-XVDdcoj.jpg"
  },
  {
    "id": "cable_crunch",
    "nameFa": "کرانچ سیم‌کش",
    "nameEn": "Cable Crunch",
    "aliases": [
      "کرانچ سیم کش",
      "شکم سیم کش",
      "cable crunch"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "راست شکمی"
    ],
    "secondaryMuscles": [
      "مورب شکم"
    ],
    "equipment": "machine",
    "difficulty": "متوسط",
    "animType": "cable_crunch",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crunch/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crunch/1.jpg"
    ],
    "breathing": "جمع شدن شکم بازدم و برگشت دم.",
    "steps": [
      "روی زانو جلوی سیم‌کش بنشینید و طناب را کنار سر نگه دارید.",
      "با خم کردن ستون فقرات، آرنج‌ها را به سمت زانوها جمع کنید."
    ],
    "mistakes": [
      "عقب بردن باسن به جای منقبض کردن شکم."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0175-WW95auq.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0175-WW95auq.jpg"
  },
  {
    "id": "mountain_climbers",
    "nameFa": "کوهنوردی (ماونتین کلایمبر)",
    "nameEn": "Mountain Climbers",
    "aliases": [
      "کوهنوردی",
      "ماونتین کلایمبر",
      "mountain climber"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "شکم"
    ],
    "secondaryMuscles": [
      "سرشانه",
      "چهارسر ران"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "mountain_climbers",
    "bodyView": "front",
    "highlightIds": [
      "core",
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Mountain_Climbers/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Mountain_Climbers/1.jpg"
    ],
    "breathing": "تنفس سریع و منظم در تمام طول حرکت.",
    "steps": [
      "در وضعیت پلانک دست‌صاف قرار بگیرید.",
      "زانوها را به نوبت و با سرعت کنترل‌شده به سمت سینه بیاورید.",
      "لگن را ثابت نگه دارید و بالا و پایین نکنید."
    ],
    "mistakes": [
      "بالا رفتن بیش‌ازحد باسن یا افتادن کمر."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0630-RJgzwny.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0630-RJgzwny.jpg"
  },
  {
    "id": "running_treadmill",
    "nameFa": "دویدن روی تردمیل",
    "nameEn": "Running (Treadmill)",
    "aliases": [
      "دویدن",
      "تردمیل",
      "دو",
      "running",
      "treadmill",
      "cardio"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "استقامت"
    ],
    "secondaryMuscles": [
      "ساق پا",
      "همسترینگ",
      "چهارسر"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "running",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Running_Treadmill/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Running_Treadmill/1.jpg"
    ],
    "breathing": "تنفس عمیق و ریتمیک (بینی و دهان).",
    "steps": [
      "بدن را صاف نگه دارید و به زمین خیره نشوید.",
      "گام‌ها را نرم و روی میانه کف پا بردارید.",
      "بازوها را در زاویه ۹۰ درجه کنار بدن حرکت دهید."
    ],
    "mistakes": [
      "چسبیدن به دسته‌های تردمیل یا گام‌های بیش‌ازحد بلند."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0685-oLrKqDH.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0685-oLrKqDH.jpg"
  },
  {
    "id": "jogging_treadmill",
    "nameFa": "دویدن آرام (جاگینگ)",
    "nameEn": "Jogging (Treadmill)",
    "aliases": [
      "جاگینگ",
      "دویدن آرام",
      "گرم کردن",
      "jogging"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "چربی‌سوزی هوازی"
    ],
    "secondaryMuscles": [
      "پاها"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "jogging",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Jogging_Treadmill/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Jogging_Treadmill/1.jpg"
    ],
    "breathing": "تنفس آرام و یکنواخت (باید بتوانید جمله کوتاه بگویید).",
    "steps": [
      "سرعت متوسط و پایدار انتخاب کنید.",
      "شانه‌ها را رها و آرام نگه دارید."
    ],
    "mistakes": [
      "شروع با سرعت خیلی زیاد و خستگی زودهنگام."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/3666-rjiM4L3.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/3666-rjiM4L3.jpg"
  },
  {
    "id": "rowing_cardio",
    "nameFa": "دستگاه قایقی (روئینگ هوازی)",
    "nameEn": "Stationary Rowing",
    "aliases": [
      "روئینگ",
      "قایقی هوازی",
      "rowing machine",
      "rower"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "پشت",
      "پاها"
    ],
    "secondaryMuscles": [
      "شکم",
      "بازو"
    ],
    "equipment": "machine",
    "difficulty": "متوسط",
    "animType": "rowing_cardio",
    "bodyView": "back",
    "highlightIds": [
      "back",
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Rowing_Stationary/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Rowing_Stationary/1.jpg"
    ],
    "breathing": "بازدم هنگام کشش و دم هنگام برگشت.",
    "steps": [
      "ابتدا با فشار پاها شروع کنید، سپس بالاتنه را کمی عقب بکشید و در آخر دست‌ها را جمع کنید.",
      "در برگشت دقیقاً برعکس عمل کنید."
    ],
    "mistakes": [
      "کشیدن زودهنگام با بازو و خم کردن کمر."
    ],
    "gifUrl": null,
    "thumbUrl": "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Rowing_Stationary/0.jpg"
  },
  {
    "id": "cycling_cardio",
    "nameFa": "دوچرخه ثابت",
    "nameEn": "Stationary Cycling",
    "aliases": [
      "دوچرخه",
      "دوچرخه ثابت",
      "اسپینینگ",
      "cycling",
      "bike"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "چهارسر ران"
    ],
    "secondaryMuscles": [
      "همسترینگ",
      "ساق پا"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "cycling",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bicycling_Stationary/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bicycling_Stationary/1.jpg"
    ],
    "breathing": "تنفس منظم و عمیق متناسب با شدت رکاب زدن.",
    "steps": [
      "ارتفاع زین را طوری تنظیم کنید که در پایین‌ترین نقطه زانو کمی خم بماند.",
      "پشت را صاف نگه دارید."
    ],
    "mistakes": [
      "تنظیم بیش‌ازحد پایین یا بالای زین و درد زانو."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2138-H1PESYI.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/2138-H1PESYI.jpg"
  },
  {
    "id": "elliptical",
    "nameFa": "الپتیکال (اسکی فضایی)",
    "nameEn": "Elliptical Trainer",
    "aliases": [
      "الپتیکال",
      "اسکی فضایی",
      "elliptical"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "استقامت کل بدن"
    ],
    "secondaryMuscles": [
      "پاها",
      "سرشانه"
    ],
    "equipment": "machine",
    "difficulty": "مبتدی",
    "animType": "elliptical",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Elliptical_Trainer/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Elliptical_Trainer/1.jpg"
    ],
    "breathing": "تنفس پیوسته و آرام.",
    "steps": [
      "پاشنه پا را روی پدال نگه دارید و بالاتنه را صاف بگذارید.",
      "از دسته‌ها برای درگیری بیشتر بالاتنه کمک بگیرید."
    ],
    "mistakes": [
      "تکیه دادن بیش‌ازحد وزن بدن روی دسته‌ها."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2141-rjtuP6X.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/2141-rjtuP6X.jpg"
  },
  {
    "id": "jump_rope",
    "nameFa": "طناب زدن",
    "nameEn": "Jump Rope",
    "aliases": [
      "طناب",
      "طناب زدن",
      "jump rope",
      "skipping"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "قلبی‌عروقی",
      "چابکی"
    ],
    "secondaryMuscles": [
      "ساق پا",
      "ساعد",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "متوسط",
    "animType": "jump_rope",
    "bodyView": "front",
    "highlightIds": [
      "legs",
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Rope_Jumping/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Rope_Jumping/1.jpg"
    ],
    "breathing": "تنفس کوتاه و ریتمیک هم‌زمان با پرش‌ها.",
    "steps": [
      "آرنج‌ها را نزدیک پهلو نگه دارید و طناب را با مچ بچرخانید.",
      "فقط ۲ تا ۳ سانتی‌متر از زمین جدا شوید و روی پنجه فرود بیایید."
    ],
    "mistakes": [
      "پریدن بیش‌ازحد بلند یا چرخاندن کامل بازوها."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2612-e1e76I2.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/2612-e1e76I2.jpg"
  },
  {
    "id": "box_jump",
    "nameFa": "پرش روی جعبه (باکس جامپ)",
    "nameEn": "Box Jump",
    "aliases": [
      "باکس جامپ",
      "پرش جعبه",
      "box jump",
      "plyo"
    ],
    "muscleGroup": "cardio",
    "primaryMuscles": [
      "توان انفجاری",
      "پاها"
    ],
    "secondaryMuscles": [
      "قلبی‌عروقی",
      "مرکز بدن"
    ],
    "equipment": "bodyweight",
    "difficulty": "متوسط",
    "animType": "box_jump",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Box_Jump_Multiple_Response/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Box_Jump_Multiple_Response/1.jpg"
    ],
    "breathing": "دم قبل از پرش و بازدم هنگام انفجار به بالا.",
    "steps": [
      "کمی اسکوات بزنید، با کمک پرتاب دست‌ها روی جعبه بپرید.",
      "با هر دو پا و زانوهای کمی خم نرم فرود بیایید."
    ],
    "mistakes": [
      "پریدن پایین با سرعت بدون کنترل (بهتر است پله‌ای پایین بیایید)."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1374-iPm26QU.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1374-iPm26QU.jpg"
  },
  {
    "id": "bodyweight_squat",
    "nameFa": "اسکوات وزن بدن (ایراسکوات)",
    "nameEn": "Bodyweight Squat",
    "aliases": [
      "اسکوات وزن بدن",
      "ایراسکوات",
      "bodyweight squat",
      "air squat"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران",
      "باسن"
    ],
    "secondaryMuscles": [
      "مرکز بدن"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "bodyweight_squat",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Squat/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Squat/1.jpg"
    ],
    "breathing": "پایین رفتن دم و بالا آمدن بازدم.",
    "steps": [
      "پاها به اندازه عرض شانه، سینه بالا و وزن روی کل کف پا.",
      "تا موازی شدن ران با زمین بنشینید و بالا بیایید."
    ],
    "mistakes": [
      "جمع شدن زانوها به داخل یا قوز کردن کمر."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0750-Gu2rNJd.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0750-Gu2rNJd.jpg"
  },
  {
    "id": "bodyweight_lunges",
    "nameFa": "لانچ راه‌رفتنی (وزن بدن)",
    "nameEn": "Bodyweight Walking Lunge",
    "aliases": [
      "لانچ وزن بدن",
      "لانگز وزن بدن",
      "walking lunge"
    ],
    "muscleGroup": "legs",
    "primaryMuscles": [
      "چهارسر ران",
      "باسن"
    ],
    "secondaryMuscles": [
      "همسترینگ",
      "تعادل"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "bodyweight_lunges",
    "bodyView": "front",
    "highlightIds": [
      "legs"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Walking_Lunge/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Walking_Lunge/1.jpg"
    ],
    "breathing": "دم هنگام پایین آمدن و بازدم هنگام ایستادن.",
    "steps": [
      "گام بلند رو به جلو بردارید و بدن را عمودی پایین ببرید.",
      "با فشار پاشنه پای جلو به گام بعدی بروید."
    ],
    "mistakes": [
      "کوبیدن زانوی عقب به زمین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1460-IZVHb27.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1460-IZVHb27.jpg"
  },
  {
    "id": "inverted_row",
    "nameFa": "زیربغل افقی با وزن بدن (اینورتد رو)",
    "nameEn": "Inverted Row",
    "aliases": [
      "اینورتد رو",
      "زیربغل وزن بدن",
      "inverted row",
      "australian pullup"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "پشت میانی",
      "زیربغل"
    ],
    "secondaryMuscles": [
      "جلو بازو",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "inverted_row",
    "bodyView": "back",
    "highlightIds": [
      "back",
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Inverted_Row/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Inverted_Row/1.jpg"
    ],
    "breathing": "کشیدن سینه به سمت میله بازدم و پایین آمدن دم.",
    "steps": [
      "زیر میله ثابت قرار بگیرید و بدن را در یک خط مستقیم نگه دارید.",
      "کتف‌ها را جمع کرده و سینه را به میله نزدیک کنید."
    ],
    "mistakes": [
      "افتادن لگن به سمت زمین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0499-bZGHsAZ.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0499-bZGHsAZ.jpg"
  },
  {
    "id": "incline_pushup",
    "nameFa": "شنا دست‌بالا (اینکلاین)",
    "nameEn": "Incline Push-Up",
    "aliases": [
      "شنا ساده",
      "شنا دست بالا",
      "incline pushup"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "سینه",
      "پشت بازو"
    ],
    "secondaryMuscles": [
      "سرشانه",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "incline_pushup",
    "bodyView": "front",
    "highlightIds": [
      "chest",
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Incline_Push-Up/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Incline_Push-Up/1.jpg"
    ],
    "breathing": "پایین رفتن دم و فشار به بالا بازدم.",
    "steps": [
      "کف دست‌ها را روی نیمکت یا لبه محکم بگذارید.",
      "بدن را کاملاً صاف نگه دارید و سینه را تا نزدیک لبه پایین بیاورید."
    ],
    "mistakes": [
      "خم کردن گردن یا افتادن کمر."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0493-B1EVP9F.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0493-B1EVP9F.jpg"
  },
  {
    "id": "decline_pushup",
    "nameFa": "شنا پا بالا (دیکلاین)",
    "nameEn": "Decline Push-Up",
    "aliases": [
      "شنا پا بالا",
      "دیکلاین پوش آپ",
      "decline pushup"
    ],
    "muscleGroup": "chest",
    "primaryMuscles": [
      "بالاسینه",
      "سرشانه جلویی"
    ],
    "secondaryMuscles": [
      "پشت بازو",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "متوسط",
    "animType": "decline_pushup",
    "bodyView": "front",
    "highlightIds": [
      "chest",
      "shoulders"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Decline_Push-Up/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Decline_Push-Up/1.jpg"
    ],
    "breathing": "پایین رفتن دم و بالا آمدن بازدم.",
    "steps": [
      "پاها را روی نیمکت یا سطح بلند قرار دهید.",
      "بدن را صاف نگه دارید و سینه را تا نزدیک زمین پایین ببرید."
    ],
    "mistakes": [
      "گود کردن کمر در طول حرکت."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0279-i5cEhka.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0279-i5cEhka.jpg"
  },
  {
    "id": "chin_up",
    "nameFa": "بارفیکس دست‌معکوس (چین‌آپ)",
    "nameEn": "Chin-Up",
    "aliases": [
      "چین آپ",
      "بارفیکس دست معکوس",
      "بارفیکس جلو بازو",
      "chin up",
      "chinup"
    ],
    "muscleGroup": "back",
    "primaryMuscles": [
      "زیربغل",
      "جلو بازو"
    ],
    "secondaryMuscles": [
      "پشت بالایی",
      "شکم"
    ],
    "equipment": "bodyweight",
    "difficulty": "متوسط",
    "animType": "chin_up",
    "bodyView": "back",
    "highlightIds": [
      "back",
      "arms"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Chin-Up/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Chin-Up/1.jpg"
    ],
    "breathing": "بالا رفتن بازدم و پایین آمدن دم.",
    "steps": [
      "کف دست‌ها رو به صورت و به عرض شانه باشد.",
      "بدن را تا عبور چانه از میله بالا بکشید و با کنترل پایین بیایید."
    ],
    "mistakes": [
      "ضربه زدن با پاها."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1326-T2mxWqc.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/1326-T2mxWqc.jpg"
  },
  {
    "id": "flutter_kicks",
    "nameFa": "قیچی پا (فلاتر کیک)",
    "nameEn": "Flutter Kicks",
    "aliases": [
      "قیچی پا",
      "فلاتر کیک",
      "flutter kicks",
      "زیرشکم خوابیده"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "بخش پایینی شکم"
    ],
    "secondaryMuscles": [
      "خم‌کننده لگن"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "flutter_kicks",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Flutter_Kicks/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Flutter_Kicks/1.jpg"
    ],
    "breathing": "تنفس منظم و پیوسته (نفس را حبس نکنید).",
    "steps": [
      "به پشت دراز بکشید و کمر را کاملاً به زمین بچسبانید.",
      "پاهای صاف را با کنترل به‌صورت متناوب بالا و پایین ببرید."
    ],
    "mistakes": [
      "جدا شدن گودی کمر از روی زمین."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0459-UVo2Qs2.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0459-UVo2Qs2.jpg"
  },
  {
    "id": "air_bike",
    "nameFa": "دوچرخه شکم (ایر بایک)",
    "nameEn": "Air Bike (Bicycle Crunch)",
    "aliases": [
      "دوچرخه شکم",
      "ایر بایک",
      "bicycle crunch",
      "air bike"
    ],
    "muscleGroup": "core",
    "primaryMuscles": [
      "مورب شکم",
      "راست شکمی"
    ],
    "secondaryMuscles": [
      "خم‌کننده لگن"
    ],
    "equipment": "bodyweight",
    "difficulty": "مبتدی",
    "animType": "air_bike",
    "bodyView": "front",
    "highlightIds": [
      "core"
    ],
    "images": [
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Air_Bike/0.jpg",
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Air_Bike/1.jpg"
    ],
    "breathing": "بازدم در هر چرخش و برخورد آرنج و زانو.",
    "steps": [
      "دست‌ها را کنار سر قرار دهید و به نوبت آرنج را به سمت زانوی مخالف ببرید.",
      "پای دیگر را به‌صورت کنترل‌شده صاف کنید."
    ],
    "mistakes": [
      "کشیدن گردن با دست‌ها و عجله در انجام حرکت."
    ],
    "gifUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0003-1ZFqTDN.gif",
    "thumbUrl": "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/0003-1ZFqTDN.jpg"
  }
];

export function findExerciseById(id) {
  return EXERCISES.find((e) => e.id === id) || null;
}

export function matchExerciseByName(rawName) {
  if (!rawName) return null;
  const clean = String(rawName)
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  for (const ex of EXERCISES) {
    if (
      ex.id.toLowerCase() === clean ||
      ex.nameFa.toLowerCase().replace(/\u200c/g, ' ') === clean ||
      ex.nameEn.toLowerCase() === clean ||
      ex.aliases.some((a) => a.toLowerCase().replace(/[\u200c\-_]/g, ' ') === clean)
    ) {
      return ex;
    }
  }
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
