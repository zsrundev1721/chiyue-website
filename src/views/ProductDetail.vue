<template>
  <div class="detail-page">
    <!-- 顶部轮播 -->
    <div class="swiper-section">
      <div class="swiper-main">
        <img :src="bannerImgs[currentImg]" :alt="product.name" @click="previewImage(bannerImgs, currentImg)" />
      </div>
      <div class="swiper-thumbs" v-if="bannerImgs.length > 1">
        <div
          v-for="(img, index) in bannerImgs"
          :key="index"
          :class="['thumb', { active: currentImg === index }]"
          @click="currentImg = index"
        >
          <img :src="img" />
        </div>
      </div>
    </div>

    <div class="detail-body container">
      <div class="detail-main">
        <!-- 产品信息 -->
        <div class="info-section">
          <h1 class="product-title">{{ product.name }}</h1>
          <p class="product-subtitle">{{ product.subtitle }}</p>
        </div>

        <!-- 产品参数 -->
        <div class="params-section" v-if="product.params && product.params.length">
          <h2 class="section-title">产品参数</h2>
          <div class="params-list">
            <div class="param-item" v-for="(item, index) in product.params" :key="index">
              <span class="param-key">{{ item.key }}</span>
              <span class="param-value">{{ item.value }}</span>
            </div>
          </div>
        </div>

        <!-- 产品详情 -->
        <div class="detail-section">
          <h2 class="section-title">产品详情</h2>
          <p class="detail-desc" v-if="product.description">{{ product.description }}</p>
          <div class="detail-images">
            <img
              v-for="(img, index) in product.detailImgs"
              :key="index"
              :src="img"
              alt="产品详情"
              @click="previewImage(product.detailImgs, index)"
            />
          </div>
        </div>
      </div>

      <!-- 侧边咨询 -->
      <aside class="detail-sidebar">
        <div class="consult-card">
          <h3>咨询此产品</h3>
          <p>专业顾问一对一为您解答</p>
          <router-link to="/contact" class="btn-primary">立即咨询</router-link>
        </div>
      </aside>
    </div>

    <ImagePreview ref="imagePreview" />
  </div>
</template>

<script>
import { getProductDetail } from '@/api'
import ImagePreview from '@/components/ImagePreview.vue'

export default {
  name: 'ProductDetail',
  components: {
    ImagePreview
  },
  data() {
    return {
      product: {
        name: '',
        subtitle: '',
        description: '',
        coverImg: '',
        bannerImgs: [],
        detailImgs: [],
        params: []
      },
      currentImg: 0
    }
  },
  computed: {
    bannerImgs() {
      return this.product.bannerImgs?.length ? this.product.bannerImgs : [this.product.coverImg]
    }
  },
  mounted() {
    const id = this.$route.params.id
    if (id) this.fetchProduct(id)
  },
  methods: {
    async fetchProduct(id) {
      const res = await getProductDetail(id)
      if (res?.data) {
        this.product = {
          ...res.data,
          bannerImgs: res.data.bannerImgs ? res.data.bannerImgs.split(',') : [],
          detailImgs: res.data.detailImgs ? res.data.detailImgs.split(',') : [],
          params: res.data.paramsJson ? JSON.parse(res.data.paramsJson) : []
        }
        document.title = `${this.product.name} - 驰悦`
      }
    },
    previewImage(images, index) {
      this.$refs.imagePreview.show(images, index)
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.detail-page {
  padding-top: 72px;
  background: $color-bg;
}

.swiper-section {
  max-width: 900px;
  margin: 0 auto;
  background: #f3f4f6;
}

.swiper-main {
  height: 500px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    cursor: zoom-in;
  }
}

.swiper-thumbs {
  display: flex;
  gap: 8px;
  padding: 12px;
  overflow-x: auto;
}

.thumb {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: $radius-sm;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  opacity: 0.6;
  transition: $transition;

  &.active, &:hover {
    opacity: 1;
    border-color: $color-primary;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.detail-body {
  display: flex;
  gap: 40px;
  padding-top: 40px;
  padding-bottom: 80px;
}

.detail-main {
  flex: 1;
  min-width: 0;
}

.info-section {
  background: $color-white;
  border-radius: $radius-lg;
  padding: 36px;
  margin-bottom: 24px;
  box-shadow: $shadow-sm;

  .product-title {
    font-size: 28px;
    font-weight: 700;
    color: $color-text;
    line-height: 1.4;
    margin-bottom: 12px;
  }

  .product-subtitle {
    font-size: 15px;
    color: $color-text-muted;
    line-height: 1.6;
  }
}

.params-section,
.detail-section {
  background: $color-white;
  border-radius: $radius-lg;
  padding: 36px;
  margin-bottom: 24px;
  box-shadow: $shadow-sm;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  color: $color-text;
  margin-bottom: 24px;
}

.params-list {
  .param-item {
    display: flex;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid $color-border;
    font-size: 14px;

    &:last-child { border-bottom: none; }

    .param-key { color: $color-text-muted; }
    .param-value { color: $color-text; font-weight: 500; }
  }
}

.detail-desc {
  font-size: 15px;
  color: $color-text-secondary;
  line-height: 1.9;
  margin-bottom: 24px;
}

.detail-images {
  img {
    width: 100%;
    margin-bottom: 16px;
    border-radius: $radius-sm;
    cursor: zoom-in;
  }
}

.detail-sidebar {
  width: 280px;
  flex-shrink: 0;
  position: sticky;
  top: 112px;
  align-self: flex-start;
}

.consult-card {
  background: $color-white;
  border-radius: $radius-lg;
  padding: 32px;
  text-align: center;
  box-shadow: $shadow-sm;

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

@media (max-width: 768px) {
  .detail-body { flex-direction: column; }
  .detail-sidebar { width: 100%; position: static; }
  .swiper-main { height: 300px; }
}
</style>
