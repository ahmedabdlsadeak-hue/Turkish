
import { TurkishLetter, VocabularyCategory } from './types';

export const TURKISH_ALPHABET: TurkishLetter[] = [
  { char: 'A', pronunciation: 'آ (مفخمة)', example: 'Araba', exampleTranslation: 'سيارة' },
  { char: 'B', pronunciation: 'ب', example: 'Baba', exampleTranslation: 'أب' },
  { char: 'C', pronunciation: 'ج', example: 'Cami', exampleTranslation: 'جامع' },
  { char: 'Ç', pronunciation: 'تش', example: 'Çiçek', exampleTranslation: 'وردة' },
  { char: 'D', pronunciation: 'د', example: 'Ders', exampleTranslation: 'درس' },
  { char: 'E', pronunciation: 'إي (خفيفة)', example: 'Elma', exampleTranslation: 'تفاحة' },
  { char: 'F', pronunciation: 'ف', example: 'Fare', exampleTranslation: 'فأر' },
  { char: 'G', pronunciation: 'غ (مرققة)', example: 'Göz', exampleTranslation: 'عين' },
  { char: 'Ğ', pronunciation: 'يوموشاك غيه (صامتة)', example: 'Ağaç', exampleTranslation: 'شجرة' },
  { char: 'H', pronunciation: 'هـ', example: 'Haber', exampleTranslation: 'خبر' },
  { char: 'I', pronunciation: 'إ (مكتومة)', example: 'Irmak', exampleTranslation: 'نهر' },
  { char: 'İ', pronunciation: 'إي (مد)', example: 'İyi', exampleTranslation: 'جيد' },
  { char: 'J', pronunciation: 'ج (ناعمة)', example: 'Jilet', exampleTranslation: 'شفرة' },
  { char: 'K', pronunciation: 'ك', example: 'Kitap', exampleTranslation: 'كتاب' },
  { char: 'L', pronunciation: 'ل', example: 'Lale', exampleTranslation: 'توليب' },
  { char: 'M', pronunciation: 'م', example: 'Masa', exampleTranslation: 'طاولة' },
  { char: 'N', pronunciation: 'ن', example: 'Nar', exampleTranslation: 'رمان' },
  { char: 'O', pronunciation: 'أو (مفخمة)', example: 'Okul', exampleTranslation: 'مدرسة' },
  { char: 'Ö', pronunciation: 'أو (مرققة)', example: 'Öğrenci', exampleTranslation: 'طالب' },
  { char: 'P', pronunciation: 'پ', example: 'Para', exampleTranslation: 'نقود' },
  { char: 'R', pronunciation: 'ر', example: 'Renk', exampleTranslation: 'لون' },
  { char: 'S', pronunciation: 'س', example: 'Su', exampleTranslation: 'ماء' },
  { char: 'Ş', pronunciation: 'ش', example: 'Şehir', exampleTranslation: 'مدينة' },
  { char: 'T', pronunciation: 'ت', example: 'Tahta', exampleTranslation: 'لوح' },
  { char: 'U', pronunciation: 'أو (مد مفخم)', example: 'Uçak', exampleTranslation: 'طائرة' },
  { char: 'Ü', pronunciation: 'أو (مد مرقق)', example: 'Üzüm', exampleTranslation: 'عنب' },
  { char: 'V', pronunciation: 'ف/و', example: 'Valiz', exampleTranslation: 'حقيبة' },
  { char: 'Y', pronunciation: 'ي', example: 'Yol', exampleTranslation: 'طريق' },
  { char: 'Z', pronunciation: 'ز', example: 'Zaman', exampleTranslation: 'وقت' },
];

