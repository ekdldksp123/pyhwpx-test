import { app } from 'electron'

import { makeAppWithSingleInstanceLock } from 'lib/electron-app/factories/app/instance'
import { makeAppSetup } from 'lib/electron-app/factories/app/setup'
import { registerScriptAPIByIPC } from 'lib/electron-app/factories/ipcs/register-script-api'
import { MainWindow } from './windows/main'

makeAppWithSingleInstanceLock(async () => {
  // 스크립트 API IPC 핸들러 등록
  registerScriptAPIByIPC()
  
  await app.whenReady()
  await makeAppSetup(MainWindow)
})
