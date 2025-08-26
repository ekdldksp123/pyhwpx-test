import type { BrowserWindow, IpcMainInvokeEvent } from 'electron'

import type { registerRoute } from 'lib/electron-router-dom'

export type BrowserWindowOrNull = Electron.BrowserWindow | null

type Route = Parameters<typeof registerRoute>[0]

export interface WindowProps extends Electron.BrowserWindowConstructorOptions {
  id: Route['id']
  query?: Route['query']
}

export interface WindowCreationByIPC {
  channel: string
  window(): BrowserWindowOrNull
  callback(window: BrowserWindow, event: IpcMainInvokeEvent): void
}

/**
 * 스크립트 데이터의 타입 정의
 */
export interface Script {
  id: number;
  task: string;
  script: string;
}

/**
 * IPC 응답의 타입 정의
 */
export interface IPCResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * ScriptAPI 인터페이스 정의
 * Electron IPC를 통해 메인 프로세스와 통신하는 API
 */
export interface ScriptAPI {
  getAllScripts: () => Promise<IPCResponse<Script[]>>;
  getScriptById: (id: number) => Promise<IPCResponse<Script>>;
  getScriptsByTask: (task: string) => Promise<IPCResponse<Script[]>>;
}

/**
 * ScriptExecutor 인터페이스 정의
 * Python 스크립트 실행을 위한 API
 */
export interface ScriptExecutor {
  executePythonScript: (scriptContent: string) => Promise<{
    success: boolean;
    output: string;
    error?: string;
  }>;
}

/**
 * 전역 Window 인터페이스 확장
 */
declare global {
  interface Window {
    ScriptAPI: ScriptAPI;
    ScriptExecutor: ScriptExecutor;
  }
}
