import { Terminal } from 'lucide-react'
import { useEffect } from 'react'

import {
  Alert,
  AlertTitle,
  AlertDescription,
} from 'renderer/components/ui/alert'
import { ScriptViewer } from '../components/ScriptViewer'

// The "App" comes from the context bridge in preload/index.ts
const { App } = window

export function MainScreen() {
  useEffect(() => {
    // check the console on dev tools
    App.sayHelloFromBridge()
  }, [])

  const userName = App.username || '엘리먼츠'

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black py-8">
      {/* 기존 환영 메시지 */}
      <Alert className="mt-5 bg-transparent border-transparent text-accent w-fit mb-8">
        <AlertTitle className="text-5xl text-teal-400">
          Hi, {userName}!
        </AlertTitle>

      </Alert>

      {/* 스크립트 조회 컴포넌트 추가 */}
      <ScriptViewer />
    </main>
  )
}
