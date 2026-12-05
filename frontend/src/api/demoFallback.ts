import type { SessionUser } from './client';

const DEMO_STORE_KEY = 'syndicate_demo_state_v2';

const GOVERNORATES = [
  { id: 1, name_ar: 'البحيرة', is_default_anchor: 1, whatsapp_support_number: '01090001001' },
  { id: 2, name_ar: 'الإسكندرية', is_default_anchor: 0, whatsapp_support_number: '01090001002' },
  { id: 3, name_ar: 'القاهرة', is_default_anchor: 0, whatsapp_support_number: '01090001003' },
  { id: 4, name_ar: 'الجيزة', is_default_anchor: 0, whatsapp_support_number: '01090001004' },
  { id: 5, name_ar: 'الغربية', is_default_anchor: 0, whatsapp_support_number: '01090001005' },
  { id: 6, name_ar: 'كفر الشيخ', is_default_anchor: 0, whatsapp_support_number: '01090001006' },
  { id: 7, name_ar: 'الدقهلية', is_default_anchor: 0, whatsapp_support_number: '01090001007' },
  { id: 8, name_ar: 'الشرقية', is_default_anchor: 0, whatsapp_support_number: '01090001008' },
  { id: 9, name_ar: 'المنوفية', is_default_anchor: 0, whatsapp_support_number: '01090001009' },
  { id: 10, name_ar: 'القليوبية', is_default_anchor: 0, whatsapp_support_number: '01090001010' },
  { id: 11, name_ar: 'دمياط', is_default_anchor: 0, whatsapp_support_number: '01090001011' },
  { id: 12, name_ar: 'بورسعيد', is_default_anchor: 0, whatsapp_support_number: '01090001012' },
  { id: 13, name_ar: 'الإسماعيلية', is_default_anchor: 0, whatsapp_support_number: '01090001013' },
  { id: 14, name_ar: 'السويس', is_default_anchor: 0, whatsapp_support_number: '01090001014' },
  { id: 15, name_ar: 'مطروح', is_default_anchor: 0, whatsapp_support_number: '01090001015' },
  { id: 16, name_ar: 'الفيوم', is_default_anchor: 0, whatsapp_support_number: '01090001016' },
  { id: 17, name_ar: 'بني سويف', is_default_anchor: 0, whatsapp_support_number: '01090001017' },
  { id: 18, name_ar: 'المنيا', is_default_anchor: 0, whatsapp_support_number: '01090001018' },
  { id: 19, name_ar: 'أسيوط', is_default_anchor: 0, whatsapp_support_number: '01090001019' },
  { id: 20, name_ar: 'سوهاج', is_default_anchor: 0, whatsapp_support_number: '01090001020' },
  { id: 21, name_ar: 'قنا', is_default_anchor: 0, whatsapp_support_number: '01090001021' },
  { id: 22, name_ar: 'الأقصر', is_default_anchor: 0, whatsapp_support_number: '01090001022' },
  { id: 23, name_ar: 'أسوان', is_default_anchor: 0, whatsapp_support_number: '01090001023' },
  { id: 24, name_ar: 'البحر الأحمر', is_default_anchor: 0, whatsapp_support_number: '01090001024' },
  { id: 25, name_ar: 'الوادي الجديد', is_default_anchor: 0, whatsapp_support_number: '01090001025' },
  { id: 26, name_ar: 'شمال سيناء', is_default_anchor: 0, whatsapp_support_number: '01090001026' },
  { id: 27, name_ar: 'جنوب سيناء', is_default_anchor: 0, whatsapp_support_number: '01090001027' },
];

const LOCALITIES_BY_GOV: Record<number, Array<{ id: number; governorate_id: number; name_ar: string }>> = {
  1: [
    { id: 1, governorate_id: 1, name_ar: 'دمنهور' },
    { id: 2, governorate_id: 1, name_ar: 'كفر الدوار' },
    { id: 3, governorate_id: 1, name_ar: 'رشيد' },
    { id: 4, governorate_id: 1, name_ar: 'إدكو' },
    { id: 5, governorate_id: 1, name_ar: 'أبو حمص' },
    { id: 6, governorate_id: 1, name_ar: 'المحمودية' },
    { id: 7, governorate_id: 1, name_ar: 'الرحمانية' },
    { id: 8, governorate_id: 1, name_ar: 'شبراخيت' },
    { id: 9, governorate_id: 1, name_ar: 'إيتاي البارود' },
    { id: 10, governorate_id: 1, name_ar: 'الدلنجات' },
    { id: 11, governorate_id: 1, name_ar: 'كوم حمادة' },
    { id: 12, governorate_id: 1, name_ar: 'بدر' },
    { id: 13, governorate_id: 1, name_ar: 'وادي النطرون' },
    { id: 14, governorate_id: 1, name_ar: 'حوش عيسى' },
    { id: 15, governorate_id: 1, name_ar: 'أبو المطامير' },
    { id: 16, governorate_id: 1, name_ar: 'النوبارية الجديدة' },
  ],
  2: [
    { id: 201, governorate_id: 2, name_ar: 'سموحة' },
    { id: 202, governorate_id: 2, name_ar: 'سيدي جابر' },
    { id: 203, governorate_id: 2, name_ar: 'المنتزه' },
  ],
  3: [
    { id: 301, governorate_id: 3, name_ar: 'مدينة نصر' },
    { id: 302, governorate_id: 3, name_ar: 'المعادي' },
    { id: 303, governorate_id: 3, name_ar: 'مصر الجديدة' },
  ],
};

const CATEGORIES = [
  { id: 1, sector: 'MEDICAL', name_ar: 'المستشفيات والمراكز الطبية' },
  { id: 2, sector: 'MEDICAL', name_ar: 'معامل التحاليل ومراكز الأشعة' },
  { id: 3, sector: 'MEDICAL', name_ar: 'عيادات الأسنان والعيون' },
  { id: 4, sector: 'MEDICAL', name_ar: 'الصيدليات والبصريات' },
  { id: 5, sector: 'COMMERCIAL', name_ar: 'الأجهزة الكهربائية والإلكترونيات' },
  { id: 6, sector: 'COMMERCIAL', name_ar: 'الأثاث والمفروشات والتشطيبات' },
  { id: 7, sector: 'COMMERCIAL', name_ar: 'خدمات وصيانة السيارات' },
  { id: 8, sector: 'COMMERCIAL', name_ar: 'المطاعم والكافيهات والملابس' },
];

