import Header from "@/views/Header";
import CTAAndFooter from "@/views/CTAAndFooter";

export const metadata = {
  title: "مركز المساعدة — ثروة",
  description: "إجابات على أسئلتك الشائعة وسياسة الخصوصية في تطبيق ثروة",
};

export default function HelpCenter() {
  return (
    <main className="relative pt-20">
      <Header />

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="heading-xl gradient-text mb-4">مركز المساعدة</h1>
          <p className="text-lg text-(--text-secondary)">
            كل ما تحتاجه لاستخدام ثروة بكل سهولة
          </p>
        </div>

        {/* Tabs أو أقسام */}
        <div className="glass rounded-3xl p-8 mb-12">
          <h2
            className="heading-lg mb-8 text-(--text-primary) border-b pb-4"
            style={{ borderColor: "var(--border)" }}
          >
            الأسئلة الشائعة (FAQ)
          </h2>

          <div className="space-y-8">
            {[
              {
                q: "كيف أبدأ استخدام ثروة؟",
                a: "قم بتسجيل حساب جديد في أقل من دقيقتين. بعد ذلك أضف دخلك الأول وابدأ بتسجيل المصروفات. التطبيق سيساعدك تلقائياً في التصنيف.",
              },
              {
                q: "هل بياناتي آمنة؟",
                a: "نعم، نستخدم تشفيرًا من الدرجة العسكرية (AES-256) ونلتزم بأعلى معايير حماية البيانات. لا نشارك بياناتك مع أي طرف ثالث بدون إذنك.",
              },
              {
                q: "هل يوجد نسخة مجانية؟",
                a: "نعم، النسخة الأساسية مجانية تمامًا. الميزات المتقدمة (تحليلات AI، تقارير مفصلة، تنبيهات ذكية) متوفرة في الاشتراك الاحترافي.",
              },
              {
                q: "كيف أضيف هدف ادخار؟",
                a: "اذهب إلى قسم الأهداف → اضغط + → حدد المبلغ المستهدف والموعد → التطبيق سيقترح عليك مبلغ الادخار الشهري المناسب.",
              },
              {
                q: "هل يدعم إدارة الديون؟",
                a: "بالتأكيد. يمكنك إضافة جميع ديونك واختيار طريقة السداد (كرة الثلج أو الانهيار الجليدي) مع تنبيهات قبل المواعيد.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="border-b pb-6 last:border-none"
                style={{ borderColor: "var(--border)" }}
              >
                <h3 className="font-bold text-lg mb-3 text-(--text-primary)">
                  ❓ {faq.q}
                </h3>
                <p className="text-(--text-secondary)] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* سياسة الخصوصية */}
        <div className="glass rounded-3xl p-8" id="privacy">
          <h2
            className="heading-lg mb-8 text-(--text-primary) border-b pb-4"
            style={{ borderColor: "var(--border)" }}
          >
            سياسة الخصوصية
          </h2>

          <div className="prose text-(--text-secondary) space-y-6 text-sm leading-relaxed">
            <p>
              <strong>آخر تحديث: أبريل 2026</strong>
            </p>

            <p>
              في <strong>ثروة</strong>، نحن نأخذ خصوصية بياناتك على محمل الجد.
              هذه السياسة توضح كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك
              الشخصية.
            </p>

            <h3 className="font-bold text-base mt-8">
              1. المعلومات التي نجمعها
            </h3>
            <ul className="list-disc pr-6 space-y-2">
              <li>
                معلومات الحساب (الاسم، البريد الإلكتروني، كلمة المرور المشفرة).
              </li>
              <li>
                بياناتك المالية (الدخل، المصروفات، الأهداف، الديون) — تُخزن
                محليًا أو مشفرة على خوادمنا.
              </li>
              <li>بيانات الاستخدام (لتحسين التطبيق).</li>
            </ul>

            <h3 className="font-bold text-base mt-8">2. كيف نستخدم بياناتك</h3>
            <p>
              لتقديم الخدمة، تحليل إنفاقك، إرسال تنبيهات مفيدة، وتحسين التجربة.
              لا نبيع بياناتك أبدًا.
            </p>

            <h3 className="font-bold text-base mt-8">3. حماية البيانات</h3>
            <p>
              نستخدم تشفيرًا قويًا، جدران نارية، ومراقبة مستمرة. البيانات محمية
              وفقًا لقوانين حماية البيانات في المنطقة.
            </p>

            <h3 className="font-bold text-base mt-8">4. حقوقك</h3>
            <p>
              يمكنك طلب الوصول، التعديل، أو حذف بياناتك في أي وقت من خلال
              إعدادات التطبيق أو مراسلتنا.
            </p>

            <p className="mt-10 text-xs opacity-75">
              إذا كان لديك أي استفسار، تواصل معنا على support@tharwa.app
            </p>
          </div>
        </div>
      </section>

      <CTAAndFooter />
    </main>
  );
}
