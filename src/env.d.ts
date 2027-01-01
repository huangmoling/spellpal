export interface VoicePackStatus {
  installed: boolean
  usable: boolean
  skipped: boolean
  count: number
  bundled: number
  expectedCount: number
  version: string
  expectedVersion: string
  bytes: number
  parts: { name: string; bytes: number }[]
  outdated: boolean
  missing: boolean
  voiceDir: string
  mirrored: string
  presetMirror: string
  manifest: { version: string; count: number }
}

export interface VoicePackProgress {
  phase: 'start' | 'download' | 'verify' | 'extract' | 'install' | 'done' | 'error' | 'switch'
  partIndex?: number
  partCount?: number
  partName?: string
  got?: number
  total?: number
  speed?: number
  eta?: number
  count?: number
  bytes?: number
  message?: string
  mirror?: string
}

export interface VoicePackResult {
  ok: boolean
  count?: number
  message?: string
  canceled?: boolean
}

export interface WindowApi {
  minimize: () => void
  maximize: () => void
  close: () => void
  openExternal: (url: string) => void
  setTheme: (t: string) => void
  /** 注册「系统侧要求关闭」的回调，返回注销函数 */
  onAskClose: (cb: () => void) => () => void
  /** 确认退出 */
  closeConfirmed: () => void
  /** 少儿守护：开启后窗口全屏，并屏蔽刷新/开发者工具快捷键 */
  setGuardMode?: (on: boolean) => void
  /** 新装/升级后首次启动：渲染层需清掉 localStorage 里残留的守护配置 */
  guardResetPending?: boolean
  /** 读一段离线语音 mp3（按 hash），越权或缺失返回 null */
  readVoice?: (hash: string) => Promise<Uint8Array | null>
  /** 外置语音包管理（下载、导入、状态） */
  voicePack?: {
    status: () => Promise<VoicePackStatus>
    download: (opts?: { mirror?: string }) => Promise<VoicePackResult>
    skip: (on: boolean) => Promise<VoicePackStatus>
    remove: () => Promise<VoicePackStatus>
    pickAndInstall: () => Promise<VoicePackResult>
    onProgress: (cb: (p: VoicePackProgress) => void) => () => void
  }
}

declare global {
  interface Window {
    spellpal?: WindowApi
  }
  /** 构建时由 vite define 注入，取自 package.json 的 version */
  const __APP_VERSION__: string
}

export {}