const DIVISIONS = [
  { id: 1, name_ar: 'الهندسة المدنية' },
  { id: 2, name_ar: 'الهندسة الكهربائية' },
  { id: 3, name_ar: 'الهندسة الميكانيكية' },
  { id: 4, name_ar: 'الهندسة المعمارية' },
  { id: 5, name_ar: 'هندسة الحاسبات والاتصالات' },
  { id: 6, name_ar: 'الهندسة الكيميائية والنووية' },
  { id: 7, name_ar: 'هندسة التعدين والبترول' },
];

const COMMITTEES = [
  {
    id: 1,
    logo_key: 'SCIENTIFIC',
    name_ar: 'اللجنة العلمية والتدريب',
    description_ar: 'تنظيم الدورات الهندسية المتخصصة وورش العمل التطبيقية.',
    members: [
      { id: 11, full_name: 'م. طارق الشناوي', position_ar: 'رئيس اللجنة' },
      { id: 12, full_name: 'م. رانيا الجمل', position_ar: 'مقرر اللجنة' },
    ],
  },
  {
    id: 2,
    logo_key: 'MEDICAL',
    name_ar: 'لجنة الرعاية الصحية',
    description_ar: 'إدارة التعاقدات الطبية مع المستشفيات والمعامل والصيدليات.',
    members: [
      { id: 21, full_name: 'م. سمر عبد الفتاح', position_ar: 'رئيس اللجنة' },
      { id: 22, full_name: 'م. شادي نصار', position_ar: 'عضو هيئة المكتب' },
    ],
  },
  {
    id: 3,
    logo_key: 'YOUTH',
    name_ar: 'لجنة شباب المهندسين',
    description_ar: 'دعم حديثي التخرج والتدريب الصيفي وملتقيات التوظيف.',
    members: [
      { id: 31, full_name: 'م. كريم النجار', position_ar: 'رئيس اللجنة' },
      { id: 32, full_name: 'م. آية محسن', position_ar: 'منسق التدريب' },
    ],
  },
  {
    id: 4,
    logo_key: 'SOCIAL',
    name_ar: 'اللجنة الاجتماعية والرحلات',
    description_ar: 'تنظيم المصايف والرحلات العائلية والأنشطة الرياضية.',
    members: [
      { id: 41, full_name: 'م. نادية مصطفى', position_ar: 'رئيس اللجنة' },
      { id: 42, full_name: 'م. محمد البنا', position_ar: 'مسؤول الرحلات' },
    ],
  },
  {
    id: 5,
    logo_key: 'CULTURAL',
    name_ar: 'اللجنة الثقافية والإعلامية',
    description_ar: 'إصدار النشرات الإخبارية والندوات الثقافية والمعارض.',
    members: [
      { id: 51, full_name: 'م. حسام الدين فؤاد', position_ar: 'رئيس اللجنة' },
    ],
  },
  {
    id: 6,
    logo_key: 'WOMEN',
    name_ar: 'لجنة المرأة المهندسة',
    description_ar: 'تمكين المهندسات وتنظيم مبادرات الأسرة والطفل.',
    members: [
      { id: 61, full_name: 'م. نهى القاضي', position_ar: 'رئيس اللجنة' },
    ],
  },
  {
    id: 7,
    logo_key: 'ENGINEERING_CONSULT',
    name_ar: 'لجنة الاستشارات والمناقصات',
    description_ar: 'مراجعة الكودات الهندسية وفرص التعاون بين المكاتب.',
    members: [
      { id: 71, full_name: 'أ.د.م. محمود الغمري', position_ar: 'رئيس اللجنة' },
    ],
  },
  {
    id: 8,
    logo_key: 'DIGITAL',
    name_ar: 'لجنة التحول الرقمي والابتكار',
    description_ar: 'تطوير المنظومة الرقمية ومسابقات الابتكار والذكاء الاصطناعي.',
    members: [
      { id: 81, full_name: 'م. أحمد سليمان', position_ar: 'رئيس اللجنة' },
      { id: 82, full_name: 'م. سارة فتحي', position_ar: 'مقرر اللجنة' },
    ],
  },
];

