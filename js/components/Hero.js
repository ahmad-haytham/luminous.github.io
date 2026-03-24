export default {
  template: `
    <section class="hero" id="home">
      <div class="hero-bg">
        <div class="hero-glow hero-glow-1"></div>
        <div class="hero-glow hero-glow-2"></div>
      </div>
      <div class="container hero-container grid lg:grid-cols-2">
        <div class="hero-content animate-fade-in-up">
          <h1 class="hero-title">إنترنت سريع. اتصال مستقر. <span class="text-primary">تجربة رقمية بلا انقطاع.</span></h1>
          <p class="hero-subtitle">توفر لومينوس حلول إنترنت متطورة للمنازل والأعمال بسرعات عالية واستقرار موثوق وخدمة مصممة لتواكب احتياجاتك اليومية.</p>
          <div class="hero-actions">
            <a href="https://wa.me/963952385658?text=" target="_blank" class="btn btn-primary btn-lg">اشترك الآن</a>
            <a href="#pricing" class="btn btn-outline btn-lg">استعرض الباقات</a>
          </div>
          <p class="hero-micro">حلول مرنة للمنازل، المكاتب، والأعمال المتنامية</p>
        </div>
        <div class="hero-visual animate-fade-in-up" style="animation-delay: 0.2s">
          <div class="abstract-graphic">
            <div class="graphic-circle"></div>
            <div class="graphic-ring graphic-ring-1"></div>
            <div class="graphic-ring graphic-ring-2"></div>
            <div class="graphic-node node-1 glass">
              <span class="node-icon">⚡</span>
              <span class="node-text">سرعات عالية</span>
            </div>
            <div class="graphic-node node-2 glass">
              <span class="node-icon">🌐</span>
              <span class="node-text">خدمة على مدار الساعة</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
