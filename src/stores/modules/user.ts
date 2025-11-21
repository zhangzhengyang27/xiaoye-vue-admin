import type { UserInfo } from '@/types/stores'
import { defineStore } from 'pinia'
import type { RoleEnum } from '@/enums/roleEnum'

interface UserState {
  userInfo: Nullable<UserInfo>
  token?: string
  roleList: RoleEnum[]
  sessionTimeout?: boolean
  lastUpdateTime: number
}

export const useUserStore = defineStore('app-user', {
  state: (): UserState => ({
    userInfo: null,
    token: undefined,
    roleList: [],
    sessionTimeout: false,
    lastUpdateTime: 0,
  }),
  getters: {
    getUserInfo(state): Nullable<UserInfo> {
      return state.userInfo
    },
    getToken(state): string | undefined {
      return state.token
    },
    getRoleList(state): RoleEnum[] {
      return state.roleList.length > 0 ? state.roleList : []
    },
    getSessionTimeout(state): boolean {
      return !!state.sessionTimeout
    },
    getLastUpdateTime(state): number {
      return state.lastUpdateTime
    },
  },
  actions: {},
})
