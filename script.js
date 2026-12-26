/* =========================================================
   Joy Land Art — app shell
   Pages never touch storage: every read/write goes through
   JLApi (api.js). Swap that file for real endpoints.
   ========================================================= */

/* ---------------- 1) Translation dictionary ---------------- */
const DICT = {
  ar: {
    demo_strip: "نسخة تجريبية - لا يتم تحصيل أي مبلغ",

    nav_label: "القائمة",
    nav_home: "الرئيسية",
    nav_gallery: "المعرض",
    nav_artists: "الفنانون",
    nav_origin: "الأصل الفن",
    nav_invest: "الاستثمار في الفن",
    nav_contact: "تواصل معنا",
    search_ph: "ابحث عن عمل أو فنان...",
    search_label: "ابحث عن عمل أو فنان",
    join: "انضم إلينا",
    lang_switch_label: "Switch to English",
    lang_switch_text: "EN",

    hero_kicker: "معرض فني وبورصة UCJOY",
    hero_credit: "أعمال فنية من المجموعة العامة لمتحف المتروبوليتان - للعرض التجريبي",
    credit_prefix: "الصورة: ",
    credit_suffix: " - متحف المتروبوليتان (CC0)",
    money_link: "كيف يعمل المال؟",
    nav_money: "كيف يعمل المال",
    money_back: "العودة إلى الرئيسية",
    mt_kicker: "كيف يعمل المال؟",
    mt_title: "لوحة واحدة، ثلاثة أطراف، وقواعد مكتوبة",
    mt_lead: "55% للفنان، 35% لـ Joy Land، و10% من نصيب الشركة لصندوق مكافآت الجمهور. النقاط مجانية، والهدايا للظهور، والعمولة أجر خدمة.",
    mt_cta: "اعرف كيف يعمل المال",
    money_title: "كيف يعمل المال؟",
    money_lead: "نقاط وإعجابات مجانية، وصندوق مكافآت تسويقية من Joy Land لكل لوحة يُقسَّم عند البيع.",
    money_split_artist: "الفنان",
    money_split_joyland: "Joy Land",
    money_split_audience: "مكافأة الجمهور",
    money_split_note: "العشرة بالمئة تُخصم من نصيب Joy Land، وليس من نصيب الفنان. نصيب الشركة يغطى الدعاية وإيجار المعارض والمزادات.",
    money_1_title: "النقاط والإعجابات مجانية",
    money_1_text: "تُكتسب من الاستضافة والمشاهدة والمشاركة والترويج، وتُستبدل بخصومات أو استضافة مجانية أو دعوات. لا تُباع ولا تُصرف نقدا، ولا تمنح حصة في أي لوحة.",
    money_2_title: "لكل لوحة صندوق مكافأة",
    money_2_text: "يُقسَّم بين أصحاب أعلى النقاط على اللوحة عند بيعها.",
    money_3_title: "عند البيع",
    money_3_text: "55% للفنان و35% لـ Joy Land. الشركة تغطى من نصيبها الدعاية والإعلان وإيجار المعارض وإقامة المزادات. والعشرة بالمئة الباقية من نصيب الشركة تذهب لصندوق مكافآت الجمهور: مكافأة تسويقية من الشركة، وليست حصة في اللوحة.",
    money_4_title: "مكافآت الجمهور رصيد محفظة",
    money_4_text: "تُستخدم في خصومات أو استضافة مجانية أو دعوات، وليست نقدا ولا حصة في أي لوحة.",
    money_5_title: "أسعار البورصة أسعار طلب",
    money_5_text: "سعر الطلب يعكس آخر عملية بيع حقيقية واهتمام الجمهور، وليس وعدا بسعر أعلى. ليست ورقة مالية قابلة للتداول، ولا تشتري Joy Land اللوحات مرة أخرى.",
    mw_title: "أوزان النقاط",
    mw_lead: "لكل نشاط وزن مختلف. لا شيء منها يمنح حصة في اللوحة.",
    mw_like: "إعجاب",
    mw_comment: "تعليق",
    mw_share: "مشاركة",
    mw_exhibition: "حضور معرض",
    mw_purchase: "شراء",
    mw_gift: "هدية",
    mw_gift_unit: "لكل 10 جنيه من سعرها",
    mp_title: "كيف يُقسَّم صندوق اللوحة",
    mp_lead: "عند بيع اللوحة يُقسَّم صندوق مكافآتها - وهو مبلغ تسويقى من Joy Land - بين المتصدرين.",
    mp_r1: "المركز الأول",
    mp_r2: "المركز الثاني",
    mp_r3: "المركز الثالث",
    mp_r4: "من الرابع إلى العاشر",
    mp_each: "لكل مركز",
    mp_rest: "الباقي",
    mp_rest_v: "يُرحَّل إلى صندوق اللوحة التالي",
    mp_example: "مثال: لوحة بـ 10,000 جنيه، الصندوق 1,000 جنيه: 300 للأول، 150 للثاني، 100 للثالث، و7 × 50 = 350 لمن هم من الرابع إلى العاشر. المجموع 900، ويُرحَّل 100 إلى الصندوق التالي.",
    mh_title: "المضيف",
    mh_text: "من يعرض لوحة في مكانه - بيته أو جاليرى أو حساباته - يحصل على أجر نقدى ثابت للاستضافة والتسويق، يُتفق عليه مقدما ويظهر كرسم خدمة. الأجر مقابل الاستضافة والتسويق فقط، وليس نسبة من سعر بيع اللوحة ولا من ربحها، ولا يُخصم من صندوق الجمهور.",
    mg_title: "الهدايا",
    mg_lead: "الهدية تُدفع مقابل الظهور والتأثير، لا مقابل حصة.",
    mg_1: "شارة على حسابك.",
    mg_2: "اسمك على لوحة تعريف اللوحة.",
    mg_3: "أولوية في شراء اللوحة.",
    mg_4: "دعوة إلى المعرض.",
    mg_note: "الهدية لا تشتري حصة في ربح اللوحة.",
    mr_title: "البيع وإعادة البيع",
    mr_1: "المالك يعرض لوحته في البورصة بسعر طلب يحدده بنفسه، والمشترى يشترى بالسعر المتفق عليه. البورصة تعرض أسعار الطلب وعمليات البيع المكتملة منفصلة، وتأخذ Joy Land عمولة على كل عملية بيع، ولا تشترى اللوحة منك.",
    mr_2: "يمكن استبدال اللوحة بأخرى أغلى، بتقييم يُتفق عليه وقتها.",
    mr_note: "لا يوجد وعد بعائد، ولا ضمان ألا تنخفض القيمة.",
    lb_title: "المتصدرون",
    lb_lead: "أصحاب أعلى النقاط على هذه اللوحة.",
    lb_points: "نقطة",
    lb_pool: "صندوق اللوحة عند البيع",
    lb_pool_note: "مكافأة تسويقية من نصيب Joy Land، لا تُحمَّل على الفنان ولا على المشترى.",
    lb_demo: "قائمة تجريبية: الأسماء والنقاط للعرض فقط.",
    gift_btn: "أهدِ",
    gift_title: "أهدِ هذه اللوحة",
    gift_lead: "اختر قيمة الهدية. النقاط تُحسب بواقع نقطة لكل 10 جنيه.",
    gift_demo: "نسخة تجريبية - لا يتم تحصيل أي مبلغ.",
    gift_picked: "اخترت هدية بقيمة {egp} - {pts} نقطة. لم يُخصم أي مبلغ.",
    hb_title: "بورصة الفنون",
    hb_sub: "ادعم .. اكتشف .. استثمر في الفن",
    hb_pf_title: "محفظتى",
    hb_pf_works: "10 لوحات",
    hb_pf_buy: "سعر الشراء",
    hb_pf_est: "التقييم التقديرى",
    hb_pf_est_note: "تقديرى - ليس عرضا للبيع ولا وعدا بسعر.",
    hb_pf_cta: "تفاصيل المجموعة",
    hb_perf_title: "مؤشر Joyland لفنون مصر",
    hb_perf_range: "من 1 إلى 26 ديسمبر 2026 - من عمليات بيع مكتملة",
    hb_perf_label: "معدل النمو",
    hb_more: "عرض المزيد من اللوحات",
    demo_note: "أرقام توضيحية للعرض فقط - ليست وعدا بعائد ولا ضمانا لأى نتيجة.",
    hs_title: "أعمال مختارة بعناية",
    hs_sub: "لوحات فنية تعبر عن الجمال في أبهى صورة",
    hs_all: "عرض الكل",
    ht1_title: "مجتمع الفنانين",
    ht1_text: "انضم إلى مجتمعنا الفني وتبادل أعمالك مع جمهور واسع من محبي الفن.",
    ht1_cta: "انضم الآن",
    ht2_title: "الاستثمار في الفن",
    ht2_text: "اكتشف فرصا استثمارية في الأعمال الفنية، مع تقارير وتقييمات تساعدك على قرار أعمق.",
    ht2_cta: "تعرف على الفرص",
    ht3_title: "قصص الفن",
    ht3_text: "اكتشف الحكايات الملهمة وراء كل عمل فني.",
    ht3_cta: "اقرأ المزيد",
    ft_tag: "مساحة تجمع الفن والفنانين ومحبي الاقتناء",
    ft_links: "روابط",
    ft_faq: "الأسئلة الشائعة",
    ft_help: "مساعدة تجمع الفن والفنانين ومحبي الاقتناء",
    ft_news_title: "اشترك في نشرتنا البريدية",
    ft_news_ph: "أدخل بريدك الإلكتروني",
    ft_news_note: "نسخة تجريبية - لا يتم إرسال أى بريد.",
    buy_word: "اشتري",
    gift_support: "هدية دعم",
    details_btn: "تفاصيل العمل",
    price_invest: "السعر عند الاستثمار",
    news_toast: "نسخة تجريبية - لم يتم تسجيل أى بريد.",
    hero_title: "الفن.. حياة أجمل",
    hero_text:
      "اكتشف أعمالا فنية استثنائية، تعرف إلى الفنانين خلفها، وامتلك قطعة تحمل حكاية لا تتكرر.",
    cta_gallery: "اكتشف المعرض",
    cta_bourse: "ادخل البورصة",

    cats_label: "الأقسام",

    shop_title: "تسوق حسب القسم",
    sc_invest_title: "فرص استثمارية",
    sc_invest_sub: "استثمر في الفن",
    sc_digital_title: "فن رقمي",
    sc_digital_sub: "أعمال رقمية حديثة",
    sc_products_title: "منتجات",
    sc_products_sub: "مطبوعات وهدايا فنية",
    sc_paintings_title: "لوحات",
    sc_paintings_sub: "أعمال فنية أصلية",

    why_title: "لماذا Joy Land Art؟",
    why_1_title: "استثمر في الفن",
    why_1_text: "فرص استثمارية في الأعمال الفنية مع تقارير تساعدك على قرار ذكي.",
    why_2_title: "فلسفتنا",
    why_2_text: "نؤمن أن الفن يجعل الحياة أجمل، ونيسّر الوصول إليه لكل محب للأصيل.",
    why_3_title: "مجتمع الفنانين",
    why_3_text: "انضم إلى مجتمع من الفنانين والمبدعين، وتواصل وشارك أعمالك.",

    footer_rights: "جميع الحقوق محفوظة",
    footer_terms: "الشروط والأحكام",
    footer_privacy: "سياسة الخصوصية",

    /* gallery */
    gallery_title: "المعرض",
    gallery_empty: "لا توجد أعمال مطابقة لبحثك.",
    results_count: "{n} عمل فني",
    filter_all: "الكل",
    view_work: "عرض العمل",
    back_gallery: "العودة إلى المعرض",

    /* painting */
    view_artist: "صفحة الفنان",

    /* artists */
    artists_title: "الفنانون",
    artist_works: "أعمال الفنان",
    works_count: "{n} عمل",
    back_artists: "العودة إلى الفنانون",

    /* bourse */
    bourse_back: "عودة إلى Joy Land",
    bourse_title: "بورصة UCJOY داخل Joy Land",
    leaders_title: "اللوحات المتصدرة",
    like_btn: "إعجاب",
    gift_btn: "هدية",
    buy_btn: "اشتري الآن",
    likes_word: "إعجاب",
    points_label: "النقاط",
    egp: "جنيه",
    portfolio_title: "محفظة مجموعة أوكيان",
    portfolio_paintings: "عدد اللوحات",
    portfolio_value: "القيمة الإجمالية",
    portfolio_monthly: "العائد الشهري",
    perf_title: "الأداء اليومي",
    reset_btn: "إعادة تعيين التجربة",
    bourse_note: "هذه نسخة تجريبية للعرض فقط، وليست عرضا استثماريا ولا نصيحة مالية.",

    /* checkout */
    checkout_title: "إتمام الشراء",
    step_summary: "ملخص الطلب",
    step_payment: "الدفع",
    step_confirm: "التأكيد",
    order_summary: "ملخص الطلب",
    order_work: "العمل",
    order_artist: "الفنان",
    order_size: "المقاس",
    order_price: "سعر العمل",
    order_total: "الإجمالي",
    continue_payment: "متابعة للدفع",
    payment_title: "الدفع",
    payment_placeholder:
      "بوابة الدفع لم تُربط بعد. عند ربط مزود الدفع سيظهر هنا خيار الدفع الفعلي.",
    payment_note: "نسخة تجريبية - الشراء الحقيقي هيتفعل بعد ربط الاستضافة والدفع",
    payment_cta: "تأكيد الطلب (نسخة تجريبية)",
    back: "رجوع",
    confirm_title: "تم تسجيل طلبك",
    confirm_note: "هذا طلب تجريبي محفوظ على جهازك فقط، ولم يتم تحصيل أي مبلغ.",
    order_ref: "رقم الطلب",
    back_home: "العودة إلى الرئيسية",

    /* join */
    join_title: "انضم إلينا",
    join_intro: "املأ البيانات وسنتواصل معك.",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_discipline: "مجال العمل",
    form_message: "نبذة عن أعمالك",
    form_optional: "(اختياري)",
    form_submit: "إرسال الطلب",
    form_note: "هذا نموذج تجريبي، والبيانات محفوظة على جهازك فقط.",
    form_select: "اختر مجال العمل",
    err_name: "اكتب اسمك من فضلك.",
    err_email: "اكتب بريدا إلكترونيا صحيحا.",
    err_discipline: "اختر مجال العمل.",
    join_success_title: "تم استلام طلبك",
    join_success_note: "هذا نموذج تجريبي، والبيانات محفوظة على جهازك فقط.",
    join_ref: "رقم الطلب",
    join_again: "إرسال طلب آخر",

    /* toasts */
    toast_like: "تم تسجيل إعجابك",
    toast_gift: "تمت إضافة {n} نقطة",
    toast_reset: "تمت إعادة تعيين التجربة",
    toast_error: "حدث خطأ، حاول مرة أخرى."
  },

  en: {
    demo_strip: "Prototype - nothing is charged",

    nav_label: "Menu",
    nav_home: "Home",
    nav_gallery: "Gallery",
    nav_artists: "Artists",
    nav_origin: "Art Origin",
    nav_invest: "Art Investment",
    nav_contact: "Contact Us",
    search_ph: "Search for an artwork or artist...",
    search_label: "Search for an artwork or artist",
    join: "Join Us",
    lang_switch_label: "التبديل إلى العربية",
    lang_switch_text: "عربي",

    hero_kicker: "Art gallery and UCJOY bourse",
    hero_credit: "Artworks from The Met Open Access collection - shown for this demo",
    credit_prefix: "Image: ",
    credit_suffix: " - The Metropolitan Museum of Art (CC0)",
    money_link: "How the money works",
    nav_money: "How the money works",
    money_back: "Back to home",
    mt_kicker: "How the money works",
    mt_title: "One painting, three parties, written rules",
    mt_lead: "55% to the artist, 35% to Joy Land, and 10% of the company's share funds the audience reward pool. Points are free, gifts buy visibility, and the host fee is a service fee.",
    mt_cta: "See how the money works",
    money_title: "How the money works",
    money_lead: "Free points and likes, and a marketing reward pool from Joy Land for every painting, split when it sells.",
    money_split_artist: "Artist",
    money_split_joyland: "Joy Land",
    money_split_audience: "Audience reward",
    money_split_note: "The 10% comes out of Joy Land's share, not the artist's. The company's share pays for advertising, exhibition rent and auctions.",
    money_1_title: "Points and likes are free",
    money_1_text: "Earned by hosting, viewing, sharing and promoting, and redeemed for discounts, free hosting or invitations. Never sold, never paid as cash, and never a share of any painting.",
    money_2_title: "Every painting has a reward pool",
    money_2_text: "Split among its top point-holders when the painting sells.",
    money_3_title: "On a sale",
    money_3_text: "55% to the artist and 35% to Joy Land. The company covers advertising, exhibition rent and running auctions out of its share. The remaining 10% comes out of the company's share and funds the audience reward pool: a marketing reward from the company, not a share of the painting.",
    money_4_title: "Audience rewards are wallet credit",
    money_4_text: "Redeemable for discounts, free hosting or invitations. Not cash, and not a share of any painting.",
    money_5_title: "Bourse prices are asking prices",
    money_5_text: "An asking price reflects the last real sale and current interest, not a promise of a higher price. It is not a tradable security, and Joy Land does not buy works back.",
    mw_title: "Point weights",
    mw_lead: "Every action carries a different weight. None of them grants a share of the painting.",
    mw_like: "Like",
    mw_comment: "Comment",
    mw_share: "Share",
    mw_exhibition: "Attending an exhibition",
    mw_purchase: "Purchase",
    mw_gift: "Gift",
    mw_gift_unit: "1 point per 10 EGP of its price",
    mp_title: "How a painting's pool is split",
    mp_lead: "When the painting sells, its reward pool - a marketing amount funded by Joy Land - is split among its top point-holders.",
    mp_r1: "1st place",
    mp_r2: "2nd place",
    mp_r3: "3rd place",
    mp_r4: "Ranks 4 to 10",
    mp_each: "each",
    mp_rest: "The remainder",
    mp_rest_v: "carries over to the painting's next pool",
    mp_example: "Example: a painting at 10,000 EGP gives a pool of 1,000: 300 for 1st, 150 for 2nd, 100 for 3rd, and 7 x 50 = 350 for ranks 4 to 10. That is 900, and the remaining 100 carries over to the next pool.",
    mh_title: "The host",
    mh_text: "A host who displays a painting - at home, in a gallery or on their channels - is paid a fixed cash fee for hosting and marketing, agreed in advance and shown as a service fee. The fee covers the hosting and marketing only: never a percentage of the painting's sale price or its profit, and it is not taken from the audience pool.",
    mg_title: "Gifts",
    mg_lead: "A gift buys visibility and influence, not a share.",
    mg_1: "A badge on your account.",
    mg_2: "Your name on the painting's plaque.",
    mg_3: "First option to buy the painting.",
    mg_4: "An invitation to the exhibition.",
    mg_note: "A gift does not buy a share of the painting's profit.",
    mr_title: "Sale and resale",
    mr_1: "An owner lists their painting on the bourse at an asking price they set, and a buyer buys at the agreed price. The bourse shows asking prices and completed sales separately, Joy Land takes a commission on each sale, and Joy Land does not buy the painting from you.",
    mr_2: "You can trade a painting in toward a more expensive one, at a valuation agreed at the time.",
    mr_note: "There is no promised return, and no guarantee that the value will not fall.",
    lb_title: "Top point-holders",
    lb_lead: "The people with the most points on this painting.",
    lb_points: "points",
    lb_pool: "Pool when it sells",
    lb_pool_note: "A marketing reward from Joy Land's share, charged neither to the artist nor the buyer.",
    lb_demo: "Demo list: names and points are for display only.",
    gift_btn: "Give a gift",
    gift_title: "Give a gift",
    gift_lead: "Choose a gift value. Points are 1 per 10 EGP.",
    gift_demo: "Demo version - nothing is charged.",
    gift_picked: "You picked a {egp} gift - {pts} points. Nothing was charged.",
    hb_title: "The Art Bourse",
    hb_sub: "Support .. discover .. invest in art",
    hb_pf_title: "My portfolio",
    hb_pf_works: "10 paintings",
    hb_pf_buy: "Purchase price",
    hb_pf_est: "Estimated valuation",
    hb_pf_est_note: "An estimate - not a listing and not a promise of a price.",
    hb_pf_cta: "Collection details",
    hb_perf_title: "The Joyland Egyptian art index",
    hb_perf_range: "1 to 26 December 2026 - from completed sales",
    hb_perf_label: "growth rate",
    hb_more: "See more paintings",
    demo_note: "Illustrative figures for display only - not a promise of return and no guarantee of any outcome.",
    hs_title: "Selected works",
    hs_sub: "Paintings that show beauty at its best",
    hs_all: "View all",
    ht1_title: "The artists' community",
    ht1_text: "Join our art community and share your work with a wide audience of art lovers.",
    ht1_cta: "Join now",
    ht2_title: "Investing in art",
    ht2_text: "Discover art investment opportunities, with reports and valuations that help you decide.",
    ht2_cta: "See the opportunities",
    ht3_title: "Art stories",
    ht3_text: "Discover the inspiring stories behind every work.",
    ht3_cta: "Read more",
    ft_tag: "A place that brings art, artists and collectors together",
    ft_links: "Links",
    ft_faq: "FAQ",
    ft_help: "Help for the community of art, artists and collectors",
    ft_news_title: "Subscribe to our newsletter",
    ft_news_ph: "Enter your email",
    ft_news_note: "Demo version - no email is sent.",
    buy_word: "Buy",
    gift_support: "Support gift",
    details_btn: "Work details",
    price_invest: "Price when investing",
    news_toast: "Demo version - no email was stored.",
    hero_title: "Art.. A More Beautiful Life",
    hero_text:
      "Discover exceptional artworks, meet the artists behind them, and own a piece that carries a story told only once.",
    cta_gallery: "Explore Gallery",
    cta_bourse: "Enter the Bourse",

    cats_label: "Categories",

    shop_title: "Shop by Category",
    sc_invest_title: "Investment Opportunities",
    sc_invest_sub: "Invest in art",
    sc_digital_title: "Digital Art",
    sc_digital_sub: "Modern digital works",
    sc_products_title: "Products",
    sc_products_sub: "Prints and art gifts",
    sc_paintings_title: "Paintings",
    sc_paintings_sub: "Original artworks",

    why_title: "Why Joy Land Art?",
    why_1_title: "Invest in Art",
    why_1_text: "Art investment opportunities, with reports that support a smart decision.",
    why_2_title: "Our Philosophy",
    why_2_text: "We believe art makes life more beautiful, and we make it easier to reach.",
    why_3_title: "Artists Community",
    why_3_text: "Join a community of artists and creators, connect and share your work.",

    footer_rights: "All rights reserved",
    footer_terms: "Terms & Conditions",
    footer_privacy: "Privacy Policy",

    gallery_title: "Gallery",
    gallery_empty: "No artworks match your search.",
    results_count: "{n} artworks",
    filter_all: "All",
    view_work: "View work",
    back_gallery: "Back to gallery",

    view_artist: "Artist page",

    artists_title: "Artists",
    artist_works: "Works by this artist",
    works_count: "{n} works",
    back_artists: "Back to artists",

    bourse_back: "Back to Joy Land",
    bourse_title: "UCJOY Bourse inside Joy Land",
    leaders_title: "Top Paintings",
    like_btn: "Like",
    gift_btn: "Gift",
    buy_btn: "Buy Now",
    likes_word: "likes",
    points_label: "Points",
    egp: "EGP",
    portfolio_title: "Okyan Group Portfolio",
    portfolio_paintings: "Paintings",
    portfolio_value: "Total value",
    portfolio_monthly: "Monthly return",
    perf_title: "Daily Performance",
    reset_btn: "Reset Demo",
    bourse_note: "This is a demo prototype for preview only. It is not an investment offer or financial advice.",

    checkout_title: "Checkout",
    step_summary: "Order summary",
    step_payment: "Payment",
    step_confirm: "Confirmation",
    order_summary: "Order summary",
    order_work: "Artwork",
    order_artist: "Artist",
    order_size: "Size",
    order_price: "Price",
    order_total: "Total",
    continue_payment: "Continue to payment",
    payment_title: "Payment",
    payment_placeholder:
      "The payment gateway is not connected yet. Once a provider is connected, the real payment option appears here.",
    payment_note: "Demo version - real purchasing will be activated after hosting and payment are connected",
    payment_cta: "Confirm order (demo)",
    back: "Back",
    confirm_title: "Your order is recorded",
    confirm_note: "This is a demo order stored on this device only. Nothing was charged.",
    order_ref: "Order reference",
    back_home: "Back to home",

    join_title: "Join Us",
    join_intro: "Fill in your details and we will get in touch.",
    form_name: "Name",
    form_email: "Email",
    form_discipline: "Discipline",
    form_message: "About your work",
    form_optional: "(optional)",
    form_submit: "Send request",
    form_note: "This is a demo form; the data is stored on your device only.",
    form_select: "Choose a discipline",
    err_name: "Please enter your name.",
    err_email: "Please enter a valid email.",
    err_discipline: "Please choose a discipline.",
    join_success_title: "Your request was received",
    join_success_note: "This is a demo form; the data is stored on your device only.",
    join_ref: "Reference",
    join_again: "Send another request",

    toast_like: "Your like was added",
    toast_gift: "{n} points added",
    toast_reset: "Demo reset",
    toast_error: "Something went wrong, please try again."
  }
};

