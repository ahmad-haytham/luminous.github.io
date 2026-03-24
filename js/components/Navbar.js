import { ref, onMounted, onUnmounted } from 'vue';

export default {
  template: `
    <header :class="['navbar', { 'navbar-scrolled glass': isScrolled }]">
      <div class="container navbar-container">
        <div class="navbar-brand">
          <a href="#" class="logo">Luminous</a>
        </div>
        
        <nav :class="['navbar-menu', { 'is-active': isMobileMenuOpen }]">
          <ul class="navbar-nav">
            <li><a href="#features" @click="closeMenu">المميزات</a></li>
            <li><a href="#pricing" @click="closeMenu">الباقات</a></li>
            <li><a href="#why-us" @click="closeMenu">لماذا لومينوس</a></li>
            <li><a href="#faq" @click="closeMenu">الأسئلة الشائعة</a></li>
            <li><a href="#contact" @click="closeMenu">تواصل معنا</a></li>
          </ul>
          <div class="navbar-actions">
            <a href="#pricing" class="btn btn-primary" @click="closeMenu">اشترك الآن</a>
          </div>
        </nav>
        
        <button class="navbar-toggle" @click="toggleMenu" aria-label="القائمة">
          <span class="toggle-icon" :class="{ 'is-active': isMobileMenuOpen }">
            <i></i><i></i><i></i>
          </span>
        </button>
      </div>
    </header>
  `,
  setup() {
    const isScrolled = ref(false);
    const isMobileMenuOpen = ref(false);

    const handleScroll = () => {
      isScrolled.value = window.scrollY > 20;
    };

    const toggleMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value;
    };

    const closeMenu = () => {
      isMobileMenuOpen.value = false;
    };

    onMounted(() => {
      window.addEventListener('scroll', handleScroll);
    });

    onUnmounted(() => {
      window.removeEventListener('scroll', handleScroll);
    });

    return {
      isScrolled,
      isMobileMenuOpen,
      toggleMenu,
      closeMenu
    }
  }
}
