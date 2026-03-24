export default {
  template: `
    <section id="pricing" class="section-padding bg-secondary pricing-section">
      <div class="container text-center">
        <h2 class="section-title animate-fade-in-up">باقات مصممة لاحتياجاتك</h2>
        <p class="section-subtitle animate-fade-in-up" style="animation-delay: 0.1s">
          اختر الخطة التي تناسب أسلوب استخدامك واستفد من اتصال سريع وخدمة موثوقة.
        </p>

        <div class="grid md:grid-cols-3 mt-12 pricing-grid animate-fade-in-up" style="animation-delay: 0.2s">
          
          <div class="pricing-card">
            <h3 class="plan-name">باقة البداية</h3>
            <div class="plan-speed">2 Mbps</div>
            <div class="plan-price">110,000 ل.س <span>/ شهريًا</span></div>
            <ul class="plan-features">
              <li>مناسبة للاستخدام اليومي</li>
              <li>تصفح سريع ومشاهدة بجودة عالية</li>
              <li>دعم فني أساسي</li>
            </ul>
            <a href="https://wa.me/963952385658?text=" target="_blank" class="btn btn-outline btn-full">اختر هذه الباقة</a>
          </div>

          <div class="pricing-card recommended">
            <div class="ribbon">الأكثر طلبًا</div>
            <h3 class="plan-name text-primary">باقة المنزل المتقدم</h3>
            <div class="plan-speed text-primary">4 Mbps</div>
            <div class="plan-price">150,000 ل.س <span>/ شهريًا</span></div>
            <ul class="plan-features">
              <li>مثالية للعائلات</li>
              <li>أداء ممتاز للبث والعمل والدراسة</li>
              <li>استقرار أعلى وتجربة أكثر سلاسة</li>
            </ul>
            <a href="https://wa.me/963952385658?text=" target="_blank" class="btn btn-primary btn-full shadow-purple">اختر هذه الباقة</a>
          </div>

          <div class="pricing-card">
            <h3 class="plan-name">باقة الأعمال</h3>
            <div class="plan-speed">6 Mbps</div>
            <div class="plan-price">225,000 ل.س <span>/ شهريًا</span></div>
            <ul class="plan-features">
              <li>حل قوي للشركات</li>
              <li>سرعة واستقرار للاستخدام المكثف</li>
              <li>أولوية في الدعم الفني</li>
            </ul>
            <a href="https://wa.me/963952385658?text=" target="_blank" class="btn btn-outline btn-full">اختر هذه الباقة</a>
          </div>
          
          <div class="pricing-card">
            <h3 class="plan-name">باقة المحترفيين</h3>
            <div class="plan-speed">8 Mbps</div>
            <div class="plan-price">275,000 ل.س <span>/ شهريًا</span></div>
            <ul class="plan-features">
              <li>حل قوي للمحترفيين</li>
              <li>سرعة واستقرار للاستخدام المكثف</li>
              <li>أولوية في الدعم الفني</li>
            </ul>
            <a href="https://wa.me/963952385658?text=" target="_blank" class="btn btn-outline btn-full">اختر هذه الباقة</a>
          </div>

        </div>
      </div>
    </section>
  `
}
