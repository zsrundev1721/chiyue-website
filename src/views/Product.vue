<template>
  <div class="product-page">
    <div class="page-banner">
      <div class="container">
        <h1 class="page-title">产品中心</h1>
        <p class="page-subtitle">专业德系改装套件 / 配件</p>
      </div>
    </div>

    <div class="product-body container">
      <!-- 侧边分类 -->
      <aside class="category-sidebar">
        <div
          v-for="item in menuList"
          :key="item.id"
          :class="['menu-item', { active: activeType === item.id }]"
          @click="setActive(item.id)"
        >
          {{ item.name }}
        </div>
      </aside>

      <!-- 右侧内容 -->
      <div class="product-content">
        <!-- 搜索 -->
        <div class="search-bar">
          <input
            v-model="searchKeyword"
            type="text"
            placeholder="搜索德系改装套件/配件"
            @input="handleSearch"
          />
        </div>

        <!-- 搜索模式 -->
        <div v-if="searchMode" class="product-grid">
          <div
            v-for="item in productList"
            :key="item.id"
            class="product-card card"
            @click="$router.push(`/product/${item.id}`)"
          >
            <div class="product-img-box">
              <img :src="item.img" :alt="item.name" />
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ item.name }}</h3>
            </div>
          </div>
          <div v-if="!productList.length" class="empty-state">
            <div class="empty-text">暂无搜索结果</div>
            <div class="empty-subtext">换个关键词试试</div>
          </div>
        </div>

        <!-- 分组模式 -->
        <div v-else>
          <!-- 有分类筛选时显示列表 -->
          <div v-if="selectedProductCategory">
            <div class="list-header">
              <button class="back-btn" @click="goBack">← 返回列表</button>
              <span class="current-category">{{ currentCategoryName }}</span>
            </div>
            <div class="product-grid">
              <div
                v-for="item in productList"
                :key="item.id"
                class="product-card card"
                @click="$router.push(`/product/${item.id}`)"
              >
                <div class="product-img-box">
                  <img :src="item.img" :alt="item.name" />
                </div>
                <div class="product-info">
                  <h3 class="product-name">{{ item.name }}</h3>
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
          <!-- 无筛选时显示分组 -->
          <div v-else>
            <div v-for="group in groupedProductList" :key="group.id" class="group-section">
              <div class="group-header">
                <h3 class="group-title">{{ group.name }}</h3>
                <span class="group-more" @click="goMore(group)">查看更多 →</span>
              </div>
              <div class="product-grid">
                <div
                  v-for="item in group.list"
                  :key="item.id"
                  class="product-card card"
                  @click="$router.push(`/product/${item.id}`)"
                >
                  <div class="product-img-box">
                    <img :src="item.img" :alt="item.name" />
                  </div>
                  <div class="product-info">
                    <h3 class="product-name">{{ item.name }}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div v-if="!groupedProductList.length && !selectedProductCategory" class="empty-state">
            <div class="empty-text">暂无产品</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getCategoryList, getProductCategoryList, getProductGroupList, getProductList } from '@/api'

