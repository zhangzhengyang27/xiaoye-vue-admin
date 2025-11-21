<template>
  <Form
    class="p-4"
    :model="formData"
    :rules="getFormRules"
    ref="formRef"
    v-show="getShow"
    @keypress.enter="handleLogin"
  >
    <FormItem name="account" class="">
      <Input
        size="large"
        v-model:value="formData.account"
        placeholder="请输入用户名"
        class="fix-auto-fill"
      />
    </FormItem>
    <FormItem name="password" class="">
      <InputPassword
        size="large"
        visibility-toggle
        v-model:value="formData.password"
        placeholder="请输入密码"
      />
    </FormItem>

    <Row class="">
      <Col :span="12">
        <FormItem>
          <!-- No logic, you need to deal with it yourself -->
          <Checkbox v-model:checked="rememberMe" size="small">记住我</Checkbox>
        </FormItem>
      </Col>
      <Col :span="12">
        <FormItem :style="{ 'text-align': 'right' }">
          <!-- No logic, you need to deal with it yourself -->
          <Button type="link" size="small" @click="setLoginState(LoginStateEnum.RESET_PASSWORD)">
            忘记密码
          </Button>
        </FormItem>
      </Col>
    </Row>

    <FormItem class="">
      <Button type="primary" size="large" block @click="handleLogin" :loading="loading">
        登录
      </Button>
      <Button size="large" class="mt-4" block @click="handleRegister">注册</Button>
    </FormItem>
    <Row class="" :gutter="[16, 16]">
      <Col :md="8" :xs="24">
        <Button block @click="setLoginState(LoginStateEnum.MOBILE)">手机号登录</Button>
      </Col>
      <Col :md="8" :xs="24">
        <Button block @click="setLoginState(LoginStateEnum.QR_CODE)">二维码登录</Button>
      </Col>
      <Col :md="8" :xs="24">
        <Button block @click="setLoginState(LoginStateEnum.REGISTER)">注册</Button>
      </Col>
    </Row>

    <Divider class="">其他登录方式</Divider>

    <div class="flex justify-evenly" :class="`${prefixCls}-sign-in-way`">
      <GithubFilled />
      <WechatFilled />
      <AlipayCircleFilled />
      <GoogleCircleFilled />
      <TwitterCircleFilled />
    </div>
  </Form>
</template>
<script lang="ts" setup>
  import { reactive, ref, unref, computed } from 'vue'
  import { Checkbox, Form, Input, Row, Col, Button, Divider } from 'ant-design-vue'
  import {
    GithubFilled,
    WechatFilled,
    AlipayCircleFilled,
    GoogleCircleFilled,
    TwitterCircleFilled,
  } from '@ant-design/icons-vue'

  import { LoginStateEnum, useLoginState, useFormRules, useFormValid } from './useLogin'
  //import { onKeyStroke } from '@vueuse/core';

  // 表单的组件引用
  const FormItem = Form.Item
  const InputPassword = Input.Password

  const { setLoginState, getLoginState } = useLoginState()
  const { getFormRules } = useFormRules()

  const formRef = ref()
  const loading = ref(false)
  const rememberMe = ref(false)

  const formData = reactive({
    account: 'xiaoye',
    password: '123456',
  })

  const { validForm } = useFormValid(formRef)

  //onKeyStroke('Enter', handleLogin);

  const getShow = computed(() => unref(getLoginState) === LoginStateEnum.LOGIN)

  async function handleLogin() {
    const data = await validForm()
    if (!data) return

    // todo 登录
  }

  function handleRegister() {
    console.log('注册')
  }
</script>
