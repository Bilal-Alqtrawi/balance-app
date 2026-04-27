import Header from "@/views/Header";
import CTAAndFooter from "@/views/CTAAndFooter";

export const metadata = {
  title: "عن ثروة — قصتنا",
  description:
    "تعرّف على قصة تطبيق ثروة ورسالتنا في تحقيق الحرية المالية للعرب",
};

export default function About() {
  return (
    <main className="relative">
      <Header />

      <section
        className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden"
        style={{ background: "var(--hero-gradient)" }}
      >
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl py-20">
          <div className="mb-16">
            <h1
              className="heading-display mb-6"
              style={{ color: "var(--text-primary)" }}
            >
              قصتنا
            </h1>
            <p
              className="text-lg leading-relaxed max-w-3xl"
              style={{ color: "var(--text-secondary)" }}
            >
              وُلدت فكرة{" "}
              <strong style={{ color: "var(--tharwa-green-light)" }}>
                ثروة
              </strong>{" "}
              من إدراك بسيط: معظم الناس يحتاجون إلى أداة واحدة قوية وسهلة لإدارة
              أموالهم، لا مجموعة من التطبيقات المعقدة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="glass rounded-2xl p-8">
              <h3
                className="text-2xl font-bold mb-4"
                style={{ color: "var(--tharwa-green-light)" }}
              >
                رسالتنا
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                تحويل الأفراد من مستهلكين عشوائيين إلى مستثمرين واعين قادرين على
                اتخاذ قرارات مالية ذكية.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3
                className="text-2xl font-bold mb-4"
                style={{ color: "var(--tharwa-green-light)" }}
              >
                رؤيتنا
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                عالم يحقق فيه كل فرد حريته المالية من خلال أدوات ذكية وشفافة
                ومدعومة بالذكاء الاصطناعي.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2
              className="text-3xl font-bold mb-8"
              style={{ color: "var(--text-primary)" }}
            >
              القيم الأساسية
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "البساطة", desc: "واجهات سهلة الفهم بدون تعقيد" },
                { title: "الشفافية", desc: "نسبة 100% من بيانات أموالك محمية" },
                { title: "التمكين", desc: "أدوات تجعلك صاحب قرارك المالي" },
              ].map((val, i) => (
                <div key={i} className="glass rounded-xl p-6 text-center">
                  <h4
                    className="font-bold text-lg mb-2"
                    style={{ color: "var(--tharwa-green-light)" }}
                  >
                    {val.title}
                  </h4>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2
              className="text-3xl font-bold mb-8"
              style={{ color: "var(--text-primary)" }}
            >
              الفريق
            </h2>
            <p
              className="text-lg max-w-3xl"
              style={{ color: "var(--text-secondary)" }}
            >
              فريقنا يضم متخصصين في الاقتصاد الرقمي والتكنولوجيا المالية، موحدين
              برسالة واحدة: تحقيق الحرية المالية للجميع في العالم العربي.
            </p>
          </div>
        </div>
      </section>

      <CTAAndFooter />
    </main>
  );
}
