/**
 * API 모듈의 메인 인덱스 파일
 * 모든 API 함수들을 중앙에서 관리하고 export합니다.
 */

// 스크립트 관련 API 함수들을 export합니다
export {
  getScriptById,
  getAllScripts,
  getScriptsByTask,
  type Script
} from './scriptApi';

// 예시 함수들을 export합니다 (개발 및 테스트용)
export {
  exampleGetScriptById,
  exampleGetAllScripts,
  exampleGetScriptsByTask,
  runAllExamples
} from './example';