function buildInitialState() {
  return {
    vendors: [
      {
        id: 1,
        legal_name: 'شركة دار الشفاء للرعاية الطبية',
        trade_name: 'مستشفى دار الشفاء التخصصي — دمنهور',
        sector: 'MEDICAL',
        category_id: 1,
        category_name: 'المستشفيات والمراكز الطبية',
        category_name_ar: 'المستشفيات والمراكز الطبية',
        maxDiscount: 25,
        lifecycle_status: 'LIVE',
        contact_name: 'د. شريف المنياوي',
        contact_phone: '01090001001',
        contact_email: 'vendor.damanhour@demo.syndicate.eg',
        commercial_register_no: 'CR-44109-BEH',
        tax_card_no: 'TC-882-901-112',
        branches: [
          {
            id: 101,
            vendor_id: 1,
            governorate_id: 1,
            governorate_name: 'البحيرة',
            governorate_name_ar: 'البحيرة',
            locality_id: 1,
            locality_name: 'دمنهور',
            locality_name_ar: 'دمنهور',
            branch_name: 'المقر الرئيسي — دمنهور',
            address_text: 'شارع عبد السلام الشاذلي — أمام مجمع الكليات — دمنهور',
            phone: '045-3312200',
            lat: 31.0364,
            lng: 30.4682,
          },
        ],
        offers: [
          {
            id: 201,
            vendor_id: 1,
            service_name: 'الكشف الطبي والعمليات الجراحية والإقامة',
            discount_percent: 25,
            terms_ar: 'يسري الخصم لحاملي البطاقة الرقمية QR المعتمدة للمهندس والأسرة.',
            status: 'APPROVED',
          },
          {
            id: 202,
            vendor_id: 1,
            service_name: 'قسم الطوارئ والرعاية المركزة',
            discount_percent: 20,
            terms_ar: 'خصم فوري طوال 24 ساعة بموجب رمز الخصم.',
            status: 'APPROVED',
          },
        ],
      },
      {
        id: 2,
        legal_name: 'مؤسسة المختبر للتحاليل الطبية',
        trade_name: 'معامل المختبر — فروع البحيرة',
        sector: 'MEDICAL',
        category_id: 2,
        category_name: 'معامل التحاليل ومراكز الأشعة',
        category_name_ar: 'معامل التحاليل ومراكز الأشعة',
        maxDiscount: 30,
        lifecycle_status: 'LIVE',
        contact_name: 'د. هبة علام',
        contact_phone: '01090001002',
        contact_email: 'mokhtabar@demo.syndicate.eg',
        branches: [
          {
            id: 102,
            vendor_id: 2,
            governorate_id: 1,
            governorate_name: 'البحيرة',
            governorate_name_ar: 'البحيرة',
            locality_id: 1,
            locality_name: 'دمنهور',
            locality_name_ar: 'دمنهور',
            branch_name: 'فرع ميدان الساعة — دمنهور',
            address_text: 'ميدان الساعة — برج الأطباء — الدور الثاني',
            phone: '045-3324500',
          },
          {
            id: 103,
            vendor_id: 2,
            governorate_id: 1,
            governorate_name: 'البحيرة',
            governorate_name_ar: 'البحيرة',
            locality_id: 2,
            locality_name: 'كفر الدوار',
            locality_name_ar: 'كفر الدوار',
            branch_name: 'فرع كفر الدوار',
            address_text: 'شارع بورسعيد — أمام المحكمة',
            phone: '045-2218800',
          },
        ],
        offers: [
          {
            id: 203,
            vendor_id: 2,
            service_name: 'جميع التحاليل الطبية والفحوصات الدورية',
            discount_percent: 30,
            terms_ar: 'يشمل الفحوصات الشاملة للمهندس والوالدين والأبناء.',
            status: 'APPROVED',
          },
        ],
      },
      {
        id: 3,
        legal_name: 'صيدليات العزبي',
        trade_name: 'صيدليات العزبي — البحيرة والإسكندرية',
        sector: 'MEDICAL',
        category_id: 4,
        category_name: 'الصيدليات والبصريات',
        category_name_ar: 'الصيدليات والبصريات',
        maxDiscount: 15,
        lifecycle_status: 'LIVE',
        contact_name: 'د. مصطفى طه',
        contact_phone: '01090001003',
        branches: [
          {
            id: 104,
            vendor_id: 3,
            governorate_id: 1,
            governorate_name: 'البحيرة',
            governorate_name_ar: 'البحيرة',
            locality_id: 1,
            locality_name: 'دمنهور',
            locality_name_ar: 'دمنهور',
            branch_name: 'فرع الجمهورية',
            address_text: 'شارع الجمهورية — دمنهور',
            phone: '19600',
          },
          {
            id: 105,
            vendor_id: 3,
            governorate_id: 2,
            governorate_name: 'الإسكندرية',
            governorate_name_ar: 'الإسكندرية',
            locality_id: 201,
            locality_name: 'سموحة',
            locality_name_ar: 'سموحة',
            branch_name: 'فرع سموحة',
            address_text: 'شارع فوزي معاذ — سموحة — الإسكندرية',
            phone: '19600',
          },
        ],
        offers: [
          {
            id: 204,
            vendor_id: 3,
            service_name: 'مستحضرات التجميل والعناية والتركيبات',
            discount_percent: 15,
            terms_ar: 'خصم 15% على مستحضرات التجميل و5% على الأدوية المحلية.',
            status: 'APPROVED',
          },
        ],
      },
      {
        id: 4,
        legal_name: 'تكنو هوم للأجهزة الكهربائية',
        trade_name: 'تكنو هوم — الأجهزة المنزلية والتشطيبات',
        sector: 'COMMERCIAL',
        category_id: 5,
        category_name: 'الأجهزة الكهربائية والإلكترونيات',
        category_name_ar: 'الأجهزة الكهربائية والإلكترونيات',
        maxDiscount: 15,
        lifecycle_status: 'LIVE',
        contact_name: 'أ. خالد السعيد',
        contact_phone: '01090001004',
        branches: [
          {
            id: 106,
            vendor_id: 4,
            governorate_id: 1,
            governorate_name: 'البحيرة',
            governorate_name_ar: 'البحيرة',
            locality_id: 9,
            locality_name: 'إيتاي البارود',
            locality_name_ar: 'إيتاي البارود',
            branch_name: 'المعرض الرئيسي — إيتاي البارود',
            address_text: 'الطريق الزراعي السريع — إيتاي البارود',
            phone: '01012345678',
          },
        ],
        offers: [
          {
            id: 205,
            vendor_id: 4,
            service_name: 'الأجهزة الكهربائية والشاشات والتكييفات',
            discount_percent: 15,
            terms_ar: 'خصم فوري على الأسعار النقدية عند إبراز بطاقة QR.',
            status: 'APPROVED',
          },
        ],
      },
      {
        id: 5,
        legal_name: 'مركز أوتو كير لصيانة السيارات',
        trade_name: 'أوتو كير الهندسي — خدمات السيارات',
        sector: 'COMMERCIAL',
        category_id: 7,
        category_name: 'خدمات وصيانة السيارات',
        category_name_ar: 'خدمات وصيانة السيارات',
        maxDiscount: 20,
        lifecycle_status: 'LIVE',
        contact_name: 'م. عمر الشاذلي',
        contact_phone: '01090001005',
        branches: [
          {
            id: 107,
            vendor_id: 5,
            governorate_id: 1,
            governorate_name: 'البحيرة',
            governorate_name_ar: 'البحيرة',
            locality_id: 2,
            locality_name: 'كفر الدوار',
            locality_name_ar: 'كفر الدوار',
            branch_name: 'مركز الصيانة المتكامل',
            address_text: 'الطريق الدولي الساحلي — كفر الدوار',
            phone: '01223344556',
          },
        ],
        offers: [
          {
            id: 206,
            vendor_id: 5,
            service_name: 'الصيانة الدورية وضبط الزوايا وفحص الكمبيوتر',
            discount_percent: 20,
            terms_ar: 'خصم 20% على المصنعيات و10% على قطع الغيار.',
            status: 'APPROVED',
          },
        ],
      },
      {
        id: 6,
        legal_name: 'معرض النيل للأثاث الحديث',
        trade_name: 'النيل للأثاث والمفروشات — القاهرة',
        sector: 'COMMERCIAL',
        category_id: 6,
        category_name: 'الأثاث والمفروشات والتشطيبات',
        category_name_ar: 'الأثاث والمفروشات والتشطيبات',
        maxDiscount: 18,
        lifecycle_status: 'LIVE',
        contact_name: 'أ. محمود زكي',
        contact_phone: '01090001006',
        branches: [
          {
            id: 108,
            vendor_id: 6,
            governorate_id: 3,
            governorate_name: 'القاهرة',
            governorate_name_ar: 'القاهرة',
            locality_id: 301,
            locality_name: 'مدينة نصر',
            locality_name_ar: 'مدينة نصر',
            branch_name: 'فرع مدينة نصر',
            address_text: 'شارع عباس العقاد — مدينة نصر — القاهرة',
            phone: '02-24011223',
          },
        ],
        offers: [
          {
            id: 207,
            vendor_id: 6,
            service_name: 'غرف النوم والمعيشة والأثاث المكتبي',
            discount_percent: 18,
            terms_ar: 'خصم 18% على جميع التعاقدات الجديدة.',
            status: 'APPROVED',
          },
        ],
      },
    ],
    vendorApplications: [
      {
        id: 1,
        legal_name: 'شركة دار الشفاء للرعاية الطبية',
        trade_name: 'مستشفى دار الشفاء التخصصي — دمنهور',
        sector: 'MEDICAL',
        category_name_ar: 'المستشفيات والمراكز الطبية',
        lifecycle_status: 'LIVE',
        commercial_register_no: 'CR-44109-BEH',
        tax_card_no: 'TC-882-901-112',
        contract_no: 'CNT-2026-001',
        generated_pdf_file_id: 901,
        signed_contract_file_id: 902,
        branches: [
          { id: 101, branch_name: 'المقر الرئيسي — دمنهور', address_text: 'شارع عبد السلام الشاذلي — دمنهور' },
        ],
        offers: [
          { id: 201, service_name: 'الكشف الطبي والعمليات الجراحية', discount_percent: 25, terms_ar: 'يسري لحاملي بطاقة QR.', status: 'APPROVED' },
        ],
      },
      {
        id: 7,
        legal_name: 'مركز النور لطب وجراحة الأسنان',
        trade_name: 'عيادات النور لطب الأسنان — رشيد',
        sector: 'MEDICAL',
        category_name_ar: 'عيادات الأسنان والعيون',
        lifecycle_status: 'UNDER_REVIEW',
        commercial_register_no: 'CR-77210-BEH',
        tax_card_no: 'TC-554-221-889',
        contract_no: 'CNT-2026-014',
        generated_pdf_file_id: 903,
        signed_contract_file_id: 904,
        branches: [
          { id: 109, branch_name: 'فرع رشيد الرئيسي', address_text: 'كورنيش النيل — رشيد — البحيرة' },
        ],
        offers: [
          { id: 208, service_name: 'زراعة وتقويم الأسنان', discount_percent: 25, terms_ar: 'خصم 25% لحاملي البطاقة الرقمية.', status: 'PENDING' },
        ],
      },
    ],
    news: [
      {
        id: 1,
        governorate_id: 1,
        committee_id: 8,
        committee_name: 'لجنة التحول الرقمي والابتكار',
        item_type: 'BOARD_DECISION',
        title_ar: 'إطلاق المنظومة الرقمية الموحدة وبطاقات QR لأسر المهندسين بالبحيرة',
        summary_ar: 'اعتمد مجلس النقابة الفرعية بالبحيرة إطلاق البوابة الإلكترونية وتطبيق الهاتف مع ربط كافة التعاقدات الطبية والتجارية في 16 مركزاً.',
        body_ar: 'اعتمد مجلس النقابة الفرعية بالبحيرة إطلاق البوابة الإلكترونية وتطبيق الهاتف مع ربط كافة التعاقدات الطبية والتجارية في 16 مركزاً.',
        published_at: '2026-12-01',
      },
      {
        id: 2,
        governorate_id: 1,
        committee_id: 2,
        committee_name: 'لجنة الرعاية الصحية',
        item_type: 'ACHIEVEMENT_REPORT',
        title_ar: 'توقيع بروتوكول خصم 30% مع معامل التحاليل ومستشفيات دمنهور وكفر الدوار',
        summary_ar: 'تشمل التعاقدات الجديدة جميع أفراد الأسرة المعتمدين من الأبناء والوالدين والزوج/الزوجة بموجب البطاقة الرقمية.',
        body_ar: 'تشمل التعاقدات الجديدة جميع أفراد الأسرة المعتمدين من الأبناء والوالدين والزوج/الزوجة بموجب البطاقة الرقمية.',
        published_at: '2026-11-28',
      },
      {
        id: 3,
        governorate_id: 1,
        committee_id: 1,
        committee_name: 'اللجنة العلمية والتدريب',
        item_type: 'NEWS',
        title_ar: 'فتح باب التقديم في منح التحول الرقمي والذكاء الاصطناعي لشباب المهندسين',
        summary_ar: 'تعلن اللجنة العلمية ولجنة التحول الرقمي عن برنامج تدريبي متكامل لحديثي التخرج بمقر النقابة بدمنهور.',
        body_ar: 'تعلن اللجنة العلمية ولجنة التحول الرقمي عن برنامج تدريبي متكامل لحديثي التخرج بمقر النقابة بدمنهور.',
        published_at: '2026-11-24',
      },
    ],
    events: [
      {
        id: 1,
        governorate_id: 1,
        committee_id: 8,
        committee_name: 'لجنة التحول الرقمي والابتكار',
        service_code: 'EVT-BEH-101',
        title_ar: 'ندوة تطبيقات الذكاء الاصطناعي في إدارة المشروعات الهندسية',
        description_ar: 'ندوة تطبيقية حول استخدام أدوات الذكاء الاصطناعي في الجدولة وحساب الكميات.',
        starts_at: '2026-12-12T18:00:00',
        location_text: 'قاعة المؤتمرات — مقر نقابة المهندسين بدمنهور',
        capacity: 120,
        booked_count: 78,
        isBookedByMe: false,
      },
      {
        id: 2,
        governorate_id: 1,
        committee_id: 3,
        committee_name: 'لجنة شباب المهندسين',
        service_code: 'EVT-BEH-102',
        title_ar: 'ملتقى التوظيف والتدريب الصيفي لشباب المهندسين بالبحيرة',
        description_ar: 'لقاء مباشر مع شركات المقاولات والبتروكيماويات والطاقة لتوفير فرص تدريب وتوظيف.',
        starts_at: '2026-12-18T11:00:00',
        location_text: 'نادي المهندسين — البحيرة',
        capacity: 250,
        booked_count: 164,
        isBookedByMe: false,
      },
    ],
    education: {
      resources: [
        { id: 1, track: 'CURRICULUM', grade_level: 'المرحلة الإعدادية', subject_ar: 'الرياضيات والعلوم', title_ar: 'ملخص الهندسة التحليلية والجبر — الفصل الدراسي الأول', summary_ar: 'مذكرة مراجعة شاملة مع نماذج امتحانات محلولة.', license_status: 'مرخص للنشر النقابي' },
        { id: 2, track: 'ACADEMIC_GUIDANCE', grade_level: 'المرحلة الثانوية', subject_ar: 'الفيزياء والإرشاد الأكاديمي', title_ar: 'دليل اختيار التخصص الهندسي ومراجعة الكهرباء التيارية', summary_ar: 'مراجعة مبسطة للفيزياء مع دليل الكليات الهندسية.', license_status: 'مرخص للنشر النقابي' },
        { id: 3, track: 'FUTURE_SKILLS', grade_level: 'مهارات المستقبل', subject_ar: 'البرمجة والذكاء الاصطناعي', title_ar: 'مقدمة في Python وبناء الروبوتات التعليمية لأبناء المهندسين', summary_ar: 'مسار تطبيقي مجاني لتعليم البرمجة والروبوتات.', license_status: 'محتوى نقابي مفتوح' },
      ],
      honorRoll: [
        { id: 1, student_name: 'يوسف أحمد عبد الرحمن', year: '2026', achievement_ar: 'المركز الأول على إدارة دمنهور التعليمية (98.5%) — علمي رياضة', parent_engineer_name: 'م. أحمد عبد الرحمن', governorate_name: 'البحيرة' },
        { id: 2, student_name: 'مريم خالد إبراهيم', year: '2026', achievement_ar: 'الميدالية الذهبية في المسابقة القومية للروبوتات للناشئين', parent_engineer_name: 'م. خالد إبراهيم', governorate_name: 'البحيرة' },
      ],
    },
    library: {
      resources: [
        { id: 1, division_name: 'الهندسة المدنية', edition_version: 'ECP 203-2024', title_ar: 'الكود المصري لتصميم وتنفيذ المنشآت الخرسانية', summary_ar: 'المرجع الأساسي لأعمال التصميم الإنشائي واشتراطات السلامة.', author_or_source: 'المركز القومي لبحوث الإسكان', license_status: 'إرشادي مرخص' },
        { id: 2, division_name: 'الهندسة الكهربائية', edition_version: 'الإصدار 2025', title_ar: 'الدليل الاسترشادي لأنظمة الطاقة الشمسية وربطها بالشبكة', summary_ar: 'مواصفات التركيب والربط القياسي لمحطات الطاقة الشمسية.', author_or_source: 'لجنة الاستشارات الهندسية', license_status: 'متاح للأعضاء' },
        { id: 3, division_name: 'أرشيف المشروعات', edition_version: '2025', title_ar: 'توثيق مشروعات تطوير البنية التحتية ومياه الشرب بالبحيرة', summary_ar: 'دراسة فنية موثقة لمشروعات المرافق بالمحافظة.', author_or_source: 'نقابة البحيرة', license_status: 'أرشيف نقابي' },
      ],
      experts: [
        { id: 1, full_name: 'أ.د.م. محمود الغمري', division_name: 'الهندسة المدنية', specialty_ar: 'استشاري المنشآت الخرسانية والأساسات', years_experience: 28, governorate_name: 'البحيرة' },
        { id: 2, full_name: 'م. أحمد سليمان', division_name: 'هندسة الحاسبات', specialty_ar: 'خبير التحول الرقمي والأمن السيبراني', years_experience: 14, governorate_name: 'البحيرة' },
      ],
    },
    careers: {
      opportunities: [
        { id: 1, opportunity_type: 'JOB', service_code: 'JOB-BEH-101', title_ar: 'مهندس موقع مدني (خبرة 3-5 سنوات)', organization_name: 'شركة الدلتا للمقاولات المتكاملة', governorate_name: 'البحيرة', requirements_ar: 'إجادة AutoCAD وPrimavera وإدارة مواقع التنفيذ.', deadline_date: '2026-12-30', external_apply_url: 'https://syndicate.org.eg/careers/civil-101' },
        { id: 2, opportunity_type: 'SUMMER_TRAINING', service_code: 'TRN-BEH-202', title_ar: 'برنامج التدريب الهندسي بشركات البتروكيماويات', organization_name: 'مجمع إدكو للبتروكيماويات', governorate_name: 'البحيرة', requirements_ar: 'لطلاب الفرقة الثالثة والرابعة ميكانيكا وكهرباء وكيمياء.', deadline_date: '2026-12-25', external_apply_url: 'https://syndicate.org.eg/training/edku-202' },
        { id: 3, opportunity_type: 'GRANT_FUNDING', service_code: 'GRN-NAT-303', title_ar: 'منحة دعم الشركات الهندسية الناشئة في الطاقة النظيفة', organization_name: 'حاضنة الابتكار الهندسي', governorate_name: 'القاهرة / قومي', requirements_ar: 'فكرة مشروع ناشئ قابلة للتنفيذ في الطاقة المتجددة.', deadline_date: '2027-01-15', external_apply_url: 'https://syndicate.org.eg/grants/green-303' },
      ],
      publicCvs: [
        { id: 1, full_name: 'م. سارة فتحي', headline_ar: 'مهندسة معمارية — تصميم BIM وRevit', summary_ar: 'خبرة في التصميم المعماري والنمذجة ثلاثية الأبعاد للمشروعات الإدارية.', years_experience: 4, skills_csv: 'AutoCAD, Revit, 3ds Max, BIM' },
        { id: 2, full_name: 'م. عمر حسنين', headline_ar: 'مهندس تحكم آلي واتصالات صناعية', summary_ar: 'تصميم وبرمجة لوحات التحكم PLC وأنظمة SCADA للمصانع.', years_experience: 6, skills_csv: 'PLC, SCADA, Python, IoT' },
      ],
      myCv: {
        headline_ar: 'مهندس مدني — إدارة مشروعات وتنفيذ',
        years_experience: 5,
        skills_csv: 'AutoCAD, Primavera P6, SAP2000, Cost Control',
        summary_ar: 'خبرة 5 سنوات في تنفيذ مشروعات البنية التحتية والمباني الإدارية بالبحيرة والإسكندرية.',
        is_public_to_employers: true,
      },
    },
    tenders: [
      { id: 1, governorate_id: 1, post_type: 'مناقصة هندسية', service_code: 'TND-BEH-01', title_ar: 'مناقصة إنشاء وتجهيز مبنى خدمي ملحق بنادي المهندسين بدمنهور', publisher_name: 'نقابة المهندسين بالبحيرة', governorate_name: 'البحيرة', locality_name: 'دمنهور', details_ar: 'الأعمال الاعتيادية والخرسانات والتشطيبات الكهروميكانيكية الكاملة.', contact_channel: 'إدارة المشتريات والتعاقدات — مقر دمنهور', deadline_date: '2026-12-25' },
      { id: 2, governorate_id: 1, post_type: 'مقاول باطن B2B', service_code: 'TND-BEH-02', title_ar: 'طلب مقاول باطن لأعمال شبكات الجهد المتوسط والإنارة — النوبارية', publisher_name: 'مكتب النيل للاستشارات الهندسية', governorate_name: 'البحيرة', locality_name: 'النوبارية الجديدة', details_ar: 'توريد وتركيب كابلات ولوحات توزيع معتمدة حسب الكود المصري.', contact_channel: '01090001088', deadline_date: '2026-12-20' },
    ],
    social: [
      { id: 1, governorate_id: 1, activity_type: 'TRIP', service_code: 'SOC-BEH-01', title_ar: 'رحلة اليوم الواحد لمدينة رشيد الأثرية وقناطر إدفينا', terms_ar: 'رحلة عائلية للمهندس والأسرة شاملة الانتقالات والزيارات الإرشادية.', location_text: 'التجمع أمام مقر النقابة بدمنهور', starts_at: '2026-12-19', registered_count: 34, capacity: 50, isRegisteredByMe: false },
      { id: 2, governorate_id: 1, activity_type: 'VOLUNTEER_CONVOY', service_code: 'SOC-BEH-02', title_ar: 'القافلة الهندسية والبيئية لتطوير مدارس قرى مركز أبو حمص', terms_ar: 'مبادرة تطوعية لمراجعة سلامة المباني والكهرباء بالمدارس.', location_text: 'مركز أبو حمص — البحيرة', starts_at: '2026-12-26', registered_count: 19, capacity: 30, isRegisteredByMe: false },
    ],
    familyMembers: [
      { id: 501, full_name: 'د. مروة حسن علي', relationship: 'SPOUSE', relationship_ar: 'الزوجة', national_id_masked: '2930512180****', verification_status: 'APPROVED' },
      { id: 502, full_name: 'يوسف أحمد عبد الرحمن', relationship: 'CHILD', relationship_ar: 'ابن', national_id_masked: '3090815180****', verification_status: 'APPROVED' },
      { id: 503, full_name: 'م. محمد عبد الرحمن السيد', relationship: 'PARENT', relationship_ar: 'الأب', national_id_masked: '2620101180****', verification_status: 'PENDING' },
    ],
    passes: [
      { id: 701, pass_code: 'ENG-BEH-2026-00101', holder_name: 'م. أحمد محمد عبد الرحمن', holder_type: 'ENGINEER', status: 'ACTIVE', expires_at: '2027-12-31' },
      { id: 702, pass_code: 'FAM-BEH-2026-00501', holder_name: 'د. مروة حسن علي (الزوجة)', holder_type: 'FAMILY', status: 'ACTIVE', expires_at: '2027-12-31' },
      { id: 703, pass_code: 'FAM-BEH-2026-00502', holder_name: 'يوسف أحمد عبد الرحمن (ابن)', holder_type: 'FAMILY', status: 'ACTIVE', expires_at: '2027-12-31' },
    ],
    familyVerifications: [
      { id: 503, engineer_name: 'م. أحمد محمد عبد الرحمن', member_name: 'م. محمد عبد الرحمن السيد', relationship: 'PARENT', status: 'PENDING', proof_file_id: 801, submitted_at: '2026-12-03' },
    ],
    offerChanges: [
      { id: 301, vendor_name: 'مستشفى دار الشفاء التخصصي — دمنهور', offer_id: 202, current_discount: 20, proposed_service_name: 'قسم الطوارئ والرعاية المركزة والأشعة المقطعية', proposed_discount_percent: 25, proposed_terms_ar: 'توسيع الخصم ليشمل الأشعة المقطعية.', status: 'PENDING' },
    ],
    complaints: [
      { id: 401, vendor_name: 'تكنو هوم — إيتاي البارود', reporter_name: 'م. كريم عادل', description_ar: 'طلب التحقق من شمول الخصم لبعض الموديلات المخفضة.', status: 'OPEN', created_at: '2026-12-02' },
    ],
    auditLogs: [
      { id: 1, actor_email: 'beheira.admin@demo.syndicate.eg', action: 'CONTRACT_APPROVED', target_type: 'VENDOR', target_id: 1, details_ar: 'اعتماد عقد مستشفى دار الشفاء التخصصي ونشره للجمهور', created_at: '2026-12-01 10:15' },
      { id: 2, actor_email: 'member.demo@syndicate.eg', action: 'QR_PASS_ACTIVATED', target_type: 'PASS', target_id: 701, details_ar: 'تفعيل بطاقة QR رقمية لعضو بالبحيرة', created_at: '2026-12-04 14:22' },
    ],
  };
}

