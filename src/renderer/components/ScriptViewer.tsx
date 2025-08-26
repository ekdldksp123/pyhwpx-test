/**
 * 스크립트 조회 결과를 표시하는 컴포넌트
 * getScriptById API를 호출하여 스크립트 데이터를 가져오고 화면에 표시합니다.
 */

import { useState } from 'react';
import { getScriptById, Script } from '../../api';

export function ScriptViewer() {
  // 스크립트 데이터 상태 관리
  const [script, setScript] = useState<Script | null>(null);
  // 로딩 상태 관리
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // 에러 상태 관리
  const [error, setError] = useState<string | null>(null);

  /**
   * id:1인 스크립트를 가져오는 함수
   * API 호출 전후로 로딩 상태와 에러 상태를 관리합니다.
   */
  const handleFetchScript = async () => {
    try {
      // 로딩 상태 시작 및 에러 초기화
      setIsLoading(true);
      setError(null);
      
      // API 호출하여 스크립트 데이터 가져오기
      const result = await getScriptById(1);
      
      // 결과를 상태에 저장
      setScript(result);
      
      if (!result) {
        setError('id:1인 스크립트를 찾을 수 없습니다.');
      }
      
    } catch (err) {
      // 에러 발생 시 에러 메시지 저장
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      setError(errorMessage);
      console.error('스크립트 조회 실패:', err);
    } finally {
      // 로딩 상태 종료
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* 제목 및 설명 */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-fuchsia-400 mb-2">
          스크립트 조회
        </h2>
        <p className="text-gray-400">
          db.json에서 id:1인 스크립트를 가져와서 표시합니다.
        </p>
      </div>

      {/* 스크립트 조회 버튼 */}
      <div className="text-center">
        <button
          onClick={handleFetchScript}
          disabled={isLoading}
          className={`
            px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200
            ${isLoading 
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
              : 'bg-teal-600 hover:bg-teal-700 text-white hover:scale-105'
            }
          `}
        >
          {isLoading ? '조회 중...' : '스크립트 조회하기'}
        </button>
      </div>

      {/* 로딩 표시 */}
      {isLoading && (
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400"></div>
          <p className="text-gray-400 mt-2">스크립트를 가져오는 중...</p>
        </div>
      )}

      {/* 에러 메시지 표시 */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
          <h3 className="text-red-400 font-semibold mb-2">오류 발생</h3>
          <p className="text-red-300">{error}</p>
        </div>
      )}

      {/* 스크립트 결과 표시 */}
      {script && (
        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 space-y-4">
          <h3 className="text-2xl font-bold text-teal-400">
            스크립트 정보
          </h3>
          
          {/* 기본 정보 */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">ID:</span>
              <span className="ml-2 text-white">{script.id}</span>
            </div>
            <div>
              <span className="text-gray-400">태스크:</span>
              <span className="ml-2 text-white">{script.task}</span>
            </div>
          </div>
          
          {/* 스크립트 내용 */}
          <div>
            <h4 className="text-lg font-semibold text-gray-300 mb-3">
              스크립트 내용
            </h4>
            <div className="bg-black/50 border border-gray-600 rounded-lg p-4">
              <pre className="text-green-400 text-sm whitespace-pre-wrap overflow-x-auto">
                {script.script}
              </pre>
            </div>
          </div>
          
          {/* 스크립트 길이 정보 */}
          <div className="text-right text-sm text-gray-400">
            총 {script.script.length}자
          </div>
        </div>
      )}
    </div>
  );
}
