<template>
  <div class="relative w-full h-full">
    <div class="flex items-center absolute right-4 top-4">模式切换</div>

    <div class="container relative h-full py-2 mx-auto sm:px-10">
      <div class="flex h-full">
        <div class="min-h-full pl-4 mr-4 xl-flex xl:flex-col xl:w-6/12">
          <AppLogo />
          <div class="my-auto">
            <img src="@/assets/svg/login-box-bg.svg" alt="xiaoye" class="w-1/2 -mt-16" />
            <div class="mt-10 font-medium text-white">
              <span class="inline-block mt-4 text-3xl">小叶的中后台管理系统</span>
            </div>
            <div class="mt-5 font-normal text-white dark:text-gray-500">
              <span>欢迎使用</span>
            </div>
          </div>
        </div>

        <div class="flex w-full h-full py-5 xl:h-auto xl:py-0 xl:my-0 xl:w-6/12">
          <div
            class="relative w-full px-5 py-8 mx-auto my-auto rounded-md shadow-md xl:ml-16 xl:bg-transparent sm:px-8 xl:p-4 xl:shadow-none sm:w-3/4 lg:w-2/4 xl:w-auto"
          >
            登录表格
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import AppLogo from '@/components/base/AppLogo.vue'
  import LoginForm from './loginForm.vue'
</script>

<style scoped></style>