function getState() {
  try {
    const raw = localStorage.getItem(DEMO_STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const initial = buildInitialState();
  saveState(initial);
  return initial;
}

function saveState(state: any) {
  try {
    localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function getDemoUserByEmail(email: string): SessionUser {
  const normalized = email.trim().toLowerCase();
  if (normalized.includes('superadmin')) {
    return { id: 1, email: normalized, fullName: 'م. شريف كامل (المدير العام)', phone: '01000000001', role: 'SUPER_ADMIN', governorateId: null, committeeId: null, vendorId: null, memberId: null };
  }
  if (normalized.includes('beheira.admin')) {
    return { id: 2, email: normalized, fullName: 'م. وليد البرقوقي (مدير نقابة البحيرة)', phone: '01090001001', role: 'GOVERNORATE_ADMIN', governorateId: 1, committeeId: null, vendorId: null, memberId: null };
  }
  if (normalized.includes('reviewer')) {
    return { id: 3, email: normalized, fullName: 'أ. هالة الشرقاوي (مسؤول التعاقدات)', phone: '01000000003', role: 'CONTRACT_REVIEWER', governorateId: 1, committeeId: null, vendorId: null, memberId: null };
  }
  if (normalized.includes('support')) {
    return { id: 4, email: normalized, fullName: 'أ. نسمة فؤاد (خدمة الأعضاء)', phone: '01090001001', role: 'SUPPORT_AGENT', governorateId: 1, committeeId: null, vendorId: null, memberId: null };
  }
  if (normalized.includes('vendor.pending')) {
    return { id: 22, email: normalized, fullName: 'د. حسام النور (عيادات النور)', phone: '01090009999', role: 'VENDOR', governorateId: 1, committeeId: null, vendorId: 7, memberId: null };
  }
  if (normalized.includes('vendor')) {
    return { id: 21, email: normalized, fullName: 'د. شريف المنياوي (دار الشفاء)', phone: '01090001001', role: 'VENDOR', governorateId: 1, committeeId: null, vendorId: 1, memberId: null };
  }
  return {
    id: 101,
    email: normalized || 'member.demo@syndicate.eg',
    fullName: 'م. أحمد محمد عبد الرحمن',
    phone: '01090001001',
    role: 'MEMBER',
    governorateId: 1,
    committeeId: null,
    vendorId: null,
    memberId: 101,
  };
}

export function handleDemoRequest(path: string, options: RequestInit = {}): unknown {
  const method = (options.method ?? 'GET').toUpperCase();
  const [pathname, queryStr = ''] = path.split('?');
  const params = new URLSearchParams(queryStr);
  const state = getState();

  let body: any = {};
  if (typeof options.body === 'string') {
    try {
      body = JSON.parse(options.body);
    } catch {
      body = {};
    }
  }

  // ---- Geography & Taxonomies ----
  if (pathname === '/geography/governorates') {
    return { governorates: GOVERNORATES };
  }
  if (pathname === '/geography/localities') {
    const govId = Number(params.get('governorateId') || 1);
    const list = LOCALITIES_BY_GOV[govId] ?? [
      { id: govId * 100 + 1, governorate_id: govId, name_ar: 'المركز الرئيسي' },
      { id: govId * 100 + 2, governorate_id: govId, name_ar: 'المدينة الجديدة' },
    ];
    return { localities: list };
  }
  if (pathname === '/categories') {
    return { categories: CATEGORIES };
  }
  if (pathname === '/auth/divisions') {
    return { divisions: DIVISIONS };
  }

  // ---- Auth ----
  if (pathname === '/auth/login' && method === 'POST') {
    const email = String(body.email || 'member.demo@syndicate.eg');
    const user = getDemoUserByEmail(email);
    return { token: `demo-jwt-${user.role.toLowerCase()}`, user };
  }
  if (pathname === '/auth/register-member' && method === 'POST') {
    return { message: 'تم تسجيل حساب المهندس في الوضع التجريبي التفاعلي بنجاح.' };
  }
  if (pathname === '/auth/me') {
    return {
      full_name: 'م. أحمد محمد عبد الرحمن',
      syndicate_reg_no: 'BEH-2019-48210',
      division_name_ar: 'الهندسة المدنية',
      governorate_name_ar: 'البحيرة',
      membership_status: 'ACTIVE',
      email: 'member.demo@syndicate.eg',
    };
  }
  if (pathname === '/member/profile') {
    return { id: 101, fullName: 'م. أحمد محمد عبد الرحمن', syndicateRegNo: 'BEH-2019-48210' };
  }
  if (pathname === '/member/discounts') {
    const discounts = state.vendors.flatMap((v: any) =>
      v.offers.map((o: any) => ({
        id: o.id,
        serviceName: `${v.trade_name} — ${o.service_name}`,
        discountPercent: o.discount_percent,
        termsAr: o.terms_ar,
      }))
    );
    return { discounts };
  }

  // ---- Vendors Directory ----
  if (pathname === '/vendors') {
    const sector = params.get('sector');
    const catId = Number(params.get('categoryId') || 0);
    const govId = Number(params.get('governorateId') || 0);
    const locId = Number(params.get('localityId') || 0);
    const q = (params.get('q') || '').trim();

    let list = state.vendors.filter((v: any) => v.lifecycle_status === 'LIVE');
    if (sector) list = list.filter((v: any) => v.sector === sector);
    if (catId) list = list.filter((v: any) => v.category_id === catId);
    if (govId && govId !== 1) {
      const govMatches = list.filter((v: any) => v.branches.some((b: any) => b.governorate_id === govId));
      if (govMatches.length > 0) list = govMatches;
    }
    if (locId) {
      const locMatches = list.filter((v: any) => v.branches.some((b: any) => b.locality_id === locId));
      if (locMatches.length > 0) list = locMatches;
    }
    if (q) {
      list = list.filter(
        (v: any) =>
          v.trade_name.includes(q) ||
          v.category_name_ar.includes(q) ||
          v.offers.some((o: any) => o.service_name.includes(q)) ||
          v.branches.some((b: any) => b.address_text.includes(q) || b.locality_name_ar?.includes(q))
      );
    }
    return { vendors: list };
  }

  // ---- Family & Passes ----
  if (pathname === '/family') {
    return { familyMembers: state.familyMembers };
  }
  if (pathname === '/family/verification-requests' && method === 'POST') {
    const nextId = Date.now();
    state.familyMembers.push({
      id: nextId,
      full_name: body.fullName || 'فرد أسرة جديد',
      relationship: body.relationship || 'CHILD',
      relationship_ar: body.relationship === 'SPOUSE' ? 'الزوج/الزوجة' : body.relationship === 'PARENT' ? 'الوالد/الوالدة' : 'ابن/ابنة',
      national_id_masked: '3010101180****',
      verification_status: 'PENDING',
    });
    saveState(state);
    return { message: 'تم رفع طلب إضافة فرد الأسرة ومستند القرابة للمراجعة النقابية.' };
  }
  if (pathname === '/passes') {
    return { passes: state.passes };
  }
  if (pathname === '/passes/activate' && method === 'POST') {
    const passId = Number(body.passId || 701);
    const pass = state.passes.find((p: any) => p.id === passId) ?? state.passes[0];
    const token = `QR-SYN-${pass.id}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    return {
      pass,
      qrToken: token,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      qrSvgDataUrl: '',
      verificationNote: 'رمز QR موقّع ومؤقت (15 دقيقة) صالح للاستخدام في الفروع المعتمدة.',
    };
  }

  // ---- Complaints & Suggestions ----
  if (pathname === '/complaints') {
    if (method === 'POST') {
      state.complaints.unshift({
        id: Date.now(),
        vendor_name: body.vendorName || 'مورد متعاقد',
        reporter_name: 'م. أحمد محمد عبد الرحمن',
        description_ar: body.descriptionAr || 'بلاغ عدم الالتزام بالخصم',
        status: 'OPEN',
        created_at: new Date().toISOString().slice(0, 10),
      });
      saveState(state);
      return { message: 'تم تسجيل البلاغ وإحالته إلى فريق خدمة الأعضاء والمتابعة.' };
    }
    return { complaints: state.complaints };
  }
  if (pathname === '/vendor-suggestions' && method === 'POST') {
    return { message: 'تم استلام اقتراح المورد الجديد لدراسته من لجنة التعاقدات.' };
  }

  // ---- Modules Hub ----
  if (pathname === '/committees') return { committees: COMMITTEES };
  if (pathname === '/news') return { news: state.news };
  if (pathname === '/events') return { events: state.events };
  if (/^\/events\/\d+\/book$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[2]);
    const ev = state.events.find((e: any) => e.id === id);
    if (ev && !ev.isBookedByMe) {
      ev.isBookedByMe = true;
      ev.booked_count += 1;
      saveState(state);
    }
    return { message: 'تم تسجيل حجزك غير المالي في الفعالية بنجاح.' };
  }
  if (pathname === '/education') return state.education;
  if (pathname === '/library') return state.library;
  if (/^\/experts\/\d+\/inquire$/.test(pathname) && method === 'POST') {
    return { message: 'تم إرسال استفسارك الهندسي إلى الخبير المختص بنجاح.' };
  }
  if (pathname === '/careers') return state.careers;
  if (pathname === '/cv-profile' && method === 'PUT') {
    state.careers.myCv = {
      headline_ar: body.headlineAr,
      years_experience: body.yearsExperience,
      skills_csv: body.skillsCsv,
      summary_ar: body.summaryAr,
      is_public_to_employers: body.isPublicToEmployers,
    };
    saveState(state);
    return { message: 'تم تحديث سيرتك الذاتية بنجاح.' };
  }
  if (pathname === '/tenders') return { tenders: state.tenders };
  if (pathname === '/social') return { activities: state.social };
  if (/^\/social\/\d+\/register$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[2]);
    const act = state.social.find((a: any) => a.id === id);
    if (act) {
      act.isRegisteredByMe = true;
      act.registered_count += 1;
      saveState(state);
    }
    return { message: 'تم تسجيل مشاركتك في النشاط الاجتماعي بنجاح.' };
  }

  // ---- Vendor Portal ----
  if (pathname === '/vendor/my-applications') {
    return { applications: state.vendorApplications };
  }
  if (pathname === '/vendor/applications' && method === 'POST') {
    const newId = Date.now();
    state.vendorApplications.unshift({
      id: newId,
      legal_name: body.legalName,
      trade_name: body.tradeName,
      sector: body.sector,
      category_name_ar: CATEGORIES.find((c) => c.id === body.categoryId)?.name_ar ?? 'خدمات معتمدة',
      lifecycle_status: 'DATA_COMPLETION',
      commercial_register_no: body.commercialRegisterNo,
      tax_card_no: body.taxCardNo,
      contract_no: `CNT-2026-${String(newId).slice(-3)}`,
      generated_pdf_file_id: null,
      signed_contract_file_id: null,
      branches: body.branches ?? [],
      offers: (body.offers ?? []).map((o: any, i: number) => ({
        id: newId + i + 1,
        service_name: o.serviceName,
        discount_percent: o.discountPercent,
        terms_ar: o.termsAr,
        status: 'DRAFT',
      })),
    });
    saveState(state);
    return { id: newId };
  }
  if (/^\/vendor\/applications\/\d+\/generate-contract$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[3]);
    const app = state.vendorApplications.find((a: any) => a.id === id);
    if (app) {
      app.lifecycle_status = 'AWAITING_SIGNATURE';
      app.generated_pdf_file_id = 901;
      saveState(state);
    }
    return { generatedPdfFileId: 901, message: 'تم توليد العقد PDF.' };
  }
  if (/^\/vendor\/applications\/\d+\/submit$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[3]);
    const app = state.vendorApplications.find((a: any) => a.id === id);
    if (app) {
      app.lifecycle_status = 'UNDER_REVIEW';
      app.signed_contract_file_id = 902;
      saveState(state);
    }
    return { message: 'تم رفع العقد الموقع والمختوم وإرساله للمراجعة النقابية.' };
  }
  if (/^\/vendor\/offers\/\d+\/change-request$/.test(pathname) && method === 'POST') {
    return { message: 'تم إرسال طلب تعديل العرض للمراجعة الإدارية (لن يظهر للجمهور قبل الاعتماد).' };
  }
  if (pathname === '/vendor/verify-pass' && method === 'POST') {
    return {
      valid: true,
      status: 'VALID',
      holderName: 'م. أحمد محمد عبد الرحمن',
      syndicateRegNo: 'BEH-2019-48210',
      governorateName: 'البحيرة',
      message: 'البطاقة صالحة ومفعّلة — يُسمح بتطبيق الخصم النقابي المعتمد.',
    };
  }

  // ---- Admin Dashboard ----
  if (pathname === '/admin/stats') {
    return {
      stats: {
        liveVendors: state.vendors.filter((v: any) => v.lifecycle_status === 'LIVE').length,
        pendingContracts: state.vendorApplications.filter((a: any) => a.lifecycle_status === 'UNDER_REVIEW').length,
        pendingFamily: state.familyVerifications.filter((f: any) => f.status === 'PENDING').length,
        openComplaints: state.complaints.filter((c: any) => c.status === 'OPEN').length,
      },
    };
  }
  if (pathname === '/admin/mfa/current-demo-code') {
    return { currentTotpCode: '482910' };
  }
  if (pathname === '/admin/search') {
    const q = (params.get('q') || '').trim();
    return {
      members: [
        { id: 101, full_name: 'م. أحمد محمد عبد الرحمن', syndicate_reg_no: 'BEH-2019-48210', governorate_name_ar: 'البحيرة', membership_status: 'ACTIVE' },
      ].filter((m) => !q || m.full_name.includes(q) || m.syndicate_reg_no.includes(q)),
      vendors: state.vendors.filter((v: any) => !q || v.trade_name.includes(q)),
    };
  }
  if (pathname === '/admin/contracts') {
    return { contracts: state.vendorApplications };
  }
  if (/^\/admin\/contracts\/\d+\/decisions$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[3]);
    const app = state.vendorApplications.find((a: any) => a.id === id);
    if (app) {
      app.lifecycle_status = body.decision === 'APPROVED' ? 'LIVE' : 'NEEDS_CORRECTION';
      saveState(state);
    }
    return { message: `تم تسجيل القرار (${body.decision === 'APPROVED' ? 'اعتماد ونشر' : 'استيفاء'}) بنجاح.` };
  }
  if (pathname === '/admin/offer-changes') {
    return { changeRequests: state.offerChanges };
  }
  if (/^\/admin\/offer-changes\/\d+\/decision$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[3]);
    const cr = state.offerChanges.find((c: any) => c.id === id);
    if (cr) {
      cr.status = body.decision === 'APPROVED' ? 'APPROVED' : 'REJECTED';
      saveState(state);
    }
    return { message: 'تم البت في طلب تعديل العرض.' };
  }
  if (pathname === '/admin/family-verifications') {
    return { verifications: state.familyVerifications };
  }
  if (/^\/admin\/family-verifications\/\d+\/decision$/.test(pathname) && method === 'POST') {
    const id = Number(pathname.split('/')[3]);
    const fv = state.familyVerifications.find((f: any) => f.id === id);
    if (fv) {
      fv.status = body.decision === 'APPROVED' ? 'APPROVED' : 'REJECTED';
      saveState(state);
    }
    return { message: 'تم تحديث حالة اعتماد فرد الأسرة.' };
  }
  if (pathname === '/admin/audit-logs') {
    return { logs: state.auditLogs };
  }

  return {};
}
