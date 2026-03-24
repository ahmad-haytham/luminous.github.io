export default {
  template: `
    <section id="contact" class="section-padding bg-primary-gradient text-white">
      <div class="container">
        <div class="grid md:grid-cols-2 lg:gap-16 align-start">
          <div class="contact-info animate-fade-in-up">
            <h2 class="section-title text-white">ابدأ مع لومينوس اليوم</h2>
            <p class="section-text mt-4">
              اختر الباقة المناسبة لك وانضم إلى تجربة إنترنت أكثر سرعة واستقرارًا، مع خدمة مصممة لتواكب احتياجاتك الحديثة.
            </p>
            <div class="contact-methods mt-8">
              <div class="contact-method">
                <span class="method-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></span>
                <div>
                  <h4 class="method-title">الهاتف</h4>
                  <p dir="ltr" class="text-white-80">+966 500 000 000</p>
                </div>
              </div>
              <div class="contact-method">
                <span class="method-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></span>
                <div>
                  <h4 class="method-title">البريد الإلكتروني</h4>
                  <p class="text-white-80">hello@luminous-isp.com</p>
                </div>
              </div>
              <div class="contact-method">
                <span class="method-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></span>
                <div>
                  <h4 class="method-title">ساعات الخدمة</h4>
                  <p class="text-white-80">على مدار الساعة، طوال أيام الأسبوع</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="contact-form-card animate-fade-in-up" style="animation-delay: 0.2s">
            <h3 class="form-title text-primary">أرسل طلبك</h3>
            <form @submit.prevent="submitForm" class="contact-form mt-6">
              <div class="form-group">
                <label for="name">الاسم</label>
                <input type="text" id="name" class="form-control" placeholder="اسمك الكامل" required>
              </div>
              <div class="form-group">
                <label for="phone">رقم الهاتف</label>
                <input type="tel" id="phone" class="form-control" placeholder="05x xxx xxxx" dir="rtl" required>
              </div>
              <div class="form-group">
                <label for="email">البريد الإلكتروني</label>
                <input type="email" id="email" class="form-control" placeholder="example@mail.com" dir="rtl" required>
              </div>
              <div class="form-group">
                <label for="message">الرسالة</label>
                <textarea id="message" rows="4" class="form-control" placeholder="اكتب رسالتك أو استفسارك هنا..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-full mt-4">اطلب الخدمة الآن</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  setup() {
    const submitForm = () => {
      alert('تم إرسال الطلب بنجاح! سنتواصل معك قريباً.');
    };
    return { submitForm };
  }
}
