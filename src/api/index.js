import request from '@/utils/request'

// ========== 首页 ==========
export function getHomeConfig() {
  return request.get('/app/home/config')
}

export function getBannerList() {
  return request.get('/app/banner/list')
}

export function getCategoryList(params) {
  return request.get('/app/car/category/list', { params })
}

export function getHotCaseList() {
  return request.get('/app/case/index-home')
}

export function searchHome(params) {
  return request.get('/app/search/home', { params })
}

// ========== 产品 ==========
export function getProductCategoryList() {
  return request.get('/app/product/category/list')
}

export function getProductGroupList(params) {
  return request.get('/app/product/group-list', { params })
}

export function getProductList(params) {
  return request.get('/app/product/list', { params })
}

export function getProductDetail(id) {
  return request.get(`/app/product/detail/${id}`)
}

// ========== 案例 ==========
export function getIndexCaseGroup() {
  return request.get('/app/case/index-group')
}

export function getCaseList(params) {
  return request.get('/app/case/list', { params })
}

export function getCaseDetail(id) {
  return request.get(`/app/case/${id}`)
}

// ========== 关于我们 ==========
export function getUs() {
  return request.get('/app/us')
}
