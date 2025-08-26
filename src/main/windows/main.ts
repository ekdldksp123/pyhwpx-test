import { BrowserWindow, screen } from 'electron'
import { join } from 'node:path'

import { createWindow } from 'lib/electron-app/factories/windows/create'
import { ENVIRONMENT } from 'shared/constants'
import { displayName } from '~/package.json'

export async function MainWindow() {
  // 현재 디스플레이 정보 가져오기
  const primaryDisplay = screen.getPrimaryDisplay()
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize
  
  // 윈도우 너비는 현재 상태 유지 (700)
  const windowWidth = 700
  // 윈도우 높이는 디스플레이 높이와 동일하게 설정
  const windowHeight = screenHeight
  // 윈도우 X 위치를 디스플레이 오른쪽 끝에 고정
  const windowX = screenWidth - windowWidth
  // 윈도우 Y 위치를 디스플레이 상단에 맞춤
  const windowY = 0

  const window = createWindow({
    id: 'main',
    title: displayName,
    width: windowWidth,
    height: windowHeight,
    x: windowX,
    y: windowY,
    show: false,
    center: false, // center를 false로 설정하여 x, y 위치 사용
    movable: false, // 윈도우 이동 불가능하게 설정하여 위치 고정
    resizable: false,
    alwaysOnTop: true,
    autoHideMenuBar: true,

    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
    },
  })

  window.webContents.on('did-finish-load', () => {
    if (ENVIRONMENT.IS_DEV) {
      window.webContents.openDevTools({ mode: 'detach' })
    }

    window.show()
  })

  window.on('close', () => {
    for (const window of BrowserWindow.getAllWindows()) {
      window.destroy()
    }
  })

  return window
}