/* ---------------- 2) Small helpers ---------------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

const state = {
  lang: "ar",
  categories: [],
  route: { name: "home" },
  gallery: { cat: "all", q: "" },
  galleryToken: 0
};

function t(key) {
  const pack = DICT[state.lang] || DICT.ar;
  const value = pack[key];
  if (value !== undefined) return value;
  return DICT.ar[key] !== undefined ? DICT.ar[key] : key;
}

function fmt(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

function priceHTML(amount) {
  const num = '<bdi class="num" dir="ltr">' + fmt(amount) + "</bdi>";
  return state.lang === "ar" ? num + " " + t("egp") : t("egp") + " " + num;
}

function catName(category) {
  if (!category) return "";
  return state.lang === "ar" ? category.ar : category.en;
}

function wrapDigits(html) {
  return html.replace(/[0-9][0-9,.]*/g, '<span class="num">$&</span>');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------------- 3) Icons ---------------- */
const ICONS = {
  paintings:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="15" rx="2"/><path d="M7 16l3.2-4.2 2.4 2.7 2-2.4L19 16"/><circle cx="8.5" cy="8.5" r="1.4"/></svg>',
  sculptures:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 2.2 4.6 5.4 4.6 9 0 3-1.6 5.6-4.6 9-3-3.4-4.6-6-4.6-9C7.4 8.4 9 5.2 12 3z"/><path d="M12 8v9"/></svg>',
  design:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19l7-7 3 3 6-6"/><path d="M20 9V5h-4"/><path d="M3 21h18"/></svg>',
  digital:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  mixed:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1.6"/><rect x="13" y="3" width="8" height="8" rx="4"/><rect x="3" y="13" width="8" height="8" rx="4"/><rect x="13" y="13" width="8" height="8" rx="1.6"/></svg>',
  handmade:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V9l7-5 7 5v11"/><path d="M9 20v-6h6v6"/></svg>',
  arrowUp:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18L18 6"/><path d="M9 6h9v9"/></svg>',
  heart:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.2A3.8 3.8 0 0112 8a3.8 3.8 0 017 2.8C19 15.7 12 20 12 20z"/></svg>',
  cart:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 10.2h9.9L19 7H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
  back:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>'
};

