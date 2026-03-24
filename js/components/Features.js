export default {
  template: `
    <section id="features" class="section-padding bg-secondary features-section">
      <div class="container text-center">
        <h2 class="section-title animate-fade-in-up">مزايا تمنحك اتصالًا أكثر كفاءة</h2>
        <p class="section-subtitle animate-fade-in-up" style="animation-delay: 0.1s">
          نقدم في لومينوس تجربة إنترنت مبنية على السرعة والثبات وسهولة الاستخدام، مع حلول مرنة تناسب مختلف الاحتياجات.
        </p>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 mt-12 animate-fade-in-up" style="animation-delay: 0.2s">
          <div class="feature-card" v-for="feature in features" :key="feature.title">
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-text">{{ feature.text }}</p>
          </div>
        </div>
      </div>
    </section>
  `,
  setup() {
    const features = [
      { icon: '🚀', title: 'سرعات عالية', text: 'استمتع بأداء سريع يواكب التصفح والبث والعمل والدراسة دون انقطاع.' },
      { icon: '✨', title: 'استقرار موثوق', text: 'اتصال ثابت يمنحك تجربة استخدام أكثر سلاسة في مختلف الأوقات.' },
      { icon: '🎧', title: 'دعم فني سريع', text: 'فريق دعم جاهز لمساعدتك عند الحاجة بسرعة واحترافية.' },
      { icon: '📦', title: 'باقات مرنة', text: 'خطط متعددة تناسب الأفراد والعائلات والأعمال بمستويات مختلفة من الاستخدام.' },
      { icon: '🔧', title: 'تركيب احترافي', text: 'خدمة تركيب منظمة وسهلة لبدء الاستخدام بأسرع وقت ممكن.' },
      { icon: '🏢', title: 'حلول للأعمال', text: 'خدمات مناسبة للشركات التي تحتاج إلى أداء موثوق واتصال فعّال.' }
    ];

    return { features }
  }
}
