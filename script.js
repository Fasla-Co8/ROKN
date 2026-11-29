/* ==========================================================================
   ROKN (ركن) – الإعدادات والبيانات الرئيسية (سهلة التعديل)
   ==========================================================================
   يمكنك تعديل روابط التواصل الاجتماعي ورابط ماسنجر والخدمات والمنتجات
   وآراء العملاء من هذا القسم فقط دون الحاجة لتعديل صفحات HTML.
   ========================================================================== */

var ROKN_CONFIG = {
  /* ------------------------------------------------------------------------
     1. رابط فيسبوك ماسنجر الرسمي (استبدل YOUR_ROKN_PAGE_USERNAME باسم الصفحة)
     مثال: "https://m.me/rokn.educational"
     ------------------------------------------------------------------------ */
  messengerBaseUrl: "https://m.me/YOUR_ROKN_PAGE_USERNAME",

  /* الرسالة الافتراضية لزر التواصل العائم */
  defaultMessengerGreeting: "مرحباً ركن، أود الاستفسار عن الخدمات والمنتجات المتاحة لديكم.",

  /* ------------------------------------------------------------------------
     2. روابط حسابات التواصل الاجتماعي الرسمية
     ------------------------------------------------------------------------ */
  socialLinks: {
    facebook: "https://www.facebook.com/share/1EHvMUD3CP/",
    instagram: "https://www.instagram.com/rokn.servics?jplx=MmpxeHVtOHBlOHUz",
    tiktok: "https://www.tiktok.com/@rokn.servics?is_from_webapp=1&sender_device=pc",
    youtube: "https://youtube.com/@rokn.servics?si=TMczoi9cQN3BtwrS"
  },

  /* ------------------------------------------------------------------------
     3. بيانات التواصل (نصوص توضيحية قابلة للتعديل)
     ------------------------------------------------------------------------ */
  contact: {
    email: "roknalwasael2005@gmail.com",
    hours: "السبت – الخميس: 9:00 صباحاً – 6:00 مساءً"
  },

  /* ------------------------------------------------------------------------
     4. قائمة الخدمات الكاملة (15 خدمة – بطاقات خطط بدون صور أو رموز أو أسعار)
     ------------------------------------------------------------------------ */
  services: [
    {
      id: "academic-edtech-services",
      number: "09",
      featured: true,
      title: "الخدمات الطلابية وتكنولوجيا التعليم",
      category: "الخدمة الرئيسية المتكاملة",
      shortDesc: "حزمة شاملة مخصصة لطلاب الجامعات تغطي الجانب العملي والأكاديمي والتقني من التأسيس حتى التخرج.",
      fullDesc: "نقدم لطلاب الجامعات باقة متكاملة من الخدمات التدريبية والأكاديمية والتقنية المصممة لمساعدتك في إنجاز المقررات والتكليفات ومشاريع التخرج بأعلى احترافية.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "كورسات برامج تكنولوجيا التعليم",
        "كورسات برامج Microsoft Office (Word - Excel - PowerPoint)",
        "شرح الخدمات والمنصات الجامعية",
        "كورسات أساسيات التعامل مع اللابتوب",
        "تحويل الكتب الجامعية من PDF إلى Word",
        "تنفيذ مشاريع التخرج",
        "تنسيق الأبحاث والتكليفات على Word",
        "تصميم العروض التقديمية وعروض التخرج PowerPoint"
      ],
      benefits: [
        "إتقان الأدوات والبرامج الأساسية المطلوبة في الدراسة وسوق العمل التربوي.",
        "توفير الوقت والجهد في تنسيق الأبحاث والتكليفات ومشاريع التخرج.",
        "متابعة عملية خطوة بخطوة تناسب مستوى الطالب الجامعي."
      ],
      audience: [
        "طلاب وطالبات الجامعات والمعاهد بمختلف التخصصات.",
        "طلاب فرق التخرج الباحثون عن تنفيذ وعرض متميز لمشاريعهم.",
        "المبتدئون الراغبون في إتقان الحاسب وبرامج الأوفيس والمنصات الجامعية."
      ]
    },
    {
      id: "professional-powerpoint",
      number: "01",
      title: "عروض PowerPoint احترافية",
      category: "العروض التقديمية",
      shortDesc: "عرض تقديمي مصمم حسب موضوعك بمحتوى منظم وشرائح تفاعلية جذابة.",
      fullDesc: "نصمم عروض PowerPoint احترافية تبرز أفكارك بوضوح وإبداع، مع تنظيم منطقي للمحتوى وحركات انتقال متزنة تناسب المناقشات الأكاديمية والمهنية.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "عرض تقديمي مخصص حسب موضوعك",
        "محتوى منظم وتنسيق بصري متوازن",
        "تصميم احترافي وشرائح تفاعلية",
        "مناسب للمشاريع الدراسية والجامعية",
        "مناسب للعروض العملية والبحوث والمناقشات",
        "مناسب للمحاضرات والدورات التدريبية"
      ],
      benefits: [
        "ترك انطباع قوي واحترافي أمام لجان التحكيم أو الجمهور.",
        "تبسيط المعلومات المعقدة في شرائح واضحة وسهلة المتابعة.",
        "تسليم ملف قابل للتعديل والعرض بسلاسة."
      ],
      audience: [
        "طلاب المدارس والجامعات في المشاريع والمناقشات.",
        "المحاضرون والمدربون ومقدمو الدورات.",
        "الشركات وأصحاب العروض العملية."
      ]
    },
    {
      id: "professional-word-docs",
      number: "02",
      title: "تصميم أوراق Word احترافية",
      category: "التنسيق والمستندات",
      shortDesc: "أوراق عمل ومستندات منسقة باحترافية وجاهزة للطباعة والتعديل المباشر.",
      fullDesc: "نحوّل ملفاتك وأوراق العمل إلى مستندات Word مرتبة بصرياً، بهوامش مضبوطة وخطوط واضحة وجداول منظمة تجعل القراءة والطباعة غاية في السهولة.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "إعداد وتنسيق أوراق عمل احترافية",
        "تنسيق شامل للعناوين والفقرات والجداول",
        "تصميم جذاب يراعي وضوح القراءة",
        "ملفات جاهزة للطباعة بجودة عالية",
        "إمكانية التعديل بسهولة في أي وقت"
      ],
      benefits: [
        "مظهر منظم يرفع من قيمة المحتوى التعليمي أو الإداري.",
        "توفير ساعات طويلة من ضبط التنسيق والهوامش.",
        "توافق تام مع مختلف إصدارات Microsoft Word."
      ],
      audience: [
        "المعلمون والمعلمات لإعداد أوراق العمل والاختبارات.",
        "الطلاب والباحثون لتنسيق التقارير والأبحاث.",
        "المكاتب والمؤسسات التعليمية."
      ]
    },
    {
      id: "educational-flashcards",
      number: "03",
      title: "كروت تعليمية Flashcards",
      category: "الوسائل التأسيسية",
      shortDesc: "كروت ملخصة لكل المواد تسهل الفهم والحفظ ومناسبة لجميع المراحل الدراسية.",
      fullDesc: "نصمم كروت تعليمية (Flashcards) مركزة ومنظمة تغطي المواد الأساسية وتساعد المتعلم على المراجعة السريعة وتثبيت المعلومات بطريقة بصرية ممتعة.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/letters-numbers.jpg",
      includes: [
        "تغطية شاملة للمواد: عربي، رياضيات، علوم، اجتماعيات",
        "ملخصات سريعة ومركزة لأهم المفاهيم",
        "تصميم يسهل الفهم والحفظ السريع",
        "مناسبة لكل المراحل الدراسية",
        "ملفات جاهزة للطباعة والقص والاستخدام المباشر"
      ],
      benefits: [
        "تحويل المراجعة إلى نشاط سريع ومحبب للطالب.",
        "تركيز المعلومات الأساسية في بطاقات سهلة الحمل والاسترجاع.",
        "تدعم الاستذكار الفردي والأنشطة الصفية الجماعية."
      ],
      audience: [
        "طلاب المراحل الابتدائية والإعدادية والثانوية.",
        "أولياء الأمور والمعلمون في الحصص والدروس.",
        "مراكز التقوية والسناتر التعليمية."
      ]
    },
    {
      id: "website-design",
      number: "04",
      title: "تصميم موقع إلكتروني",
      category: "الحلول الرقمية",
      shortDesc: "موقع عصري يعكس هويتك الرقمية بأداء عالٍ وتجاوب كامل مع كافة الأجهزة.",
      fullDesc: "نساعدك في بناء حضورك الرقمي عبر موقع إلكتروني متكامل يعرض خدماتك ومنتجاتك باحترافية، مع تجربة استخدام سلسة على الحاسب والهاتف.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "تصميم عصري يعبر عن هويتك الرقمية",
        "تجاوب كامل مع الموبايل والتابلت والكمبيوتر",
        "سرعة تحميل وأداء عالٍ ومستقر",
        "لوحة تحكم سهلة لإدارة المحتوى"
      ],
      benefits: [
        "تعزيز ثقة العملاء وظهور مشروعك بشكل احترافي.",
        "وصول أسهل لخدماتك ومنتجاتك على مدار الساعة.",
        "بنية مرنة قابلة للتطوير مع نمو نشاطك."
      ],
      audience: [
        "المعلمون والمدربون والمشاريع التعليمية.",
        "الأكاديميات والسناتر والمدارس الخاصة.",
        "أصحاب الأعمال والمشاريع الناشئة."
      ]
    },
    {
      id: "content-improvement",
      number: "05",
      title: "تحسين وتطوير المحتوى",
      category: "التحرير والصياغة",
      shortDesc: "مراجعة لغوية وتصحيح شامل مع صياغة احترافية للمحتوى التعليمي والتجاري والإعلاني.",
      fullDesc: "نعيد صياغة ومراجعة نصوصك بدقة لنضمن خلوها من الأخطاء الإملائية واللغوية، مع إضافة لمسات أسلوبية واضحة ومؤثرة تصل لجمهورك بفاعلية.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/books-collection.jpg",
      includes: [
        "مراجعة وتصحيح الأخطاء اللغوية والإملائية",
        "إعادة صياغة واضحة تضيف لمسات احترافية",
        "تطوير المحتوى التعليمي والدراسي",
        "تحسين المحتوى التجاري والإعلاني والتسويقي"
      ],
      benefits: [
        "نصوص سليمة لغوياً ومقنعة للقارئ.",
        "توحيد نبرة الخطاب بما يناسب الفئة المستهدفة.",
        "وضوح الفكرة وسرعة إيصال الرسالة."
      ],
      audience: [
        "مقدمو الدورات وصناع المحتوى التعليمي.",
        "أصحاب المتاجر والصفحات التجارية والإعلانية.",
        "الطلاب والباحثون الراغبون في تدقيق أعمالهم."
      ]
    },
    {
      id: "motivational-coloring-books",
      number: "06",
      title: "كتب تلوين تعليمية تحفيزية",
      category: "إصدارات مخصصة للأطفال",
      shortDesc: "كتب تلوين مخصصة بصور طفلك في المهنة التي يحبها لتعزيز الثقة والإبداع.",
      fullDesc: "نبتكر كتب تلوين خاصة تحمل اسم وصورة طفلك في مهنته المفضلة كطيار أو طبيب أو رائد فضاء، ليعيش تجربة تعلّم ممتعة تغرس فيه الطموح وحب الاستكشاف.",
      image: "assets/images/coloring-drawing.jpg",
      galleryImage: "assets/images/coloring-drawing.jpg",
      includes: [
        "رسومات تلوين بصور طفلك في المهنة التي يحبها (طيار، دكتور، رائد فضاء...)",
        "تجربة تعلّم ممتعة ومخصصة باسم الطفل",
        "تعزيز الثقة بالنفس وبناء الطموح المبكر",
        "تنمية الإبداع والخيال والمهارات الحركية",
        "تصميم قابل للتخصيص بالكامل حسب رغبتك"
      ],
      benefits: [
        "ارتباط عاطفي إيجابي للطفل بكتابه الخاص.",
        "هدية تربوية مبتكرة تشجع الطفل على القراءة والتلوين.",
        "تقليل الاعتماد على الشاشات عبر نشاط ورقي محبب."
      ],
      audience: [
        "الآباء والأمهات الباحثون عن هدية تعليمية مميزة لأطفالهم.",
        "رياض الأطفال والحضانات في حفلات التكريم والمناسبات."
      ]
    },
    {
      id: "google-classroom-setup",
      number: "07",
      title: "إعداد وإدارة Google Classroom",
      category: "التعليم الإلكتروني",
      shortDesc: "تنظيم الفصول الرقمية والمحتوى والواجبات والاختبارات لبيئة تعلم منظمة.",
      fullDesc: "نساعد المعلمين والأكاديميات على تأسيس وإدارة فصولهم الدراسية عبر Google Classroom باحترافية، بما يسهل متابعة الطلاب وتنظيم المواد والاختبارات.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "تنظيم المحتوى والدروس والمواد التعليمية",
        "إعداد وترتيب الواجبات والاختبارات الإلكترونية",
        "تنسيق الإعلانات والتنبيهات الصفية",
        "إدارة المتعلمين وتوزيع المجموعات لبيئة تعلم أفضل"
      ],
      benefits: [
        "فصل رقمي منظم وسهل الوصول للطلاب وأولياء الأمور.",
        "توفير وقت المعلم في رفع الملفات ومتابعة التسليمات.",
        "أرشفة مرتبة لكافة الأنشطة والدرجات."
      ],
      audience: [
        "المعلمون والمعلمات في المدارس والتعليم عن بُعد.",
        "السناتر والمراكز التدريبية والدورات الأونلاين."
      ]
    },
    {
      id: "qr-code-conversion",
      number: "08",
      title: "تحويل أي محتوى لـ QR Code",
      category: "الربط الذكي السريع",
      shortDesc: "تحويل الروابط والملفات والصور والفيديوهات والمواقع والمنتجات إلى رموز QR جاهزة مع تسليم سريع.",
      fullDesc: "نحول أي محتوى رقمي أو تعريفي إلى رمز QR Code واضح وعالي الدقة وسريع المسح، مناسب للطباعة على الكتب والأوراق والمطويات والمنتجات.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "تحويل الروابط والمواقع الإلكترونية لـ QR Code",
        "تحويل الملفات والمستندات والكتب لـ QR Code",
        "تحويل الصور والفيديوهات التعليمية لـ QR Code",
        "تحويل صفحات المنتجات وحسابات التواصل مع تسليم سريع"
      ],
      benefits: [
        "وصول فوري للمحتوى عبر كاميرا الهاتف دون كتابة روابط.",
        "إضافة تفاعلية ذكية للأوراق التعليمية والمطبوعات.",
        "دقة عالية في الطباعة وسرعة في التنفيذ والتسليم."
      ],
      audience: [
        "المعلمون لربط أوراق العمل بشروحات الفيديو.",
        "الشركات والمطاعم والمتاجر لعرض القوائم والمنتجات.",
        "الطلاب لإدراج المصادر الرقمية في أبحاثهم."
      ]
    },
    {
      id: "senior-2027-frames",
      number: "10",
      title: "فريمات Senior 2027",
      category: "تصميمات التخرج",
      shortDesc: "فريم تصوير مخصص للخريجين بالاسم والكلية والشكل الذي تختاره.",
      fullDesc: "نصمم فريمات تصوير مميزة لخريجي دفعة Senior 2027 بتفاصيل دقيقة تشمل الاسم والكلية والشعار والألوان المفضلة لتوثيق أجمل لحظات التخرج.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "تصميم مخصص بالاسم والكلية والتخصص",
        "تخصيص الألوان والشكل والزخارف حسب ذوقك",
        "إعداد ملفات جاهزة للطباعة أو النشر الرقمي",
        "تصميم فردي أو موحد لمجموعات الدفعة"
      ],
      benefits: [
        "تخليد ذكرى التخرج بهوية خاصة ومميزة.",
        "جودة طباعة حادة وألوان متناسقة في الصور.",
        "مرونة كاملة في التعديل قبل الاعتماد النهائي."
      ],
      audience: [
        "طلاب وطالبات الجامعات والمعاهد خريجو 2027.",
        "لجان تنظيم حفلات التخرج والفوتوداي."
      ]
    },
    {
      id: "graduation-frames-certificates",
      number: "11",
      title: "براويز وشهادات تخرج",
      category: "هدايا وتذكار التخرج",
      shortDesc: "برواز مجمع صور على شكل كاب التخرج أو رقم الدفعة، وشهادة تخرج مصممة باسمك.",
      fullDesc: "نجمع ذكرياتك في برواز فني متقن على شكل قبعة التخرج أو رقم الدفعة مع شهادة تخرج مصممة خصيصاً باسم الخريج لتكون أرقى هدية وتذكار.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "برواز مجمع صور على شكل كاب التخرج أو رقم الدفعة",
        "تصميم شهادة تخرج فاخرة باسم الخريج",
        "تنسيق احترافي للصور والخطوط التقديرية",
        "تجهيز ملفات عالية الدقة جاهزة للطباعة والتأطير"
      ],
      benefits: [
        "هدية تخرج شخصية تحمل قيمة معنوية عالية.",
        "جمع أهم اللحظات والأصدقاء في تصميم واحد متكامل.",
        "إخراج طباعي راقٍ مناسب للأحجام المختلفة."
      ],
      audience: [
        "الخريجون والأهل والأصدقاء الباحثون عن هدية تخرج مميزة.",
        "المدارس والجامعات لتكريم المتفوقين والخريجين."
      ]
    },
    {
      id: "educational-wall-charts",
      number: "12",
      title: "لوحات حائط تعليمية",
      category: "تجهيز الفصول والبيئات",
      shortDesc: "لوحات أيام الأسبوع والحروف والأرقام والفصول بألوان مبهجة وآمنة للمدارس والحضانات والسناتر.",
      fullDesc: "نصمم لوحات حائط تعليمية واضحة ومبهجة تحوّل جدران الفصول وغرف الأطفال إلى مساحة تعلم بصري مستمرة ومشجعة.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/letters-numbers.jpg",
      includes: [
        "لوحات أيام الأسبوع والفصول الأربعة",
        "لوحات الحروف العربية والإنجليزية والأرقام",
        "مناسبة للمدارس والحضانات والسناتر وغرف الأطفال",
        "خامات وتصميمات آمنة على الأطفال",
        "ألوان مبهجة تعزز التعلم البصري الممتع"
      ],
      benefits: [
        "ترسيخ المعلومات اليومية عبر التكرار البصري الطبيعي.",
        "تزيين الفصول التعليمية بشكل هادف ومنظم.",
        "وضوح الخطوط والأشكال من مختلف زوايا الغرفة."
      ],
      audience: [
        "رياض الأطفال والحضانات والمدارس الابتدائية.",
        "السناتر التعليمية ومراكز تنمية المهارات.",
        "أولياء الأمور لتجهيز ركن تعليمي في المنزل."
      ]
    },
    {
      id: "mind-and-concept-maps",
      number: "13",
      title: "خرائط ذهنية وخرائط مفاهيم",
      category: "التلخيص وتنظيم الأفكار",
      shortDesc: "تصميم خرائط ذهنية ومفاهيم لتنظيم الأفكار وتسهيل الفهم والحفظ لطلاب الجامعة والمشاريع.",
      fullDesc: "نحول الدروس والفصول الدراسية الكثيفة والأفكار البحثية إلى خرائط ذهنية وخرائط مفاهيم مرتبة بصرياً تختصر وقت المذاكرة وترفع جودة الاستيعاب.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "تنظيم الأفكار والمحاور الرئيسية والفرعية",
        "تسهيل الفهم والحفظ والربط المنطقي",
        "توفير الوقت والجهد في المراجعة",
        "مخصصة لطلاب الجامعة والأبحاث والمشاريع"
      ],
      benefits: [
        "رؤية الصورة الكاملة للمادة أو المشروع في صفحة واحدة.",
        "تحسين التذكر البصري أثناء الامتحانات والمناقشات.",
        "إخراج منظم قابل للطباعة أو العرض في الشرائح."
      ],
      audience: [
        "طلاب الجامعات والدراسات العليا.",
        "الطلاب في المراحل المدرسية وأصحاب المشاريع."
      ]
    },
    {
      id: "id-cards-design",
      number: "14",
      title: "تصميم ID Cards – بطاقات هوية وحضور",
      category: "الهوية المؤسسية",
      shortDesc: "بطاقات هوية وحضور احترافية لشركتك أو مؤسستك أو طلابك بهوية متناسقة وجاهزة للطباعة.",
      fullDesc: "نصمم بطاقات هوية وحضور (ID Cards) متكاملة تعكس هوية مؤسستك أو مدرستك أو شركتك بدقة، مع مراعاة وضوح البيانات وإمكانية دمج رموز QR.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      includes: [
        "بطاقات هوية وحضور للشركات والمؤسسات",
        "بطاقات تعريفية للطلاب والمعلمين والسناتر",
        "تصميم احترافي بهوية بصرية تناسب نشاطك",
        "ملفات جاهزة للطباعة بأعلى جودة ودقة"
      ],
      benefits: [
        "تنظيم الحضور والهوية داخل المؤسسة أو الفعاليات.",
        "مظهر رسمي موحد يعزز الاحترافية والانتماء.",
        "إمكانية إضافة الصور الشخصية والباركود أو QR Code."
      ],
      audience: [
        "المدارس والجامعات والسناتر التعليمية.",
        "الشركات والمؤسسات والجمعيات والفعاليات."
      ]
    },
    {
      id: "brochures-design",
      number: "15",
      title: "تصميم مطويات Brochures",
      category: "المطبوعات التعريفية",
      shortDesc: "مطويات احترافية بمحتوى منظم للشركات والمدارس والمطاعم والمناسبات والجمعيات.",
      fullDesc: "نصمم مطويات (Brochures) ثنائية وثلاثية الطيّ بتوزيع مدروس للنصوص والصور يبرز رسالتك التعريفية أو التوعوية أو الترويجية بأفضل شكل طباعي.",
      image: "assets/images/services-showcase.jpg",
      galleryImage: "assets/images/books-collection.jpg",
      includes: [
        "تصميم مطويات للشركات والمدارس والسناتر",
        "تصميم مطويات للمطاعم والمناسبات والجمعيات",
        "تنسيق احترافي ومحتوى منظم وسهل التصفح",
        "مقاسات ومطويات جاهزة للطباعة أو المشاركة الرقمية"
      ],
      benefits: [
        "عرض شامل ومنظم لخدماتك أو فعاليتك في مطبوعة واحدة.",
        "جذب انتباه القارئ بتصميم متوازن وألوان متناسقة.",
        "جاهزية كاملة للمطابع بمواصفات ألوان وقطع دقيقة."
      ],
      audience: [
        "المدارس والحضانات والجمعيات الخيرية والتوعوية.",
        "الشركات والمطاعم ومنظمو المؤتمرات والمناسبات."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     5. منتجات وأقسام متجر ركن (7 أقسام أساسية - ماركت بليس بدون أسعار)
     ------------------------------------------------------------------------ */
  products: [
    {
      id: "kids-books",
      title: "كتب الأطفال",
      filterGroup: "books",
      ageFilter: "all-ages",
      categoryLabel: "تنمية المعرفة والقراءة",
      ageGroup: "3 – 10 سنوات",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "مجموعة مختارة من كتب الأطفال التعليمية والترفيهية التي تنمي الفضول وحب الاستطلاع.",
      fullDesc: "تضم فئة كتب الأطفال في ركن باقة متنوعة من الإصدارات المصممة بلغة عربية سليمة ورسوم توضيحية مشرقة، تساعد الطفل على اكتشاف العالم من حوله واكتساب مهارات القراءة والفهم المبكر بأسلوب مشوق.",
      image: "assets/images/books-collection.jpg",
      galleryImage: "assets/images/about-workspace.jpg",
      features: [
        "طباعة فاخرة بأوراق متينة ومناسبة لاستخدام الأطفال اليومي.",
        "محتوى معرفي مبسط يجمع بين المعلومة الدقيقة والمتعة البصرية.",
        "تدرج مدروس في المفردات يناسب القراءة المشتركة والمستقلة."
      ],
      learningGoals: [
        "تعزيز حب القراءة وبناء عادة المطالعة منذ الصغر.",
        "توسيع المفردات اللغوية والقدرة على التعبير.",
        "تحفيز التفكير والأسئلة الاستكشافية لدى الطفل."
      ]
    },
    {
      id: "coloring-books",
      title: "كتب التلوين للأطفال",
      filterGroup: "art",
      ageFilter: "early",
      categoryLabel: "الفنون والتركيز",
      ageGroup: "3 – 8 سنوات",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "كتب تلوين برسومات جذابة وأنشطة ممتعة تطلق العنان لخيال الطفل وتقوي عضلات اليد.",
      fullDesc: "صُممت كتب التلوين للأطفال بعناية لتجمع بين الرسومات الواضحة ذات المساحات المريحة للتلوين والأنشطة التفاعلية اللطيفة، مما يساعد الطفل على التحكم بالقلم وتنمية الذائقة اللونية.",
      image: "assets/images/coloring-drawing.jpg",
      galleryImage: "assets/images/store-drawing-books.jpg",
      features: [
        "خطوط واضحة وعريضة مناسبة لأيدي الأطفال في المراحل المبكرة.",
        "ورق سميك يمنع تسرب الألوان الخشبية والشمعية والفلوماستر.",
        "تنوع في الموضوعات بين الطبيعة والحيوانات والأشكال الهندسية."
      ],
      learningGoals: [
        "تطوير التآزر البصري الحركي والمهارات الحركية الدقيقة.",
        "زيادة التركيز والصبر وإتمام المهام بإتقان.",
        "التعرف على الألوان وتنسيقها بإبداع."
      ]
    },
    {
      id: "arabic-letters",
      title: "كتب الحروف العربية",
      filterGroup: "letters",
      ageFilter: "early",
      categoryLabel: "التأسيس اللغوي",
      ageGroup: "3 – 7 سنوات",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "كتب تأسيسية لتعليم الحروف العربية نطقاً وكتابةً عبر التمارين المصورة والتتبع.",
      fullDesc: "تأخذ كتب الحروف العربية الطفل في رحلة ممتعة للتعرف على أشكال الحروف في أول الكلمة ووسطها وآخرها، مع تدريبات تتبع واضحة وكلمات مصورة من بيئة الطفل لربط الحرف بالصوت والصورة.",
      image: "assets/images/store-arabic-letters.jpg",
      galleryImage: "assets/images/letters-numbers.jpg",
      features: [
        "توضيح اتجاه كتابة كل حرف بخطوات مرقمة وسهلة.",
        "تمارين ربط وتوصيل وتلوين لكل حرف لترسيخ التذكر.",
        "أمثلة مصورة واضحة تزيد حصيلة الطفل من المفردات العربية."
      ],
      learningGoals: [
        "إتقان نطق الحروف العربية ومخارجها بشكل سليم.",
        "القدرة على تمييز شكل الحرف وكتابته بثقة.",
        "التمهيد السلس لقراءة الكلمات والجمل القصيرة."
      ]
    },
    {
      id: "english-letters",
      title: "كتب الحروف الإنجليزية",
      filterGroup: "letters",
      ageFilter: "early",
      categoryLabel: "اللغات والمهارات",
      ageGroup: "4 – 8 سنوات",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "كتب تفاعلية لتعليم الحروف الإنجليزية الكبيرة والصغيرة بطريقة مبسطة وممتعة.",
      fullDesc: "تساعد كتب الحروف الإنجليزية الأطفال على تعلم الحروف الكبيرة والصغيرة (Uppercase & Lowercase) مع أصواتها الأساسية وكلمات مصورة مألوفة، بأسلوب تدريبي تدريجي يحفز الطفل على الممارسة.",
      image: "assets/images/store-english-letters.jpg",
      galleryImage: "assets/images/letters-numbers.jpg",
      features: [
        "تدريبات تتبع مزدوجة للحرف الكبير والحرف الصغير.",
        "ربط كل حرف بكلمات وصور مبهجة تسهل الحفظ.",
        "أنشطة مراجعة دورية بعد كل مجموعة حروف."
      ],
      learningGoals: [
        "التمييز البصري والكتابي بين الحروف الإنجليزية.",
        "اكتساب مفردات أساسية أولية بطريقة طبيعية.",
        "تأسيس مهارات القراءة والكتابة المبكرة باللغة الإنجليزية."
      ]
    },
    {
      id: "numbers-books",
      title: "كتب الأرقام",
      filterGroup: "letters",
      ageFilter: "early",
      categoryLabel: "الرياضيات المبكرة",
      ageGroup: "3 – 8 سنوات",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "كتب متدرجة لتعلم الأرقام ومهارات العد والجمع والطرح البسيط بأسلوب بصري شيق.",
      fullDesc: "تحول كتب الأرقام المفاهيم الحسابية الأولى إلى تجربة ملموسة ومحببة، من خلال عد الأشكال والرسوم وتتبع كتابة الأرقام ومقارنة الكميات، وصولاً إلى عمليات الجمع والطرح الأولية.",
      image: "assets/images/store-numbers-books.jpg",
      galleryImage: "assets/images/letters-numbers.jpg",
      features: [
        "تدرج واضح من تعلم العد البسيط إلى العمليات الأساسية.",
        "تمارين بصرية تستخدم الفواكه والمكعبات والأشكال المألوفة.",
        "مساحات مريحة للتدرب على كتابة الرقم أكثر من مرة."
      ],
      learningGoals: [
        "إتقان العد والربط بين الرقم والكمية الفعلية.",
        "تنمية التفكير المنطقي ومهارات حل المشكلات البسيطة.",
        "بناء ثقة الطفل في مادة الرياضيات منذ الخطوات الأولى."
      ]
    },
    {
      id: "drawing-books",
      title: "كتب الرسم",
      filterGroup: "art",
      ageFilter: "all-ages",
      categoryLabel: "الإبداع الفني",
      ageGroup: "4 – 12 سنة",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "كتب لتعليم خطوات الرسم وتنمية المهارات الفنية والتعبير الإبداعي لدى الأطفال.",
      fullDesc: "ترشد كتب الرسم الطفل خطوة بخطوة لرسم الحيوانات والأشكال والطبيعة انطلاقاً من الأشكال الهندسية البسيطة، مما يمنح الطفل ثقة كبيرة في قدرته على الرسم الحر والتعبير عن أفكاره.",
      image: "assets/images/store-drawing-books.jpg",
      galleryImage: "assets/images/coloring-drawing.jpg",
      features: [
        "تقسيم كل رسمة إلى خطوات بسيطة واضحة من 4 إلى 6 مراحل.",
        "مساحات تطبيق واسعة مخصصة للرسم مباشرة داخل الكتاب.",
        "تشجيع الطفل على إضافة لمساته الخاصة بعد إتقان الشكل الأساسي."
      ],
      learningGoals: [
        "تنمية الحس الفني والقدرة على الملاحظة الدقيقة.",
        "تعزيز الثقة بالنفس من خلال إنجاز لوحات جميلة خطوة بخطوة.",
        "تحويل وقت الفراغ إلى نشاط إبداعي مثمر."
      ]
    },
    {
      id: "kids-stories",
      title: "قصص الأطفال",
      filterGroup: "books",
      ageFilter: "all-ages",
      categoryLabel: "الخيال والقيم التربوية",
      ageGroup: "3 – 10 سنوات",
      availability: "متوفر للطلب عبر ماسنجر",
      shortDesc: "قصص أطفال مصورة تحمل قيماً تربوية نبيلة ورسوماً آسرة تفتح آفاق الخيال.",
      fullDesc: "تقدم قصص الأطفال من ركن حكايات دافئة تغرس قيم الصدق والتعاون والفضول العلمي وحب الخير، مع رسوم ملونة متقنة وأسلوب سردي مشوق يناسب القراءة قبل النوم أو في الأنشطة الصفية.",
      image: "assets/images/store-kids-stories.jpg",
      galleryImage: "assets/images/books-collection.jpg",
      features: [
        "حبكة قصصية مناسبة للأطفال بعيدة عن التعقيد ومليئة بالدفء.",
        "قيم تربوية واضحة ومباشرة مستلهمة من واقع الطفل.",
        "أسئلة نقاشية لطيفة في نهاية كل قصة لتعزيز الحوار الأسري."
      ],
      learningGoals: [
        "غرس القيم الإيجابية والذكاء العاطفي لدى الطفل.",
        "تنمية مهارة الاستماع والتركيز والخيال الإبداعي.",
        "تقوية الروابط الأسرية عبر وقت القراءة المشترك."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     6. آراء العملاء (نماذج توضيحية لحين إضافة التقييمات الفعلية)
     ------------------------------------------------------------------------ */
  reviews: [
    {
      name: "أ. سارة المنصور",
      role: "معلمة رياض أطفال · نموذج رأي توضيحي",
      initials: "س م",
      rating: 5,
      text: "وسائل ركن ساعدتني كثيراً في تنظيم ركن الحروف داخل الفصل؛ جودة الطباعة والألوان جذبت الأطفال وجعلت الحصة أكثر تفاعلاً وحيوية."
    },
    {
      name: "م. خالد العبدالله",
      role: "ولي أمر · نموذج رأي توضيحي",
      initials: "خ ع",
      rating: 5,
      text: "طلبت مجموعة كتب الحروف والأرقام والتلوين لطفلي عبر ماسنجر، وكانت تجربة التواصل سريعة والكتب رائعة وخامتها ممتازة ومشجعة على التعلم."
    },
    {
      name: "أ. نورة القحطاني",
      role: "مديرة روضة تعليمية · نموذج رأي توضيحي",
      initials: "ن ق",
      rating: 5,
      text: "تعاونّا مع ركن لتجهيز أركان القراءة والأنشطة في فصولنا، والنتيجة كانت بيئة صفية مرتبة ومبهجة حازت إعجاب المعلمات وأولياء الأمور."
    },
    {
      name: "د. ريم الحسن",
      role: "أخصائية تربوية · نموذج رأي توضيحي",
      initials: "ر ح",
      rating: 5,
      text: "التدرج المدروس في كتب الأرقام والرسم يراعي قدرات الطفل الحقيقية دون تعقيد، ويحفز الفضول الطبيعي لديه بطريقة ذكية وآمنة."
    },
    {
      name: "أ. طارق الشريف",
      role: "أب لثلاثة أطفال · نموذج رأي توضيحي",
      initials: "ط ش",
      rating: 5,
      text: "قصص الأطفال وكتب التلوين أصبحت جزءاً من روتيننا المسائي في المنزل؛ أسلوب بسيط وراقٍ وقيم جميلة تترك أثراً طيباً."
    }
  ]
};

/* ==========================================================================
   الوظائف المساعدة والتفاعل (Vanilla JavaScript)
   ========================================================================== */

function buildMessengerUrl(messageText) {
  var base = (ROKN_CONFIG.messengerBaseUrl || "").replace(/\/+$/, "");
  var encoded = encodeURIComponent(messageText || ROKN_CONFIG.defaultMessengerGreeting);
  return base + "?text=" + encoded;
}

function getServiceBookingUrl(serviceTitle) {
  var msg = "مرحباً ركن، أريد الاستفسار وحجز خدمة " + serviceTitle + ". من فضلكم أرسلوا لي التفاصيل.";
  return buildMessengerUrl(msg);
}

function getProductOrderUrl(productTitle) {
  var msg = "مرحباً ركن، أريد طلب المنتج التالي: " + productTitle + ". من فضلكم أرسلوا لي تفاصيل الطلب.";
  return buildMessengerUrl(msg);
}

function getQueryParam(name) {
  var search = window.location.search || "";
  if (!search) return "";
  var params = new URLSearchParams(search);
  return params.get(name) || "";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getMessengerIconSvg() {
  return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.912 1.454 5.512 3.727 7.211V22l3.405-1.869c.909.252 1.871.388 2.868.388 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2zm.993 12.468-2.546-2.716-4.968 2.716 5.465-5.8 2.608 2.716 4.906-2.716-5.465 5.8z"/></svg>';
}

function getCheckIconSvg() {
  return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" width="14" height="14" aria-hidden="true"><polyline points="4 10 8.5 14.5 16 6"/></svg>';
}

function getArrowLeftSvg() {
  return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><line x1="16" y1="10" x2="4" y2="10"/><polyline points="9 5 4 10 9 15"/></svg>';
}

/* --------------------------------------------------------------------------
   عرض بطاقات الخدمات الطويلة (بدون صور أو رموز أو أسعار – نمط بطاقات الخطط)
   -------------------------------------------------------------------------- */
function renderServicesGrid(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  var html = ROKN_CONFIG.services.map(function (srv) {
    var cardClass = srv.featured ? "service-plan service-plan--featured reveal" : "service-plan reveal";
    var itemsHtml = srv.includes.map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");

    var bookingHref = getServiceBookingUrl(srv.title);

    return (
      '<article class="' + cardClass + '">' +
        '<div>' +
          '<div class="service-plan__header">' +
            '<span class="service-plan__kicker">' + escapeHtml(srv.number) + ' · ' + escapeHtml(srv.category) + '</span>' +
            '<h3 class="service-plan__title">' + escapeHtml(srv.title) + '</h3>' +
            '<p class="service-plan__desc">' + escapeHtml(srv.shortDesc) + '</p>' +
          '</div>' +
          '<ul class="service-plan__list">' + itemsHtml + '</ul>' +
        '</div>' +
        '<div class="service-plan__footer">' +
          '<a class="btn btn-primary btn-sm" href="' + escapeHtml(bookingHref) + '" target="_blank" rel="noopener noreferrer">' +
            '<span>احجز الخدمة</span>' +
          '</a>' +
          '<a class="service-plan__details-link" href="service-details.html?id=' + encodeURIComponent(srv.id) + '">' +
            '<span>اكتشف تفاصيل الخدمة</span>' +
          '</a>' +
        '</div>' +
      '</article>'
    );
  }).join("");

  container.innerHTML = html;
}

/* --------------------------------------------------------------------------
   صفحة تفاصيل الخدمة (service-details.html?id=...)
   -------------------------------------------------------------------------- */
function renderServiceDetailsPage() {
  var root = document.getElementById("service-detail-root");
  if (!root) return;

  var serviceId = getQueryParam("id");
  var service = null;
  for (var i = 0; i < ROKN_CONFIG.services.length; i++) {
    if (ROKN_CONFIG.services[i].id === serviceId) {
      service = ROKN_CONFIG.services[i];
      break;
    }
  }

  if (!service && ROKN_CONFIG.services.length > 0 && !serviceId) {
    service = ROKN_CONFIG.services[0];
  }

  if (!service) {
    root.innerHTML =
      '<div class="empty-state">' +
        '<h2>لم يتم العثور على الخدمة المطلوبة</h2>' +
        '<p>يرجى العودة إلى صفحة الخدمات واختيار الخدمة التي ترغب في استعراض تفاصيلها.</p>' +
        '<a class="btn btn-primary" href="services.html">استعراض جميع الخدمات</a>' +
      '</div>';
    return;
  }

  document.title = service.title + " | خدمات ركن";
  var breadcrumbEl = document.getElementById("service-breadcrumb-title");
  if (breadcrumbEl) breadcrumbEl.textContent = service.title;
  var bannerTitle = document.getElementById("service-banner-title");
  if (bannerTitle) bannerTitle.textContent = service.title;
  var bannerDesc = document.getElementById("service-banner-desc");
  if (bannerDesc) bannerDesc.textContent = service.shortDesc;

  var includesHtml = service.includes.map(function (item) {
    return '<li><span class="detail-list__check">' + getCheckIconSvg() + '</span><span>' + escapeHtml(item) + '</span></li>';
  }).join("");

  var benefitsHtml = service.benefits.map(function (item) {
    return '<li><span class="detail-list__check">' + getCheckIconSvg() + '</span><span>' + escapeHtml(item) + '</span></li>';
  }).join("");

  var audienceHtml = service.audience.map(function (item) {
    return '<li><span class="detail-list__check">' + getCheckIconSvg() + '</span><span>' + escapeHtml(item) + '</span></li>';
  }).join("");

  var bookingHref = getServiceBookingUrl(service.title);

  root.innerHTML =
    '<div class="detail-layout">' +
      '<div>' +
        '<div class="detail-visual-card">' +
          '<img src="' + escapeHtml(service.image) + '" alt="' + escapeHtml(service.title) + '" />' +
        '</div>' +
        '<div class="detail-gallery-secondary">' +
          '<div class="detail-gallery-thumb">' +
            '<img src="' + escapeHtml(service.galleryImage) + '" alt="نموذج تطبيقي لخدمة ' + escapeHtml(service.title) + '" loading="lazy" />' +
          '</div>' +
          '<div class="detail-gallery-thumb">' +
            '<img src="assets/images/about-workspace.jpg" alt="بيئة العمل التعليمية في ركن" loading="lazy" />' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div class="detail-meta-line">' + escapeHtml(service.category) + ' · خدمة تربوية متخصصة</div>' +
        '<h2 class="detail-title">' + escapeHtml(service.title) + '</h2>' +
        '<p class="detail-desc">' + escapeHtml(service.fullDesc) + '</p>' +
        '<div class="detail-blocks">' +
          '<div class="detail-block">' +
            '<h3 class="detail-block__title">ماذا تشمل الخدمة؟</h3>' +
            '<ul class="detail-list">' + includesHtml + '</ul>' +
          '</div>' +
          '<div class="detail-block">' +
            '<h3 class="detail-block__title">أبرز الفوائد والمميزات</h3>' +
            '<ul class="detail-list">' + benefitsHtml + '</ul>' +
          '</div>' +
          '<div class="detail-block">' +
            '<h3 class="detail-block__title">لمن هذه الخدمة؟</h3>' +
            '<ul class="detail-list">' + audienceHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="detail-cta-box">' +
          '<p>للاستفسار عن تفاصيل الخدمة أو طلب تنفيذ مخصص، تواصل معنا مباشرة عبر فيسبوك ماسنجر برسالة جاهزة باسم الخدمة.</p>' +
          '<a class="btn btn-primary" href="' + escapeHtml(bookingHref) + '" target="_blank" rel="noopener noreferrer">' +
            getMessengerIconSvg() +
            '<span>احجز الخدمة</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
    '</div>';
}

/* --------------------------------------------------------------------------
   عرض منتجات متجر ركن (نمط الماركت بليس – بدون أسعار)
   -------------------------------------------------------------------------- */
function renderStoreGrid(containerId, filterGroup, searchQuery, ageFilter, countId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  var activeFilter = filterGroup || "all";
  var activeAge = ageFilter || "all";
  var query = (searchQuery || "").trim().toLowerCase();

  var filtered = ROKN_CONFIG.products.filter(function (item) {
    var matchesGroup = activeFilter === "all" || item.filterGroup === activeFilter || item.id === activeFilter;
    var matchesAge = activeAge === "all" || item.ageFilter === activeAge;
    var matchesQuery =
      !query ||
      item.title.toLowerCase().indexOf(query) !== -1 ||
      item.shortDesc.toLowerCase().indexOf(query) !== -1 ||
      item.categoryLabel.toLowerCase().indexOf(query) !== -1 ||
      item.ageGroup.toLowerCase().indexOf(query) !== -1;
    return matchesGroup && matchesAge && matchesQuery;
  });

  var countEl = countId ? document.getElementById(countId) : null;
  if (countEl) {
    countEl.textContent = "عرض " + filtered.length + " من أصل " + ROKN_CONFIG.products.length + " أقسام تعليمية";
  }

  if (filtered.length === 0) {
    container.innerHTML =
      '<div class="empty-state" style="grid-column: 1 / -1;">' +
        '<h3>لا توجد نتائج مطابقة لبحثك</h3>' +
        '<p>جرّب اختيار تصنيف آخر أو مسح كلمة البحث لعرض جميع أقسام متجر ركن.</p>' +
      '</div>';
    return;
  }

  var html = filtered.map(function (item) {
    var orderHref = getProductOrderUrl(item.title);
    return (
      '<article class="product-card reveal is-visible">' +
        '<div class="product-card__media">' +
          '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" />' +
        '</div>' +
        '<div class="product-card__body">' +
          '<div class="product-card__meta">' + escapeHtml(item.availability) + ' · ' + escapeHtml(item.ageGroup) + '</div>' +
          '<h3 class="product-card__title">' + escapeHtml(item.title) + '</h3>' +
          '<p class="product-card__desc">' + escapeHtml(item.shortDesc) + '</p>' +
          '<div class="product-card__actions">' +
            '<a class="btn btn-primary btn-sm" href="' + escapeHtml(orderHref) + '" target="_blank" rel="noopener noreferrer">' +
              '<span>اطلب عبر ماسنجر</span>' +
            '</a>' +
            '<a class="product-card__details-link" href="product-details.html?id=' + encodeURIComponent(item.id) + '">' +
              '<span>عرض تفاصيل القسم</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }).join("");

  container.innerHTML = html;
}

function initStoreInteractions(gridId, sidebarId, searchInputId, countId) {
  var grid = document.getElementById(gridId);
  if (!grid) return;

  var currentFilter = "all";
  var currentAge = "all";
  var currentSearch = "";

  function update() {
    renderStoreGrid(gridId, currentFilter, currentSearch, currentAge, countId);
  }

  update();

  var sidebar = document.getElementById(sidebarId);
  if (sidebar) {
    var catButtons = sidebar.querySelectorAll("[data-filter]");
    catButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        catButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        currentFilter = btn.getAttribute("data-filter") || "all";
        update();
      });
    });

    var ageButtons = sidebar.querySelectorAll("[data-age]");
    ageButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        ageButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        currentAge = btn.getAttribute("data-age") || "all";
        update();
      });
    });
  }

  var searchInput = document.getElementById(searchInputId);
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      currentSearch = e.target.value || "";
      update();
    });
  }
}