export default {
  name: 'Product',
  data() {
    return {
      menuList: [],
      productCategoryList: [],
      productList: [],
      activeType: '',
      selectedProductCategory: '',
      searchKeyword: '',
      searchMode: false,
      searchTimer: null,
      // 分页
      page: 1,
      pageSize: 12,
      total: 0,
      loading: false
    }
  },
  computed: {
    currentCategoryName() {
      const cat = this.productCategoryList.find(c => String(c.id) === String(this.selectedProductCategory))
      return cat?.name || '产品列表'
    },
    groupedProductList() {
      const map = new Map()
      for (const item of this.productList) {
        const id = item.productCategoryId
        if (!map.has(id)) {
          const cat = this.productCategoryList.find(c => c.id === id)
          map.set(id, { id, name: cat?.name || '未分类', list: [] })
        }
        map.get(id).list.push(item)
      }
      return Array.from(map.values())
    }
  },
  watch: {
    '$route.query.categoryId'(val) {
      if (val) {
        this.activeType = val
        this.searchMode = false
        this.searchKeyword = ''
        this.loadProducts()
      }
    },
    '$route.query.productCategoryId'(val) {
      this.selectedProductCategory = val || ''
      this.loadProducts()
    },
    '$route.query.keyword'(val) {
      if (val) {
        this.searchKeyword = val
        this.handleSearch()
      }
    }
  },
  mounted() {
    this.initPage()
  },
  methods: {
    async initPage() {
      await Promise.all([this.loadProductCategory(), this.loadCategory()])
      const categoryId = this.$route.query.categoryId
      const keyword = this.$route.query.keyword
      const productCategoryId = this.$route.query.productCategoryId
      if (categoryId) {
        this.activeType = categoryId
      }
      this.selectedProductCategory = productCategoryId || ''
      if (keyword) {
        this.searchKeyword = keyword
        this.handleSearch()
      } else {
        await this.loadProducts()
      }
    },
    async loadCategory() {
      const res = await getCategoryList()
      if (res?.data?.length) {
        this.menuList = res.data
        if (!this.activeType) {
          this.activeType = this.menuList[0].id
        }
      }
    },
    async loadProductCategory() {
      const res = await getProductCategoryList()
      this.productCategoryList = (res?.data || []).map(i => ({ id: i.id, name: i.name }))
    },
    async loadProducts() {
      try {
        this.loading = true
        let res
        // 如果有 productCategoryId，使用分页接口
        if (this.selectedProductCategory) {
          res = await getProductList({
            categoryId: this.activeType,
            productCategoryId: this.selectedProductCategory,
            pageNum: this.page,
            pageSize: this.pageSize
          })
          this.total = res?.total || 0
          this.productList = (res?.rows || res?.data || []).map(i => ({
            id: i.id,
            name: i.name,
            img: i.coverImg,
            productCategoryId: i.productCategoryId
          }))
        } else {
          // 否则使用分组接口
          res = await getProductGroupList({ categoryId: this.activeType })
          this.total = 0
          this.productList = (res?.data || []).map(i => ({
            id: i.id,
            name: i.name,
            img: i.coverImg,
            productCategoryId: i.productCategoryId
          }))
        }
      } catch (e) {
        this.productList = []
      } finally {
        this.loading = false
      }
    },
    handleSearch() {
      clearTimeout(this.searchTimer)
      this.searchTimer = setTimeout(() => {
        const keyword = this.searchKeyword?.trim()
        if (!keyword) {
          this.searchMode = false
          this.loadProducts()
          return
        }
        this.searchMode = true
        getProductList({ categoryId: this.activeType, keyword }).then(res => {
          this.productList = (res?.rows || res?.data || []).map(i => ({
            id: i.id,
            name: i.name,
            img: i.coverImg,
            productCategoryId: i.productCategoryId
          }))
        }).catch(() => { this.productList = [] })
      }, 300)
    },
    async setActive(id) {
      if (this.activeType === id) return
      this.activeType = id
      this.searchKeyword = ''
      this.searchMode = false
      await this.loadProducts()
    },
    goMore(group) {
      this.$router.push({
        path: '/product',
        query: { categoryId: this.activeType, productCategoryId: group.id }
      })
    },
    goBack() {
      this.$router.push({
        path: '/product',
        query: { categoryId: this.activeType }
      })
    },
    async changePage(delta) {
      this.page += delta
      await this.loadProducts()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.product-page {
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

.product-body {
  display: flex;
  gap: 32px;
  padding-top: 40px;
  padding-bottom: 80px;
}

.category-sidebar {
  width: 200px;
  flex-shrink: 0;
  position: sticky;
  top: 112px;
  align-self: flex-start;
}

.menu-item {
  padding: 14px 20px;
  font-size: 15px;
  color: $color-text-muted;
  cursor: pointer;
  border-radius: $radius-md;
  transition: $transition;
  margin-bottom: 4px;

  &:hover {
    color: $color-text;
    background: $color-bg;
  }

  &.active {
    color: $color-primary;
    background: $color-white;
    font-weight: 600;
    box-shadow: $shadow-sm;
  }
}

.product-content {
  flex: 1;
  min-width: 0;
}

.search-bar {
  margin-bottom: 32px;

  input {
    width: 100%;
    padding: 14px 24px;
    background: $color-white;
    border-radius: $radius-full;
    font-size: 15px;
    color: $color-text;
    box-shadow: $shadow-sm;

    &::placeholder {
      color: $color-text-muted;
    }

    &:focus {
      box-shadow: 0 0 0 2px rgba(33, 37, 41, 0.1);
    }
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.group-section {
  margin-bottom: 48px;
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

.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.group-title {
  font-size: 20px;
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

.product-card {
  .product-img-box {
    height: 200px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
  }

  &:hover .product-img-box img {
    transform: scale(1.05);
  }

  .product-info {
    padding: 16px;
  }

  .product-name {
    font-size: 15px;
    font-weight: 500;
    color: $color-text-secondary;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

@media (max-width: 1024px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .category-sidebar { display: none; }
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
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
</style>
