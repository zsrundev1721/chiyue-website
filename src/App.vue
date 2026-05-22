<template>
  <div id="app-root">
    <AppHeader />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
    <FloatBtn />
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import FloatBtn from '@/components/FloatBtn.vue'

export default {
  name: 'App',
  components: { AppHeader, AppFooter, FloatBtn }
}
</script>

<style lang="scss">
@use '@/styles/global.scss' as *;

.main-content {
  min-height: calc(100vh - 72px);
}
</style>
