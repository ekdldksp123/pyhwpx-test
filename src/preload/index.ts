import { contextBridge, ipcRenderer } from 'electron'
import type { ScriptAPI } from '../shared/types'

declare global {
  interface Window {
    App: typeof API
    ScriptAPI: ScriptAPI
  }
}

const API = {
  sayHelloFromBridge: () => console.log('\nHello from bridgeAPI! 👋\n\n'),
  username: process.env.USER,
}

/**
 * 스크립트 관련 API를 제공하는 객체
 * IPC를 통해 메인 프로세스와 통신하여 db.json 파일의 데이터를 가져옵니다.
 */
const ScriptAPI: ScriptAPI = {
  /**
   * 모든 스크립트를 가져오는 함수
   * @returns Promise<{success: boolean, data?: any[], error?: string}>
   */
  getAllScripts: () => ipcRenderer.invoke('get-all-scripts'),
  
  /**
   * 특정 ID의 스크립트를 가져오는 함수
   * @param id - 찾고자 하는 스크립트 ID
   * @returns Promise<{success: boolean, data?: any, error?: string}>
   */
  getScriptById: (id: number) => ipcRenderer.invoke('get-script-by-id', id),
  
  /**
   * 특정 태스크의 스크립트들을 가져오는 함수
   * @param task - 찾고자 하는 태스크 이름
   * @returns Promise<{success: boolean, data?: any[], error?: string}>
   */
  getScriptsByTask: (task: string) => ipcRenderer.invoke('get-scripts-by-task', task),
}

contextBridge.exposeInMainWorld('App', API)
contextBridge.exposeInMainWorld('ScriptAPI', ScriptAPI)
