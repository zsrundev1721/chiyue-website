<template>
  <div class="case-detail-page">
    <div class="detail-container container">
      <!-- 封面 -->
      <div class="cover-section">
        <img :src="caseDetail.cover" :alt="caseDetail.name" @click="previewImage(caseDetail.cover)" />
      </div>

      <div class="detail-body">
        <!-- 左侧内容 -->
        <div class="detail-main">
          <h1 class="case-title">{{ caseDetail.name }}</h1>
          <div class="case-meta">
            <span class="tag" v-if="caseDetail.tag">{{ caseDetail.tag }}</span>
            <span class="case-model" v-if="caseDetail.model">车型：{{ caseDetail.model }}</span>
          </div>
          <p class="case-desc" v-if="caseDetail.desc">{{ caseDetail.desc }}</p>

          <!-- 视频 -->
          <div class="video-section" v-if="caseDetail.video">
            <video :src="caseDetail.video" controls autoplay muted loop playsinline></video>
          </div>

          <!-- 图集 -->
          <div class="gallery-section" v-if="caseDetail.images && caseDetail.images.length">
            <h2 class="section-title">改装图集</h2>
            <div class="gallery-grid">
              <img
                v-for="(img, index) in caseDetail.images"
                :key="index"
                :src="img"
                alt="改装图片"
                @click="previewImage(img)"
              />
            </div>
          </div>
        </div>

        <!-- 右侧咨询 -->
        <aside class="detail-sidebar">
          <div class="consult-card">
            <h3>咨询此案例</h3>
            <p>获取同款改装方案报价</p>
            <router-link to="/contact" class="btn-primary">立即咨询</router-link>
          </div>
        </aside>
      </div>
    </div>

    <ImagePreview ref="imagePreview" />
  </div>
</template>

<script>
import { getCaseDetail } from '@/api'
import ImagePreview from '@/components/ImagePreview.vue'

export default {
  name: 'CaseDetail',
  components: {
    ImagePreview
  },
  data() {
    return {
      caseDetail: {
        name: '',
        tag: '',
        model: '',
        desc: '',
        cover: '',
        images: [],
        video: ''
      }
    }
  },
  mounted() {
    const id = this.$route.params.id
    if (id) this.fetchDetail(id)
  },
  methods: {
    async fetchDetail(id) {
      const res = await getCaseDetail(id)
      const data = res.data || {}
      let imgs = []
      try {
        imgs = data.images ? JSON.parse(data.images) : []
      } catch {
        imgs = data.images ? data.images.split(',') : []
      }
      this.caseDetail = { ...data, images: imgs, video: data.video || '' }
      document.title = `${this.caseDetail.name} - 驰悦`
    },
    previewImage(src, index = 0) {
      if (Array.isArray(src)) {
        this.$refs.imagePreview.show(src, index)
      } else {
        this.$refs.imagePreview.show([src], 0)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.case-detail-page {
  padding-top: 72px;
  background: $color-bg;
}

.detail-container {
  padding-top: 0;
}

.cover-section {
  max-width: 100%;

  img {
    width: 100%;
    max-height: 600px;
    object-fit: cover;
    cursor: zoom-in;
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

.case-title {
  font-size: 32px;
  font-weight: 700;
  color: $color-text;
  line-height: 1.4;
  margin-bottom: 16px;
}

.case-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;

  .case-model {
    font-size: 14px;
    color: $color-text-muted;
  }
}

.case-desc {
  font-size: 15px;
  color: $color-text-secondary;
  line-height: 1.9;
  margin-bottom: 32px;
}

.video-section {
  margin-bottom: 32px;
  border-radius: $radius-lg;
  overflow: hidden;

  video {
    width: 100%;
    max-height: 500px;
    object-fit: cover;
    background: #000;
  }
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  color: $color-text;
  margin-bottom: 24px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  img {
    width: 100%;
    border-radius: $radius-md;
    cursor: zoom-in;
    transition: $transition;

    &:hover {
      transform: scale(1.02);
    }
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
  .gallery-grid { grid-template-columns: 1fr; }
}
</style>
