/**
 * 스크립트 조회 결과를 표시하는 컴포넌트
 * getScriptById API를 호출하여 스크립트 데이터를 가져오고 화면에 표시합니다.
 * Python 스크립트 실행 기능도 포함되어 있습니다.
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
  
  // 스크립트 실행 관련 상태 관리
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<{
    success: boolean;
    output: string;
    error?: string;
  } | null>(null);

  /**
   * id:1인 스크립트를 가져오는 함수
   * API 호출 전후로 로딩 상태와 에러 상태를 관리합니다.
   */
  const handleFetchScript = async () => {
    try {
      // 로딩 상태 시작 및 에러 초기화
      setIsLoading(true);
      setError(null);
      setExecutionResult(null);
      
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

  /**
   * Python 스크립트를 실행하는 함수
   * IPC를 통해 메인 프로세스에서 스크립트를 실행하고 결과를 받아옵니다.
   */
  const handleExecuteScript = async () => {
    if (!script) {
      setError('실행할 스크립트가 없습니다. 먼저 스크립트를 조회해주세요.');
      return;
    }

    try {
      // 실행 상태 시작 및 이전 결과 초기화
      setIsExecuting(true);
      setError(null);
      setExecutionResult(null);
      
      // IPC를 통해 Python 스크립트 실행
      const result = await (window as any).ScriptExecutor.executePythonScript(script.script);
      
      // 실행 결과를 상태에 저장
      setExecutionResult(result);
      
      if (!result.success) {
        setError(`스크립트 실행 실패: ${result.error}`);
      }
      
    } catch (err) {
      // 에러 발생 시 에러 메시지 저장
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      setError(errorMessage);
      console.error('스크립트 실행 실패:', err);
    } finally {
      // 실행 상태 종료
      setIsExecuting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* 제목 및 설명 */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-fuchsia-400 mb-2">
          스크립트 조회 & 실행
        </h2>
        <p className="text-gray-400">
          db.json에서 id:1인 스크립트를 가져와서 표시하고 실행할 수 있습니다.
        </p>
      </div>

      {/* 스크립트 조회 버튼 */}
      <div className="text-center">
        <button
          onClick={handleFetchScript}
          disabled={isLoading}
          className={`
            px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200 mr-4
            ${isLoading 
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
              : 'bg-teal-600 hover:bg-teal-700 text-white hover:scale-105'
            }
          `}
        >
          {isLoading ? '조회 중...' : '스크립트 조회하기'}
        </button>

        {/* 스크립트 실행 버튼 */}
        {script && (
          <button
            onClick={handleExecuteScript}
            disabled={isExecuting}
            className={`
              px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200
              ${isExecuting 
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                : 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white hover:scale-105'
              }
            `}
          >
            {isExecuting ? '실행 중...' : '스크립트 실행하기'}
          </button>
        )}
      </div>

      {/* 로딩 표시 */}
      {(isLoading || isExecuting) && (
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400"></div>
          <p className="text-gray-400 mt-2">
            {isLoading ? '스크립트를 가져오는 중...' : '스크립트를 실행하는 중...'}
          </p>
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

      {/* 스크립트 실행 결과 표시 */}
      {executionResult && (
        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 space-y-4">
          <h3 className="text-2xl font-bold text-fuchsia-400">
            실행 결과
          </h3>
          
          {/* 실행 상태 */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400">상태:</span>
            <span className={`font-semibold ${executionResult.success ? 'text-green-400' : 'text-red-400'}`}>
              {executionResult.success ? '성공' : '실패'}
            </span>
          </div>
          
          {/* 표준 출력 */}
          {executionResult.output && (
            <div>
              <h4 className="text-lg font-semibold text-gray-300 mb-3">
                표준 출력
              </h4>
              <div className="bg-black/50 border border-gray-600 rounded-lg p-4">
                <pre className="text-blue-400 text-sm whitespace-pre-wrap overflow-x-auto">
                  {executionResult.output}
                </pre>
              </div>
            </div>
          )}
          
          {/* 에러 출력 */}
          {executionResult.error && (
            <div>
              <h4 className="text-lg font-semibold text-gray-300 mb-3">
                에러 출력
              </h4>
              <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
                <pre className="text-red-300 text-sm whitespace-pre-wrap overflow-x-auto">
                  {executionResult.error}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
