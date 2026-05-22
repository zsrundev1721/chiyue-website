<template>
  <div class="contact-page">
    <div class="page-banner">
      <div class="container">
        <h1 class="page-title">{{ info.title || '联系我们' }}</h1>
        <p class="page-subtitle">{{ info.subtitle || '专业德系升级改装 · 一对一顾问服务' }}</p>
      </div>
    </div>

    <div class="contact-body container">
      <div class="contact-main">
        <!-- 联系方式 -->
        <div class="contact-section">
          <h2 class="section-title">联系方式</h2>
          <div class="contact-cards">
            <div class="contact-item" @click="callPhone">
              <div class="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div class="contact-content">
                <span class="label">联系电话</span>
                <span class="value">{{ info.phone }}</span>
                <span class="hint">点击立即拨打电话咨询</span>
              </div>
            </div>

            <div class="contact-item" @click="copyWx">
              <div class="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div class="contact-content">
                <span class="label">添加微信</span>
                <span class="value">{{ info.wechat }}</span>
                <span class="hint">点击复制微信号</span>
              </div>
            </div>

            <div class="contact-item" @click="goMap">
              <div class="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div class="contact-content">
                <span class="label">店铺地址</span>
                <span class="value">{{ info.address }}</span>
                <span class="hint">点击打开地图导航</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 营业时间 -->
        <div class="contact-section" v-if="info.businessHours">
          <h2 class="section-title">营业时间</h2>
          <div class="time-info">
            <p class="time-main">{{ info.businessHours }}</p>
            <p class="time-tip" v-if="info.businessTip">{{ info.businessTip }}</p>
          </div>
        </div>

        <!-- 服务项目 -->
        <div class="contact-section" v-if="info.services && info.services.length">
          <h2 class="section-title">服务项目</h2>
          <div class="service-tags">
            <span class="service-tag" v-for="(item, index) in info.services" :key="index">{{ item }}</span>
          </div>
        </div>

        <!-- 门店环境 -->
        <div class="contact-section" v-if="info.storeImages && info.storeImages.length">
          <h2 class="section-title">门店环境</h2>
          <div class="store-gallery">
            <img v-for="(img, index) in info.storeImages" :key="index" :src="img" alt="门店环境" />
          </div>
        </div>
      </div>

      <!-- 侧边栏 -->
      <aside class="contact-sidebar">
        <div class="qrcode-card" v-if="info.qrcodeImage">
          <h3>微信咨询</h3>
          <img :src="info.qrcodeImage" alt="微信二维码" class="qrcode-img" />
          <p class="qrcode-tip">扫码添加顾问微信</p>
        </div>

        <div class="call-card">
          <h3>需要帮助？</h3>
          <p>我们的顾问随时为您服务</p>
          <button class="btn-primary" @click="callPhone">立即电话咨询</button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script>
import { getUs } from '@/api'

export default {
  name: 'Contact',
  data() {
    return {
      info: {
        phone: '',
        wechat: '',
        title: '',
        subtitle: '',
        address: '',
        businessHours: '',
        businessTip: '',
        services: [],
        storeImages: [],
        qrcodeImage: ''
      }
    }
  },
  mounted() {
    this.loadInfo()
  },
  methods: {
    async loadInfo() {
      try {
        const res = await getUs()
        if (res?.data) {
          this.info = {
            ...res.data,
            services: res.data.services ? JSON.parse(res.data.services) : [],
            storeImages: res.data.storeImages ? JSON.parse(res.data.storeImages) : []
          }
        }
      } catch (e) {
        console.error('加载失败', e)
      }
    },
    callPhone() {
      if (!this.info.phone) return
      window.location.href = `tel:${this.info.phone}`
    },
    copyWx() {
      if (!this.info.wechat) return
      navigator.clipboard.writeText(this.info.wechat).then(() => {
        alert('微信号已复制')
      })
    },
    goMap() {
      if (!this.info.latitude || !this.info.longitude) return
      window.open(
        `https://uri.amap.com/marker?position=${this.info.longitude},${this.info.latitude}&name=${encodeURIComponent(this.info.shopName || '门店')}`,
        '_blank'
      )
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.contact-page {
  padding-top: 72px;
  min-height: 100vh;
}

.page-banner {
  background: $color-primary;
  padding: 64px 0;
  color: #fff;

  .page-title {
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .page-subtitle {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.6);
  }
}

.contact-body {
  display: flex;
  gap: 40px;
  padding-top: 48px;
  padding-bottom: 80px;
}

.contact-main {
  flex: 1;
  min-width: 0;
}

.contact-section {
  background: $color-white;
  border-radius: $radius-xl;
  padding: 40px;
  margin-bottom: 24px;
  box-shadow: $shadow-sm;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  color: $color-text;
  margin-bottom: 28px;
}

.contact-cards {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 24px;
  border-radius: $radius-lg;
  cursor: pointer;
  transition: $transition;

  &:hover {
    background: $color-bg;
  }
}

.contact-icon {
  width: 48px;
  height: 48px;
  background: $color-bg;
  border-radius: $radius-md;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $color-primary;
  flex-shrink: 0;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 4px;

  .label {
    font-size: 13px;
    color: $color-text-muted;
  }

  .value {
    font-size: 18px;
    font-weight: 600;
    color: $color-text;
  }

  .hint {
    font-size: 12px;
    color: $color-text-light;
  }
}

.time-info {
  .time-main {
    font-size: 18px;
    font-weight: 600;
    color: $color-text;
    margin-bottom: 8px;
  }

  .time-tip {
    font-size: 14px;
    color: $color-text-muted;
  }
}

.service-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.service-tag {
  padding: 10px 24px;
  background: $color-bg;
  border-radius: $radius-lg;
  font-size: 14px;
  color: $color-text-secondary;
  font-weight: 500;
  transition: $transition;

  &:hover {
    background: darken($color-bg, 3%);
  }
}

.store-gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  img {
    width: 100%;
    height: 240px;
    object-fit: cover;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: $transition;

    &:hover {
      transform: scale(1.02);
    }
  }
}

.contact-sidebar {
  width: 320px;
  flex-shrink: 0;
}

.qrcode-card,
.call-card {
  background: $color-white;
  border-radius: $radius-xl;
  padding: 32px;
  text-align: center;
  box-shadow: $shadow-sm;
  margin-bottom: 24px;

  h3 {
    font-size: 18px;
    font-weight: 700;
    color: $color-text;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: $color-text-muted;
    margin-bottom: 24px;
  }

  .btn-primary {
    width: 100%;
  }
}

.qrcode-img {
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: $radius-lg;
  margin: 20px auto;
  display: block;
}

.qrcode-tip {
  font-size: 13px;
  color: $color-text-muted;
}

@media (max-width: 768px) {
  .contact-body { flex-direction: column; }
  .contact-sidebar { width: 100%; }
  .store-gallery { grid-template-columns: 1fr; }
}
</style>
