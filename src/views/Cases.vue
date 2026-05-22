<template>
  <div class="cases-page">
    <div class="page-banner">
      <div class="container">
        <h1 class="page-title">整车案例</h1>
        <p class="page-subtitle">德系改装实拍，效果一目了然</p>
      </div>
    </div>

    <div class="cases-body container">
      <!-- 分类筛选视图 -->
      <div v-if="selectedCategory">
        <div class="list-header">
          <button class="back-btn" @click="goBack">← 返回列表</button>
          <span class="current-category">{{ currentCategoryName }}</span>
        </div>
        <div class="masonry-grid">
          <div
            v-for="item in caseList"
            :key="item.id"
            class="case-card card"
            @click="$router.push(`/cases/${item.id}`)"
          >
            <div class="case-img-box">
              <img :src="item.cover" :alt="item.name" />
              <span class="tag case-tag" v-if="item.tag">{{ item.tag }}</span>
            </div>
            <div class="case-info">
              <h3 class="case-name">{{ item.name }}</h3>
              <p class="case-category">{{ item.categoryName }}</p>
            </div>
          </div>
        </div>
        <!-- 分页 -->
        <div v-if="total > pageSize" class="pagination">
          <button :disabled="page <= 1" @click="changePage(-1)">上一页</button>
          <span>{{ page }} / {{ Math.ceil(total / pageSize) }}</span>
          <button :disabled="page >= Math.ceil(total / pageSize)" @click="changePage(1)">下一页</button>
        </div>
      </div>

      <!-- 分组视图 -->
      <template v-else>
        <div v-for="group in groupList" :key="group.categoryId" class="case-group">
          <div class="group-header">
            <h2 class="group-title">{{ group.name }}</h2>
            <span class="group-more" @click="goMore(group)">查看更多 →</span>
          </div>
          <div class="masonry-grid">
            <div
              v-for="item in group.list"
              :key="item.id"
              class="case-card card"
              @click="$router.push(`/cases/${item.id}`)"
            >
              <div class="case-img-box">
                <img :src="item.cover" :alt="item.name" />
                <span class="tag case-tag" v-if="item.tag">{{ item.tag }}</span>
              </div>
              <div class="case-info">
                <h3 class="case-name">{{ item.name }}</h3>
                <p class="case-category">{{ group.name }}</p>
              </div>
            </div>
          </div>
        </div>
      </template>

      <div v-if="!groupList.length && !selectedCategory" class="empty-state">
        <div class="empty-text">暂无案例</div>
      </div>
    </div>
  </div>
</template>

<script>
import { getIndexCaseGroup, getCaseList } from '@/api'

export default {
  name: 'Cases',
  data() {
    return {
      groupList: [],
      caseList: [],
      selectedCategory: '',
      // 分页
      page: 1,
      pageSize: 9,
      total: 0,
      loading: false
    }
  },
  computed: {
    currentCategoryName() {
      const group = this.groupList.find(g => String(g.categoryId) === String(this.selectedCategory))
      return group?.name || '案例列表'
    }
  },
  watch: {
    '$route.query.categoryId'(val) {
      this.selectedCategory = val || ''
      this.page = 1
      this.loadCases()
    }
  },
  mounted() {
    this.selectedCategory = this.$route.query.categoryId || ''
    this.loadCases()
  },
  methods: {
    async loadCases() {
      this.loading = true
      try {
        // 如果有分类筛选，使用分页接口
        if (this.selectedCategory) {
          const res = await getCaseList({
            categoryId: this.selectedCategory,
            pageNum: this.page,
            pageSize: this.pageSize
          })
          this.total = res?.total || 0
          this.caseList = (res?.rows || res?.data || []).map(i => ({
            id: i.id,
            name: i.name,
            cover: i.cover,
            tag: i.tag,
            categoryName: i.categoryName
          }))
        } else {
          // 使用分组接口
          const res = await getIndexCaseGroup()
          const list = res?.data || []
          const groupMap = {}
          list.forEach(item => {
            const name = item.categoryName
            if (!groupMap[name]) {
              groupMap[name] = { name, categoryId: item.categoryId, list: [] }
            }
            groupMap[name].list.push(item)
          })
          this.groupList = Object.values(groupMap)
        }
      } finally {
        this.loading = false
      }
    },
    goMore(group) {
      this.$router.push({ path: '/cases', query: { categoryId: group.categoryId } })
    },
    goBack() {
      this.$router.push({ path: '/cases' })
    },
    async changePage(delta) {
      this.page += delta
      await this.loadCases()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.cases-page {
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

.cases-body {
  padding-top: 48px;
  padding-bottom: 80px;
}

.list-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;

  .back-btn {
    padding: 8px 16px;
    background: $color-white;
    border: 1px solid #ddd;
    border-radius: $radius-md;
    font-size: 14px;
    color: $color-text;
    cursor: pointer;
    transition: $transition;

    &:hover {
      background: $color-primary;
      color: #fff;
      border-color: $color-primary;
    }
  }

  .current-category {
    font-size: 18px;
    font-weight: 600;
    color: $color-text;
  }
}

.case-group {
  margin-bottom: 64px;
}

.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}

.group-title {
  font-size: 24px;
  font-weight: 700;
  color: $color-text;
}

.group-more {
  font-size: 14px;
  color: $color-text-muted;
  cursor: pointer;
  transition: $transition;

  &:hover { color: $color-primary; }
}

.masonry-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.case-card {
  .case-img-box {
    position: relative;
    padding-top: 75%;
    overflow: hidden;

    img {
      position: absolute;
      top: 0;
      left: 0;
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
    margin-bottom: 4px;
  }

  .case-category {
    font-size: 13px;
    color: $color-text-muted;
  }
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 40px;

  button {
    padding: 10px 24px;
    background: $color-white;
    border: 1px solid #ddd;
    border-radius: $radius-md;
    cursor: pointer;
    transition: $transition;

    &:hover:not(:disabled) {
      background: $color-primary;
      color: #fff;
      border-color: $color-primary;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  span {
    font-size: 14px;
    color: $color-text-secondary;
  }
}

@media (max-width: 1024px) {
  .masonry-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .masonry-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}
</style>
