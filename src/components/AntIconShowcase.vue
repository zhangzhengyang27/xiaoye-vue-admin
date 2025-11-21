<script setup lang="ts">
import { ref, computed } from 'vue'
import AntIcon from './AntIcon.vue'

const searchQuery = ref('')
const selectedCategory = ref<string | null>(null)

// Ant Design 图标分类
const iconCategories = {
  方向性图标: [
    'StepBackwardOutlined',
    'StepForwardOutlined',
    'FastBackwardOutlined',
    'FastForwardOutlined',
    'ShrinkOutlined',
    'ArrowsAltOutlined',
    'DownOutlined',
    'UpOutlined',
    'LeftOutlined',
    'RightOutlined',
    'CaretUpOutlined',
    'CaretDownOutlined',
    'CaretLeftOutlined',
    'CaretRightOutlined',
    'UpCircleOutlined',
    'DownCircleOutlined',
    'LeftCircleOutlined',
    'RightCircleOutlined',
    'DoubleRightOutlined',
    'DoubleLeftOutlined',
    'VerticalRightOutlined',
    'VerticalLeftOutlined',
    'VerticalAlignTopOutlined',
    'VerticalAlignMiddleOutlined',
    'VerticalAlignBottomOutlined',
    'ForwardOutlined',
    'BackwardOutlined',
    'RollbackOutlined',
    'EnterOutlined',
    'RetweetOutlined',
    'SwapOutlined',
    'SwapLeftOutlined',
    'SwapRightOutlined',
    'UpSquareOutlined',
    'DownSquareOutlined',
    'LeftSquareOutlined',
    'RightSquareOutlined',
    'PlaySquareOutlined',
    'UpCircleFilled',
    'DownCircleFilled',
    'LeftCircleFilled',
    'RightCircleFilled',
    'UpSquareFilled',
    'DownSquareFilled',
    'LeftSquareFilled',
    'RightSquareFilled',
    'PlayCircleFilled',
    'UpCircleTwotone',
    'DownCircleTwotone',
    'LeftCircleTwotone',
    'RightCircleTwotone',
    'UpSquareTwotone',
    'DownSquareTwotone',
    'LeftSquareTwotone',
    'RightSquareTwotone',
    'PlaySquareTwotone',
    'UpCircleFilled',
    'DownCircleFilled',
    'LeftCircleFilled',
    'RightCircleFilled',
  ],
  提示建议性图标: [
    'InfoCircleOutlined',
    'InfoCircleFilled',
    'CheckCircleOutlined',
    'CheckCircleFilled',
    'ExclamationCircleOutlined',
    'ExclamationCircleFilled',
    'CloseCircleOutlined',
    'CloseCircleFilled',
    'CloseSquareOutlined',
    'CloseSquareFilled',
    'CheckSquareOutlined',
    'CheckSquareFilled',
    'CheckCircleTwotone',
    'InfoCircleTwotone',
    'ExclamationCircleTwotone',
    'CloseCircleTwotone',
    'CheckSquareTwotone',
    'CloseSquareTwotone',
    'QuestionCircleOutlined',
    'QuestionCircleFilled',
    'PlusCircleOutlined',
    'PlusCircleFilled',
    'PauseCircleOutlined',
    'PauseCircleFilled',
    'PauseCircleTwotone',
    'MinusCircleOutlined',
    'MinusCircleFilled',
    'MinusCircleTwotone',
    'PlusSquareOutlined',
    'PlusSquareFilled',
    'MinusSquareOutlined',
    'MinusSquareFilled',
    'PlusSquareTwotone',
    'MinusSquareTwotone',
    'InfoCircleTwotone',
  ],
  编辑类图标: [
    'EditOutlined',
    'EditFilled',
    'CopyOutlined',
    'CopyFilled',
    'DeleteOutlined',
    'DeleteFilled',
    'ScissorOutlined',
    'SnippetsOutlined',
    'DiffOutlined',
    'HighlightOutlined',
    'AlignLeftOutlined',
    'AlignCenterOutlined',
    'AlignRightOutlined',
    'BgColorsOutlined',
    'FontSizeOutlined',
    'BoldOutlined',
    'ItalicOutlined',
    'UnderlineOutlined',
    'StrikethroughOutlined',
    'RedoOutlined',
    'UndoOutlined',
    'ZoomInOutlined',
    'ZoomOutOutlined',
    'FontColorsOutlined',
    'LineHeightOutlined',
    'ColumnWidthOutlined',
    'ColumnHeightOutlined',
    'DashOutlined',
    'SmallDashOutlined',
    'SortAscendingOutlined',
    'SortDescendingOutlined',
    'DragOutlined',
    'OrderedListOutlined',
    'UnorderedListOutlined',
    'RadiusSettingOutlined',
    'ColumnWidthOutlined',
  ],
  数据类图标: [
    'BarChartOutlined',
    'BarChartFilled',
    'DotChartOutlined',
    'LineChartOutlined',
    'PieChartOutlined',
    'PieChartFilled',
    'AreaChartOutlined',
    'StockOutlined',
    'FundOutlined',
    'FundFilled',
    'SlidersOutlined',
    'EuroOutlined',
    'PoundOutlined',
    'DollarOutlined',
    'DollarCircleOutlined',
    'DollarCircleFilled',
    'MoneyCollectFilled',
    'MoneyCollectOutlined',
    'CreditCardOutlined',
    'CreditCardFilled',
    'BankOutlined',
    'BankFilled',
    'PayCircleOutlined',
    'PayCircleFilled',
    'TrophyOutlined',
    'TrophyFilled',
    'SafetyCertificateOutlined',
    'SafetyCertificateFilled',
    'InsuranceOutlined',
    'InsuranceFilled',
    'PropertySafetyOutlined',
    'PropertySafetyFilled',
    'SafeOutlined',
    'SafetyOutlined',
    'GiftOutlined',
    'GiftFilled',
    'BulbOutlined',
    'BulbFilled',
    'AlertOutlined',
    'AlertFilled',
  ],
  品牌和标识: [
    'AndroidOutlined',
    'AppleOutlined',
    'WindowsOutlined',
    'IeOutlined',
    'ChromeOutlined',
    'GithubOutlined',
    'AliwangwangOutlined',
    'DingdingOutlined',
    'WeiboSquareOutlined',
    'WeiboCircleOutlined',
    'TaobaoCircleOutlined',
    'Html5Outlined',
    'WeiboOutlined',
    'TwitterOutlined',
    'WechatOutlined',
    'YoutubeOutlined',
    'AlipayCircleOutlined',
    'TaobaoOutlined',
    'SkypeOutlined',
    'QqOutlined',
    'MediumWorkmarkOutlined',
    'GitlabOutlined',
    'MediumOutlined',
    'LinkedinOutlined',
    'GooglePlusOutlined',
    'DropboxOutlined',
    'FacebookOutlined',
    'CodepenOutlined',
    'CodeSandboxOutlined',
    'AmazonOutlined',
    'GoogleOutlined',
    'CodepenCircleFilled',
    'AlipayOutlined',
    'AntDesignOutlined',
    'AntCloudOutlined',
    'AliyunOutlined',
    'ZhihuOutlined',
    'SlackOutlined',
    'SlackSquareFilled',
    'BehanceSquareFilled',
  ],
}

