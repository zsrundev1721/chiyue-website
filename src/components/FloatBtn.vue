<template>
  <div class="float-btn" @click="$router.push('/contact')">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
    <span>咨询</span>
  </div>
</template>

<script>
export default {
  name: 'FloatBtn'
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.float-btn {
  position: fixed;
  right: 32px;
  bottom: 48px;
  width: 56px;
  height: 56px;
  background: $gradient-btn;
  color: #fff;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  z-index: 999;
  box-shadow: $shadow-btn;
  cursor: pointer;
  transition: $transition;

  span {
    font-size: 11px;
    font-weight: 500;
  }

  &:hover {
    transform: scale(1.08);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
  }
}
</style>
