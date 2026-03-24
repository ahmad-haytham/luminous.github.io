export default {
  template: `
    <section class="section-padding process-section">
      <div class="container text-center">
        <h2 class="section-title animate-fade-in-up">كيف تبدأ مع لومينوس؟</h2>
        
        <div class="process-timeline mt-12 animate-fade-in-up" style="animation-delay: 0.2s">
          <div class="process-step" v-for="(step, index) in steps" :key="step.title">
            <div class="step-number">{{ index + 1 }}</div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-text">{{ step.text }}</p>
            <div class="step-connector" v-if="index < steps.length - 1"></div>
          </div>
        </div>
      </div>
    </section>
  `,
  setup() {
    const steps = [
      { title: 'اختر الباقة المناسبة', text: 'تصفح الباقات وحدد ما يناسب احتياجاتك.' },
      { title: 'قدّم طلب الاشتراك', text: 'قم بتعبئة النموذج بخطوات بسيطة وسريعة.' },
      { title: 'يتم التنسيق للتركيب', text: 'سيتواصل معك فريقنا لتحديد موعد التركيب.' },
      { title: 'ابدأ تجربة إنترنت أكثر سرعة واستقرارًا', text: 'استمتع بالاتصال الفوري والمستقر.' }
    ];

    return { steps }
  }
}
