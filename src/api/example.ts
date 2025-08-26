/**
 * 스크립트 API 사용 예시 파일
 * 각 함수의 사용법과 에러 처리 방법을 보여줍니다.
 */

import { getScriptById, getAllScripts, getScriptsByTask, Script } from './scriptApi';

/**
 * id:1인 스크립트를 가져오는 예시 함수
 * 
 * @returns Promise<void> - 비동기 실행 결과
 */
export async function exampleGetScriptById(): Promise<void> {
  try {
    console.log('id:1인 스크립트 조회 중...');
    
    // id:1인 스크립트를 가져옵니다
    const script: Script | null = await getScriptById(1);
    
    if (script) {
      console.log('스크립트 찾음:', {
        id: script.id,
        task: script.task,
        scriptLength: script.script.length
      });
      
      // 스크립트 내용의 처음 100자만 출력
      console.log('스크립트 내용 (처음 100자):', script.script.substring(0, 100) + '...');
    } else {
      console.log('id:1인 스크립트를 찾을 수 없습니다.');
    }
    
  } catch (error) {
    console.error('스크립트 조회 실패:', error);
  }
}

/**
 * 모든 스크립트를 가져오는 예시 함수
 * 
 * @returns Promise<void> - 비동기 실행 결과
 */
export async function exampleGetAllScripts(): Promise<void> {
  try {
    console.log('모든 스크립트 조회 중...');
    
    // 모든 스크립트를 가져옵니다
    const scripts: Script[] = await getAllScripts();
    
    console.log(`총 ${scripts.length}개의 스크립트를 찾았습니다.`);
    
    // 각 스크립트의 기본 정보를 출력합니다
    scripts.forEach((script, index) => {
      console.log(`${index + 1}. ID: ${script.id}, Task: ${script.task}`);
    });
    
  } catch (error) {
    console.error('모든 스크립트 조회 실패:', error);
  }
}

/**
 * 특정 태스크의 스크립트들을 가져오는 예시 함수
 * 
 * @param task - 찾고자 하는 태스크 이름
 * @returns Promise<void> - 비동기 실행 결과
 */
export async function exampleGetScriptsByTask(task: string): Promise<void> {
  try {
    console.log(`태스크 "${task}"의 스크립트 조회 중...`);
    
    // 특정 태스크의 스크립트들을 가져옵니다
    const scripts: Script[] = await getScriptsByTask(task);
    
    if (scripts.length > 0) {
      console.log(`태스크 "${task}"에 해당하는 ${scripts.length}개의 스크립트를 찾았습니다.`);
      
      scripts.forEach((script, index) => {
        console.log(`${index + 1}. ID: ${script.id}, Task: ${script.task}`);
      });
    } else {
      console.log(`태스크 "${task}"에 해당하는 스크립트가 없습니다.`);
    }
    
  } catch (error) {
    console.error('태스크별 스크립트 조회 실패:', error);
  }
}

/**
 * 메인 예시 실행 함수
 * 모든 예시를 순차적으로 실행합니다.
 * 
 * @returns Promise<void> - 비동기 실행 결과
 */
export async function runAllExamples(): Promise<void> {
  console.log('=== 스크립트 API 사용 예시 시작 ===\n');
  
  // 1. id:1인 스크립트 조회
  await exampleGetScriptById();
  console.log('\n' + '='.repeat(50) + '\n');
  
  // 2. 모든 스크립트 조회
  await exampleGetAllScripts();
  console.log('\n' + '='.repeat(50) + '\n');
  
  // 3. 특정 태스크의 스크립트 조회
  await exampleGetScriptsByTask('write');
  console.log('\n' + '='.repeat(50) + '\n');
  
  console.log('=== 모든 예시 실행 완료 ===');
}

// 브라우저 환경에서 실행할 수 있도록 전역 함수로 등록
if (typeof window !== 'undefined') {
  (window as any).runScriptApiExamples = runAllExamples;
}
