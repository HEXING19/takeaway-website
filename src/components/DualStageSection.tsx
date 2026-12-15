import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Folder,
  Mic,
  MousePointer2,
  Pause,
  Play,
  Radio,
  RotateCcw,
  RotateCw,
  Search,
  Settings,
  Volume2,
} from 'lucide-react'
import { BrandMark } from './BrandMark'

const STAGES = [
  {
    id: 0,
    num: '01',
    label: '开会前 · 悬浮胶囊静默开录',
    summary: '点击菜单栏开始录音，窗口自动收起为桌面胶囊，点一下即可看实时字幕。',
  },
  {
    id: 1,
    num: '02',
    label: '开会中 · 不切屏直接速记与插旗',
    summary: '直接在底部敲几个字回车存入，或一键插旗锁定重点时刻。',
  },
  {
    id: 2,
    num: '03',
    label: '开完会 · 点一下时间角标听原声',
    summary: '结论与待办自动整理完毕，点击绿色时间戳直接回放原声。',
  },
] as const

const STAGE_DURATION_MS = 7600

const MINI_WAVEFORM = [
  24, 48, 36, 68, 86, 52, 30, 62, 92, 74, 40, 26, 58, 84, 70, 38, 28, 54,
  78, 90, 60, 34, 46, 72, 88, 56, 32, 64, 80, 44, 28, 50,
]

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Exact 4-bar lime live audio glyph from Takeaway floating capsule screenshots
 */
