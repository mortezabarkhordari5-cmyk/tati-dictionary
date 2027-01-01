const attractionsData = [
  // --- قلعه‌ها و آثار تاریخی ---
  {
    name: "قلعه حسن صباح (دژ الموت)",
    category: "تاریخی",
    region: "شرقی",
    location: "الموت شرقی، روستای گازرخان",
    description: "مشهورترین و استوارترین دژ اسماعیلیان الموت بر فراز صخره‌ای به ارتفاع بیش از ۲۱۰۰ متر با چشم‌اندازی شگفت‌انگیز.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%82%D9%84%D8%B9%D9%87_%D8%A7%D9%84%D9%85%D9%88%D8%AA",
    mapQuery: "Alamut+Castle,+Gazor+Khan"
  },
  {
    name: "قلعه لمبسر (لمه‌سر)",
    category: "تاریخی",
    region: "غربی",
    location: "الموت غربی، ۳ کیلومتری شمال شرقی رازمیان",
    description: "بزرگ‌ترین و مستحکم‌ترین قلعه سنگی اسماعیلیان در منطقه، با سیستم آبرسانی، مخازن غلات و دیوارهای سنگی باشکوه.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%82%D9%84%D8%B9%D9%87_%D9%84%D9%85%D8%A8%D8%B3%D8%B1",
    mapQuery: "Lambasar+Castle,+Razmian"
  },
  {
    name: "قلعه شیرکوه (قلعه بیدلان)",
    category: "تاریخی",
    region: "غربی",
    location: "الموت غربی، محل تلاقی رودهای شاهرود و طالقان‌رود",
    description: "دژی استراتژیک در نزدیکی روستای شیرکوه و باغستان که اشراف کامل به گذرگاه‌های باستانی الموت داشته است.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%82%D9%84%D8%B9%D9%87_%D8%B4%DB%8C%D8%B1%DA%A9%D9%88%D9%87",
    mapQuery: "Shir+Kuh+Castle+Qazvin"
  },
  {
    name: "قلعه نویزرشاه",
    category: "تاریخی",
    region: "شرقی",
    location: "الموت شرقی، ارتفاعات روستای گرمارود",
    description: "دژی کوهستانی با پرتگاه‌های صعب‌العبور که دیده‌بان گذرگاه تاریخی قزوین به مازندران و شهسوار بوده است.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%82%D9%84%D8%B9%D9%87_%D9%86%D9%88%DB%8C%D8%B2%D8%B1%D8%B4%D8%A7%D9%87",
    mapQuery: "Garmarud+Castle,+Qazvin"
  },
  {
    name: "میمون‌دژ",
    category: "تاریخی",
    region: "شرقی",
    location: "الموت شرقی، نزدیکی روستای شمس‌کلایه",
    description: "قلعه‌ای مرموز کنده شده درون صخره‌های عمودی، محل آخرین مقاومت رکن‌الدین خورشاه در برابر هولاکوخان مغول.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%85%DB%8C%D9%85%D9%88%D9%86%E2%80%8C%D8%AF%DA%98",
    mapQuery: "Maymun+Diz+Castle"
  },
  {
    name: "کاروانسرای پیچه‌بن",
    category: "تاریخی",
    region: "شرقی",
    location: "الموت شرقی، گردنه سلجوقی و قاجاری پیچه‌بن",
    description: "کاروانسرای سنگی در مرز کوهستانی الموت و مازندران، بر سر راه کهن مالرو قزوین به تنکابن.",
    wiki: "https://fa.wikipedia.org/wiki/%DA%A9%D8%A7%D8%B1%D9%88%D8%A7%D9%86%D8%B3%D8%B1%D8%A7%DB%8C_%D9%BE%DB%8C%DA%86%D9%87%E2%80%8C%D8%A8%D9%86",
    mapQuery: "Piche+Bon+Caravanserai"
  },

  // --- طبیعت و دریاچه‌ها ---
  {
    name: "دریاچه اوان",
    category: "طبیعت",
    region: "شرقی",
    location: "الموت شرقی، حوالی روستاهای اوان، وربن و زواردشت",
    description: "نگین فیروزه‌ای البرز با آب شیرین و مساحت بیش از ۷۰ هزار مترمربع، جوشیده از چشمه‌های کف دریاچه.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%AF%D8%B1%DB%8C%D8%A7%DA%86%D9%87_%D8%A7%D9%88%D8%A7%D9%86",
    mapQuery: "Evan+Lake,+Qazvin"
  },
  {
    name: "دریاچه دریابک",
    category: "طبیعت",
    region: "غربی",
    location: "الموت غربی، مسیر زرآباد به پرچکوه",
    description: "دریاچه‌ای طبیعی و بکر در دل کوهستان الموت غربی، دارای پوشش نیلوفر و چشم‌انداز پاییزی فوق‌العاده.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%AF%D8%B1%DB%8C%D8%A7%D8%A8%DA%A9",
    mapQuery: "Daryabak+Lake+Qazvin"
  },
  {
    name: "آبشار پیچه‌بن",
    category: "طبیعت",
    region: "شرقی",
    location: "الموت شرقی، بالاتر از گرمارود، دشت پیچه‌بن",
    description: "آبشاری خروشان و پرطراوت در دل کوه‌های البرز با چمنزارهای خنک و چشمه‌های طبیعی.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%BE%DB%8C%DA%86%D9%87%E2%80%8C%D8%A8%D9%86",
    mapQuery: "Piche+Bon+Waterfall"
  },
  {
    name: "آبشار اوان‌دره (زواردشت)",
    category: "طبیعت",
    region: "شرقی",
    location: "الموت شرقی، دره‌های زواردشت در مسیر اوان",
    description: "طبیعتی پرآب و صخره‌ای در دره‌های منتهی به دریاچه اوان با نسیم خنک تابستانی.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%B2%D9%88%D8%A7%D8%B1%D8%AF%D8%B4%D8%AA",
    mapQuery: "Zavardasht,+Qazvin"
  },
  {
    name: "غار حاجت‌خانه سیردان",
    category: "طبیعت",
    region: "غربی",
    location: "طارم سفلی و حاشیه الموت غربی، نزدیکی سیردان",
    description: "غاری با مناظر چشمگیر طبیعی و تقدس بومی که دارای نقاشی‌ها و حفره‌های طبیعی زیباست.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%B3%DB%8C%D8%B1%D8%AF%D8%A7%D9%86",
    mapQuery: "Sirdan,+Qazvin"
  },
  {
    name: "صخره‌های اندج (دره اندج)",
    category: "طبیعت",
    region: "شرقی",
    location: "الموت شرقی، روستای تاریخی اندج",
    description: "دره‌ای خارق‌العاده با صخره‌های سرخ‌رنگ فرسایشی شبیه به مجسمه‌ها و غارهای کوچک طبیعی صخره‌نوردی.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%A7%D9%86%D8%AF%D8%AC",
    mapQuery: "Andej,+Qazvin"
  },

  // --- روستاهای هدف گردشگری ---
  {
    name: "روستای تاریخی و پلکانی آتان",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، دهستان زوارک",
    description: "روستایی با معماری شگفت‌انگیز پلکانی (بام هر خانه حیاط خانه بالاتر) و بافت کاهگلی سنتی و گویش اصیل تاتی.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%A2%D8%AA%D8%A7%D9%86_(%D9%82%D8%B2%D9%88%DB%8C%D9%86)",
    mapQuery: "Atan,+Qazvin+Province"
  },
  {
    name: "روستای صخره‌ای اندج",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، دره رودخانه اندج",
    description: "روستایی با باغ‌های فراوان گردو و گیلاس، محصور میان صخره‌های عظیم قرمز‌رنگ و چشمه‌سارهای زلال.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%A7%D9%86%D8%AF%D8%AC",
    mapQuery: "Andej,+Qazvin"
  },
  {
    name: "روستای زرآباد و درخت خونبار",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، نزدیک دریاچه اوان",
    description: "روستایی خوش آب و هوا که بقعه امامزاده علی‌اصغر و چنار کهنسال معروف به «درخت خونبار زرآباد» در آن قرار دارد.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%B2%D8%B1%D8%A2%D8%A8%D8%A7%D8%AF_(%D9%82%D8%B2%D9%88%DB%8C%D9%86)",
    mapQuery: "Zarabad,+Qazvin+Province"
  },
  {
    name: "روستای گرمارود سینا",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، پایانه دره الموت به سمت مازندران",
    description: "روستایی بن‌بست و تاریخی با آبشارهای بلند، دیواره‌های صخره‌ای سترگ و بافت روستایی کهن و بااصالت تاتی.",
    wiki: "https://fa.wikipedia.org/wiki/%DA%AF%D8%B1%D9%85%D8%A7%D8%B1%D9%88%D8%AF_%D8%B3%DB%8C%D9%86%D8%A7",
    mapQuery: "Garmarud-e+Sina,+Qazvin"
  },
  {
    name: "روستای گازرخان",
    category: "روستا",
    region: "شرقی",
    location: "پایین‌دست دژ حسن صباح",
    description: "روستای پایلوت گردشگری منطقه، مرکز اصلی باغ‌های گیلاس و زردآلوی الموت با مهمان‌پذیرهای متعدد بوم‌گردی.",
    wiki: "https://fa.wikipedia.org/wiki/%DA%AF%D8%A7%D8%B2%D8%B1%D8%AE%D8%A7%D9%84",
    mapQuery: "Gazor+Khan,+Qazvin"
  },
  {
    name: "روستای کلایه (دره الموت)",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، نزدیک قلعه نویزرشاه",
    description: "روستایی با درخت چنار کهنسال چندهزار ساله و بافت متراکم و پلکانی در دامنه سرسبز کوهستان.",
    wiki: "https://fa.wikipedia.org/wiki/%DA%A9%D9%84%D8%A7%DB%8C%D9%87_(%D9%82%D8%B2%D9%88%DB%8C%D9%86)",
    mapQuery: "Kelayeh,+Qazvin+Province"
  },
  {
    name: "روستای هیر (سرزمین زغال اخته)",
    category: "روستا",
    region: "غربی",
    location: "الموت غربی، دهستان رودبار غربی",
    description: "بزرگ‌ترین تولیدکننده زغال اخته ایران، دارای غار دیدنی لوله‌دل، رودخانه نینه‌رود و باغات پرمحصول.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%87%DB%8C%D8%B1_(%D9%82%D8%B2%D9%88%DB%8C%D9%86)",
    mapQuery: "Hir,+Qazvin+Province"
  },
  {
    name: "روستای سنبل‌آباد",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، منطقه بالارو بار",
    description: "روستایی کوهستانی و دنج با مزارع و شالیزارهای زیبا و باغ‌های فندق و گردو با مردمانی خونگرم و تات‌زبان.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%B3%D9%86%D8%A8%D9%84%E2%80%8C%D8%A2%D8%A8%D8%A7%D8%AF_(%D9%82%D8%B2%D9%88%DB%8C%D9%86)",
    mapQuery: "Sonbolabad,+Qazvin"
  },
  {
    name: "روستای یوج",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی، مرز البرز و مازندران",
    description: "یکی از دورافتاده‌ترین و دست‌نخورده‌ترین روستاهای دره الموت با معماری چوبی و سنتی کهن.",
    wiki: "https://fa.wikipedia.org/wiki/%DB%8C%D9%88%D8%AC",
    mapQuery: "Yuj,+Qazvin+Province"
  },

  // --- اماکن زیارتی و تاریخی ---
  {
    name: "امامزاده علی‌اصغر زرآباد",
    category: "زیارتی",
    region: "شرقی",
    location: "الموت شرقی، روستای زرآباد",
    description: "بقعه متبرک از نوادگان امام موسی کاظم (ع) در کنار درخت مشهور چنار خونبار که هر ساله در عاشورا پذیرای هزاران زائر است.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%B2%D8%B1%D8%A2%D8%A8%D8%A7%D8%AF_(%D9%82%D8%B2%D9%88%DB%8C%D9%86)",
    mapQuery: "Imamzadeh+Ali+Asghar,+Zarabad"
  },
  {
    name: "امامزاده سپه‌سالار (خشکه چال)",
    category: "زیارتی",
    region: "شرقی",
    location: "الموت شرقی، روستای خشکه چال",
    description: "امامزاده‌ای در ارتفاعات صخره‌ای و دامنه‌های بکر با چشم‌انداز دشت و دره‌های دیدنی الموت.",
    wiki: "https://fa.wikipedia.org/wiki/%D8%AE%D8%B4%DA%A9%D9%87%E2%80%8C%DA%86%D8%A7%D9%84",
    mapQuery: "Kheshkeh+Chal,+Qazvin"
  },
  {
    name: "امامزاده اسماعیل فلار",
    category: "زیارتی",
    region: "غربی",
    location: "الموت غربی، روستای فلار",
    description: "بقعه‌ای زیارتی و کهن با درختان توت قدیمی و فضایی باصفا و چشم‌انداز رودخانه‌های الموت غربی.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%81%D9%84%D8%A7%D8%B1",
    mapQuery: "Falar,+Qazvin+Province"
  },
  {
    name: "امامزاده هاشم و یحیی ورکه رود",
    category: "زیارتی",
    region: "شرقی",
    location: "الموت شرقی، روستای ورکه‌رود",
    description: "زیارتگاهی سنتی با معماری گلی و چوبی اصیل الموتی، مورد احترام عمیق مردم منطقه.",
    wiki: "https://fa.wikipedia.org/wiki/%D9%88%D8%B1%DA%A9%D9%87%E2%80%8C%D8%B1%D9%88%D8%AF",
    mapQuery: "Varkeh+Rud,+Qazvin"
  }
];
