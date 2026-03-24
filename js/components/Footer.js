export default {
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="footer-brand">
            <h2 class="footer-logo">Luminous</h2>
            <p class="footer-tagline mt-4">ريف دمشق - مسرابا<br>لومينوس — حلول إنترنت حديثة للمنازل والأعمال</p>
          </div>
          <div class="footer-links">
            <h4 class="footer-title">روابط سريعة</h4>
            <ul class="footer-nav mt-4">
              <li><a href="#features">المميزات</a></li>
              <li><a href="#pricing">الباقات</a></li>
              <li><a href="#why-us">لماذا لومينوس</a></li>
              <li><a href="#faq">الأسئلة الشائعة</a></li>
            </ul>
          </div>
          <div class="footer-links">
            <h4 class="footer-title">الخدمات</h4>
            <ul class="footer-nav mt-4">
              <li><a href="#">إنترنت المنازل</a></li>
              <li><a href="#">حلول الأعمال</a></li>
              <li><a href="#">تغطية الشبكة</a></li>
              <li><a href="#">الدعم الفني</a></li>
            </ul>
          </div>
          <div class="footer-social">
            <h4 class="footer-title">تابعنا</h4>
            <div class="social-icons mt-4">
              <a href="#" class="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" class="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" class="social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>
        </div>
        <div class="footer-bottom mt-12 pt-8 border-top text-center">
          <p class="copyright">&copy; {{ new Date().getFullYear() }} Luminous. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  `
}