function LimeMiniWave({ animate = true }: { animate?: boolean }) {
  const bars = [0.5, 0.9, 1, 0.6]
  return (
    <span className="inline-flex h-3.5 items-center gap-[2px]" aria-hidden="true">
      {bars.map((h, i) =>
        animate ? (
          <motion.span
            key={i}
            animate={{ scaleY: [h * 0.45, h, h * 0.55] }}
            transition={{
              duration: 0.7,
              delay: i * 0.12,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="h-full w-[2.5px] origin-center rounded-full bg-[#A8F03C]"
          />
        ) : (
          <span
            key={i}
            style={{ height: `${Math.round(h * 100)}%` }}
            className="w-[2.5px] rounded-full bg-[#A8F03C]"
          />
        ),
      )}
    </span>
  )
}

/**
 * Shared 1:1 authentic left floating sidebar inside Stage 02 & 03
 */
function MiniSidebar({ isRecording }: { isRecording: boolean }) {
  return (
    <aside className="liquid-sidebar hidden w-[166px] shrink-0 flex-col justify-between rounded-[14px] p-2.5 sm:flex">
      <div>
        <div className="mb-2.5 flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" />
          </div>
          <span className="text-[11px] font-medium text-white/65">Takeaway</span>
        </div>

        <div className="mb-2 flex items-center gap-1.5 rounded-[8px] border border-white/10 bg-white/[0.04] px-2 py-1 text-[10.5px] text-white/35">
          <Search className="h-3 w-3" />
          <span>搜索标题或转录</span>
        </div>

        <div className="liquid-lens mb-2.5 flex items-center justify-between rounded-[9px] px-2 py-1 text-[11px] font-medium text-white">
          <span className="flex items-center gap-1.5">
            <Folder className="h-3 w-3 text-[#C6F972]" />
            <span>全部会议</span>
          </span>
          <span className="font-mono-tabular text-[10px] text-white/55">48</span>
        </div>

        <div className="mb-1 px-1 text-[10px] text-white/35">最近会议</div>
        <div className="space-y-1">
          <div className="rounded-[8px] bg-white/[0.08] px-2 py-1.5 ring-1 ring-white/12">
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[10.5px] font-medium text-white/95">
                产品改版体验评审会
              </span>
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  isRecording ? 'animate-pulse bg-rose-500' : 'bg-[#A8F03C]'
                }`}
              />
            </div>
            <div className="mt-0.5 font-mono-tabular text-[9.5px] text-white/40">
              {isRecording ? '正在记录 · 实时' : '今天 14:30 · 42:18'}
            </div>
          </div>

          <div className="rounded-[8px] px-2 py-1.5 opacity-60">
            <div className="truncate text-[10.5px] text-white/75">用户访谈 · 设计师 Kimi</div>
            <div className="mt-0.5 font-mono-tabular text-[9.5px] text-white/35">
              周四 10:00 · 34:10
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 px-1 text-[10.5px] text-white/45">
        <Settings className="h-3 w-3" />
        <span>设置</span>
      </div>
    </aside>
  )
}

/**
 * Stage 01: 1:1 Authentic Silent Recording Sequence matching user's 3 real screenshots:
 * Step 0: Menu Bar Popover (click Start)
 * Step 1: Compact Floating Pill [ ● | |||| 00:00:02 | 🔖 | ⚑ 分段 | ⌄ ]
 * Step 2: Expanded Initializing Card [ 实时字幕连接中... Apple 本地语音初始化中，音轨已正常录制 ]
 * Step 3: Expanded Live Subtitles HUD [ 林工 ... / 我 ... | ] + Apple 本地实时字幕 · 端侧
 */
function StageOnePopoverDemo() {
  const [phase, setPhase] = useState<'popover' | 'pill' | 'init' | 'subtitles'>('popover')
  const [recSeconds, setRecSeconds] = useState(1)

  useEffect(() => {
    setPhase('popover')
    setRecSeconds(1)

    const t1 = window.setTimeout(() => setPhase('pill'), 1550)
    const t2 = window.setTimeout(() => setPhase('init'), 3150)
    const t3 = window.setTimeout(() => setPhase('subtitles'), 4850)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [])

  useEffect(() => {
    if (phase === 'popover') return
    const tick = window.setInterval(() => {
      setRecSeconds((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(tick)
  }, [phase])

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <AnimatePresence mode="wait">
        {phase === 'popover' && (
          <motion.div
            key="hud-popover"
            initial={{ opacity: 0.92 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="liquid-sheet relative w-full max-w-[344px] rounded-[20px] p-4 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <BrandMark size={24} />
                <span className="text-[13.5px] font-semibold text-white">Takeaway</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-white/80">
                  会议列表
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.05] p-1 text-white/60">
                  <Calendar className="h-3 w-3" />
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.05] p-1 text-white/60">
                  <Settings className="h-3 w-3" />
                </span>
              </div>
            </div>

            <div className="relative pt-5 pb-1 text-center">
              <div className="relative mx-auto flex h-[106px] w-[106px] items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-[#A8F03C]/18" />
                <span className="absolute inset-2.5 rounded-full border border-[#A8F03C]/34" />
                <motion.div
                  animate={{ scale: [1, 1, 0.91] }}
                  transition={{ duration: 1.45, times: [0, 0.78, 0.96] }}
                  className="liquid-btn-accent relative flex h-[68px] w-[68px] items-center justify-center rounded-full"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </motion.div>

                <motion.div
                  initial={{ x: 52, y: 46, opacity: 0 }}
                  animate={{
                    x: [52, 12, 12],
                    y: [46, 12, 12],
                    opacity: [0, 1, 1],
                    scale: [1, 1, 0.84],
                  }}
                  transition={{ duration: 1.4, times: [0, 0.72, 0.96] }}
                  className="pointer-events-none absolute z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]"
                >
                  <MousePointer2 className="h-5 w-5 fill-white text-black" />
                </motion.div>
              </div>

              <div className="mt-3 text-[15px] font-semibold text-white">点击开始录音</div>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-white/55">
                <span>快捷键</span>
                <kbd className="kbd-cap px-1.5 py-0.5 text-[10px] text-white/85">⌘</kbd>
                <kbd className="kbd-cap px-1.5 py-0.5 text-[10px] text-white/85">⇧</kbd>
                <kbd className="kbd-cap px-1.5 py-0.5 text-[10px] text-white/85">R</kbd>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-[11px] border border-white/10 bg-white/[0.04] px-3 py-2 text-[11.5px] text-white/75">
                <span className="flex items-center gap-2">
                  <Mic className="h-3.5 w-3.5 text-[#C6F972]" />
                  <span>系统默认 · AirPods Pro</span>
                </span>
                <span className="text-[10.5px] text-white/40">切换</span>
              </div>
            </div>
          </motion.div>
        )}

        {phase === 'pill' && (
          /* EXACT IMAGE 2: Collapsed Floating Capsule Pill */
          <motion.div
            key="hud-pill"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="liquid-sheet relative flex items-center gap-2.5 rounded-full px-3.5 py-2 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)]">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
              <LimeMiniWave />
              <span className="font-mono-tabular text-[14px] font-medium tracking-tight text-white">
                {formatClock(recSeconds)}
              </span>

              <span className="h-4 w-px bg-white/14" aria-hidden="true" />

              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white/80">
                <Bookmark className="h-3.5 w-3.5" />
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.07] px-3 py-1 text-[12px] font-medium text-white/90">
                <Flag className="h-3.5 w-3.5 text-[#A8F03C]" />
                <span>分段</span>
              </span>

              <motion.span
                animate={{ scale: [1, 1, 0.9] }}
                transition={{ duration: 1.4, times: [0, 0.75, 0.95] }}
                className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white/80"
              >
                <ChevronDown className="h-3.5 w-3.5" />
                <motion.span
                  initial={{ x: 24, y: 24, opacity: 0 }}
                  animate={{
                    x: [24, 4, 4],
                    y: [24, 4, 4],
                    opacity: [0, 1, 1],
                    scale: [1, 1, 0.85],
                  }}
                  transition={{ duration: 1.4, times: [0, 0.72, 0.96] }}
                  className="pointer-events-none absolute z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]"
                >
                  <MousePointer2 className="h-4 w-4 fill-white text-black" />
                </motion.span>
              </motion.span>
            </div>

            <span className="text-[11.5px] text-white/45">
              桌面常驻悬浮胶囊 · 点展开可随时看实时字幕
            </span>
          </motion.div>
        )}

        {(phase === 'init' || phase === 'subtitles') && (
          /* EXACT IMAGES 3 & 4: Expanded Floating Live Subtitle Card */
          <motion.div
            key="hud-expanded"
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="liquid-sheet w-full max-w-[400px] overflow-hidden rounded-[20px] shadow-[0_28px_70px_-14px_rgba(0,0,0,0.9)]"
          >
            {/* Top Capsule Control Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.75)]" />
                <LimeMiniWave />
                <span className="text-[12.5px] font-medium text-white/85">录音中</span>
                <span className="font-mono-tabular text-[12.5px] text-white/55">
                  {formatClock(recSeconds + 2)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white/80">
                  <Bookmark className="h-3.5 w-3.5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/[0.07] px-2.5 py-1 text-[11.5px] font-medium text-white/90">
                  <Flag className="h-3 w-3 text-[#A8F03C]" />
                  <span>标记分段</span>
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white/80">
                  <ChevronUp className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            {/* Body: Init Spinner (Image 3) -> Live Subtitles (Image 4) */}
            <div className="min-h-[144px] px-4 py-4">
              <AnimatePresence mode="wait">
                {phase === 'init' ? (
                  <motion.div
                    key="hud-init-body"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-3.5 py-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#A8F03C]/35 bg-[#A8F03C]/12">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="h-4 w-4 rounded-full border-2 border-[#A8F03C]/25 border-t-[#A8F03C]"
                      />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-white">实时字幕连接中...</div>
                      <div className="mt-0.5 text-[12px] text-white/50">
                        Apple 本地语音初始化中，音轨已正常录制
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="hud-subtitles-body"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3 text-[13px] leading-relaxed"
                  >
                    <div>
                      <span className="mr-2 inline-block rounded-[6px] bg-white/12 px-2 py-0.5 text-[11px] font-medium text-white/75">
                        发言人 S01
                      </span>
                      <span className="text-white/72">
                        先同步一下这周的新版体验测试，首屏放真实界面后大家很快就能看懂。
                      </span>
                    </div>

                    <div>
                      <span className="mr-2 inline-block rounded-[6px] bg-[#A8F03C]/20 px-2 py-0.5 text-[11px] font-medium text-[#C6F972]">
                        我
                      </span>
                      <span className="text-white/95">
                        好，那我们把分歧点先记下来：到底先打磨产品体验，还是先补齐文档。
                      </span>
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity }}
                        className="ml-1 inline-block h-3.5 w-[2px] rounded-full bg-[#A8F03C] align-middle"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Status Footer (Exact match to Images 3 & 4) */}
            <div className="flex items-center justify-between border-t border-white/10 bg-black/25 px-4 py-2 text-[11.5px]">
              <div className="flex items-center gap-2 text-white/55">
                <LimeMiniWave animate={phase === 'subtitles'} />
                <span>Apple 本地实时字幕 · 端侧</span>
              </div>

              <div className="flex items-center gap-3 text-white/65">
                <span className="inline-flex items-center gap-1">
                  <Pause className="h-3 w-3" />
                  <span>暂停</span>
                </span>
                <span className="inline-flex items-center gap-1 text-white/80">
                  <span>主窗</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * Stage 02: Authentic 2-column Live Recording Window — transcript stream -> typing in Live Capsule -> flagging
 */
function StageTwoLiveDemo() {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0)
  const [seconds, setSeconds] = useState(518)

  useEffect(() => {
    setStep(0)
    setSeconds(518)
    const t1 = window.setTimeout(() => setStep(1), 1100)
    const t2 = window.setTimeout(() => setStep(2), 2600)
    const t3 = window.setTimeout(() => setStep(3), 4300)
    const clock = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearInterval(clock)
    }
  }, [])

  const typedPreview = '转录前绝不压缩原音，默认保留 20 天'

  return (
    <div className="liquid-window flex h-full w-full gap-2.5 rounded-[20px] p-2.5">
      <MiniSidebar isRecording />

      <div className="flex min-w-0 flex-1 flex-col justify-between px-1.5 py-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h4 className="truncate text-[16px] font-semibold text-white">产品改版体验评审会</h4>
            <span className="font-mono-tabular text-[11px] text-white/45">
              {formatClock(seconds)}
            </span>
          </div>

          <div className="mt-1 flex items-center gap-2.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
              正在录音
            </span>
            <span className="text-white/40">产品设计</span>
          </div>

          <div className="mt-2.5 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-[11px]">
            <span className="px-2.5 py-0.5 text-white/45">纪要</span>
            <span className="liquid-lens rounded-full px-2.5 py-0.5 font-medium text-white">
              转录
            </span>
            <motion.span
              key={step >= 2 ? 'n3' : 'n2'}
              animate={step >= 2 ? { color: ['#C6F972', '#ffffffd0'] } : {}}
              className="px-2.5 py-0.5 text-white/65"
            >
              记录 {step >= 3 ? 4 : step >= 2 ? 3 : 2}
            </motion.span>
          </div>
        </div>

        <div className="my-2.5 flex-1 space-y-2 overflow-hidden">
          <div className="flex items-center justify-between rounded-[10px] border border-rose-500/25 bg-rose-500/[0.08] px-2.5 py-1.5 text-[11px] text-rose-200">
            <span className="flex items-center gap-1.5 truncate">
              <Radio className="h-3 w-3 shrink-0 animate-pulse text-rose-400" />
              正在实时转写发言，可使用底部胶囊一键插旗或随手记
            </span>
            <span className="hidden shrink-0 text-[10px] text-rose-300/80 sm:inline">实时流</span>
          </div>

          <div className="rounded-[10px] border border-white/8 bg-white/[0.025] px-2.5 py-2 opacity-80">
            <div className="mb-0.5 flex items-center gap-2 text-[11px]">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#A8F03C]/15 font-mono-tabular text-[9px] font-semibold text-[#C6F972]">
                S01
              </span>
              <span className="font-medium text-white/85">林工</span>
              <span className="font-mono-tabular text-white/40">00:08:15</span>
            </div>
            <p className="pl-7 text-[11.5px] text-white/70">
              首屏直接把真机界面放上去，大家点一下绿色时间角标就能听见原声。
            </p>
          </div>

          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`rounded-[10px] border px-2.5 py-2 transition-colors duration-300 ${
                  step >= 3
                    ? 'border-amber-400/40 bg-amber-400/[0.08]'
                    : 'border-white/12 bg-white/[0.04]'
                }`}
              >
                <div className="mb-0.5 flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-400/15 font-mono-tabular text-[9px] font-semibold text-sky-300">
                      R03
                    </span>
                    <span className="font-medium text-white/90">周远</span>
                    <span className="font-mono-tabular text-white/45">00:08:42</span>
                  </div>
                  {step >= 3 && (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-medium text-amber-200"
                    >
                      <Bookmark className="h-2.5 w-2.5" />
                      已重点标记
                    </motion.span>
                  )}
                </div>
                <p className="pl-7 text-[11.5px] leading-relaxed text-white/85">
                  转录完成前绝不压缩原音，等纪要全部生成好了再在后台逐片校验压缩。
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="liquid-dock relative flex items-center justify-between gap-2 rounded-[14px] px-2.5 py-1.5 text-[11px]">
          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/15 px-2.5 py-1 text-rose-200">
            <span className="h-2 w-2 rounded-[2px] bg-rose-500" />
            <span className="font-mono-tabular">{formatClock(seconds)}</span>
          </div>

          <div className="min-w-0 flex-1 truncate px-1 text-white/80">
            {step === 1 ? (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/90"
              >
                {typedPreview}
                <span className="ml-0.5 inline-block h-3 w-0.5 animate-pulse bg-[#A8F03C] align-middle" />
              </motion.span>
            ) : step === 2 ? (
              <span className="text-[#C6F972]">✓ 已回车存入「结论」· 08:42</span>
            ) : (
              <span className="text-white/35">随手记下结论、决议或待办（回车即存）...</span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="hidden rounded-full border border-white/12 bg-white/[0.06] px-2 py-0.5 text-[10.5px] text-sky-300 sm:inline">
              ● 结论
            </span>
            <motion.span
              animate={step === 3 ? { scale: [1, 0.9, 1.05, 1] } : {}}
              transition={{ duration: 0.4 }}
              className={`relative inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${
                step === 3
                  ? 'border-amber-300/70 bg-amber-400/25 text-amber-100'
                  : 'border-amber-400/35 bg-amber-400/12 text-amber-200'
              }`}
            >
              <Bookmark className="h-3 w-3" />
              <span>重点标记</span>
              {step === 3 && (
                <motion.span
                  initial={{ x: -12, y: 12, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  className="pointer-events-none absolute right-1 bottom-0"
                >
                  <MousePointer2 className="h-4 w-4 fill-white text-black" />
                </motion.span>
              )}
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Stage 03: Authentic Post-Meeting Review Window — click 08:42 +2 -> quote unfolds -> waveform jumps & plays
 */
function StageThreeReviewDemo() {
  const [citationOpened, setCitationOpened] = useState(false)
  const [playSecond, setPlaySecond] = useState(0)

  useEffect(() => {
    setCitationOpened(false)
    setPlaySecond(0)
    const openTimer = window.setTimeout(() => {
      setCitationOpened(true)
      setPlaySecond(522)
    }, 1500)
    return () => window.clearTimeout(openTimer)
  }, [])

  useEffect(() => {
    if (!citationOpened) return
    const tick = window.setInterval(() => {
      setPlaySecond((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(tick)
  }, [citationOpened])

  const ratio = citationOpened ? Math.min(1, playSecond / 2538) : 0.04

  return (
    <div className="liquid-window flex h-full w-full gap-2.5 rounded-[20px] p-2.5">
      <MiniSidebar isRecording={false} />

      <div className="flex min-w-0 flex-1 flex-col justify-between px-1.5 py-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h4 className="truncate text-[16px] font-semibold text-white">产品改版体验评审会</h4>
            <span className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[10.5px] text-white/65">
              主题纪要
            </span>
          </div>

          <div className="mt-1 flex items-center gap-2.5 text-[11px] text-white/50">
            <span className="inline-flex items-center gap-1 font-medium text-[#C6F972]">
              <CheckCircle2 className="h-3 w-3" />
              已完成
            </span>
            <span className="font-mono-tabular">00:42:18</span>
            <span>产品设计</span>
          </div>

          <div className="mt-2.5 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-[11px]">
            <span className="liquid-lens rounded-full px-2.5 py-0.5 font-medium text-white">
              纪要
            </span>
            <span className="px-2.5 py-0.5 text-white/50">转录</span>
            <span className="px-2.5 py-0.5 text-white/50">记录 4</span>
          </div>
        </div>

        <div className="my-2.5 flex-1 overflow-hidden">
          <div className="mb-1.5 text-[11px] text-white/45">关键结论 · 3 个主题</div>

          <div className="liquid-card rounded-[12px] p-3">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#A8F03C]/40 bg-[#A8F03C]/15 font-mono-tabular text-[9.5px] font-semibold text-[#C6F972]">
                2
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-semibold text-white">
                  录音存储方案：转录完成后后台静默压缩，默认保留 20 天
                </div>
                <p className="mt-1 text-[11.5px] leading-relaxed text-white/70">
                  先以完整音质完成离线转录与整理，再在后台逐片校验压缩以省磁盘。
                  <motion.span
                    animate={
                      !citationOpened
                        ? {
                            scale: [1, 1.07, 1],
                            borderColor: [
                              'rgba(168,240,60,0.35)',
                              'rgba(168,240,60,0.85)',
                              'rgba(168,240,60,0.35)',
                            ],
                          }
                        : {}
                    }
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="relative ml-1.5 inline-flex items-center gap-1 rounded-full border border-[#A8F03C]/40 bg-[#A8F03C]/15 px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-[#C6F972]"
                  >
                    <Play className="h-2.5 w-2.5 fill-current" />
                    08:42 +2
                    {!citationOpened && (
                      <motion.span
                        initial={{ x: 24, y: 18, opacity: 0 }}
                        animate={{
                          x: [24, 4, 4],
                          y: [18, 2, 2],
                          opacity: [0, 1, 1],
                          scale: [1, 1, 0.85],
                        }}
                        transition={{ duration: 1.4, times: [0, 0.7, 0.95] }}
                        className="pointer-events-none absolute -right-2 -bottom-2 z-20"
                      >
                        <MousePointer2 className="h-4 w-4 fill-white text-black" />
                      </motion.span>
                    )}
                  </motion.span>
                </p>

                <AnimatePresence>
                  {citationOpened && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.35 }}
                      className="mt-2.5 overflow-hidden rounded-[9px] border border-white/10 bg-black/35 p-2 text-[11px]"
                    >
                      <div className="mb-1 flex items-center justify-between text-[10px] text-white/45">
                        <span>引用原文片段（2 处）</span>
                        <span className="font-mono-tabular text-[#C6F972]">从 08:42 播放</span>
                      </div>
                      <div className="space-y-1">
                        <div>
                          <span className="font-medium text-white/85">周远</span>
                          <span className="ml-1.5 font-mono-tabular text-[#C6F972]">08:42</span>
                          <p className="text-white/65">
                            转录完成前绝不压缩原音，等纪要全部生成好了再在后台逐片校验压缩。
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="liquid-dock flex items-center justify-between gap-2 rounded-[14px] px-2.5 py-1.5">
          <div className="hidden items-center gap-1.5 sm:flex">
            <Mic className="h-3 w-3 text-[#C6F972]" />
            <span className="text-[10.5px] font-medium text-white/80">混合音轨</span>
          </div>

          <div className="flex items-center gap-1">
            <RotateCcw className="h-3 w-3 text-white/45" />
            <div className="liquid-btn-accent flex h-6 w-6 items-center justify-center rounded-full">
              {citationOpened ? (
                <Pause className="h-3 w-3 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              )}
            </div>
            <RotateCw className="h-3 w-3 text-white/45" />
          </div>

          <span className="font-mono-tabular text-[10.5px] text-[#C6F972]">
            {formatClock(playSecond)}
          </span>

          <div className="flex h-5 flex-1 items-center gap-[2px]">
            {MINI_WAVEFORM.map((h, i) => {
              const barRatio = (i + 1) / MINI_WAVEFORM.length
              const active = barRatio <= ratio
              return (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-full transition-colors duration-300 ${
                    active ? 'bg-[#A8F03C]' : 'bg-white/20'
                  }`}
                />
              )
            })}
          </div>

          <span className="hidden font-mono-tabular text-[10px] text-white/40 sm:inline">
            00:42:18
          </span>
          <Volume2 className="hidden h-3 w-3 text-white/45 sm:block" />
        </div>
      </div>
    </div>
  )
}

