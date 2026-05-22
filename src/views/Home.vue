<template>
  <div class="home-page">
    <!-- Hero Banner -->
    <section class="hero-section">
      <div class="hero-swiper">
        <div
          v-for="(item, index) in bannerList"
          :key="index"
          :class="['hero-slide', { active: currentBanner === index }]"
          @click="goBanner(item)"
        >
          <img :src="item.img" :alt="item.title" @click.stop="goBanner(item)" />
          <div class="hero-mask">
            <div class="hero-content container">
              <p class="hero-subtitle">{{ item.subtitle }}</p>
              <h1 class="hero-title">{{ item.title }}</h1>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-dots" v-if="bannerList.length > 1">
        <span
          v-for="(_, index) in bannerList"
          :key="index"
          :class="['dot', { active: currentBanner === index }]"
          @click="currentBanner = index"
        ></span>
      </div>
    </section>

    <!-- 产品分类 -->
    <section class="category-section container">
      <div class="section-header">
        <h2 class="section-title">产品分类</h2>
        <router-link to="/product" class="section-more">查看全部 →</router-link>
      </div>
      <div class="category-grid">
        <div
          v-for="item in categoryList"
          :key="item.id"
          class="category-card card"
          @click="goProduct(item.type || item.id)"
        >
          <div class="category-img-box">
            <img :src="item.img" :alt="item.title" />
          </div>
          <div class="category-info">
            <h3 class="category-name">{{ item.title }}</h3>
            <p class="category-sub" v-if="item.subtitle">{{ item.subtitle }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 品牌理念 -->
    <section class="brand-section container" v-if="homeConfig.brandTitle">
      <div class="brand-card">
        <div class="brand-content">
          <span class="brand-label">BRAND CONCEPT</span>
          <h2 class="brand-title">{{ homeConfig.brandTitle }}</h2>
          <p class="brand-subtitle">{{ homeConfig.brandSubtitle }}</p>
          <p class="brand-desc">{{ homeConfig.brandDesc }}</p>
        </div>
        <div class="brand-image" v-if="homeConfig.brandImage">
          <img :src="homeConfig.brandImage" alt="品牌形象" />
        </div>
      </div>
    </section>

    <!-- 改装视频 -->
    <section class="video-section container" v-if="homeConfig.videoUrl">
      <div class="section-header">
        <h2 class="section-title">改装实拍视频</h2>
      </div>
      <div class="video-card">
        <video
          :src="homeConfig.videoUrl"
          :poster="homeConfig.videoCover"
          autoplay
          muted
          loop
          playsinline
        ></video>
        <p class="video-desc" v-if="homeConfig.videoDesc">{{ homeConfig.videoDesc }}</p>
      </div>
    </section>

    <!-- 热门案例 -->
    <section class="cases-section container">
      <div class="section-header">
        <h2 class="section-title">热门改装案例</h2>
        <router-link to="/cases" class="section-more">查看更多 →</router-link>
      </div>
      <div class="cases-grid">
        <div
          v-for="item in caseList"
          :key="item.id"
          class="case-card card"
          @click="$router.push(`/cases/${item.id}`)"
        >
          <div class="case-img-box">
            <img :src="item.img" :alt="item.name" />
            <span class="tag case-tag">{{ item.tag }}</span>
          </div>
          <div class="case-info">
            <h3 class="case-name">{{ item.name }}</h3>
          </div>
        </div>
      </div>
      <div class="cases-more">
        <router-link to="/cases" class="btn-outline">查看更多案例</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { getHomeConfig, getBannerList, getCategoryList, getHotCaseList } from '@/api'

export default {
  name: 'Home',
  data() {
    return {
      homeConfig: {},
      bannerList: [],
      categoryList: [],
      caseList: [],
      currentBanner: 0,
      bannerTimer: null
    }
  },
  mounted() {
    this.initData()
  },
  beforeUnmount() {
    clearInterval(this.bannerTimer)
  },
  methods: {
    async initData() {
      await Promise.all([
        this.loadHomeConfig(),
        this.loadBanners(),
        this.loadCategories(),
        this.loadHotCases()
      ])
      this.startBannerAutoPlay()
    },
    async loadHomeConfig() {
      const res = await getHomeConfig()
      this.homeConfig = res.data || {}
    },
    async loadBanners() {
      const res = await getBannerList()
      console.log('Banner数据:', res.data)
      this.bannerList = (res.data || []).map(item => ({
        img: item.img,
        title: item.title,
        subtitle: item.subtitle,
        jumpType: item.jumpType,
        contentId: item.contentId
      }))
    },
    async loadCategories() {
      const res = await getCategoryList({ pageNum: 1, pageSize: 4 })
      this.categoryList = (res.data || []).map(item => ({
        id: item.id,
        img: item.img,
        title: item.name,
        subtitle: item.subtitle,
        type: item.type || item.id
      }))
    },
    async loadHotCases() {
      const res = await getHotCaseList()
      this.caseList = (res.data || []).map(item => ({
        id: item.id,
        img: item.cover,
        name: item.name,
        tag: item.tag || '热门'
      }))
    },
    startBannerAutoPlay() {
      if (this.bannerList.length <= 1) return
      this.bannerTimer = setInterval(() => {
        this.currentBanner = (this.currentBanner + 1) % this.bannerList.length
      }, 5000)
    },
    goBanner(item) {
      console.log('点击Banner:', item)
      if (!item.jumpType || item.jumpType === 'none') {
        console.log('不跳转')
        return
      }
      if (item.jumpType === 'case' && item.contentId) {
        this.$router.push(`/cases/${item.contentId}`)
      } else if (item.jumpType === 'product' && item.contentId) {
        this.$router.push(`/product/${item.contentId}`)
      }
    },
    goProduct(type) {
      this.$router.push({ path: '/product', query: { categoryId: type } })
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.home-page {
  padding-top: 72px;
}

// Hero Banner
.hero-section {
  position: relative;
  height: 80vh;
  min-height: 500px;
  max-height: 800px;
  overflow: hidden;
}

.hero-swiper {
  position: relative;
  height: 100%;
}

.hero-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 1s ease;
  cursor: pointer;
  z-index: 1;

  &.active {
    opacity: 1;
    z-index: 2;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.hero-mask {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 40%, transparent 70%);
  display: flex;
  align-items: flex-end;
  padding-bottom: 80px;
  pointer-events: none;
}

.hero-content {
  color: #fff;
}

.hero-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 4px;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 1px;
  line-height: 1.2;
}

.hero-dots {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 10;

  .dot {
    width: 32px;
    height: 3px;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 2px;
    cursor: pointer;
    transition: $transition;

    &.active {
      width: 48px;
      background: #fff;
    }
  }
}

// 产品分类
.category-section {
  padding-top: 80px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.category-card {
  text-align: center;

  .category-img-box {
    height: 200px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      transition: transform 0.6s ease;
    }
  }

  &:hover .category-img-box img {
    transform: scale(1.05);
  }

  .category-info {
    padding: 20px;
  }

  .category-name {
    font-size: 18px;
    font-weight: 600;
    color: $color-text;
    margin-bottom: 4px;
  }

  .category-sub {
    font-size: 13px;
    color: $color-text-muted;
  }
}

// 品牌理念
.brand-section {
  padding-top: 80px;
}

.brand-card {
  background: $color-white;
  border-radius: $radius-xl;
  padding: 64px;
  display: flex;
  gap: 64px;
  box-shadow: $shadow-md;
  align-items: center;
}

.brand-content {
  flex: 1;

  .brand-label {
    font-size: 12px;
    color: $color-text-light;
    letter-spacing: 4px;
    font-weight: 500;
    margin-bottom: 16px;
    display: block;
  }

  .brand-title {
    font-size: 36px;
    font-weight: 700;
    color: $color-text;
    line-height: 1.2;
    margin-bottom: 16px;
  }

  .brand-subtitle {
    font-size: 16px;
    color: $color-text-secondary;
    font-weight: 500;
    margin-bottom: 24px;
  }

  .brand-desc {
    font-size: 15px;
    color: $color-text-muted;
    line-height: 1.9;
  }
}

.brand-image {
  width: 420px;
  flex-shrink: 0;

  img {
    width: 100%;
    border-radius: $radius-lg;
    box-shadow: $shadow-lg;
  }
}

// 视频区
.video-section {
  padding-top: 80px;
}

.video-card {
  background: $color-white;
  border-radius: $radius-xl;
  overflow: hidden;
  box-shadow: $shadow-md;

  video {
    width: 100%;
    height: 500px;
    object-fit: cover;
    background: #000;
  }

  .video-desc {
    padding: 28px 36px;
    font-size: 15px;
    color: $color-text-secondary;
    line-height: 1.7;
  }
}

// 热门案例
.cases-section {
  padding-top: 80px;
  padding-bottom: 80px;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 48px;
}

.case-card {
  .case-img-box {
    position: relative;
    height: 220px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
  }

  &:hover .case-img-box img {
    transform: scale(1.05);
  }

  .case-tag {
    position: absolute;
    top: 12px;
    right: 12px;
  }

  .case-info {
    padding: 20px;
  }

  .case-name {
    font-size: 16px;
    font-weight: 600;
    color: $color-text;
    line-height: 1.4;
  }
}

.cases-more {
  text-align: center;
}

@media (max-width: 1024px) {
  .category-grid, .cases-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .brand-card {
    flex-direction: column;
    padding: 40px;
  }
  .brand-image { width: 100%; }
  .hero-title { font-size: 36px; }
}

@media (max-width: 768px) {
  .category-grid, .cases-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .hero-section { height: 60vh; min-height: 360px; }
  .hero-title { font-size: 28px; }
}
</style>
