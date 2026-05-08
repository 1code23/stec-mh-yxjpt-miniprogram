/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-08-15 14:06:23
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-19 14:30:04
 * @FilePath: \stec-yxjpt-app\src\hooks\interface\index.ts
 * @Description:
 *
 */
export namespace Table {
  export interface Pageable {
    pageNum: number
    pageSize: number
    total: number
    totalPage: number
  }
  export interface StateProps {
    tableData: any[]
    pageable: Pageable
    searchParam: {
      [key: string]: any
    }
    searchInitParam: {
      [key: string]: any
    }
    totalParam: {
      [key: string]: any
    }
    icon?: {
      [key: string]: any
    }
    loading?: boolean
    loadMoreState?: any
  }
}

export namespace HandleData {
  export type MessageType = '' | 'success' | 'warning' | 'info' | 'error'
}

export namespace Theme {
  export type ThemeType = 'light' | 'inverted' | 'dark'
  export type GreyOrWeakType = 'grey' | 'weak'
}
