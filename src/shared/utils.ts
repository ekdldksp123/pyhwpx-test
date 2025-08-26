import { author as _author, name } from '~/package.json'
import { app } from 'electron'
import path from 'path'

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
// development 모드: 로컬 Python 환경 사용 (venv 폴더)
// production 모드: 패키징된 Python 환경 사용 (process.resourcesPath)
export function getPythonPath() {
  const basePath = getBasePath();
  const envPath = app.isPackaged ? path.join(basePath, "python-env") : path.join(basePath, "..", "..", "venv");
  const pythonPath = path.join(envPath, "Scripts", "python.exe");
  console.log('pythonPath:', pythonPath);
  return pythonPath;
}