/* --------------------------------------------------------------------------
   صفحة تفاصيل المنتج (product-details.html?id=...)
   -------------------------------------------------------------------------- */
function renderProductDetailsPage() {
  var root = document.getElementById("product-detail-root");
  if (!root) return;

  var productId = getQueryParam("id");
  var product = null;
  for (var i = 0; i < ROKN_CONFIG.products.length; i++) {
    if (ROKN_CONFIG.products[i].id === productId) {
      product = ROKN_CONFIG.products[i];
      break;
    }
  }

  if (!product && ROKN_CONFIG.products.length > 0 && !productId) {
    product = ROKN_CONFIG.products[0];
  }

  if (!product) {
    root.innerHTML =
      '<div class="empty-state">' +
        '<h2>لم يتم العثور على المنتج المطلوب</h2>' +
        '<p>يمكنك استعراض جميع الأقسام والكتب المتوفرة في متجر ركن.</p>' +
        '<a class="btn btn-primary" href="store.html">العودة إلى متجر ركن</a>' +
      '</div>';
    return;
  }

  document.title = product.title + " | متجر ركن";
  var breadcrumbEl = document.getElementById("product-breadcrumb-title");
  if (breadcrumbEl) breadcrumbEl.textContent = product.title;
  var bannerTitle = document.getElementById("product-banner-title");
  if (bannerTitle) bannerTitle.textContent = product.title;
  var bannerDesc = document.getElementById("product-banner-desc");
  if (bannerDesc) bannerDesc.textContent = product.shortDesc;

  var featuresHtml = product.features.map(function (item) {
    return '<li><span class="detail-list__check">' + getCheckIconSvg() + '</span><span>' + escapeHtml(item) + '</span></li>';
  }).join("");

  var goalsHtml = product.learningGoals.map(function (item) {
    return '<li><span class="detail-list__check">' + getCheckIconSvg() + '</span><span>' + escapeHtml(item) + '</span></li>';
  }).join("");

  var orderHref = getProductOrderUrl(product.title);

  root.innerHTML =
    '<div class="detail-layout">' +
      '<div>' +
        '<div class="detail-visual-card">' +
          '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.title) + '" />' +
        '</div>' +
        '<div class="detail-gallery-secondary">' +
          '<div class="detail-gallery-thumb">' +
            '<img src="' + escapeHtml(product.galleryImage) + '" alt="معاينة مطبوعات ' + escapeHtml(product.title) + '" loading="lazy" />' +
          '</div>' +
          '<div class="detail-gallery-thumb">' +
            '<img src="assets/images/about-workspace.jpg" alt="تجربة التعلم بكتب ركن" loading="lazy" />' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div class="detail-meta-line">' + escapeHtml(product.categoryLabel) + ' · الفئة العمرية المقترحة: ' + escapeHtml(product.ageGroup) + '</div>' +
        '<h2 class="detail-title">' + escapeHtml(product.title) + '</h2>' +
        '<p class="detail-desc">' + escapeHtml(product.fullDesc) + '</p>' +
        '<div class="detail-blocks">' +
          '<div class="detail-block">' +
            '<h3 class="detail-block__title">مواصفات الإصدار وجودته</h3>' +
            '<ul class="detail-list">' + featuresHtml + '</ul>' +
          '</div>' +
          '<div class="detail-block">' +
            '<h3 class="detail-block__title">الأهداف التربوية والتعلمية</h3>' +
            '<ul class="detail-list">' + goalsHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="detail-cta-box">' +
          '<p>يتم تأكيد الطلب ومعرفة الإصدارات المتاحة ومقترحات التوصيل مباشرة عبر فيسبوك ماسنجر.</p>' +
          '<a class="btn btn-primary" href="' + escapeHtml(orderHref) + '" target="_blank" rel="noopener noreferrer">' +
            getMessengerIconSvg() +
            '<span>اطلب عبر ماسنجر</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  var relatedWrap = document.getElementById("related-products-grid");
  if (relatedWrap) {
    var related = ROKN_CONFIG.products.filter(function (p) {
      return p.id !== product.id;
    }).slice(0, 3);

    relatedWrap.innerHTML = related.map(function (item) {
      return (
        '<article class="product-card">' +
          '<div class="product-card__media">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" />' +
          '</div>' +
          '<div class="product-card__body">' +
            '<div class="product-card__meta">' + escapeHtml(item.availability) + ' · ' + escapeHtml(item.ageGroup) + '</div>' +
            '<h3 class="product-card__title">' + escapeHtml(item.title) + '</h3>' +
            '<p class="product-card__desc">' + escapeHtml(item.shortDesc) + '</p>' +
            '<div class="product-card__actions">' +
              '<a class="btn btn-primary btn-sm" href="' + escapeHtml(getProductOrderUrl(item.title)) + '" target="_blank" rel="noopener noreferrer">' +
                '<span>اطلب عبر ماسنجر</span>' +
              '</a>' +
              '<a class="product-card__details-link" href="product-details.html?id=' + encodeURIComponent(item.id) + '">' +
                '<span>عرض تفاصيل القسم</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }
}

/* --------------------------------------------------------------------------
   تفاعل شاشات نموذج تطبيق ركن داخل الهاتف
   -------------------------------------------------------------------------- */
function initAppMockupTabs() {
  var tabButtons = document.querySelectorAll("[data-app-tab]");
  var panel = document.getElementById("app-mockup-panel");
  if (!tabButtons.length || !panel) return;

  var screens = {
    letters: [
      { glyph: "أ ب", title: "مغامرة الحروف العربية", desc: "استمع وانطق وارسم الحرف خطوة بخطوة", tone: "highlight" },
      { glyph: "A B", title: "بطاقات الحروف الإنجليزية", desc: "ألعاب مطابقة بصرية مع النطق الصحيح", tone: "green" }
    ],
    numbers: [
      { glyph: "١ ٢ ٣", title: "حديقة الأرقام والعد", desc: "عد العناصر وتعرف على الكميات بمرح", tone: "highlight" },
      { glyph: "+", title: "تحدي الجمع البسيط", desc: "مسائل مصورة تناسب المرحلة التأسيسية", tone: "green" }
    ],
    stories: [
      { glyph: "★", title: "حكايات قبل النوم المصورة", desc: "قصص صوتية ومرئية تغرس القيم الجميلة", tone: "highlight" },
      { glyph: "✎", title: "مرسم الطفل التفاعلي", desc: "أنشطة تلوين حرة تنمي الخيال والتركيز", tone: "green" }
    ]
  };

  function renderScreen(key) {
    var items = screens[key] || screens.letters;
    panel.innerHTML = items.map(function (card) {
      var toneClass = card.tone === "green" ? "phone-card--green" : "phone-card--highlight";
      return (
        '<div class="phone-card ' + toneClass + '">' +
          '<div class="phone-card__glyph">' + escapeHtml(card.glyph) + '</div>' +
          '<div class="phone-card__info">' +
            '<h4 class="phone-card__title">' + escapeHtml(card.title) + '</h4>' +
            '<p class="phone-card__desc">' + escapeHtml(card.desc) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderScreen(btn.getAttribute("data-app-tab"));
    });
  });

  renderScreen("letters");

  var notifyBtn = document.getElementById("app-notify-btn");
  var notifyNote = document.getElementById("app-notify-note");
  if (notifyBtn && notifyNote) {
    notifyBtn.addEventListener("click", function () {
      notifyNote.textContent = "شكراً لاهتمامكم! سنعلن عن موعد إطلاق تطبيق ركن قريباً عبر صفحتنا الرسمية على فيسبوك.";
    });
  }
}

/* --------------------------------------------------------------------------
   سلايدر آراء العملاء التلقائي مع التوقف عند التمرير والسحب اليدوي
   -------------------------------------------------------------------------- */
function initReviewsCarousel() {
  var viewport = document.getElementById("reviews-viewport");
  var track = document.getElementById("reviews-track");
  if (!viewport || !track || !ROKN_CONFIG.reviews.length) return;

  function createCardHtml(review) {
    var stars = "";
    for (var s = 0; s < (review.rating || 5); s++) {
      stars += "★";
    }
    return (
      '<article class="review-card" dir="rtl">' +
        '<div>' +
          '<div class="review-card__stars" aria-label="تقييم ' + (review.rating || 5) + ' من 5 نجوم">' + stars + '</div>' +
          '<p class="review-card__quote">' + escapeHtml(review.text) + '</p>' +
        '</div>' +
        '<div class="review-card__author">' +
          '<div class="review-card__avatar" aria-hidden="true">' + escapeHtml(review.initials) + '</div>' +
          '<div>' +
            '<h3 class="review-card__name">' + escapeHtml(review.name) + '</h3>' +
            '<p class="review-card__role">' + escapeHtml(review.role) + '</p>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  var baseHtml = ROKN_CONFIG.reviews.map(createCardHtml).join("");
  track.innerHTML = baseHtml + baseHtml;

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isPaused = false;
  var isDragging = false;
  var startX = 0;
  var dragStartOffset = 0;
  var offset = 0;
  var speedPxPerFrame = 0.55;

  function getHalfWidth() {
    return track.scrollWidth / 2;
  }

  function normalizeOffset() {
    var half = getHalfWidth();
    if (half <= 0) return;
    while (offset <= -half) {
      offset += half;
    }
    while (offset > 0) {
      offset -= half;
    }
  }

  function applyTransform() {
    track.style.transform = "translate3d(" + offset + "px, 0, 0)";
  }

  function step() {
    if (!prefersReduced && !isPaused && !isDragging) {
      offset -= speedPxPerFrame;
      normalizeOffset();
      applyTransform();
    }
    window.requestAnimationFrame(step);
  }

  viewport.addEventListener("mouseenter", function () {
    isPaused = true;
  });
  viewport.addEventListener("mouseleave", function () {
    isPaused = false;
    isDragging = false;
  });
  viewport.addEventListener("focusin", function () {
    isPaused = true;
  });
  viewport.addEventListener("focusout", function () {
    isPaused = false;
  });

  viewport.addEventListener("pointerdown", function (e) {
    isDragging = true;
    startX = e.clientX;
    dragStartOffset = offset;
    if (viewport.setPointerCapture) {
      viewport.setPointerCapture(e.pointerId);
    }
  });

  viewport.addEventListener("pointermove", function (e) {
    if (!isDragging) return;
    var delta = e.clientX - startX;
    offset = dragStartOffset + delta;
    normalizeOffset();
    applyTransform();
  });

  viewport.addEventListener("pointerup", function () {
    isDragging = false;
  });
  viewport.addEventListener("pointercancel", function () {
    isDragging = false;
  });

  window.requestAnimationFrame(step);
}

/* --------------------------------------------------------------------------
   تهيئة الفوتر وزر ماسنجر العائم وحركات الظهور عند التمرير
   -------------------------------------------------------------------------- */
function initFooterAndLinks() {
  var socialMap = {
    "social-facebook": ROKN_CONFIG.socialLinks.facebook,
    "social-instagram": ROKN_CONFIG.socialLinks.instagram,
    "social-tiktok": ROKN_CONFIG.socialLinks.tiktok,
    "social-youtube": ROKN_CONFIG.socialLinks.youtube
  };

  Object.keys(socialMap).forEach(function (id) {
    var el = document.getElementById(id);
    if (el && socialMap[id]) {
      el.setAttribute("href", socialMap[id]);
    }
  });

  var emailEl = document.getElementById("footer-contact-email");
  if (emailEl) {
    emailEl.textContent = ROKN_CONFIG.contact.email;
    emailEl.setAttribute("href", "mailto:" + ROKN_CONFIG.contact.email);
  }

  var hoursEl = document.getElementById("footer-contact-hours");
  if (hoursEl) hoursEl.textContent = ROKN_CONFIG.contact.hours;

  var footerServicesList = document.getElementById("footer-services-links");
  if (footerServicesList) {
    footerServicesList.innerHTML = ROKN_CONFIG.services.slice(0, 6).map(function (srv) {
      return '<li><a href="service-details.html?id=' + encodeURIComponent(srv.id) + '">' + escapeHtml(srv.title) + '</a></li>';
    }).join("");
  }

  var floatingMessenger = document.getElementById("floating-messenger-btn");
  if (floatingMessenger) {
    floatingMessenger.setAttribute("href", buildMessengerUrl(ROKN_CONFIG.defaultMessengerGreeting));
  }
}

function initScrollReveal() {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
}

/* --------------------------------------------------------------------------
   التشغيل التلقائي عند تحميل الصفحة
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  initFooterAndLinks();
  renderServicesGrid("home-services-grid");
  renderServicesGrid("all-services-grid");
  renderServiceDetailsPage();
  initStoreInteractions("home-store-grid", "home-store-sidebar", "home-store-search", "home-store-count");
  initStoreInteractions("all-store-grid", "all-store-sidebar", "store-search-input", "all-store-count");
  renderProductDetailsPage();
  initAppMockupTabs();
  initReviewsCarousel();
  initScrollReveal();
});