/* ---------------- 4) Toast ---------------- */
let toastTimer = null;
function showToast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    el.hidden = true;
  }, 3200);
}

/* ---------------- 5) Language ---------------- */
function applyLang(lang, opts) {
  state.lang = lang === "en" ? "en" : "ar";
  const isAr = state.lang === "ar";

  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  $$("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  $$("[data-i18n-placeholder]").forEach(function (el) {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  const langBtn = $("#langBtn");
  if (langBtn) {
    langBtn.textContent = t("lang_switch_text");
    langBtn.setAttribute("aria-label", t("lang_switch_label"));
  }
  const searchInput = $("#searchInput");
  if (searchInput) {
    searchInput.setAttribute("aria-label", t("search_label"));
    searchInput.setAttribute("placeholder", t("search_ph"));
  }
  const nav = $("#mainNav");
  if (nav) nav.setAttribute("aria-label", t("nav_label"));
  const catBar = $(".cat-bar");
  if (catBar) catBar.setAttribute("aria-label", t("cats_label"));

  if (!opts || opts.persist !== false) JLApi.setLang(state.lang);

  renderCategories();
  renderJoinDisciplines();
  route(true);
}

/* ---------------- 6) Router ---------------- */
function parseRoute() {
  const raw = location.hash.replace(/^#/, "");
  const parts = raw.split("?");
  const path = parts[0] || "";
  const params = new URLSearchParams(parts[1] || "");
  const seg = path.split("/").filter(Boolean);

  if (!seg.length || seg[0] === "home") return { name: "home" };
  if (seg[0] === "why" || seg[0] === "shop") return { name: "home", scrollTo: seg[0] };
  if (seg[0] === "money") return { name: "money" };
  if (seg[0] === "gallery") {
    return {
      name: "gallery",
      cat: params.get("cat") || "all",
      q: params.get("q") || ""
    };
  }
  if (seg[0] === "painting" && seg[1]) return { name: "painting", id: seg[1] };
  if (seg[0] === "artists") return { name: "artists" };
  if (seg[0] === "artist" && seg[1]) return { name: "artist", id: seg[1] };
  if (seg[0] === "bourse") return { name: "bourse" };
  if (seg[0] === "checkout" && seg[1]) {
    return {
      name: "checkout",
      paintingId: seg[1],
      step: seg[2] || "summary",
      orderId: seg[3] || null
    };
  }
  if (seg[0] === "join") return { name: "join" };
  return { name: "home" };
}

const VIEWS = {
  home: "view-home",
  gallery: "view-gallery",
  painting: "view-painting",
  artists: "view-artists",
  artist: "view-artist",
  bourse: "view-bourse",
  money: "view-money",
  checkout: "view-checkout",
  join: "view-join"
};

function showView(name) {
  Object.keys(VIEWS).forEach(function (key) {
    const el = document.getElementById(VIEWS[key]);
    if (el) el.hidden = key !== name;
  });
  document.body.classList.toggle("bourse-mode", name === "bourse");
}

function route(keepScroll) {
  const next = parseRoute();
  state.route = next;
  showView(next.name);

  if (!keepScroll) window.scrollTo(0, 0);

  if (next.name === "home") {
    renderHome();
    if (next.scrollTo) {
      const target = document.getElementById(next.scrollTo);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 30);
      }
    }
    return;
  }

  if (next.name === "gallery") {
    state.gallery.cat = next.cat;
    state.gallery.q = next.q;
    const input = $("#searchInput");
    if (input && document.activeElement !== input) input.value = next.q;
    renderGalleryFilters();
    renderGallery();
    return;
  }

  if (next.name === "painting") return renderPainting(next.id);
  if (next.name === "artists") return renderArtists();
  if (next.name === "artist") return renderArtist(next.id);
  if (next.name === "bourse") return renderBourse();
  if (next.name === "money") return;
  if (next.name === "checkout") return renderCheckout(next);
  if (next.name === "join") return renderJoinView();
}

