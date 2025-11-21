<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const username = ref('')
const password = ref('')
const loading = ref(false)
const showPassword = ref(false)

const handleLogin = async () => {
  if (!username.value || !password.value) {
    alert('请输入用户名和密码')
    return
  }

  loading.value = true

  // 模拟登录请求
  setTimeout(() => {
    loading.value = false
    // 登录成功后跳转
    router.push('/')
  }, 1000)
}

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center px-4 py-12 relative overflow-hidden"
  >
    <!-- 背景装饰 -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-green-200/30 to-emerald-200/30 rounded-full blur-3xl"
      ></div>
    </div>

    <div class="w-full max-w-md relative z-10">
      <!-- Logo 区域 -->
      <div class="text-center mb-10">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg mb-4"
        >
          <i class="ri-shield-keyhole-line text-white text-3xl"></i>
        </div>
        <h1
          class="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3"
        >
          后台管理系统
        </h1>
        <p class="text-gray-500 text-base">欢迎回来，请登录您的账户</p>
      </div>

      <!-- 登录表单卡片 -->
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-white/20">
        <form class="space-y-6" @submit.prevent="handleLogin">
          <!-- 用户名输入框 -->
          <div>
            <label for="username" class="block text-sm font-semibold text-gray-700 mb-2">
              用户名
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i class="ri-user-line h-5 w-5 text-gray-400"></i>
              </div>
              <input
                id="username"
                v-model="username"
                type="text"
                placeholder="请输入用户名"
                class="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all duration-200 text-gray-800 placeholder:text-gray-400"
                required
              />
            </div>
          </div>

          <!-- 密码输入框 -->
          <div>
            <label for="password" class="block text-sm font-semibold text-gray-700 mb-2">
              密码
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i class="ri-lock-line h-5 w-5 text-gray-400"></i>
              </div>
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请输入密码"
                class="w-full pl-12 pr-12 py-3.5 border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all duration-200 text-gray-800 placeholder:text-gray-400"
                required
              />
              <button
                type="button"
                class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                @click="togglePasswordVisibility"
              >
                <i v-if="showPassword" class="ri-eye-line h-5 w-5"></i>
                <i v-else class="ri-eye-off-line h-5 w-5"></i>
              </button>
            </div>
          </div>

          <!-- 记住密码和忘记密码 -->
          <div class="flex items-center justify-between">
            <label class="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                class="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-500 focus:ring-2 cursor-pointer"
              />
              <span class="ml-2 text-sm text-gray-600 group-hover:text-gray-800 transition-colors"
                >记住密码</span
              >
            </label>
            <a
              href="#"
              class="text-sm text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              忘记密码？
            </a>
          </div>

          <!-- 登录按钮 -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <span v-if="!loading" class="flex items-center justify-center">
              <i class="ri-login-box-line w-5 h-5 mr-2"></i>
              登录
            </span>
            <span v-else class="flex items-center justify-center">
              <i class="ri-loader-4-line animate-spin -ml-1 mr-3 h-5 w-5 text-white"></i>
              登录中...
            </span>
          </button>
        </form>
      </div>

      <!-- 底部提示 -->
      <p class="text-center text-sm text-gray-500 mt-8">
        还没有账户？
        <a
          href="#"
          class="text-green-600 hover:text-green-700 font-semibold transition-colors ml-1"
        >
          立即注册
        </a>
      </p>
    </div>
  </div>
</template>
