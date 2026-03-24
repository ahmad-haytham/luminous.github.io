export default {
  template: `
    <section class="section-padding coverage-section">
      <div class="container text-center">
        <h2 class="section-title animate-fade-in-up">أداء واضح. خدمة يمكنك الاعتماد عليها.</h2>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 mt-12 animate-fade-in-up" style="animation-delay: 0.2s">
          <div class="performance-card glass">
            <div class="perf-visual">
              <svg viewBox="0 0 36 36" class="circular-chart primary">
                <path class="circle-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path class="circle"
                  stroke-dasharray="80, 100"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <text x="18" y="20.35" class="percentage">500 M</text>
              </svg>
            </div>
            <h4 class="perf-title pt-4">سرعات تناسب مختلف أنماط الاستخدام</h4>
          </div>
          <div class="performance-card glass">
            <div class="perf-visual icon-visual">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>
              </svg>
            </div>
            <h4 class="perf-title pt-4">حلول مصممة للمنازل والأعمال</h4>
          </div>
          <div class="performance-card glass">
            <div class="perf-visual">
              <svg viewBox="0 0 36 36" class="circular-chart secondary">
                <path class="circle-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path class="circle"
                  stroke-dasharray="99, 100"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <text x="18" y="20.35" class="percentage">99.9%</text>
              </svg>
            </div>
            <h4 class="perf-title pt-4">خدمة موثوقة وتجربة مستقرة</h4>
          </div>
          <div class="performance-card glass">
            <div class="perf-visual icon-visual">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </div>
            <h4 class="perf-title pt-4">جاهزية أعلى للاستخدام اليومي المكثف</h4>
          </div>
        </div>
      </div>
    </section>
  `
}