export const VOCABULARY: VocabularyCategory[] = [
  {
    id: 'common_phrases',
    title: 'جمل شائعة جداً',
    icon: 'fa-comments',
    words: [
      { tr: 'Naber?', ar: 'شو الأخبار؟ (عامية)', pron: 'نا-بير؟' },
      { tr: 'İyilik', ar: 'كل شيء بخير / تمام', pron: 'إي-ي-ليك' },
      { tr: 'Sağ ol', ar: 'شكراً لك (تسلم)', pron: 'سا-أول' },
      { tr: 'Önemli değil', ar: 'ليس مهماً / عفواً', pron: 'أو-نيم-لي دي-يل' },
      { tr: 'Anlamadım', ar: 'لم أفهم', pron: 'آن-لا-ما-ديم' },
      { tr: 'Yavaş lütfen', ar: 'بطء من فضلك', pron: 'يا-واش لوت-فين' },
      { tr: 'Tabii ki', ar: 'بالطبع / أكيد', pron: 'تا-بيي كي' },
      { tr: 'Maalesef', ar: 'للأسف', pron: 'ما-آ-لي-سيف' },
    ]
  },
  {
    id: 'emergency',
    title: 'حالات الطوارئ',
    icon: 'fa-ambulance',
    words: [
      { tr: 'İmdat!', ar: 'النجدة!', pron: 'إيم-دات!' },
      { tr: 'Yardım edin', ar: 'ساعدوني', pron: 'يار-ديم إي-دين' },
      { tr: 'Polis çağırın', ar: 'اتصلوا بالشرطة', pron: 'بو-ليس تشا-رين' },
      { tr: 'Kayboldum', ar: 'لقد ضعت', pron: 'كاي-بول-دوم' },
      { tr: 'Hastayım', ar: 'أنا مريض', pron: 'هاس-تا-ييم' },
      { tr: 'Acil', ar: 'حالة طارئة / عاجل', pron: 'آ-جيل' },
    ]
  },
  {
    id: 'food_detailed',
    title: 'الأكل والشرب',
    icon: 'fa-pizza-slice',
    words: [
      { tr: 'Kahvaltı', ar: 'الفطور', pron: 'كاه-فال-تي' },
      { tr: 'Öğle yemeği', ar: 'الغداء', pron: 'أو-ليه يي-ميه-إي' },
      { tr: 'Akşam yemeği', ar: 'العشاء', pron: 'آك-شام يي-ميه-إي' },
      { tr: 'Tuzlu', ar: 'مالح', pron: 'توز-لو' },
      { tr: 'Acı', ar: 'حار (فلفل) / مر', pron: 'آ-جي' },
      { tr: 'Tatlı', ar: 'حلو / حلويات', pron: 'تات-لي' },
      { tr: 'Sıcak', ar: 'ساخن', pron: 'صي-جاك' },
      { tr: 'Soğuk', ar: 'بارد', pron: 'صو-وك' },
    ]
  },
  {
    id: 'jobs_detailed',
    title: 'المهن والعمل',
    icon: 'fa-user-tie',
    words: [
      { tr: 'İşçi', ar: 'عامل', pron: 'إيش-تشي' },
      { tr: 'Memur', ar: 'موظف حكومي', pron: 'مي-مور' },
      { tr: 'Avukat', ar: 'محامٍ', pron: 'آ-فو-كات' },
      { tr: 'Eczacı', ar: 'صيدلاني', pron: 'إيك-زا-جي' },
      { tr: 'Esnaf', ar: 'صاحب محل / حرفي', pron: 'إيس-ناف' },
      { tr: 'Öğrenci', ar: 'طالب', pron: 'أور-إين-جي' },
      { tr: 'Emekli', ar: 'متقاعد', pron: 'إي-ميك-لي' },
    ]
  },
  {
    id: 'house_items',
    title: 'لوازم المنزل',
    icon: 'fa-chair',
    words: [
      { tr: 'Anahtar', ar: 'مفتاح', pron: 'آ-ناه-تار' },
      { tr: 'Koltuk', ar: 'كنبة / مقعد', pron: 'كول-توك' },
      { tr: 'Yatak', ar: 'سرير', pron: 'يا-تاك' },
      { tr: 'Masa', ar: 'طاولة', pron: 'ما-سا' },
      { tr: 'Sandalye', ar: 'كرسي', pron: 'سان-دال-يه' },
      { tr: 'Lamba', ar: 'مصباح', pron: 'لام-با' },
      { tr: 'Halı', ar: 'سجادة', pron: 'ها-لي' },
    ]
  },
  {
    id: 'transport_detailed',
    title: 'المواصلات',
    icon: 'fa-subway',
    words: [
      { tr: 'Durak', ar: 'موقف / محطة', pron: 'دو-راك' },
      { tr: 'Bilet', ar: 'تذكرة', pron: 'بي-ليت' },
      { tr: 'Gidiş-dönüş', ar: 'ذهاب وإياب', pron: 'غيديش دونوش' },
      { tr: 'Aktarma', ar: 'تبديل مواصلات', pron: 'آك-تار-ما' },
      { tr: 'İstasyon', ar: 'محطة قطار / مترو', pron: 'إيس-تاس-يون' },
      { tr: 'Uçak', ar: 'طائرة', pron: 'أو-تشاك' },
      { tr: 'Gemi', ar: 'سفينة', pron: 'غي-مي' },
    ]
  },
  {
    id: 'emotions_detailed',
    title: 'المشاعر والأحاسيس',
    icon: 'fa-heart',
    words: [
      { tr: 'Aşk', ar: 'حب', pron: 'آشك' },
      { tr: 'Nefret', ar: 'كراهية', pron: 'نيف-ريت' },
      { tr: 'Özlem', ar: 'شوق / حنين', pron: 'أوز-ليم' },
      { tr: 'Korku', ar: 'خوف', pron: 'كور-كو' },
      { tr: 'Güven', ar: 'ثقة', pron: 'غوف-ين' },
      { tr: 'Sabır', ar: 'صبر', pron: 'صا-بير' },
    ]
  },
  {
    id: 'adjectives_detailed',
    title: 'صفات مهمة',
    icon: 'fa-tags',
    words: [
      { tr: 'Zengin', ar: 'غني', pron: 'زين-غين' },
      { tr: 'Fakir', ar: 'فقير', pron: 'فا-كير' },
      { tr: 'Hızlı', ar: 'سريع', pron: 'هيز-لي' },
      { tr: 'Yavaş', ar: 'بطيء', pron: 'يا-واش' },
      { tr: 'Temiz', ar: 'نظيف', pron: 'تي-ميز' },
      { tr: 'Kirli', ar: 'متسخ', pron: 'كير-لي' },
      { tr: 'Doğru', ar: 'صح / مستقيم', pron: 'دو-رو' },
      { tr: 'Yanlış', ar: 'خطأ', pron: 'يان-ليش' },
    ]
  },
  {
    id: 'shopping_phrases',
    title: 'جمل التسوق',
    icon: 'fa-shopping-cart',
    words: [
      { tr: 'Kaç para?', ar: 'بكم؟ / كم السعر؟', pron: 'كاتش با-را؟' },
      { tr: 'Pahalı', ar: 'غالٍ', pron: 'با-ها-لي' },
      { tr: 'Ucuz', ar: 'رخيص', pron: 'أو-جوز' },
      { tr: 'İndirim var mı?', ar: 'هل يوجد خصم؟', pron: 'إين-دي-ريم فار مي؟' },
      { tr: 'Kredi kartı geçerli mi?', ar: 'هل تقبلون بطاقة الائتمان؟', pron: 'كريدي كارتي غيتشيرلي مي؟' },
    ]
  },
  {
    id: 'body_detailed',
    title: 'جسم الإنسان',
    icon: 'fa-user',
    words: [
      { tr: 'Baş / Kafa', ar: 'رأس', pron: 'باش / كا-فا' },
      { tr: 'Göz', ar: 'عين', pron: 'غوز' },
      { tr: 'Kulak', ar: 'أذن', pron: 'كو-لاك' },
      { tr: 'Burun', ar: 'أنف', pron: 'بو-رون' },
      { tr: 'Ağız', ar: 'فم', pron: 'آ-ويز' },
      { tr: 'Diş', ar: 'سن', pron: 'ديش' },
      { tr: 'El', ar: 'يد', pron: 'إيل' },
      { tr: 'Ayak', ar: 'قدم', pron: 'آ-ياك' },
    ]
  }
];

