import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  CreditCard,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const featureHighlights = [
  {
    title: "دفع محلي ودولي",
    description:
      "تكامل فوري مع بطاقات CIB، بريدي موب، وخدمات الدفع الدولي لدعم عملاء الجزائر والمغتربين.",
    icon: CreditCard,
  },
  {
    title: "إدارة شحن ذكية",
    description:
      "ربط مباشر مع شركات الشحن الجزائرية وتتبع آني للطلبات مع تنبيهات عبر البريد والواتساب.",
    icon: Globe2,
  },
  {
    title: "قوالب عربية مرنة",
    description:
      "مكتبة من التصاميم العربية الجاهزة مع إمكانية تخصيص الألوان والخطوط لتلائم هوية علامتك.",
    icon: Layers,
  },
];

const roadmapSteps = [
  {
    title: "سجل وعرّف متجرَك",
    detail: "املأ بيانات نشاطك التجاري واختَر النطاق المحلي أو الدولي خلال دقائق.",
  },
  {
    title: "اختر قالباً احترافياً",
    detail: "استورد أحد القوالب العربية الجاهزة وعدّل المحتوى بالواجهة البسيطة.",
  },
  {
    title: "ربّط الدفع والشحن",
    detail:
      "فعّل مزودي الدفع والتوصيل المفضلين لديك من مكتبة التكاملات المعتمدة رسمياً.",
  },
  {
    title: "أطلق متجرك وتابع الأداء",
    detail: "راقب المبيعات والزبائن بتقارير تفاعلية ولوحة تحكم مبسطة باللغة العربية.",
  },
];

const templates = [
  {
    name: "قالب الحرفي الجزائري",
    tag: "مناسب للمنتجات اليدوية",
    description:
      "مساحات عرض واسعة للصور وأقسام قصص المنتجات لإبراز براعة الصانع التقليدي.",
  },
  {
    name: "قالب متجر الموضة",
    tag: "لماركات الملابس والإكسسوارات",
    description:
      "شبكة منتجات ديناميكية مع فلاتر المقاسات والألوان وتجربة شراء سلسة من الهاتف.",
  },
  {
    name: "قالب الإلكترونيات",
    tag: "للأجهزة والمنتجات التقنية",
    description:
      "صفحات منتجات تفصيلية تدعم المواصفات التقنية والمقارنات وعروض الصيانة.",
  },
];

const pricingTiers = [
  {
    name: "انطلاقة",
    price: "3,500 دج / شهر",
    description: "حل مثالي للمشاريع الصغيرة التي تحتاج حضوراً رقمياً سريعاً.",
    features: [
      "تصميم موقع واحد مع نطاق .dz اختياري",
      "20 منتجاً وتكامل واحد للدفع",
      "دعم عبر الدردشة خلال أيام العمل",
    ],
    focus: false,
  },
  {
    name: "متطورة",
    price: "7,900 دج / شهر",
    description: "خطة اشتراك متطورة للشركات الناشئة التي تطمح للنمو السريع.",
    features: [
      "متاجر متعددة الفروع مع مخزون موحّد",
      "ربط مع أنظمة محاسبة محلية وعالمية",
      "تقارير ذكاء أعمال فورية ولوحة CRM مدمجة",
      "حملات تسويق بريدية وواتساب آلية",
    ],
    focus: true,
  },
  {
    name: "شركات",
    price: "حسب الطلب",
    description: "حلول مصممة خصيصاً للمجموعات التجارية وسلاسل التجزئة الكبرى.",
    features: [
      "إطلاق سريع لمتاجر متعددة اللغات",
      "تكاملات ERP وواجهات API مخصصة",
      "مدير نجاح حساب وخطة تدريب لفريقك",
    ],
    focus: false,
  },
];

const testimonials = [
  {
    name: "إيمان براهيمي",
    role: "مؤسسة متجر لارا للأزياء، وهران",
    quote:
      "منصة متجري ساعدتنا ننقل نشاطنا إلى الإنترنت في أقل من أسبوع. الدعم بالعربية والدفع المحلي سهلوا على زبائننا الشراء دون تعقيد.",
  },
  {
    name: "عبد القادر عريف",
    role: "مدير مبيعات شركة نور تيك، الجزائر العاصمة",
    quote:
      "لوحة التحليل المتقدمة كانت نقطة التحول. صرنا نعرف أي الحملات تحقق مبيعات فعلية ونضبط مخزوننا وفق بيانات دقيقة.",
  },
];