// 获取所有图标名称
const allIcons = computed(() => {
  let icons: string[] = []

  if (selectedCategory.value) {
    icons = iconCategories[selectedCategory.value as keyof typeof iconCategories] || []
  } else {
    // 如果没有选择分类，显示所有图标
    Object.values(iconCategories).forEach((categoryIcons) => {
      icons.push(...categoryIcons)
    })
  }

  return icons
})

// 过滤后的图标
const filteredIcons = computed(() => {
  if (!searchQuery.value.trim()) {
    return allIcons.value
  }

  const query = searchQuery.value.toLowerCase()
  return allIcons.value.filter((icon) => icon.toLowerCase().includes(query))
})

const copyToClipboard = async (icon: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(icon)
    alert(`已复制: ${icon}`)
  } catch (err) {
    console.error('复制失败:', err)
  }
}
</script>

<template>
  <div class="ant-icon-showcase">
    <div class="header">
      <h1 class="title">Ant Design 图标展示</h1>
      <div class="controls">
        <div class="search-box">
          <AntIcon icon="SearchOutlined" class="search-icon" />
          <input v-model="searchQuery" type="text" placeholder="搜索图标..." class="search-input" />
        </div>
        <div class="filter-buttons">
          <button
            :class="['filter-btn', { active: selectedCategory === null }]"
            @click="selectedCategory = null"
          >
            全部
          </button>
          <button
            v-for="category in Object.keys(iconCategories)"
            :key="category"
            :class="['filter-btn', { active: selectedCategory === category }]"
            @click="selectedCategory = selectedCategory === category ? null : category"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </div>

    <div class="icon-grid">
      <div
        v-for="icon in filteredIcons"
        :key="icon"
        class="icon-item"
        :title="`点击复制: ${icon}`"
        @click="copyToClipboard(icon)"
      >
        <div class="icon-wrapper">
          <AntIcon :icon="icon" :size="32" />
        </div>
        <div class="icon-name">{{ icon }}</div>
      </div>
    </div>

    <div v-if="filteredIcons.length === 0" class="empty-state">
      <AntIcon icon="SearchOutlined" :size="48" />
      <p>未找到匹配的图标</p>
    </div>
  </div>
</template>

<style scoped>
.ant-icon-showcase {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
  background: #f5f5f5;
  min-height: 100vh;
}

.header {
  margin-bottom: 32px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 24px;
  color: #333;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-box {
  position: relative;
  max-width: 400px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 40px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #1890ff;
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  padding: 8px 16px;
  border: 2px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.filter-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.filter-btn.active {
  background: #1890ff;
  color: white;
  border-color: #1890ff;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
}

.icon-item {
  background: white;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.icon-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #1890ff;
}

.icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: #f9f9f9;
  border-radius: 8px;
}

.icon-name {
  font-size: 11px;
  color: #666;
  text-align: center;
  word-break: break-all;
  line-height: 1.4;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #999;
}

.empty-state p {
  margin-top: 16px;
  font-size: 18px;
}
</style>