export const GRAMMAR_LESSONS = [
  { id: 'pronouns', title: 'الضمائر الشخصية', level: 'A1' },
  { id: 'present_tense', title: 'الزمـن الحاضر (Şimdiki Zaman)', level: 'A1' },
  { id: 'suffixes', title: 'لواحق الملكية', level: 'A2' },
  { id: 'cases', title: 'حالات الاسم (İsmin Halleri)', level: 'A2' },
  { id: 'past_tense', title: 'الزمن الماضي الشهودي', level: 'A2' },
];

export const CULTURE_TIPS = [
  {
    title: "ثقافة الشاي (Çay)",
    content: "الشاي هو المشروب الوطني في تركيا. يُقدم في أكواب زجاجية صغيرة تسمى 'ince belli'.",
    icon: "fa-mug-hot"
  },
  {
    title: "كلمة Kolay Gelsin",
    content: "تقال لأي شخص يقوم بعمل ما (موظف، عامل، صديق يدرس) وتعني 'ليكن عملك سهلاً'.",
    icon: "fa-person-digging"
  },
  {
    title: "الـ Nazar Boncuğu",
    content: "خرزة العين الزرقاء، تراها في كل مكان في تركيا، يعتقدون أنها تحمي من العين والحسد.",
    icon: "fa-eye"
  }
];
