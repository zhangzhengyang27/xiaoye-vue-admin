import type { FormInstance } from 'ant-design-vue/lib/form/Form'
import type { RuleObject, Rule as ValidationRule } from 'ant-design-vue/lib/form/interface'

import { ref, computed, unref, type Ref } from 'vue'

type RuleMap = Record<string, ValidationRule | ValidationRule[]>

/** 登录相关视图的状态枚举常量 */
export const LoginStateEnum = {
  LOGIN: 0,
  REGISTER: 1,
  RESET_PASSWORD: 2,
  MOBILE: 3,
  QR_CODE: 4,
} as const

export type LoginStateEnum = (typeof LoginStateEnum)[keyof typeof LoginStateEnum]

/** 当前登录表单所处的状态 */
const currentState = ref<LoginStateEnum>(LoginStateEnum.LOGIN)

/** 登录状态切换逻辑 */
export function useLoginState() {
  /** 更新状态枚举 */
  function setLoginState(state: LoginStateEnum) {
    currentState.value = state
  }

  /** 便于模板直接消费的只读状态 */
  const getLoginState = computed(() => currentState.value)

  /** 从注册/找回等页面返回登录 */
  function handleBackLogin() {
    setLoginState(LoginStateEnum.LOGIN)
  }

  return { setLoginState, getLoginState, handleBackLogin }
}

/**
 * 统一封装表单校验，避免组件重复编写逻辑
 */
export function useFormValid<T extends object = Recordable>(formRef: Ref<FormInstance | null>) {
  /** 暴露 ant-design-vue 的 validate 方法，如果表单尚未挂载，则返回 resolved Promise 避免调用方出错 */
  const validate = computed(() => {
    const form = unref(formRef)
    return form?.validate ?? (() => Promise.resolve())
  })

  /** 包装一层 async/await，保持调用端拿到的是泛型 T */
  async function validForm() {
    const form = unref(formRef)
    if (!form) return
    const data = await form.validate()
    return data as T
  }

  return { validate, validForm }
}

/** 根据当前视图状态动态生成校验规则 */
export function useFormRules(formData?: Recordable) {
  const getAccountFormRule = computed(() => createRequiredRule('请输入账号'))
  const getPasswordFormRule = computed(() => createRequiredRule('请输入密码'))
  const getSmsFormRule = computed(() => createRequiredRule('请输入验证码'))
  const getMobileFormRule = computed(() => createRequiredRule('请输入手机号'))

  /** 确认用户已勾选协议 */
  const validatePolicy = async (_: RuleObject, value: boolean) => {
    return !value ? Promise.reject('请同意用户协议') : Promise.resolve()
  }

  /** 校验确认密码与第一次输入一致 */
  const validateConfirmPassword = () => {
    return async (_: RuleObject, value: string) => {
      if (!value) {
        return Promise.reject('请输入确认密码')
      }
      if (value !== formData?.password) {
        return Promise.reject('两次密码不一致')
      }
      return Promise.resolve()
    }
  }

  /** 共用的短信 + 手机规则，减少重复对象创建 */
  const mobileRule = computed(() => ({
    sms: unref(getSmsFormRule),
    mobile: unref(getMobileFormRule),
  }))

  /** 根据不同登录态返回对应的校验规则集合 */
  const getFormRules = computed<RuleMap>(() => {
    const accountFormRule = unref(getAccountFormRule)
    const passwordFormRule = unref(getPasswordFormRule)
    const baseMobileRule = unref(mobileRule)

    const rules: RuleMap = {}

    switch (unref(currentState)) {
      case LoginStateEnum.REGISTER:
        Object.assign(rules, {
          account: accountFormRule,
          password: passwordFormRule,
          confirmPassword: [{ validator: validateConfirmPassword(), trigger: 'change' }],
          policy: [{ validator: validatePolicy, trigger: 'change' }],
          ...baseMobileRule,
        })
        break

      case LoginStateEnum.RESET_PASSWORD:
        Object.assign(rules, {
          account: accountFormRule,
          ...baseMobileRule,
        })
        break

      case LoginStateEnum.MOBILE:
        Object.assign(rules, baseMobileRule)
        break

      default:
        Object.assign(rules, {
          account: accountFormRule,
          password: passwordFormRule,
        })
        break
    }

    return rules
  })

  return { getFormRules }
}

/** 创建必填规则的工具函数 */
function createRequiredRule(message: string): ValidationRule[] {
  return [
    {
      required: true,
      message,
      trigger: 'change',
    },
  ]
}
