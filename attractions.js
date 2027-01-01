const alamutAttractions = [
  {
    name: "قلعه الموت (دژ حسن صباح)",
    category: "تاریخی",
    region: "شرقی",
    location: "نزدیک روستای گازرخان",
    description: "دژی تاریخی در منطقه الموت که به نام حسن صباح و تاریخ اسماعیلیان شناخته می‌شود.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("قلعه الموت"),
    mapQuery: "قلعه الموت گازرخان قزوین"
  },
  {
    name: "قلعه لمبسر",
    category: "تاریخی",
    region: "غربی",
    location: "نزدیک رازمیان",
    description: "یکی از دژهای تاریخی شناخته‌شده منطقه الموت غربی.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("قلعه لمبسر"),
    mapQuery: "قلعه لمبسر رازمیان قزوین"
  },
  {
    name: "قلعه نویزرشاه",
    category: "تاریخی",
    region: "شرقی",
    location: "منطقه الموت",
    description: "از دژهای تاریخی کوهستانی الموت؛ موقعیت دقیق و مسیر دسترسی را پیش از سفر بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("قلعه نویزرشاه"),
    mapQuery: "قلعه نویزرشاه الموت"
  },
  {
    name: "قلعه شیرکوه",
    category: "تاریخی",
    region: "غربی",
    location: "منطقه الموت غربی",
    description: "دژی تاریخی در محدوده الموت غربی؛ برای بازدید، مسیر و امکان دسترسی را از منابع محلی بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("قلعه شیرکوه الموت"),
    mapQuery: "قلعه شیرکوه الموت قزوین"
  },
  {
    name: "کاروانسرای پیچه‌بن",
    category: "تاریخی",
    region: "شرقی",
    location: "گردنه پیچه‌بن",
    description: "بنایی تاریخی در مسیر کوهستانی پیچه‌بن؛ شرایط راه و دسترسی فصلی را پیش از حرکت بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("کاروانسرای پیچه‌بن"),
    mapQuery: "کاروانسرای پیچه‌بن"
  },
  {
    name: "میمون‌دژ",
    category: "تاریخی",
    region: "شرقی",
    location: "منطقه الموت",
    description: "از دژهای تاریخی الموت که نام آن در روایت‌های مربوط به تاریخ اسماعیلیان آمده است.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("میمون دژ"),
    mapQuery: "میمون دژ الموت"
  },
  {
    name: "دریاچه اوان",
    category: "طبیعی",
    region: "شرقی",
    location: "نزدیک روستاهای اوان و زرآباد",
    description: "دریاچه‌ای کوهستانی و از شناخته‌شده‌ترین جاذبه‌های طبیعی الموت.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("دریاچه اوان"),
    mapQuery: "دریاچه اوان قزوین"
  },
  {
    name: "دره و صخره‌های اندج",
    category: "طبیعی",
    region: "شرقی",
    location: "نزدیک روستای اندج",
    description: "محدوده‌ای کوهستانی با چشم‌اندازهای طبیعی و صخره‌ای در نزدیکی روستای اندج.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("اندج الموت"),
    mapQuery: "دره اندج الموت"
  },
  {
    name: "دره نینه‌رود",
    category: "طبیعی",
    region: "غربی",
    location: "الموت غربی",
    description: "دره‌ای طبیعی در منطقه الموت غربی؛ وضعیت مسیر و دسترسی را پیش از سفر بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("نینه رود الموت"),
    mapQuery: "دره نینه رود الموت قزوین"
  },
  {
    name: "قله سیالان",
    category: "طبیعی",
    region: "شرقی",
    location: "مسیر کوهستانی الموت به سمت تنکابن",
    description: "قله‌ای مرتفع در البرز؛ صعود به آن نیازمند آمادگی، تجهیزات و بررسی شرایط هواست.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("قله سیالان"),
    mapQuery: "قله سیالان"
  },
  {
    name: "غار حاجت‌خانه شمس‌کلایه",
    category: "غار و آثار تاریخی",
    region: "شرقی",
    location: "محدوده شمس‌کلایه",
    description: "غاری که با نام حاجت‌خانه شناخته می‌شود؛ موقعیت و امکان بازدید را از اهالی منطقه جویا شوید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("غار حاجت خانه شمس کلایه"),
    mapQuery: "غار حاجت خانه شمس کلایه الموت"
  },
  {
    name: "غار ولی (گوشه‌سر)",
    category: "طبیعی",
    region: "شرقی",
    location: "محدوده گشنه‌رود",
    description: "غاری در منطقه الموت؛ پیش از بازدید، موقعیت دقیق و ایمنی مسیر را بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("غار ولی الموت"),
    mapQuery: "غار ولی الموت گشنه رود"
  },
  {
    name: "چشمه آب‌گرم لترتله",
    category: "چشمه",
    region: "شرقی",
    location: "محدوده گرمارود",
    description: "چشمه‌ای که با نام آب‌گرم لترتله شناخته می‌شود؛ اطلاعات دسترسی و وضعیت آن نیازمند بررسی محلی است.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("چشمه آبگرم لترتله الموت"),
    mapQuery: "چشمه آبگرم لترتله گرمارود"
  },
  {
    name: "دره و چشمه خارود",
    category: "طبیعی",
    region: "غربی",
    location: "الموت غربی",
    description: "محدوده‌ای طبیعی در الموت غربی؛ نام و موقعیت دقیق را پیش از انتشار با منبع محلی تطبیق دهید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("خارود الموت"),
    mapQuery: "خارود الموت قزوین"
  },
  {
    name: "آبشار گرمارود",
    category: "آبشار",
    region: "شرقی",
    location: "محدوده روستای گرمارود",
    description: "آبشاری در محدوده گرمارود؛ میزان آب و دسترسی ممکن است با فصل تغییر کند.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("آبشار گرمارود الموت"),
    mapQuery: "آبشار گرمارود الموت"
  },
  {
    name: "آبشار اوان",
    category: "آبشار",
    region: "شرقی",
    location: "محدوده دریاچه اوان",
    description: "این عنوان را پیش از ثبت در برنامه با منبع محلی بررسی کنید؛ وجود و موقعیت دقیق آن قطعی نیست.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("آبشار اوان الموت"),
    mapQuery: "آبشار اوان الموت"
  },
  {
    name: "روستای گازرخان",
    category: "روستا",
    region: "شرقی",
    location: "نزدیک قلعه الموت",
    description: "روستایی در نزدیکی قلعه الموت و از نقاط شناخته‌شده گردشگری منطقه.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("گازرخان"),
    mapQuery: "روستای گازرخان قزوین"
  },
  {
    name: "روستای هیر",
    category: "روستا",
    region: "غربی",
    location: "الموت غربی",
    description: "روستایی در الموت غربی که به باغ‌ها و محصولات محلی منطقه شناخته می‌شود.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("هیر قزوین"),
    mapQuery: "روستای هیر قزوین الموت"
  },
  {
    name: "روستای زرآباد و چنار کهنسال",
    category: "روستا و میراث طبیعی",
    region: "شرقی",
    location: "نزدیک دریاچه اوان",
    description: "روستای زرآباد در نزدیکی دریاچه اوان قرار دارد و به چنار کهنسال آن شناخته می‌شود.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("چنار خونبار زرآباد"),
    mapQuery: "روستای زرآباد قزوین"
  },
  {
    name: "روستای گرمارود",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی",
    description: "روستایی کوهستانی در منطقه الموت شرقی.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("گرمارود الموت"),
    mapQuery: "روستای گرمارود الموت قزوین"
  },
  {
    name: "روستاهای میلک و دینه‌کوه",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی",
    description: "دو روستا در منطقه الموت؛ برای جزئیات هر روستا می‌توانید اطلاعات محلی را جداگانه اضافه کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("روستای میلک دینه کوه الموت"),
    mapQuery: "روستاهای میلک و دینه کوه الموت"
  },
  {
    name: "روستای آتان",
    category: "روستا",
    region: "شرقی",
    location: "الموت شرقی",
    description: "روستایی کوهستانی در الموت که به بافت پلکانی آن اشاره می‌شود.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("آتان الموت"),
    mapQuery: "روستای آتان الموت قزوین"
  },
  {
    name: "امامزاده علی‌اصغر زرآباد",
    category: "زیارتی و تاریخی",
    region: "شرقی",
    location: "روستای زرآباد",
    description: "زیارتگاهی در روستای زرآباد؛ جزئیات تاریخی را بهتر است با منبع محلی تکمیل کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("امامزاده علی اصغر زرآباد"),
    mapQuery: "امامزاده علی اصغر زرآباد قزوین"
  },
  {
    name: "امامزاده سپهسالار",
    category: "زیارتی و تاریخی",
    region: "شرقی",
    location: "محدوده خشچال",
    description: "زیارتگاهی در منطقه الموت؛ محل دقیق و مسیر دسترسی را پیش از سفر بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("امامزاده سپهسالار الموت"),
    mapQuery: "امامزاده سپهسالار خشچال الموت"
  },
  {
    name: "امامزاده هاشم و هارون",
    category: "زیارتی و تاریخی",
    region: "غربی",
    location: "الموت غربی",
    description: "زیارتگاهی در الموت غربی؛ برای ثبت نشانی دقیق، اطلاعات محلی را بررسی کنید.",
    wiki: "https://fa.wikipedia.org/w/index.php?search=" + encodeURIComponent("امامزاده هاشم و هارون الموت"),
    mapQuery: "امامزاده هاشم و هارون الموت غربی"
  }
];
