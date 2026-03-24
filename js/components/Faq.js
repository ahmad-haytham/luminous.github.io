import { ref } from 'vue';

export default {
  template: `
    <section id="faq" class="section-padding faq-section bg-secondary">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="section-title animate-fade-in-up">الأسئلة الشائعة</h2>
        </div>
        
        <div class="faq-container animate-fade-in-up" style="animation-delay: 0.2s">
          <div class="faq-item" v-for="(item, index) in faqs" :key="index" :class="{ 'is-open': activeIndex === index }" @click="toggleFAQ(index)">
            <button class="faq-question">
              {{ item.question }}
              <span class="faq-icon" :class="{ 'rotate': activeIndex === index }">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </button>
            <div class="faq-answer-wrapper" :style="activeIndex === index ? 'max-height: 200px;' : 'max-height: 0;'">
              <div class="faq-answer">
                <p>{{ item.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  setup() {
    const activeIndex = ref(null);
    const faqs = [
      { question: 'كيف أختار الباقة المناسبة لي؟', answer: 'يعتمد ذلك على عدد المستخدمين وطبيعة الاستخدام اليومي، سواء كان للتصفح أو البث أو العمل أو الاستخدام التجاري.' },
      { question: 'هل توفر لومينوس خدمات للمنازل والأعمال؟', answer: 'نعم، توفر لومينوس حلولًا مرنة تناسب الاستخدام السكني والتجاري بمستويات مختلفة من الأداء.' },
      { question: 'هل عملية الاشتراك والتركيب سهلة؟', answer: 'تم تصميم خطوات الاشتراك والتركيب لتكون واضحة وسريعة، مع خدمة منظمة تسهّل بدء الاستخدام.' },
      { question: 'هل يمكنني ترقية الباقة لاحقًا؟', answer: 'نعم، يمكن الانتقال إلى باقة أعلى بحسب احتياجاتك المتغيرة.' }
    ];

    const toggleFAQ = (index) => {
      activeIndex.value = activeIndex.value === index ? null : index;
    };

    return { activeIndex, faqs, toggleFAQ }
  }
}