export function DualStageSection() {
  const [activeStage, setActiveStage] = useState<number>(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % STAGES.length)
    }, STAGE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [autoPlay])

  return (
    <section id="workflow" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-20 sm:px-6 lg:pt-24">
      {/* Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-[12px] font-medium text-[#C6F972]">实际工作流</p>
          <h2 className="text-balance text-[28px] font-bold tracking-tight text-white sm:text-[38px]">
            一场会议的三个瞬间，
            <span className="text-white/45">安静且连贯。</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-white/70 transition-colors hover:text-white"
        >
          {autoPlay ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#C6F972]" />
              <span>暂停演示动画</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#C6F972]" />
              <span>继续自动播放</span>
            </>
          )}
        </button>
      </div>

      {/* Left Interactive Timeline + Right Immersive Software Motion Stage */}
      <div className="grid items-stretch gap-6 lg:grid-cols-[380px_1fr]">
        {/* Left Interactive Stage Selector */}
        <div className="flex flex-col justify-between gap-3">
          {STAGES.map((stage) => {
            const active = activeStage === stage.id
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setActiveStage(stage.id)
                  setAutoPlay(false)
                }}
                className={`group relative flex-1 cursor-pointer overflow-hidden rounded-[18px] border p-5 text-left transition-all duration-200 ${
                  active
                    ? 'border-[#A8F03C]/40 bg-white/[0.055]'
                    : 'border-white/8 bg-white/[0.015] opacity-70 hover:border-white/15 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5 text-[13px] font-semibold">
                  <span
                    className={`font-mono-tabular ${
                      active ? 'text-[#C6F972]' : 'text-white/45'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <span className={active ? 'text-white' : 'text-white/80'}>{stage.label}</span>
                </div>

                <p className="mt-2 text-[13px] leading-relaxed text-white/60">{stage.summary}</p>

                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  {active && (
                    <motion.div
                      key={`prog-${activeStage}-${autoPlay}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: autoPlay ? STAGE_DURATION_MS / 1000 : 0.35,
                        ease: 'linear',
                      }}
                      className="h-full rounded-full bg-[#A8F03C]"
                    />
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {/* Right Software Choreography Stage */}
        <div className="relative flex h-[430px] items-center justify-center sm:h-[440px]">
          <AnimatePresence mode="wait">
            {activeStage === 0 && (
              <motion.div
                key="sw-stage-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="h-full w-full"
              >
                <StageOnePopoverDemo />
              </motion.div>
            )}

            {activeStage === 1 && (
              <motion.div
                key="sw-stage-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="h-full w-full"
              >
                <StageTwoLiveDemo />
              </motion.div>
            )}

            {activeStage === 2 && (
              <motion.div
                key="sw-stage-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="h-full w-full"
              >
                <StageThreeReviewDemo />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
