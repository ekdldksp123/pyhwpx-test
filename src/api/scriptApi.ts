/**
 * 스크립트 관련 API 함수들을 제공하는 모듈
 * Electron IPC를 통해 메인 프로세스에서 db.json 파일의 데이터를 읽어오는 기능을 담당합니다.
 */

import { Script, IPCResponse } from '../shared/types';

/**
 * db.json 파일에서 id:1인 스크립트를 가져오는 함수
 * Electron IPC를 통해 메인 프로세스에서 파일을 읽어옵니다.
 * 
 * @param id - 찾고자 하는 스크립트 ID
 * @returns Promise<Script | null> - 해당 ID의 스크립트 객체 또는 null (찾을 수 없는 경우)
 * @throws Error - IPC 통신 실패 시 에러 발생
 */
export async function getScriptById(id: number): Promise<Script | null> {
  try {
    // Electron IPC를 통해 메인 프로세스에 스크립트 조회 요청
    const response: IPCResponse<Script> = await window.ScriptAPI.getScriptById(id);
    
    if (response.success && response.data) {
      return response.data;
    } else {
      // IPC에서 에러가 발생한 경우
      throw new Error(response.error || '스크립트를 찾을 수 없습니다.');
    }
    
  } catch (error) {
    console.error('스크립트 조회 중 오류 발생:', error);
    throw new Error(`스크립트 조회 실패: ${error instanceof Error ? error.message : '알 수 없는 오류'}`);
  }
}

/**
 * db.json 파일에서 모든 스크립트를 가져오는 함수
 * Electron IPC를 통해 메인 프로세스에서 파일을 읽어옵니다.
 * 
 * @returns Promise<Script[]> - 모든 스크립트 배열
 * @throws Error - IPC 통신 실패 시 에러 발생
 */
export async function getAllScripts(): Promise<Script[]> {
  try {
    // Electron IPC를 통해 메인 프로세스에 모든 스크립트 조회 요청
    const response: IPCResponse<Script[]> = await window.ScriptAPI.getAllScripts();
    
    if (response.success && response.data) {
      return response.data;
    } else {
      // IPC에서 에러가 발생한 경우
      throw new Error(response.error || '스크립트 목록을 가져올 수 없습니다.');
    }
    
  } catch (error) {
    console.error('모든 스크립트 조회 중 오류 발생:', error);
    throw new Error(`스크립트 조회 실패: ${error instanceof Error ? error.message : '알 수 없는 오류'}`);
  }
}

/**
 * 특정 태스크에 해당하는 스크립트들을 가져오는 함수
 * Electron IPC를 통해 메인 프로세스에서 파일을 읽어옵니다.
 * 
 * @param task - 찾고자 하는 태스크 이름
 * @returns Promise<Script[]> - 해당 태스크의 스크립트 배열
 * @throws Error - IPC 통신 실패 시 에러 발생
 */
export async function getScriptsByTask(task: string): Promise<Script[]> {
  try {
    // Electron IPC를 통해 메인 프로세스에 태스크별 스크립트 조회 요청
    const response: IPCResponse<Script[]> = await window.ScriptAPI.getScriptsByTask(task);
    
    if (response.success && response.data) {
      return response.data;
    } else {
      // IPC에서 에러가 발생한 경우
      throw new Error(response.error || '태스크별 스크립트를 가져올 수 없습니다.');
    }
    
  } catch (error) {
    console.error('태스크별 스크립트 조회 중 오류 발생:', error);
    throw new Error(`스크립트 조회 실패: ${error instanceof Error ? error.message : '알 수 없는 오류'}`);
  }
}

// Script 타입을 다시 export (하위 호환성을 위해)
export type { Script };
