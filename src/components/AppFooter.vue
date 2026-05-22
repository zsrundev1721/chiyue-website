<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="brand-name">
            <span class="name-text">驰悦</span>
            <span class="name-sub">专注德系改装</span>
          </div>
          <p class="brand-desc">专业德系汽车改装升级服务商，为每一位德系车主提供一对一顾问式改装服务。</p>
        </div>
        <div class="footer-nav">
          <div class="footer-col">
            <h4>产品服务</h4>
            <router-link to="/product">产品中心</router-link>
            <router-link to="/cases">整车案例</router-link>
          </div>
          <div class="footer-col">
            <h4>关于我们</h4>
            <router-link to="/contact">联系方式</router-link>
            <router-link to="/contact">门店导航</router-link>
          </div>
          <div class="footer-col">
            <h4>联系方式</h4>
            <a href="javascript:;" @click="showPhoneDialog">电话咨询</a>
            <a href="javascript:;" @click="showWechatDialog">微信咨询</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; {{ year }} 深圳市驰悦汽车科技有限公司 版权所有</p>
        <p class="beian">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">粤ICP备2026039515号</a>
        </p>
      </div>
    </div>

    <!-- 电话弹窗 -->
    <teleport to="body">
      <div class="contact-modal" v-if="phoneDialogVisible" @click="phoneDialogVisible = false">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="phoneDialogVisible = false">×</button>
          <div class="modal-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <h3>电话咨询</h3>
          <a :href="`tel:${phone}`" class="phone-number">{{ phone }}</a>
          <p class="phone-hint">点击号码即可拨打</p>
        </div>
      </div>
    </teleport>

    <!-- 微信弹窗 -->
    <teleport to="body">
      <div class="contact-modal" v-if="wechatDialogVisible" @click="wechatDialogVisible = false">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="wechatDialogVisible = false">×</button>
          <div class="modal-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </div>
          <h3>微信咨询</h3>
          <div class="qrcode-box" v-if="qrcodeImage">
            <img :src="qrcodeImage" alt="微信二维码" />
          </div>
          <p class="wechat-number" v-if="wechat">微信号：{{ wechat }}</p>
        </div>
      </div>
    </teleport>
  </footer>
</template>

<script>
import { getUs } from '@/api'

export default {
  name: 'AppFooter',
  data() {
    return {
      year: new Date().getFullYear(),
      phone: '',
      wechat: '',
      qrcodeImage: '',
      phoneDialogVisible: false,
      wechatDialogVisible: false
    }
  },
  mounted() {
    this.loadContact()
  },
  methods: {
    async loadContact() {
      try {
        const res = await getUs()
        if (res?.data) {
          this.phone = res.data.phone || ''
          this.wechat = res.data.wechat || ''
          this.qrcodeImage = res.data.qrcodeImage || ''
        }
      } catch (e) {
        console.error('加载联系方式失败', e)
      }
    },
    showPhoneDialog() {
      if (!this.phone) return
      this.phoneDialogVisible = true
    },
    showWechatDialog() {
      this.wechatDialogVisible = true
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.site-footer {
  background: $color-primary;
  color: rgba(255, 255, 255, 0.7);
  padding-top: 64px;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  gap: 80px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-brand {
  max-width: 360px;

  .brand-name {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 16px;

    .name-text {
      font-size: 24px;
      font-weight: 700;
      color: #fff;
      letter-spacing: 2px;
    }

    .name-sub {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
      letter-spacing: 2px;
    }
  }

  .brand-desc {
    font-size: 14px;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.5);
  }
}

.footer-nav {
  display: flex;
  gap: 64px;
}

.footer-col {
  h4 {
    font-size: 14px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 20px;
  }

  a {
    display: block;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 12px;
    transition: $transition;

    &:hover {
      color: #fff;
    }
  }
}

.footer-bottom {
  padding: 24px 0;
  text-align: center;

  p {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.3);
  }
}

@media (max-width: 768px) {
  .footer-top {
    flex-direction: column;
    gap: 40px;
  }
  .footer-nav {
    gap: 40px;
    flex-wrap: wrap;
  }
}

// 弹窗样式
.contact-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.modal-content {
  background: #fff;
  border-radius: $radius-lg;
  padding: 40px;
  text-align: center;
  max-width: 320px;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  color: #666;
  font-size: 20px;
  cursor: pointer;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #eee;
  }
}

.modal-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, $color-primary 0%, $color-primary-light 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.modal-content h3 {
  font-size: 20px;
  font-weight: 600;
  color: $color-text;
  margin-bottom: 20px;
}

.phone-number {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: $color-primary;
  margin-bottom: 12px;
}

.phone-hint {
  font-size: 14px;
  color: $color-text-muted;
}

.qrcode-box {
  width: 200px;
  height: 200px;
  margin: 0 auto 16px;
  border: 1px solid #f0f0f0;
  border-radius: $radius-md;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.wechat-number {
  font-size: 14px;
  color: $color-text-secondary;
}
</style>
