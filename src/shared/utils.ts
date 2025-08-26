import { author as _author, name } from '~/package.json'
import { app } from 'electron'
import path from 'path'
import { existsSync } from 'node:fs'

const author = _author.name ?? _author
const authorInKebabCase = author.replace(/\s+/g, '-')
const appId = `com.${authorInKebabCase}.${name}`.toLowerCase()

/**
 * @param {string} id
 * @description Create the app id using the name and author from package.json transformed to kebab case if the id is not provided.
 * @default 'com.{author}.{app}' - the author and app comes from package.json
 * @example
 * makeAppId('com.example.app')
 * // => 'com.example.app'
 */
export function makeAppId(id: string = appId): string {
  return id
}

export const getBasePath = () => app.isPackaged ? process.resourcesPath : process.cwd()

// Python 실행 파일 경로를 development 모드와 production 모드에 따라 분기 처리
// development 모드: 로컬 Python 환경 사용 (venv 폴더) - 필수
// production 모드: 패키징된 Python 환경 사용 (process.resourcesPath)
export function getPythonPath() {
  if (app.isPackaged) {
    // production 모드: 패키징된 Python 환경 사용
    const basePath = getBasePath();
    const envPath = path.join(basePath, "python-env");
    const pythonPath = path.join(envPath, "Scripts", "python.exe");
    console.log('Production Python Path:', pythonPath);
    
    // production 모드에서도 Python 환경이 없으면 에러
    if (!existsSync(pythonPath)) {
      throw new Error(`패키징된 Python 환경을 찾을 수 없습니다: ${pythonPath}`);
    }
    
    return pythonPath;
  } else {
    // development 모드: 로컬 Python 가상환경 사용 (venv 폴더) - 필수
    const projectRoot = process.cwd();
    const venvPath = path.join(projectRoot, "venv");
    const pythonPath = path.join(venvPath, "Scripts", "python.exe");
    
    console.log('Project Root:', projectRoot);
    console.log('Venv Path:', venvPath);
    console.log('Development Python Path:', pythonPath);
    
    // 가상환경 Python이 반드시 존재해야 함
    if (!existsSync(pythonPath)) {
      throw new Error(
        `Python 가상환경을 찾을 수 없습니다!\n` +
        `경로: ${pythonPath}\n` +
        `해결 방법:\n` +
        `1. 프로젝트 루트에서 'python -m venv venv' 명령으로 가상환경 생성\n` +
        `2. 'venv\\Scripts\\activate' 명령으로 가상환경 활성화\n` +
        `3. 'pip install -r requirements.txt' 명령으로 의존성 설치`
      );
    }
    
    // 가상환경이 활성화되어 있는지 확인 (선택사항)
    const venvActivatePath = path.join(venvPath, "Scripts", "activate");
    if (!existsSync(venvActivatePath)) {
      console.warn('가상환경 활성화 스크립트를 찾을 수 없습니다. 가상환경이 제대로 설정되지 않았을 수 있습니다.');
    }
    
    return pythonPath;
  }
}
