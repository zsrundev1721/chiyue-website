<template>
  <header :class="['site-header', { scrolled: isScrolled, 'menu-open': menuOpen }]">
    <div class="header-inner container">
      <!-- Logo -->
      <router-link to="/" class="logo" @click="menuOpen = false">
        <span class="logo-text">驰悦</span>
        <span class="logo-sub">专注德系改装</span>
      </router-link>

      <!-- Desktop Nav -->
      <nav class="nav-desktop">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: $route.path === item.path || (item.path !== '/' && $route.path.startsWith(item.path)) }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <!-- Search -->
      <div class="header-search" @click="showSearch = true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      </div>

      <!-- Mobile Menu Toggle -->
      <div :class="['menu-toggle', { active: menuOpen }]" @click="menuOpen = !menuOpen">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>

    <!-- Mobile Nav -->
    <transition name="slide-down">
      <nav v-if="menuOpen" class="nav-mobile">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-mobile-link"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </router-link>
      </nav>
    </transition>

    <!-- Search Modal -->
    <transition name="fade">
      <div v-if="showSearch" class="search-modal" @click.self="showSearch = false">
        <div class="search-box">
          <input
            ref="searchInput"
            v-model="keyword"
            type="text"
            placeholder="搜索德系改装案例 / 产品"
            @keyup.enter="handleSearch"
          />
          <button class="search-close" @click="showSearch = false">取消</button>
        </div>
      </div>
    </transition>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  data() {
    return {
      isScrolled: false,
      menuOpen: false,
      showSearch: false,
      keyword: '',
      navItems: [
        { label: '首页', path: '/' },
        { label: '产品中心', path: '/product' },
        { label: '整车案例', path: '/cases' },
        { label: '联系我们', path: '/contact' }
      ]
    }
  },
  watch: {
    showSearch(val) {
      if (val) {
        this.$nextTick(() => {
          this.$refs.searchInput?.focus()
        })
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 60
    },
    handleSearch() {
      if (!this.keyword.trim()) return
      this.$router.push({ path: '/product', query: { keyword: this.keyword } })
      this.showSearch = false
      this.keyword = ''
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  transition: $transition;

  &.scrolled {
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.06);
  }
}

.header-inner {
  display: flex;
  align-items: center;
  height: 72px;
  gap: 48px;
}

.logo {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-shrink: 0;
  text-decoration: none;

  .logo-text {
    font-size: 24px;
    font-weight: 700;
    color: $color-primary;
    letter-spacing: 2px;
  }

  .logo-sub {
    font-size: 12px;
    color: $color-text-muted;
    letter-spacing: 2px;
  }
}

.nav-desktop {
  display: flex;
  gap: 40px;
  flex: 1;
}

.nav-link {
  font-size: 15px;
  color: $color-text-secondary;
  font-weight: 500;
  transition: $transition;
  position: relative;
  padding: 4px 0;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: $color-primary;
    transition: width 0.3s ease;
  }

  &:hover,
  &.active {
    color: $color-primary;

    &::after {
      width: 100%;
    }
  }
}

.header-search {
  cursor: pointer;
  color: $color-text-muted;
  transition: $transition;
  padding: 8px;

  &:hover {
    color: $color-primary;
  }
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 8px;

  span {
    display: block;
    width: 22px;
    height: 2px;
    background: $color-primary;
    transition: $transition;
  }

  &.active {
    span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
    span:nth-child(2) { opacity: 0; }
    span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
  }
}

.nav-mobile {
  display: none;
  padding: 16px 40px 32px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);

  .nav-mobile-link {
    display: block;
    padding: 16px 0;
    font-size: 16px;
    font-weight: 500;
    color: $color-text-secondary;
    border-bottom: 1px solid $color-border;
    transition: $transition;

    &:hover {
      color: $color-primary;
    }
  }
}

// Search Modal
.search-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1001;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 120px;
}

.search-box {
  background: $color-white;
  border-radius: $radius-xl;
  padding: 8px 8px 8px 28px;
  display: flex;
  align-items: center;
  width: 600px;
  max-width: 90vw;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);

  input {
    flex: 1;
    font-size: 16px;
    color: $color-text;
    background: none;
    padding: 14px 0;

    &::placeholder {
      color: $color-text-muted;
    }
  }

  .search-close {
    padding: 14px 24px;
    font-size: 14px;
    color: $color-text-muted;
    background: $color-bg;
    border-radius: $radius-full;
    cursor: pointer;
    transition: $transition;

    &:hover {
      color: $color-primary;
    }
  }
}

.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

.slide-down-enter-active,
.slide-down-leave-active { transition: all 0.3s ease; }
.slide-down-enter-from,
.slide-down-leave-to { opacity: 0; transform: translateY(-10px); }

@media (max-width: 768px) {
  .nav-desktop { display: none; }
  .header-search { display: none; }
  .menu-toggle { display: flex; }
  .nav-mobile { display: block; }
  .header-inner { gap: 0; justify-content: space-between; }
}
</style>
