<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6">Ant Design Vue 组件示例</h1>

    <!-- 按钮组件 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">按钮组件</h2>
      <div class="space-x-2 mb-4">
        <a-button type="primary">Primary Button</a-button>
        <a-button>Default Button</a-button>
        <a-button type="dashed">Dashed Button</a-button>
        <a-button type="text">Text Button</a-button>
        <a-button type="link">Link Button</a-button>
      </div>
      <div class="space-x-2">
        <a-button type="primary" danger>Primary Danger</a-button>
        <a-button danger>Danger Default</a-button>
        <a-button type="primary" ghost>Ghost Button</a-button>
        <a-button loading>Loading</a-button>
        <a-button disabled>Disabled</a-button>
      </div>
    </section>

    <!-- 标签页 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">标签页</h2>
      <a-tabs v-model:active-key="activeTab">
        <a-tab-pane key="1" tab="Tab 1">
          <p>Content of Tab Pane 1</p>
        </a-tab-pane>
        <a-tab-pane key="2" tab="Tab 2">
          <p>Content of Tab Pane 2</p>
        </a-tab-pane>
        <a-tab-pane key="3" tab="Tab 3">
          <p>Content of Tab Pane 3</p>
        </a-tab-pane>
      </a-tabs>
    </section>

    <!-- 表单组件 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">表单组件</h2>
      <a-form
        :model="formState"
        name="basic"
        :label-col="{ span: 8 }"
        :wrapper-col="{ span: 16 }"
        autocomplete="off"
        @finish="onFinish"
        @finish-failed="onFinishFailed"
      >
        <a-form-item
          label="Username"
          name="username"
          :rules="[{ required: true, message: 'Please input your username!' }]"
        >
          <a-input v-model:value="formState.username" />
        </a-form-item>

        <a-form-item
          label="Password"
          name="password"
          :rules="[{ required: true, message: 'Please input your password!' }]"
        >
          <a-input-password v-model:value="formState.password" />
        </a-form-item>

        <a-form-item name="remember" :wrapper-col="{ offset: 8, span: 16 }">
          <a-checkbox v-model:checked="formState.remember">Remember me</a-checkbox>
        </a-form-item>

        <a-form-item :wrapper-col="{ offset: 8, span: 16 }">
          <a-button type="primary" html-type="submit">Submit</a-button>
        </a-form-item>
      </a-form>
    </section>

    <!-- 表格组件 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">表格组件</h2>
      <a-table
        :columns="columns"
        :data-source="dataSource"
        :row-key="(record: TableRecord) => record.id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-button type="link" @click="handleEdit(record)">Edit</a-button>
            <a-popconfirm title="Are you sure delete this item?" @confirm="handleDelete(record.id)">
              <a-button type="link" danger>Delete</a-button>
            </a-popconfirm>
          </template>
        </template>
      </a-table>
    </section>

    <!-- 弹窗组件 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">弹窗组件</h2>
      <a-space>
        <a-button type="primary" @click="showModal">Open Modal</a-button>
        <a-button @click="showDrawer">Open Drawer</a-button>
        <a-button @click="notification">Open Notification</a-button>
        <a-button @click="showMessage">Show Message</a-button>
      </a-space>

      <a-modal v-model:open="modalVisible" title="Basic Modal" @ok="handleModalOk">
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </a-modal>

      <a-drawer
        v-model:open="drawerVisible"
        title="Basic Drawer"
        placement="right"
        @close="handleDrawerClose"
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </a-drawer>
    </section>

    <!-- 标签和徽章 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">标签和徽章</h2>
      <div class="space-x-2 mb-4">
        <a-tag>Tag 1</a-tag>
        <a-tag color="red">Red</a-tag>
        <a-tag color="green">Green</a-tag>
        <a-tag color="blue">Blue</a-tag>
        <a-tag color="purple">Purple</a-tag>
        <a-tag color="cyan">Cyan</a-tag>
      </div>
      <div class="space-x-2">
        <a-badge count="5">
          <a-avatar shape="square" size="large" />
        </a-badge>
        <a-badge count="0" show-zero>
          <a-avatar shape="square" size="large" />
        </a-badge>
        <a-badge dot>
          <a-avatar shape="square" size="large" />
        </a-badge>
        <a-badge :count="99">
          <a-avatar shape="square" size="large" />
        </a-badge>
        <a-badge :count="1000" :overflow-count="999">
          <a-avatar shape="square" size="large" />
        </a-badge>
      </div>
    </section>

    <!-- 进度条 -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-4">进度条</h2>
      <div class="space-y-2">
        <div>
          <a-progress :percent="30" />
        </div>
        <div>
          <a-progress :percent="50" status="active" />
        </div>
        <div>
          <a-progress :percent="70" status="exception" />
        </div>
        <div>
          <a-progress :percent="100" />
        </div>
        <div>
          <a-progress type="circle" :percent="75" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { message } from 'ant-design-vue'

// 标签页状态
const activeTab = ref('1')

// 表单状态
interface FormState {
  username: string
  password: string
  remember: boolean
}

const formState = reactive<FormState>({
  username: '',
  password: '',
  remember: true,
})

const onFinish = (values: Record<string, string>) => {
  console.log('Success:', values)
  message.success('Submit success!')
}

const onFinishFailed = (errorInfo: Record<string, string[]>) => {
  console.log('Failed:', errorInfo)
  message.error('Submit failed!')
}

// 表格数据
interface TableRecord {
  id: number
  name: string
  age: number
  address: string
}

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Action',
    key: 'action',
  },
]

const dataSource = ref<TableRecord[]>([
  {
    id: 1,
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    id: 2,
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    id: 3,
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
])

const handleEdit = (record: TableRecord) => {
  message.info(`Editing ${record.name}`)
}

const handleDelete = (id: number) => {
  dataSource.value = dataSource.value.filter((item) => item.id !== id)
  message.success('Deleted successfully!')
}

// 弹窗状态
const modalVisible = ref(false)
const drawerVisible = ref(false)

const showModal = () => {
  modalVisible.value = true
}

const handleModalOk = () => {
  modalVisible.value = false
  message.success('Modal closed!')
}

const showDrawer = () => {
  drawerVisible.value = true
}

const handleDrawerClose = () => {
  message.info('Drawer closed')
}

const notification = () => {
  message.info('This is a notification message!')
}

const showMessage = () => {
  message.success('This is a success message!')
}
</script>