/* ---------------- 7) Home: categories ---------------- */
function renderCategories() {
  const host = $("#catList");
  if (!host || !state.categories.length) return;
  host.innerHTML = state.categories
    .map(function (cat) {
      return (
        '<li><a class="cat-chip" href="#gallery?cat=' + cat.id + '">' +
        '<span class="ico" aria-hidden="true">' + (ICONS[cat.id] || "") + "</span>" +
        "<span>" + escapeHtml(catName(cat)) + "</span>" +
        "</a></li>"
      );
    })
    .join("");
}

/* ---------------- 8) Gallery ---------------- */
function workCard(item) {
  return (
    '<article class="work-card">' +
      '<a class="work-art" href="#painting/' + item.id + '" style="background:' + item.art + '" aria-label="' + escapeHtml(state.lang === "ar" ? item.title.ar : item.title.en) + '">' +
        (item.image ? '<img src="' + item.image + '" alt="" loading="lazy">' : "") +
        '<span class="work-cat">' + escapeHtml(catName(item.category)) + "</span>" +
      "</a>" +
      '<div class="work-body">' +
        '<h3 class="work-title"><a href="#painting/' + item.id + '">' + escapeHtml(state.lang === "ar" ? item.title.ar : item.title.en) + "</a></h3>" +
        '<p class="work-artist"><a href="#artist/' + item.artist.id + '">' + escapeHtml(state.lang === "ar" ? item.artist.name.ar : item.artist.name.en) + "</a></p>" +
        '<p class="work-price">' + priceHTML(item.price) + "</p>" +
        '<div class="work-actions">' +
          '<a class="btn btn-ghost btn-sm" href="#painting/' + item.id + '">' + t("view_work") + "</a>" +
          '<a class="btn btn-gold btn-sm" href="#checkout/' + item.id + '">' + t("buy_btn") + "</a>" +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

function renderGalleryFilters() {
  const host = $("#galleryFilters");
  if (!host || !state.categories.length) return;
  const all = '<button type="button" class="filter-chip' + (state.gallery.cat === "all" ? " is-active" : "") + '" data-cat="all">' + t("filter_all") + "</button>";
  const rest = state.categories
    .map(function (cat) {
      return (
        '<button type="button" class="filter-chip' + (state.gallery.cat === cat.id ? " is-active" : "") + '" data-cat="' + cat.id + '">' +
        escapeHtml(catName(cat)) +
        "</button>"
      );
    })
    .join("");
  host.innerHTML = all + rest;
}

async function renderGallery() {
  const grid = $("#galleryGrid");
  const empty = $("#galleryEmpty");
  const count = $("#galleryCount");
  if (!grid) return;

  const token = ++state.galleryToken;
  grid.innerHTML = '<p class="loading">...</p>';

  let items = [];
  try {
    items = await JLApi.listPaintings({ category: state.gallery.cat, q: state.gallery.q });
  } catch (e) {
    items = [];
  }
  if (token !== state.galleryToken) return;

  grid.innerHTML = items.map(workCard).join("");
  if (empty) empty.hidden = items.length > 0;
  if (count) {
    count.innerHTML =
      t("results_count").replace("{n}", '<span class="num">' + fmt(items.length) + "</span>") +
      (state.gallery.q ? " — " + escapeHtml(state.gallery.q) : "");
  }
}

/* ---------------- 9) Painting detail ---------------- */

/* ---------------- home: bourse teaser + selected works ---------------- */
function growthHTML(value) {
  return '<span class="bcard-growth">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l6-6 4 4 5-6"/></svg>' +
    "<bdi dir=\"ltr\">" + value + "</bdi></span>";
}

function bcardHTML(item, n) {
  const isAr = state.lang === "ar";
  const title = isAr ? item.title.ar : item.title.en;
  const artist = isAr ? item.artist.name.ar : item.artist.name.en;
  const growth = item.bourse && item.bourse.change ? item.bourse.change : "+0.0%";

  return (
    '<article class="bcard">' +
      '<span class="bcard-badge num">' + n + "</span>" +
      '<div class="bcard-media">' + (item.image ? '<img src="' + item.image + '" alt="" loading="lazy">' : "") + "</div>" +
      '<h3 class="bcard-title">' + escapeHtml(title) + "</h3>" +
      '<p class="bcard-artist">' + escapeHtml(artist) + "</p>" +
      '<p class="bcard-price">' + priceHTML(item.price) + growthHTML(growth) + "</p>" +
      '<div class="bcard-actions">' +
        '<a class="b-act b-buy" href="#checkout/' + item.id + '">' + t("buy_word") + "</a>" +
        '<button class="b-act b-gift" type="button" data-gift="' + item.id + '">' + t("gift_support") + "</button>" +
        '<button class="b-act b-heart" type="button" data-like="' + item.id + '">' +
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.4-7-9.4A4.2 4.2 0 0112 8.6 4.2 4.2 0 0119 11.6c0 5-7 9.4-7 9.4z"/></svg>' +
          '<bdi class="num" dir="ltr">' + fmt(item.likes || 0) + "</bdi>" +
        "</button>" +
      "</div>" +
    "</article>"
  );
}

function selCardHTML(item) {
  const isAr = state.lang === "ar";
  const title = isAr ? item.title.ar : item.title.en;
  const artist = isAr ? item.artist.name.ar : item.artist.name.en;

  return (
    '<article class="sel-card">' +
      '<div class="sel-media">' +
        (item.image ? '<img src="' + item.image + '" alt="" loading="lazy">' : "") +
        '<button class="sel-heart" type="button" data-like="' + item.id + '" aria-label="' + escapeHtml(t("likes_word")) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-6.5-4-6.5-8.4A3.9 3.9 0 0112 9.2a3.9 3.9 0 016.5 2.4C18.5 16 12 20 12 20z"/></svg>' +
        "</button>" +
      "</div>" +
      '<div class="sel-body">' +
        '<h3 class="sel-title">' + escapeHtml(title) + "</h3>" +
        '<p class="sel-artist">' + escapeHtml(artist) + "</p>" +
        '<p class="sel-price-label">' + t("price_invest") + "</p>" +
        '<p class="sel-price">' + priceHTML(item.price) + "</p>" +
        '<a class="sel-btn" href="#painting/' + item.id + '">' + t("details_btn") + "</a>" +
      "</div>" +
    "</article>"
  );
}

function sparkline() {
  const values = [38, 41, 36, 44, 47, 43, 52, 56, 51, 60, 64, 59, 68, 72];
  const w = 260, h = 92, pad = 6;
  const max = Math.max.apply(null, values), min = Math.min.apply(null, values);
  const step = (w - pad * 2) / (values.length - 1);
  const pts = values.map(function (v, i) {
    const x = pad + i * step;
    const y = h - pad - ((v - min) / (max - min)) * (h - pad * 2);
    return x.toFixed(1) + "," + y.toFixed(1);
  });
  const area = "M" + pts.join(" L") + " L" + (w - pad) + "," + (h - pad) + " L" + pad + "," + (h - pad) + " Z";
  return (
    '<svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none">' +
      '<defs><linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#22C55E" stop-opacity=".35"/>' +
        '<stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>' +
      "</linearGradient></defs>" +
      '<path d="' + area + '" fill="url(#perfFill)"/>' +
      '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#16A34A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
    "</svg>"
  );
}

let homeRendered = false;
async function renderHome() {
  const bourse = $("#homeBourse");
  const selected = $("#homeSelected");
  const perf = $("#homePerf");
  if (!bourse || !selected) return;

  const all = await JLApi.listPaintings({ category: "all" });
  const ranked = await JLApi.getBourse();
  bourse.innerHTML = ranked.slice(0, 3).map(function (item, i) { return bcardHTML(item, i + 1); }).join("");
  selected.innerHTML = all.slice(0, 6).map(selCardHTML).join("");
  if (perf) perf.innerHTML = sparkline();
  homeRendered = true;
}

function leaderboardHTML(item) {
  const pool = Math.round(item.price * 0.1);
  const rows = (item.leaders || []).map(function (row) {
    return (
      '<li class="lb-row">' +
        '<span class="lb-rank num">' + row.rank + "</span>" +
        '<span class="lb-name">' + escapeHtml(row.name) + "</span>" +
        '<span class="lb-pts"><bdi class="num">' + fmt(row.points) + "</bdi> " + t("lb_points") + "</span>" +
      "</li>"
    );
  }).join("");

  return (
    '<section class="lb">' +
      '<div class="lb-head">' +
        '<h2 class="lb-title">' + t("lb_title") + "</h2>" +
        '<p class="lb-lead">' + t("lb_lead") + "</p>" +
      "</div>" +
      '<p class="lb-pool"><span>' + t("lb_pool") + "</span><b>" + priceHTML(pool) + "</b>" +
        '<span class="lb-pool-note">' + t("lb_pool_note") + "</span></p>" +
      '<ol class="lb-list">' + rows + "</ol>" +
      '<p class="lb-demo">' + t("lb_demo") + "</p>" +
    "</section>"
  );
}

/* gift picker: demo only - it never charges and never stores anything */
async function openGiftSheet() {
  const sheet = $("#giftSheet");
  const tiers = $("#giftTiers");
  const picked = $("#giftPicked");
  if (!sheet || !tiers) return;
  const list = await JLApi.listGiftTiers();
  tiers.innerHTML = list.map(function (g) {
    return (
      '<button class="gift-tier" type="button" data-egp="' + g.egp + '" data-points="' + g.points + '">' +
        '<span class="gift-egp">' + priceHTML(g.egp) + "</span>" +
        '<span class="gift-pts"><bdi class="num">' + g.points + "</bdi> " + t("lb_points") + "</span>" +
      "</button>"
    );
  }).join("");
  if (picked) { picked.hidden = true; picked.textContent = ""; }
  sheet.hidden = false;
  document.body.classList.add("sheet-open");
}

function closeGiftSheet() {
  const sheet = $("#giftSheet");
  if (!sheet) return;
  sheet.hidden = true;
  document.body.classList.remove("sheet-open");
}

async function renderPainting(id) {
  const host = $("#paintingBody");
  if (!host) return;
  host.innerHTML = '<p class="loading">...</p>';

  let item;
  try {
    item = await JLApi.getPainting(id);
  } catch (e) {
    host.innerHTML = '<p class="empty-state">' + t("toast_error") + "</p>";
    return;
  }

  const isAr = state.lang === "ar";
  host.innerHTML =
    '<a class="back-link" href="#gallery"><span class="back-arrow">' + ICONS.back + "</span>" + t("back_gallery") + "</a>" +
    '<div class="detail">' +
      '<div class="detail-art" style="background:' + item.art + '">' +
        (item.image ? '<img src="' + item.image + '" alt="">' : "") +
        '<span class="work-cat">' + escapeHtml(catName(item.category)) + "</span>" +
      "</div>" +
      '<div class="detail-info">' +
        '<h1 class="detail-title">' + escapeHtml(isAr ? item.title.ar : item.title.en) + "</h1>" +
        '<p class="detail-artist"><a href="#artist/' + item.artist.id + '">' + escapeHtml(isAr ? item.artist.name.ar : item.artist.name.en) + "</a></p>" +
        '<p class="detail-size">' + wrapDigits(escapeHtml(isAr ? item.size.ar : item.size.en)) + "</p>" +
        '<p class="detail-desc">' + escapeHtml(isAr ? item.desc.ar : item.desc.en) + "</p>" +
        '<p class="detail-price">' + priceHTML(item.price) + "</p>" +
        (item.credit
          ? '<p class="detail-credit" dir="ltr">' + t("credit_prefix") + escapeHtml(item.credit.title) +
            (item.credit.artist ? " - " + escapeHtml(item.credit.artist) : "") + t("credit_suffix") + "</p>"
          : "") +
        '<div class="detail-actions">' +
          '<a class="btn btn-gold" href="#checkout/' + item.id + '">' + t("buy_btn") + "</a>" +
          '<button class="btn btn-ghost" type="button" id="giftBtn" data-id="' + item.id + '">' + t("gift_btn") + "</button>" +
          '<a class="btn btn-ghost" href="#artist/' + item.artist.id + '">' + t("view_artist") + "</a>" +
        "</div>" +
      "</div>" +
    "</div>" +
    leaderboardHTML(item);
}

/* ---------------- 10) Artists ---------------- */
async function renderArtists() {
  const grid = $("#artistsGrid");
  if (!grid) return;
  grid.innerHTML = '<p class="loading">...</p>';
  const artists = await JLApi.listArtists();
  const count = $("#artistsCount");
  if (count) count.innerHTML = t("results_count").replace("{n}", '<span class="num">' + fmt(artists.length) + "</span>");

  grid.innerHTML = artists
    .map(function (artist) {
      const name = state.lang === "ar" ? artist.name.ar : artist.name.en;
      return (
        '<a class="artist-card" href="#artist/' + artist.id + '">' +
          '<span class="artist-avatar" aria-hidden="true">' + escapeHtml(name.charAt(0)) + "</span>" +
          '<span class="artist-name">' + escapeHtml(name) + "</span>" +
          '<span class="artist-meta">' + t("works_count").replace("{n}", '<span class="num">' + fmt(artist.works) + "</span>") + "</span>" +
        "</a>"
      );
    })
    .join("");
}

async function renderArtist(id) {
  const host = $("#artistBody");
  if (!host) return;
  host.innerHTML = '<p class="loading">...</p>';

  let artist;
  try {
    artist = await JLApi.getArtist(id);
  } catch (e) {
    host.innerHTML = '<p class="empty-state">' + t("toast_error") + "</p>";
    return;
  }

  const name = state.lang === "ar" ? artist.name.ar : artist.name.en;
  host.innerHTML =
    '<a class="back-link" href="#artists"><span class="back-arrow">' + ICONS.back + "</span>" + t("back_artists") + "</a>" +
    '<div class="artist-head">' +
      '<span class="artist-avatar artist-avatar-lg" aria-hidden="true">' + escapeHtml(name.charAt(0)) + "</span>" +
      '<div><h1 class="detail-title">' + escapeHtml(name) + "</h1>" +
      '<p class="artist-bio">' + escapeHtml(state.lang === "ar" ? artist.bio.ar : artist.bio.en) + "</p></div>" +
    "</div>" +
    '<h2 class="section-sub">' + t("artist_works") + ' (<span class="num">' + fmt(artist.works.length) + "</span>)</h2>" +
    '<div class="work-grid">' + artist.works.map(workCard).join("") + "</div>";
}

/* ---------------- 11) Bourse ---------------- */
function paintingCard(item) {
  const isAr = state.lang === "ar";
  const title = isAr ? item.title.ar : item.title.en;
  const artist = isAr ? item.artist.name.ar : item.artist.name.en;

  return (
    '<article class="painting" data-id="' + item.id + '">' +
      '<div class="painting-head">' +
        '<span class="rank num" aria-hidden="true">' + item.rank + "</span>" +
        '<div class="painting-name">' +
          '<h3 class="painting-title"><a href="#painting/' + item.id + '">' + escapeHtml(title) + "</a></h3>" +
          '<p class="painting-artist">' + escapeHtml(artist) + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="painting-market">' +
        '<span class="price">' + priceHTML(item.price) + "</span>" +
        '<span class="change">' + ICONS.arrowUp + '<bdi dir="ltr">' + item.bourse.change + "</bdi></span>" +
      "</div>" +
      '<div class="painting-stats">' +
        '<span class="likes">' + ICONS.heart + '<bdi class="num" dir="ltr">' + fmt(item.likes) + "</bdi> " + t("likes_word") + "</span>" +
        '<span class="points">' + t("points_label") + ' <bdi dir="ltr">' + fmt(item.points) + "</bdi></span>" +
      "</div>" +
      '<div class="painting-actions">' +
        '<button type="button" class="btn-like" data-act="like"><span aria-hidden="true">❤</span><span>' + t("like_btn") + "</span></button>" +
        '<div class="gift-row">' + giftBtn(50) + giftBtn(100) + giftBtn(500) + "</div>" +
        '<a class="btn-buy" href="#checkout/' + item.id + '">' + ICONS.cart + "<span>" + t("buy_btn") + "</span></a>" +
      "</div>" +
    "</article>"
  );
}

function giftBtn(value) {
  return (
    '<button type="button" class="btn-gift" data-act="gift" data-value="' + value + '">' +
    t("gift_btn") + ' <bdi dir="ltr">' + value + "</bdi></button>"
  );
}

async function renderBourse() {
  const host = $("#paintings");
  if (!host) return;
  const list = await JLApi.getBourse();
  host.innerHTML = list.map(paintingCard).join("");
}

async function onBourseClick(event) {
  const btn = event.target.closest("[data-act]");
  if (!btn) return;
  const card = btn.closest(".painting");
  if (!card) return;
  const id = card.getAttribute("data-id");
  const act = btn.getAttribute("data-act");

  try {
    if (act === "like") {
      await JLApi.like(id);
      await renderBourse();
      showToast(t("toast_like"));
      return;
    }
    if (act === "gift") {
      const value = parseInt(btn.getAttribute("data-value"), 10);
      await JLApi.gift(id, value);
      await renderBourse();
      showToast(t("toast_gift").replace("{n}", fmt(value)));
    }
  } catch (e) {
    showToast(t("toast_error"));
  }
}

async function resetBourse() {
  await JLApi.resetBourse();
  await renderBourse();
  showToast(t("toast_reset"));
}

/* ---------------- 12) Checkout ---------------- */
function stepsHTML(active) {
  const labels = [t("step_summary"), t("step_payment"), t("step_confirm")];
  return (
    '<ol class="steps">' +
    labels
      .map(function (label, i) {
        const index = i + 1;
        const cls = index === active ? "is-active" : index < active ? "is-done" : "";
        return '<li class="step ' + cls + '"><span class="step-num num">' + index + "</span><span class=\"step-label\">" + label + "</span></li>";
      })
      .join("") +
    "</ol>"
  );
}

function orderRow(label, value) {
  return '<div class="summary-row"><span class="summary-label">' + label + '</span><span class="summary-value">' + value + "</span></div>";
}

async function renderCheckout(r) {
  const host = $("#checkoutBody");
  if (!host) return;
  host.innerHTML = '<p class="loading">...</p>';

  try {
    if (r.step === "summary") {
      const item = await JLApi.getPainting(r.paintingId);
      const isAr = state.lang === "ar";
      host.innerHTML =
        '<div class="page-head"><h1 class="page-title">' + t("checkout_title") + "</h1></div>" +
        stepsHTML(1) +
        '<div class="card order-card">' +
          '<h2 class="card-title">' + t("order_summary") + "</h2>" +
          '<div class="order-work">' +
            '<div class="order-thumb" style="background:' + item.art + '"></div>' +
            '<div class="order-work-text">' +
              '<p class="order-work-title">' + escapeHtml(isAr ? item.title.ar : item.title.en) + "</p>" +
              '<p class="order-work-artist">' + escapeHtml(isAr ? item.artist.name.ar : item.artist.name.en) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="summary-list">' +
            orderRow(t("order_size"), wrapDigits(escapeHtml(isAr ? item.size.ar : item.size.en))) +
            orderRow(t("order_price"), priceHTML(item.price)) +
            '<div class="summary-row summary-total"><span class="summary-label">' + t("order_total") + '</span><span class="summary-value">' + priceHTML(item.price) + "</span></div>" +
          "</div>" +
          '<p class="demo-line">' + t("demo_strip") + "</p>" +
          '<div class="flow-actions">' +
            '<a class="btn btn-ghost" href="#painting/' + item.id + '">' + t("back") + "</a>" +
            '<button type="button" class="btn btn-primary" data-action="to-payment" data-painting="' + item.id + '">' + t("continue_payment") + "</button>" +
          "</div>" +
        "</div>";
      return;
    }

    if (r.step === "payment") {
      if (!r.orderId) {
        location.hash = "#checkout/" + r.paintingId;
        return;
      }
      const order = await JLApi.getOrder(r.orderId);
      const isAr = state.lang === "ar";
      host.innerHTML =
        '<div class="page-head"><h1 class="page-title">' + t("checkout_title") + "</h1></div>" +
        stepsHTML(2) +
        '<div class="card order-card">' +
          '<h2 class="card-title">' + t("payment_title") + "</h2>" +
          '<div class="order-work">' +
            '<div class="order-thumb" style="background:' + order.art + '"></div>' +
            '<div class="order-work-text">' +
              '<p class="order-work-title">' + escapeHtml(isAr ? order.title.ar : order.title.en) + "</p>" +
              '<p class="order-work-artist">' + escapeHtml(isAr ? order.artist.ar : order.artist.en) + "</p>" +
              '<p class="order-ref">' + t("order_ref") + ': <bdi dir="ltr">' + order.ref + "</bdi></p>" +
            "</div>" +
          "</div>" +
          '<div class="summary-list">' +
            orderRow(t("order_total"), priceHTML(order.total)) +
          "</div>" +
          '<div class="payment-placeholder">' +
            '<span class="payment-ico" aria-hidden="true">' + ICONS.cart + "</span>" +
            '<p class="payment-text">' + t("payment_placeholder") + "</p>" +
            '<p class="payment-note">' + t("payment_note") + "</p>" +
          "</div>" +
          '<div class="flow-actions">' +
            '<a class="btn btn-ghost" href="#checkout/' + r.paintingId + '">' + t("back") + "</a>" +
            '<button type="button" class="btn btn-gold" data-action="pay" data-order="' + order.id + '" data-painting="' + r.paintingId + '">' + t("payment_cta") + "</button>" +
          "</div>" +
        "</div>";
      return;
    }

    if (r.step === "done") {
      if (!r.orderId) {
        location.hash = "#checkout/" + r.paintingId;
        return;
      }
      const order = await JLApi.getOrder(r.orderId);
      const isAr = state.lang === "ar";
      host.innerHTML =
        '<div class="page-head"><h1 class="page-title">' + t("checkout_title") + "</h1></div>" +
        stepsHTML(3) +
        '<div class="card success-card">' +
          '<span class="success-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span>' +
          '<h2 class="success-title">' + t("confirm_title") + "</h2>" +
          '<p class="success-text">' + t("confirm_note") + "</p>" +
          '<p class="ref-line">' + t("order_ref") + ': <bdi dir="ltr">' + order.ref + "</bdi></p>" +
          '<div class="summary-list">' +
            orderRow(t("order_work"), escapeHtml(isAr ? order.title.ar : order.title.en)) +
            orderRow(t("order_artist"), escapeHtml(isAr ? order.artist.ar : order.artist.en)) +
            orderRow(t("order_total"), priceHTML(order.total)) +
          "</div>" +
          '<a class="btn btn-gold" href="#home">' + t("back_home") + "</a>" +
        "</div>";
      return;
    }

    location.hash = "#checkout/" + r.paintingId;
  } catch (e) {
    host.innerHTML = '<p class="empty-state">' + t("toast_error") + "</p>";
  }
}

async function onCheckoutClick(event) {
  const btn = event.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.getAttribute("data-action");

  if (action === "to-payment") {
    const paintingId = btn.getAttribute("data-painting");
    btn.disabled = true;
    try {
      const order = await JLApi.createOrder(paintingId);
      location.hash = "#checkout/" + paintingId + "/payment/" + order.id;
    } catch (e) {
      btn.disabled = false;
      showToast(t("toast_error"));
    }
    return;
  }

  if (action === "pay") {
    const orderId = btn.getAttribute("data-order");
    const paintingId = btn.getAttribute("data-painting");
    btn.disabled = true;
    try {
      await JLApi.payOrder(orderId);
      location.hash = "#checkout/" + paintingId + "/done/" + orderId;
    } catch (e) {
      btn.disabled = false;
      showToast(t("toast_error"));
    }
  }
}

/* ---------------- 13) Join form ---------------- */
function renderJoinDisciplines() {
  const select = $("#joinDiscipline");
  if (!select || !state.categories.length) return;
  const current = select.value;
  select.innerHTML =
    '<option value="">' + t("form_select") + "</option>" +
    state.categories
      .map(function (cat) {
        return '<option value="' + cat.id + '">' + escapeHtml(catName(cat)) + "</option>";
      })
      .join("");
  if (current) select.value = current;
}

function renderJoinView() {
  const form = $("#joinForm");
  const success = $("#joinSuccess");
  if (form) form.hidden = false;
  if (success) success.hidden = true;
  setFieldError("errName", null);
  setFieldError("errEmail", null);
  setFieldError("errDiscipline", null);
}

function setFieldError(id, message) {
  const el = document.getElementById(id);
  if (!el) return;
  if (message) {
    el.textContent = message;
    el.hidden = false;
  } else {
    el.textContent = "";
    el.hidden = true;
  }
}

async function onJoinSubmit(event) {
  event.preventDefault();
  const form = $("#joinForm");
  const payload = {
    name: $("#joinName").value,
    email: $("#joinEmail").value,
    discipline: $("#joinDiscipline").value,
    message: $("#joinMessage").value
  };

  setFieldError("errName", null);
  setFieldError("errEmail", null);
  setFieldError("errDiscipline", null);

  const result = await JLApi.joinArtist(payload);
  if (!result.ok) {
    if (result.errors.name) setFieldError("errName", t("err_name"));
    if (result.errors.email) setFieldError("errEmail", t("err_email"));
    if (result.errors.discipline) setFieldError("errDiscipline", t("err_discipline"));
    return;
  }

  const ref = $("#joinRef");
  if (ref) ref.textContent = result.application.ref;
  form.hidden = true;
  $("#joinSuccess").hidden = false;
  form.reset();
  window.scrollTo(0, 0);
}

/* ---------------- 14) Boot ---------------- */
async function boot() {
  const lang = await JLApi.getLang().catch(function () {
    return "ar";
  });
  state.lang = lang;
  try {
    state.categories = await JLApi.listCategories();
  } catch (e) {
    state.categories = [];
  }

  applyLang(state.lang, { persist: false });

  const langBtn = $("#langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(state.lang === "ar" ? "en" : "ar");
    });
  }

  const paintings = $("#paintings");
  if (paintings) paintings.addEventListener("click", onBourseClick);

  const resetBtn = $("#resetBtn");
  if (resetBtn) resetBtn.addEventListener("click", resetBourse);

  const filters = $("#galleryFilters");
  if (filters) {
    filters.addEventListener("click", function (event) {
      const chip = event.target.closest("[data-cat]");
      if (!chip) return;
      const cat = chip.getAttribute("data-cat");
      const q = state.gallery.q;
      location.hash = "#gallery?cat=" + cat + (q ? "&q=" + encodeURIComponent(q) : "");
    });
  }

  const checkout = $("#checkoutBody");
  if (checkout) checkout.addEventListener("click", onCheckoutClick);

  const joinForm = $("#joinForm");
  if (joinForm) joinForm.addEventListener("submit", onJoinSubmit);

  const joinAgain = $("#joinAgain");
  if (joinAgain) {
    joinAgain.addEventListener("click", function () {
      renderJoinView();
    });
  }

  const searchForm = $("#searchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const q = $("#searchInput").value.trim();
      location.hash = "#gallery" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  const searchInput = $("#searchInput");
  if (searchInput) {
    let timer = null;
    searchInput.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (state.route.name !== "gallery") return;
        state.gallery.q = searchInput.value.trim();
        renderGallery();
      }, 220);
    });
  }

  document.addEventListener("click", function (event) {
    const hit = function (sel) { return event.target.closest && event.target.closest(sel); };
    if (hit("#giftBtn")) {
      event.preventDefault();
      openGiftSheet();
      return;
    }
    const like = hit("[data-like]");
    if (like) {
      event.preventDefault();
      JLApi.like(like.getAttribute("data-like")).then(function (res) {
        const cell = like.querySelector("bdi");
        if (cell) cell.textContent = fmt(res.likes);
      }).catch(function () {});
      return;
    }
    const giftCard = hit("[data-gift]");
    if (giftCard) {
      event.preventDefault();
      openGiftSheet();
      return;
    }
    if (hit("#giftClose")) {
      closeGiftSheet();
      return;
    }
    const tier = hit(".gift-tier");
    if (tier) {
      const picked = $("#giftPicked");
      const egp = tier.getAttribute("data-egp");
      const pts = tier.getAttribute("data-points");
      Array.prototype.forEach.call(document.querySelectorAll(".gift-tier"), function (b) {
        b.classList.toggle("is-picked", b === tier);
        b.setAttribute("aria-pressed", b === tier ? "true" : "false");
      });
      if (picked) {
        picked.hidden = false;
        picked.innerHTML = t("gift_picked")
          .replace("{egp}", priceHTML(Number(egp)))
          .replace("{pts}", '<bdi class="num">' + pts + "</bdi>");
      }
      return;
    }
    if (event.target.id === "giftSheet") closeGiftSheet();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeGiftSheet();
  });

  const newsForm = $("#newsForm");
  if (newsForm) {
    newsForm.addEventListener("submit", function (event) {
      event.preventDefault();
      showToast(t("news_toast"));
    });
  }

  window.addEventListener("hashchange", function () {
    closeGiftSheet();
    route();
  });

  sizeHero();
  window.addEventListener("resize", sizeHero);
  window.addEventListener("orientationchange", sizeHero);

  route();

  registerServiceWorker();
}

function sizeHero() {
  const band = document.querySelector(".hero-band");
  if (!band) return;
  /* the band is the client's 1200px-wide artwork, scaled to the viewport;
     the buttons over it are placed with this ratio */
  document.documentElement.style.setProperty("--hs", String(band.clientWidth / 1200));
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol.indexOf("http") !== 0) return;
  if (document.readyState === "complete") {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  } else {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