const faqs = [
  {
    question: "هل يمكن ربط المنصة مع مكتب البريد الجزائري للتوصيل؟",
    answer:
      "نعم، نوفر تكاملاً جاهزاً مع بريد الجزائر وشركات توصيل خاصة. يمكنك تفعيل الشركاء بنقرة واحدة من لوحة التحكم.",
  },
  {
    question: "هل تدعم المنصة عدة لغات لواجهة المتجر؟",
    answer:
      "كل متجر يأتي بواجهة عربية افتراضياً مع إمكانية إضافة اللغة الفرنسية والإنجليزية لعرض المنتجات وشروط البيع.",
  },
  {
    question: "ما طرق الدفع المتوفرة؟",
    answer:
      "بإمكانك تفعيل بطاقات CIB، بريدي موب، الدفع عند الاستلام، بالإضافة إلى بوابات دولية مثل Stripe وPayPal للمبيعات خارج الجزائر.",
  },
  {
    question: "هل توجد رسوم على المعاملات؟",
    answer:
      "لا نفرض أي عمولة على المعاملات في خطة متطورة. يتم تطبيق رسوم مزودي الدفع المعتمدين فقط.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f5f7fb] via-white to-[#eef2ff] pb-20">
      <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl">
        <div className="mx-auto aspect-[960/300] w-[1280px] max-w-[90vw] bg-gradient-to-r from-[#1b3152] via-[#4f6cbd] to-[#0fb5b5] opacity-25" />
      </div>
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0fb5b5] to-[#4f6cbd] text-white shadow-md">
            <Sparkles size={20} />
          </span>
          <div>
            <p className="text-lg font-bold text-[#102041]">متجري الجزائرية</p>
            <p className="text-xs text-[#5e6a85]">حلول التجارة الإلكترونية بالعربية</p>
          </div>
        </div>
        <div className="hidden items-center gap-6 text-sm font-medium text-[#20304d] lg:flex">
          <Link href="#features" className="transition hover:text-[#0fb5b5]">
            المزايا
          </Link>
          <Link href="#pricing" className="transition hover:text-[#0fb5b5]">
            الأسعار
          </Link>
          <Link href="#templates" className="transition hover:text-[#0fb5b5]">
            القوالب
          </Link>
          <Link href="#faq" className="transition hover:text-[#0fb5b5]">
            الأسئلة الشائعة
          </Link>
        </div>
        <Link
          href="#contact"
          className="hidden rounded-full bg-[#102041] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#102041]/10 transition hover:bg-[#0c1a33] lg:block"
        >
          حجز عرض مباشر
        </Link>
      </nav>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 pb-16 pt-14 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold text-[#0e948f] shadow-sm shadow-[#0fb5b5]/20 backdrop-blur">
            الأفضل لرواد التجارة الإلكترونية في الجزائر
          </span>
          <h1 className="text-4xl font-bold leading-[1.3] text-[#102041] sm:text-5xl">
            منصة متكاملة لإنشاء وإدارة{" "}
            <span className="relative inline-block">
              متجرك الإلكتروني
              <span className="absolute bottom-0 left-0 h-3 w-full translate-y-2 rounded-full bg-[#0fb5b5]/40" />
            </span>{" "}
            بواجهة عربية ودعم محلي.
          </h1>
          <p className="max-w-xl text-lg text-[#4d5c7d]">
            أطلق مشروعك الرقمي بثقة مع خطة الاشتراك المتطورة التي تمنحك أدوات متقدمة
            للتسويق، إدارة المخزون، التحليلات الذكية، وتكاملات الدفع والشحن
            المعتمدة في الجزائر.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
            <Link
              href="#pricing"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#0fb5b5] via-[#2aa7c9] to-[#4f6cbd] px-8 py-3 text-base font-semibold text-white shadow-lg shadow-[#0fb5b5]/30 transition hover:brightness-105 sm:w-auto"
            >
              ابدأ تجربتك المجانية
              <ArrowLeft size={18} />
            </Link>
            <Link
              href="#features"
              className="w-full rounded-full border border-[#c7d2f5] px-8 py-3 text-base font-semibold text-[#102041] transition hover:border-[#0fb5b5] hover:text-[#0fb5b5] sm:w-auto"
            >
              اكتشف المزايا المتقدمة
            </Link>
          </div>
          <div className="grid gap-6 pt-4 sm:grid-cols-3">
            {[
              { value: "900+", label: "متجر نشط عبر ولايات الجزائر" },
              { value: "98%", label: "نسبة رضا العملاء عن الدعم العربي" },
              { value: "72 ساعة", label: "متوسط وقت الإطلاق لمتجر جديد" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white bg-white/80 p-4 text-center shadow-sm shadow-[#102041]/5 backdrop-blur"
              >
                <p className="text-2xl font-bold text-[#0fb5b5]">{item.value}</p>
                <p className="text-xs text-[#5e6a85]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-[#4f6cbd]/50 via-transparent to-[#0fb5b5]/40 blur-3xl" />
          <div className="relative w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl shadow-[#102041]/10 backdrop-blur">
            <div className="rounded-2xl bg-gradient-to-br from-[#0fb5b5] to-[#4f6cbd] p-6 text-white shadow-lg">
              <p className="text-sm text-white/80">لوحة التحكم الذكية</p>
              <p className="mt-2 text-2xl font-semibold">مرحباً بك، سمية</p>
              <p className="mt-6 text-sm text-white/80">
                أداء الأسبوع الحالي
              </p>
              <div className="mt-4 flex items-end justify-between">
                <div className="space-y-2">
                  <p className="text-3xl font-bold">2.4م دج</p>
                  <p className="flex items-center gap-1 text-sm text-white/80">
                    <CheckCircle2 size={16} className="text-emerald-200" />
                    نمو 18% مقارنة بالأسبوع الماضي
                  </p>
                </div>
                <div className="flex items-end gap-1">
                  {[60, 90, 45, 72, 120, 96].map((value, index) => (
                    <span
                      key={index}
                      className="w-4 rounded-full bg-white/70"
                      style={{ height: `${value / 1.5}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-4">
              <div className="flex items-center justify-between rounded-2xl border border-[#e4e8f5] bg-white/90 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-[#102041]">
                    الطلبات الجديدة
                  </p>
                  <p className="text-xs text-[#5e6a85]">آخر 24 ساعة</p>
                </div>
                <p className="text-lg font-bold text-[#0fb5b5]">63</p>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[#e4e8f5] bg-white/90 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-[#102041]">
                    الزبائن الجدد
                  </p>
                  <p className="text-xs text-[#5e6a85]">هذا الأسبوع</p>
                </div>
                <p className="text-lg font-bold text-[#4f6cbd]">27</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto mb-16 w-full max-w-6xl px-6">
        <div className="rounded-[40px] border border-[#dfe6ff] bg-white/90 p-10 shadow-xl shadow-[#102041]/5 backdrop-blur">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#0fb5b5]">
                منصة واحدة لكل ما تحتاجه
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#102041]">
                أدوات متطورة لنجاح متجرك في السوق الجزائري
              </h2>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#b4c3f5] px-5 py-2 text-sm font-semibold text-[#102041] transition hover:border-[#0fb5b5] hover:text-[#0fb5b5]"
            >
              طلب استشارة مجانية
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featureHighlights.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-[#e6ebff] bg-gradient-to-br from-white to-[#f5f7ff] p-7 shadow-lg shadow-[#102041]/5 transition hover:-translate-y-1 hover:shadow-[#102041]/10"
              >
                <feature.icon className="mb-4 h-10 w-10 text-[#0fb5b5]" />
                <h3 className="text-xl font-semibold text-[#102041]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#4d5c7d]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="templates"
        className="mx-auto mb-16 w-full max-w-6xl px-6"
      >
        <div className="grid gap-10 rounded-[36px] border border-[#dce4ff] bg-white/95 p-10 shadow-lg shadow-[#102041]/5 backdrop-blur lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[#0fb5b5]">قوالب جاهزة</p>
            <h2 className="mt-2 text-3xl font-bold text-[#102041]">
              واجهات عربية أنيقة تلائم مختلف القطاعات
            </h2>
            <p className="mt-4 text-sm text-[#4d5c7d]">
              اختَر من بين مكتبة متنامية من القوالب المصممة للثقافة الجزائرية.
              كل قالب يدعم الخطوط العربية، المواعيد، الرسوم الجمركية، والعروض
              الترويجية المحلية.
            </p>
          </div>
          <div className="grid gap-6">
            {templates.map((template) => (
              <div
                key={template.name}
                className="rounded-3xl border border-[#e6ebff] bg-gradient-to-br from-white to-[#f3f6ff] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-[#102041]">
                      {template.name}
                    </p>
                    <p className="text-xs font-medium text-[#0fb5b5]">
                      {template.tag}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#0fb5b5]/10 px-3 py-1 text-xs font-semibold text-[#0fb5b5]">
                    جديد
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#4d5c7d]">
                  {template.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mb-16 w-full max-w-6xl px-6">
        <div className="grid gap-8 rounded-[36px] border border-[#d4defb] bg-white p-10 shadow-xl shadow-[#102041]/5 lg:grid-cols-[1fr,1fr]">
          <div>
            <p className="text-sm font-semibold text-[#0fb5b5]">رحلة مبسطة</p>
            <h2 className="mt-2 text-3xl font-bold text-[#102041]">
              أربع خطوات لإطلاق متجرك في أقل من 72 ساعة
            </h2>
            <p className="mt-4 text-sm text-[#4d5c7d]">
              فريق الإعداد يساعدك في إدخال المنتجات، تفعيل طرق الدفع، وربط
              منصات البيع الاجتماعي مثل فيسبوك وإنستغرام شوبس.
            </p>
          </div>
          <div className="grid gap-4">
            {roadmapSteps.map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-3xl border border-[#e6ebff] bg-[#f9faff] p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0fb5b5]/15 text-sm font-bold text-[#0fb5b5]">
                  {index + 1}
                </span>
                <div>
                  <p className="text-base font-semibold text-[#102041]">
                    {step.title}
                  </p>
                  <p className="mt-2 text-sm text-[#4d5c7d]">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="mx-auto mb-16 w-full max-w-6xl px-6"
      >
        <div className="rounded-[36px] border border-[#cad5f7] bg-white p-10 shadow-xl shadow-[#102041]/5">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-semibold text-[#0fb5b5]">الأسعار</p>
              <h2 className="mt-2 text-3xl font-bold text-[#102041]">
                اختر الخطة التي تناسب طموحك
              </h2>
              <p className="mt-4 max-w-lg text-sm text-[#4d5c7d]">
                كل خطة متضمنة استضافة سحابية على خوادم جزائرية وأخرى دولية، دعم
                تقني باللغة العربية، وتحديثات تلقائية للمنصة.
              </p>
            </div>
            <span className="rounded-full bg-[#0fb5b5]/10 px-5 py-2 text-sm font-semibold text-[#0fb5b5]">
              شهر مجاني عند الدفع السنوي
            </span>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex h-full flex-col rounded-3xl border p-8 shadow-lg transition ${
                  tier.focus
                    ? "border-[#0fb5b5] bg-gradient-to-br from-[#0fb5b5]/15 via-white to-[#4f6cbd]/10 shadow-[#0fb5b5]/20"
                    : "border-[#e3e9ff] bg-white shadow-[#102041]/5 hover:-translate-y-1 hover:shadow-[#102041]/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xl font-bold text-[#102041]">{tier.name}</p>
                    <p className="text-sm text-[#4d5c7d]">{tier.description}</p>
                  </div>
                  {tier.focus && (
                    <span className="rounded-full bg-[#102041] px-4 py-1 text-xs font-semibold text-white">
                      الخطة الأكثر شعبية
                    </span>
                  )}
                </div>
                <p className="mt-6 text-2xl font-bold text-[#0fb5b5]">
                  {tier.price}
                </p>
                <div className="mt-6 space-y-3 text-sm text-[#102041]">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-[#0fb5b5]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-2 text-sm font-semibold transition ${
                    tier.focus
                      ? "bg-[#102041] text-white hover:bg-[#0c1a33]"
                      : "border border-[#c7d2f5] text-[#102041] hover:border-[#0fb5b5] hover:text-[#0fb5b5]"
                  }`}
                >
                  احجز باقة {tier.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mb-16 w-full max-w-6xl px-6">
        <div className="grid gap-8 rounded-[36px] border border-[#d1dcfb] bg-white p-10 shadow-lg shadow-[#102041]/5 lg:grid-cols-[1fr,1fr]">
          <div>
            <p className="text-sm font-semibold text-[#0fb5b5]">آراء العملاء</p>
            <h2 className="mt-2 text-3xl font-bold text-[#102041]">
              قصص نجاح من رواد الأعمال في الجزائر
            </h2>
            <p className="mt-4 text-sm text-[#4d5c7d]">
              نرافق العملاء في كل مرحلة من رحلة التحول الرقمي عبر استشارات مخصصة
              تتماشى مع طبيعة السوق المحلي ومتطلبات التجارة عبر الحدود.
            </p>
          </div>
          <div className="grid gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-[#e3e9ff] bg-[#f8faff] p-6 shadow-sm"
              >
                <p className="text-sm leading-7 text-[#102041]">
                  “{testimonial.quote}”
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-[#102041]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[#4d5c7d]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="mx-auto mb-16 w-full max-w-6xl px-6"
      >
        <div className="rounded-[36px] border border-[#d8e2ff] bg-white p-10 shadow-lg shadow-[#102041]/5">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0fb5b5]">
                الأسئلة المتكررة
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#102041]">
                كل ما تحتاج معرفته قبل الإطلاق
              </h2>
            </div>
            <ShieldCheck className="hidden h-16 w-16 text-[#0fb5b5] lg:block" />
          </div>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-3xl border border-[#e5eaff] bg-[#f9faff] p-6"
              >
                <p className="text-base font-semibold text-[#102041]">
                  {faq.question}
                </p>
                <p className="mt-2 text-sm leading-7 text-[#4d5c7d]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto mb-16 w-full max-w-6xl px-6"
      >
        <div className="grid gap-6 rounded-[32px] bg-gradient-to-br from-[#102041] via-[#1b3152] to-[#0fb5b5] p-10 text-white shadow-xl shadow-[#102041]/30 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold">حان الوقت لتوسيع نشاطك رقمياً</h2>
            <p className="mt-4 text-sm text-white/80">
              احجز جلسة تعريفية مع أحد خبرائنا لتتعرف على مزايا الخطة المتطورة،
              أدوات التسويق المؤتمتة، وكيفية توسيع متجرك نحو الأسواق الخليجية
              والمغتربين الجزائريين في أوروبا.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <p className="flex items-center gap-2">
                <BarChart3 size={18} /> تقرير أداء مخصص لمتجرك الحالي مجاناً
              </p>
              <p className="flex items-center gap-2">
                <Users size={18} /> تدريب لفرق المبيعات على إدارة الطلبات
              </p>
            </div>
          </div>
          <form className="grid gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur">
            <label className="text-xs font-semibold uppercase tracking-widest text-white/70">
              الاسم الكامل
              <input
                type="text"
                placeholder="مثال: ليلى بن حمو"
                className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold uppercase tracking-widest text-white/70">
              البريد الإلكتروني المهني
              <input
                type="email"
                placeholder="example@company.dz"
                className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold uppercase tracking-widest text-white/70">
              نوع النشاط
              <input
                type="text"
                placeholder="منتجات غذائية / أزياء / أجهزة..."
                className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="mt-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#102041] transition hover:bg-[#f5f7fb]"
            >
              احجز مكالمتك التعريفية
            </button>
          </form>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-6xl px-6 pb-10">
        <div className="rounded-[32px] border border-[#d7e0fb] bg-white/90 p-8 text-sm text-[#4d5c7d] shadow-lg shadow-[#102041]/5 backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-lg font-bold text-[#102041]">متجري الجزائرية</p>
              <p className="mt-2 text-xs">
                © {new Date().getFullYear()} جميع الحقوق محفوظة. شركة متجري
                للتقنيات الرقمية - الجزائر العاصمة.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link href="#features" className="transition hover:text-[#0fb5b5]">
                المزايا
              </Link>
              <Link href="#pricing" className="transition hover:text-[#0fb5b5]">
                الأسعار
              </Link>
              <Link href="#faq" className="transition hover:text-[#0fb5b5]">
                الأسئلة الشائعة
              </Link>
              <Link
                href="mailto:support@motajari.dz"
                className="transition hover:text-[#0fb5b5]"
              >
                support@motajari.dz
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
