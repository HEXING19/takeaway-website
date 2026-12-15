import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Flag,
  Mic,
  Pause,
  Play,
  Radio,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  X,
} from 'lucide-react'
import {
  ACTION_TEMPLATE_ITEMS,
  INITIAL_NOTES,
  RESEARCH_SUMMARY_TOPICS,
  SPEAKER_STATS,
  SUMMARY_TEMPLATES,
  SUMMARY_TOPICS,
  TRANSCRIPT_LINES,
  type NoteRecord,
  type SandboxMode,
} from '../data/botlessData'

const WAVEFORM_BARS = [
  18, 34, 52, 40, 68, 86, 62, 30, 44, 78, 92, 54, 36, 26, 60, 84, 72, 42, 24, 50,
  74, 90, 64, 38, 28, 56, 80, 48, 32, 66, 88, 58, 34, 46, 70, 52, 28, 40, 62, 36,
]

const MEETINGS_LIST = [
  {
    id: 'm1',
    title: '产品改版体验评审会',
    category: '产品设计',
    participants: '4 位发言人',
    defaultTemplate: 'general',
  },
  {
    id: 'm2',
    title: '用户访谈 · 设计师 Kimi',
    category: '用户调研',
    participants: '2 位发言人',
    defaultTemplate: 'research',
  },
]

const TAG_BADGE_STYLE: Record<NoteRecord['tag'], string> = {
  重点标记: 'border-amber-400/35 bg-amber-400/12 text-amber-300',
  结论: 'border-sky-400/35 bg-sky-400/12 text-sky-300',
  决议: 'border-violet-400/35 bg-violet-400/12 text-violet-300',
  想法: 'border-amber-300/35 bg-amber-300/12 text-amber-200',
  待办: 'border-[#A8F03C]/40 bg-[#A8F03C]/14 text-[#C6F972]',
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function InteractiveShowcase() {
  const [mode, setMode] = useState<SandboxMode>('review')
  const [reviewTab, setReviewTab] = useState<'summary' | 'transcript' | 'notes'>('summary')
  const [summaryFormat, setSummaryFormat] = useState<'topic' | 'action'>('topic')
  const [activeMeetingId, setActiveMeetingId] = useState('m1')
  const [expandedTopicIdx, setExpandedTopicIdx] = useState<number | null>(null)
  const [speakerFilter, setSpeakerFilter] = useState<string>('全部')
  const [notesFilter, setNotesFilter] = useState<string>('全部')

  // Template Popover state
  const [templateMenuOpen, setTemplateMenuOpen] = useState(false)
  const [appliedTemplateId, setAppliedTemplateId] = useState('general')
  const [draftTemplateId, setDraftTemplateId] = useState('research')

  // Audio playback state
  const [isPlaying, setIsPlaying] = useState(false)
  const [playheadSec, setPlayheadSec] = useState(522)
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25 | 1.5>(1)

  // Live recording state
  const [liveSec, setLiveSec] = useState(1275)
  const [segmentCount, setSegmentCount] = useState(2)
  const [notes, setNotes] = useState<NoteRecord[]>(INITIAL_NOTES)
  const [liveNoteText, setLiveNoteText] = useState('')
  const [liveNoteTag, setLiveNoteTag] = useState<NoteRecord['tag']>('结论')

  // Voiceprint drawer interaction
  const [selectedSpeakerCode, setSelectedSpeakerCode] = useState<string | null>(null)
  const [speakerAlias, setSpeakerAlias] = useState('林工')
  const [enrolledSpeakers, setEnrolledSpeakers] = useState<Record<string, string>>({})

  const [toast, setToast] = useState<string | null>(null)

  const activeMeeting = useMemo(
    () => MEETINGS_LIST.find((m) => m.id === activeMeetingId) ?? MEETINGS_LIST[0],
    [activeMeetingId],
  )

  const activeTemplate = useMemo(
    () => SUMMARY_TEMPLATES.find((t) => t.id === appliedTemplateId) ?? SUMMARY_TEMPLATES[0],
    [appliedTemplateId],
  )

  const draftTemplate = useMemo(
    () => SUMMARY_TEMPLATES.find((t) => t.id === draftTemplateId) ?? SUMMARY_TEMPLATES[6],
    [draftTemplateId],
  )

  const displayedTopics = useMemo(() => {
    if (appliedTemplateId === 'research' || activeMeetingId === 'm2') {
      return RESEARCH_SUMMARY_TOPICS
    }
    return SUMMARY_TOPICS
  }, [appliedTemplateId, activeMeetingId])

  const triggerToast = (msg: string) => setToast(msg)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setPlayheadSec((prev) => (prev + 1 >= 2538 ? 0 : prev + 1))
    }, 1000 / playbackSpeed)
    return () => window.clearInterval(timer)
  }, [isPlaying, playbackSpeed])

  useEffect(() => {
    if (mode !== 'live') return
    const timer = window.setInterval(() => {
      setLiveSec((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [mode])

  const jumpToTimestamp = (sec: number, label?: string) => {
    setPlayheadSec(sec)
    setIsPlaying(true)
    if (label) {
      triggerToast(`已定位至 ${label}，开始回听原声`)
    }
  }

  const handleAddNote = (text: string, tag: NoteRecord['tag'], sec: number) => {
    const clean = text.trim()
    if (!clean) return
    const newItem: NoteRecord = {
      id: `n-${Date.now()}`,
      tag,
      time: `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`,
      seconds: sec,
      content: clean,
    }
    setNotes((prev) => [newItem, ...prev])
    triggerToast(`已记录「${tag}」并关联时间戳 ${newItem.time}`)
  }

  const handleFlagMoment = () => {
    const tStr = `${String(Math.floor(liveSec / 60)).padStart(2, '0')}:${String(liveSec % 60).padStart(2, '0')}`
    const flagged: NoteRecord = {
      id: `flag-${Date.now()}`,
      tag: '重点标记',
      time: tStr,
      seconds: liveSec,
      content: '“选模板的时候右边直接预览四个模块，会后待办按分段自动分组。”（实时插旗）',
    }
    setNotes((prev) => [flagged, ...prev])
    triggerToast(`已在 ${tStr} 插旗标记，已同步至「重点标记」`)
  }

  const filteredTranscript = useMemo(() => {
    if (speakerFilter === '全部') return TRANSCRIPT_LINES
    return TRANSCRIPT_LINES.filter((line) => line.speaker === speakerFilter)
  }, [speakerFilter])

  const filteredNotes = useMemo(() => {
    if (notesFilter === '全部') return notes
    return notes.filter((n) => n.tag === notesFilter)
  }, [notes, notesFilter])

  const activeSpeakerStat = useMemo(
    () => SPEAKER_STATS.find((s) => s.code === selectedSpeakerCode) ?? SPEAKER_STATS[0],
    [selectedSpeakerCode],
  )

  const progressRatio = Math.min(1, Math.max(0.03, playheadSec / 2538))

  return (
    <div id="sandbox" className="relative w-full scroll-mt-24">
      {/* Ambient liquid horizon glow behind window */}
      <div
        className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-8 -z-10 opacity-80 blur-3xl"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(52% 55% at 25% 32%, rgba(86, 130, 175, 0.24), transparent 70%), radial-gradient(45% 50% at 78% 68%, rgba(214, 138, 72, 0.22), transparent 72%), radial-gradient(35% 35% at 50% 50%, rgba(168, 240, 60, 0.08), transparent 70%)',
        }}
      />

      {/* Self-contained macOS Liquid Glass App Window (Sized cleanly to fit 100% above the fold!) */}
      <div className="liquid-window relative overflow-hidden rounded-[22px] p-2.5 sm:p-3">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="liquid-popover absolute bottom-[64px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] text-white/95"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#A8F03C]" />
              <span className="whitespace-nowrap">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top macOS Title Bar inside Window */}
        <div className="mb-2 flex items-center justify-between border-b border-white/8 px-2 pb-2">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            </div>
            <span className="text-[12px] font-medium text-white/70">Takeaway</span>
          </div>

          {/* Quick switch between 2 non-sensitive sample meetings */}
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-[11px]">
            {MEETINGS_LIST.map((m) => {
              const active = m.id === activeMeetingId
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setActiveMeetingId(m.id)
                    setAppliedTemplateId(m.defaultTemplate)
                    setDraftTemplateId(m.defaultTemplate)
                    setExpandedTopicIdx(null)
                    setMode('review')
                  }}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 transition-colors ${
                    active ? 'bg-white/14 font-medium text-white' : 'text-white/50 hover:text-white'
                  }`}
                >
                  {m.category}示例
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Workspace Body (Compact 480px height so entire window + switcher fits above fold!) */}
        <div className="relative flex h-[470px] flex-col justify-between overflow-hidden rounded-[16px] px-2 py-1 sm:h-[485px] sm:px-3">
          {/* Header */}
          <div className="shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[18px] font-semibold tracking-tight text-white sm:text-[19px]">
                {activeMeeting.title}
              </h3>
              <button
                type="button"
                onClick={() => setMode('voiceprint')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] text-white/75 transition-colors hover:border-[#A8F03C]/40 hover:text-white"
              >
                <Users className="h-3 w-3 text-[#C6F972]" />
                <span>{activeMeeting.participants} · 识别声纹</span>
              </button>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-white/55">
              {mode === 'live' ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-rose-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
                  正在安静记录 · 分段 {segmentCount}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#C6F972]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  已整理完成
                </span>
              )}
              <span className="font-mono-tabular">
                {mode === 'live' ? formatTime(liveSec) : '00:42:18'}
              </span>
              <span>{activeMeeting.category}</span>
            </div>

            {/* Tabs + Template Picker */}
            <div className="relative mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-0.5">
                {(
                  [
                    { id: 'summary', label: '纪要' },
                    { id: 'transcript', label: '逐字稿' },
                    { id: 'notes', label: `重点标记 ${notes.length}` },
                  ] as const
                ).map((tab) => {
                  const active =
                    (mode === 'live' && tab.id === 'transcript') ||
                    (mode !== 'live' && reviewTab === tab.id)
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        if (mode === 'live') setMode('review')
                        setReviewTab(tab.id)
                        setTemplateMenuOpen(false)
                      }}
                      className={`relative cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors ${
                        active ? 'text-white' : 'text-white/55 hover:text-white/85'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sandbox-tab-lens"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="liquid-lens absolute inset-0 rounded-full"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              {mode !== 'live' && reviewTab === 'summary' && (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setTemplateMenuOpen(false)
                      setSummaryFormat((f) => (f === 'topic' ? 'action' : 'topic'))
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-white/80 hover:bg-white/[0.09]"
                  >
                    <span>{summaryFormat === 'topic' ? '主题纪要' : '待办与决议'}</span>
                    <ChevronDown className="h-3 w-3 text-white/45" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setTemplateMenuOpen((o) => !o)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 transition-colors ${
                      templateMenuOpen
                        ? 'border-[#A8F03C]/45 bg-[#A8F03C]/12 text-[#C6F972]'
                        : 'border-white/12 bg-white/[0.05] text-white/80 hover:bg-white/[0.09]'
                    }`}
                  >
                    <span>模板：{activeTemplate.name}</span>
                    <ChevronDown className="h-3 w-3 opacity-60" />
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerToast('已复制结构化 Markdown 纪要（含原声时间点）')}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-2 py-1 text-white/75 hover:text-white"
                    title="复制纪要"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                </div>
              )}

              {/* 7-Template Picker Popover */}
              <AnimatePresence>
                {templateMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    className="liquid-popover absolute top-10 right-0 z-30 w-full max-w-[490px] rounded-[16px] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-white/90">选择纪要模板（实时预览章节）</span>
                      <span className="text-white/45">当前：{activeTemplate.name}</span>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-[156px_1fr]">
                      <div className="space-y-0.5">
                        {SUMMARY_TEMPLATES.map((tpl) => {
                          const selected = draftTemplateId === tpl.id
                          return (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() => setDraftTemplateId(tpl.id)}
                              className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-1 text-left text-[11.5px] transition-colors ${
                                selected
                                  ? 'liquid-lens text-white'
                                  : 'text-white/65 hover:bg-white/[0.05] hover:text-white'
                              }`}
                            >
                              <span>{tpl.name}</span>
                              {selected && <Check className="h-3 w-3 text-[#A8F03C]" />}
                            </button>
                          )
                        })}
                      </div>

                      <div className="flex flex-col justify-between rounded-[12px] border border-white/10 bg-black/35 p-2.5">
                        <div>
                          <div className="text-[13px] font-semibold text-white">
                            {draftTemplate.name}
                          </div>
                          <p className="mt-0.5 text-[10.5px] text-white/55">{draftTemplate.desc}</p>

                          <div className="mt-2 space-y-1">
                            {draftTemplate.modules.map((mod) => (
                              <div
                                key={mod.num}
                                className="flex items-baseline gap-2 rounded-[7px] bg-white/[0.04] px-2 py-1 text-[10.5px]"
                              >
                                <span className="font-mono-tabular text-[#C6F972]">
                                  {mod.num}
                                </span>
                                <span className="shrink-0 font-medium text-white/90">
                                  {mod.title}
                                </span>
                                <span className="truncate text-white/50">{mod.detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-2.5 flex items-center justify-end gap-1.5 border-t border-white/10 pt-2">
                          <button
                            type="button"
                            onClick={() => setTemplateMenuOpen(false)}
                            className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] text-white/60 hover:text-white"
                          >
                            取消
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAppliedTemplateId(draftTemplateId)
                              setTemplateMenuOpen(false)
                              setSummaryFormat('topic')
                              triggerToast(`已切换为「${draftTemplate.name}」视角重新整理`)
                            }}
                            className="liquid-btn-accent cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold"
                          >
                            应用此模板
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="glass-scroll scroll-fade-bottom relative my-2.5 flex-1 overflow-y-auto pr-1">
            {mode === 'live' ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-rose-500/25 bg-rose-500/[0.08] px-3 py-2 text-[11.5px]">
                  <span className="flex items-center gap-2 text-rose-200">
                    <Radio className="h-3.5 w-3.5 animate-pulse text-rose-400" />
                    开会中实时转写：切换议题可标记新段落，听到重点一键插旗
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSegmentCount((c) => c + 1)
                      triggerToast(`已标记「段落 ${segmentCount + 1}」，会后待办将按段落归组`)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/15"
                  >
                    <Flag className="h-3 w-3 text-[#C6F972]" />
                    <span>标记分段</span>
                  </button>
                </div>

                {TRANSCRIPT_LINES.slice(0, 3).map((line) => (
                  <div
                    key={line.id}
                    className="rounded-[12px] border border-white/8 bg-white/[0.03] px-3 py-2"
                  >
                    <div className="mb-1 flex items-center gap-2 text-[11px]">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 font-mono-tabular text-[9.5px] text-white/85">
                        {line.code}
                      </span>
                      <span className="font-medium text-white/85">{line.speaker}</span>
                      <span className="font-mono-tabular text-white/40">{line.time}</span>
                    </div>
                    <p className="pl-7 text-[12px] leading-relaxed text-white/80">{line.text}</p>
                  </div>
                ))}
              </div>
            ) : reviewTab === 'summary' ? (
              summaryFormat === 'topic' ? (
                <div className="space-y-2">
                  <div className="text-[11.5px] text-white/50">
                    核心结论 · 模板「{activeTemplate.name}」（点击绿色角标直接回听原声）
                  </div>
                  {displayedTopics.map((topic) => {
                    const expanded = expandedTopicIdx === topic.index
                    return (
                      <article
                        key={topic.index}
                        className="liquid-card rounded-[13px] p-3 transition-colors hover:border-white/16"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#A8F03C]/35 bg-[#A8F03C]/12 font-mono-tabular text-[10.5px] font-semibold text-[#C6F972]">
                            {topic.index}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-[13px] font-semibold leading-snug text-white">
                              {topic.title}
                            </h4>
                            <ul className="mt-1.5 space-y-1 text-[12px] leading-relaxed text-white/72">
                              {topic.bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/35" />
                                  <span>
                                    {b}
                                    {i === topic.bullets.length - 1 && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setExpandedTopicIdx(expanded ? null : topic.index)
                                          jumpToTimestamp(topic.citationSeconds, topic.citationTime)
                                        }}
                                        className="ml-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#A8F03C]/35 bg-[#A8F03C]/12 px-2 py-0.5 font-mono-tabular text-[10.5px] font-medium text-[#C6F972] transition-colors hover:bg-[#A8F03C]/22"
                                      >
                                        <Play className="h-2.5 w-2.5 fill-current" />
                                        {topic.citationLabel}
                                      </button>
                                    )}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <AnimatePresence>
                              {expanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-2.5 rounded-[10px] border border-white/10 bg-black/25 p-2">
                                    <div className="mb-1 flex items-center justify-between text-[10.5px] text-white/45">
                                      <span>引用原文片段（{topic.quotes.length} 处）</span>
                                      <span className="font-mono-tabular text-[#C6F972]">
                                        从 {topic.citationTime} 播放
                                      </span>
                                    </div>
                                    <div className="space-y-1">
                                      {topic.quotes.map((q) => (
                                        <button
                                          key={q.id}
                                          type="button"
                                          onClick={() => jumpToTimestamp(q.seconds, q.time)}
                                          className="block w-full cursor-pointer rounded-[7px] px-2 py-1 text-left transition-colors hover:bg-white/[0.06]"
                                        >
                                          <div className="flex items-center gap-2 text-[10.5px]">
                                            <span className="font-medium text-white/85">
                                              {q.speaker}
                                            </span>
                                            <span className="font-mono-tabular text-[#C6F972]">
                                              {q.time}
                                            </span>
                                          </div>
                                          <p className="mt-0.5 text-[11px] leading-relaxed text-white/65">
                                            {q.text}
                                          </p>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-[11.5px] text-white/50">
                    按来源段落分组的决议与待办 · 保留对应录音时间点
                  </div>
                  {ACTION_TEMPLATE_ITEMS.map((item, idx) => (
                    <div
                      key={idx}
                      className="liquid-card flex items-start justify-between gap-3 rounded-[13px] p-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="inline-block rounded-full border border-[#A8F03C]/35 bg-[#A8F03C]/12 px-2 py-0.5 text-[10px] font-medium text-[#C6F972]">
                            {item.type}
                          </span>
                          <span className="font-mono-tabular text-[10.5px] text-white/45">
                            {item.segment}
                          </span>
                        </div>
                        <p className="mt-1 text-[12.5px] font-medium text-white">{item.title}</p>
                        <p className="mt-0.5 text-[11px] text-white/50">
                          归属：{item.owner} · 原文 {item.citation}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => jumpToTimestamp(item.seconds, item.citation)}
                        className="shrink-0 cursor-pointer rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono-tabular text-[10.5px] text-white/75 hover:border-[#A8F03C]/40 hover:text-[#C6F972]"
                      >
                        ▶ {item.citation}
                      </button>
                    </div>
                  ))}
                </div>
              )
            ) : reviewTab === 'transcript' ? (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {['全部', '林工 · 产品负责', '陈敏 · 体验设计', '周远 · 客户端开发'].map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpeakerFilter(sp)}
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] transition-colors ${
                        speakerFilter === sp
                          ? 'bg-white/14 text-white ring-1 ring-white/20'
                          : 'bg-white/[0.04] text-white/55 hover:text-white/85'
                      }`}
                    >
                      {sp === '全部' ? '全部发言人' : sp}
                    </button>
                  ))}
                </div>

                {filteredTranscript.map((line) => (
                  <div
                    key={line.id}
                    className="group rounded-[12px] border border-white/8 bg-white/[0.028] p-2.5 transition-colors hover:border-white/16 hover:bg-white/[0.05]"
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono-tabular text-[9.5px] font-semibold ${
                            line.isRemote
                              ? 'bg-sky-400/15 text-sky-300'
                              : 'bg-[#A8F03C]/15 text-[#C6F972]'
                          }`}
                        >
                          {line.code}
                        </span>
                        <span className="font-medium text-white/90">
                          {enrolledSpeakers[line.code] ?? line.speaker}
                        </span>
                        <button
                          type="button"
                          onClick={() => jumpToTimestamp(line.seconds, line.time)}
                          className="cursor-pointer font-mono-tabular text-[10.5px] text-white/45 hover:text-[#C6F972]"
                        >
                          {line.time}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSpeakerCode(line.code)
                          setMode('voiceprint')
                        }}
                        className="cursor-pointer rounded-full border border-[#A8F03C]/30 bg-[#A8F03C]/10 px-2 py-0.5 text-[10.5px] text-[#C6F972]"
                      >
                        录入声纹
                      </button>
                    </div>
                    <p className="pl-7 text-[12px] leading-relaxed text-white/78">{line.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {(['全部', '重点标记', '结论', '决议', '待办'] as const).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setNotesFilter(tag)}
                        className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] transition-colors ${
                          notesFilter === tag
                            ? 'bg-white/14 text-white'
                            : 'bg-white/[0.04] text-white/55 hover:text-white'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerToast(`已将 ${notes.length} 条人工记录融入纪要重生成`)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#A8F03C]/40 bg-[#A8F03C]/15 px-2.5 py-1 text-[11px] font-medium text-[#C6F972] hover:bg-[#A8F03C]/24"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>融入纪要</span>
                  </button>
                </div>

                {filteredNotes.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-[12px] border p-2.5 ${
                      n.tag === '重点标记'
                        ? 'border-amber-400/25 bg-amber-400/[0.06]'
                        : 'border-white/8 bg-white/[0.03]'
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${TAG_BADGE_STYLE[n.tag]}`}
                      >
                        {n.tag === '重点标记' && <Bookmark className="h-2.5 w-2.5" />}
                        {n.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToTimestamp(n.seconds, n.time)}
                        className="cursor-pointer font-mono-tabular text-[10.5px] text-white/55 hover:text-[#C6F972]"
                      >
                        ▶ {n.time}
                      </button>
                    </div>
                    <p className="text-[12px] leading-relaxed text-white/85">{n.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Dock */}
          {mode === 'live' ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleAddNote(liveNoteText, liveNoteTag, liveSec)
                setLiveNoteText('')
              }}
              className="liquid-dock flex flex-wrap items-center gap-2 rounded-[15px] px-3 py-2 sm:flex-nowrap"
            >
              <button
                type="button"
                onClick={() => {
                  setMode('review')
                  triggerToast('录音已保存，进入会后复盘')
                }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-rose-500/35 bg-rose-500/15 px-3 py-1 text-[11.5px] font-medium text-rose-200 hover:bg-rose-500/25"
              >
                <span className="h-2 w-2 rounded-[2px] bg-rose-500" />
                <span className="font-mono-tabular">{formatTime(liveSec)}</span>
              </button>

              <input
                type="text"
                value={liveNoteText}
                onChange={(e) => setLiveNoteText(e.target.value)}
                placeholder="随手记下结论、决议或待办（回车即存）..."
                className="min-w-[140px] flex-1 bg-transparent px-1 text-[11.5px] text-white caret-[#A8F03C] placeholder:text-white/40 focus:outline-none"
              />

              <div className="flex items-center gap-1.5">
                <select
                  value={liveNoteTag}
                  onChange={(e) => setLiveNoteTag(e.target.value as NoteRecord['tag'])}
                  aria-label="选择速记类型"
                  className="cursor-pointer rounded-full border border-white/12 bg-white/[0.06] px-2 py-1 text-[11px] text-sky-300 focus:outline-none"
                >
                  <option value="结论" className="bg-[#16181F]">结论</option>
                  <option value="决议" className="bg-[#16181F]">决议</option>
                  <option value="想法" className="bg-[#16181F]">想法</option>
                  <option value="待办" className="bg-[#16181F]">待办</option>
                </select>
                <button
                  type="button"
                  onClick={handleFlagMoment}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 text-[11px] font-medium text-amber-200 hover:bg-amber-400/22"
                >
                  <Bookmark className="h-3 w-3" />
                  <span>重点标记</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="liquid-dock flex flex-wrap items-center justify-between gap-2 rounded-[15px] px-3 py-1.5">
              <div className="hidden items-center gap-2 sm:flex">
                <Mic className="h-3.5 w-3.5 text-[#C6F972]" />
                <span className="text-[11px] font-medium text-white/85">混合音轨</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPlayheadSec((p) => Math.max(0, p - 15))}
                  className="cursor-pointer p-1 text-white/55 hover:text-white"
                  aria-label="后退 15 秒"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="liquid-btn-accent flex h-7 w-7 cursor-pointer items-center justify-center rounded-full"
                  aria-label={isPlaying ? '暂停' : '播放'}
                >
                  {isPlaying ? (
                    <Pause className="h-3 w-3 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPlayheadSec((p) => Math.min(2538, p + 15))}
                  className="cursor-pointer p-1 text-white/55 hover:text-white"
                  aria-label="快进 15 秒"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex min-w-[120px] flex-1 items-center gap-2">
                <span className="font-mono-tabular text-[10.5px] text-white/75">
                  {formatTime(playheadSec)}
                </span>
                <div
                  className="flex h-6 flex-1 cursor-pointer items-center gap-[2px]"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
                    setPlayheadSec(Math.round(ratio * 2538))
                    setIsPlaying(true)
                  }}
                  title="点击波形任意位置跳转"
                >
                  {WAVEFORM_BARS.map((h, i) => {
                    const barRatio = (i + 1) / WAVEFORM_BARS.length
                    const active = barRatio <= progressRatio
                    return (
                      <span
                        key={i}
                        style={{ height: `${Math.max(20, h)}%` }}
                        className={`flex-1 rounded-full transition-colors ${
                          active ? 'bg-[#A8F03C]' : 'bg-white/20'
                        }`}
                      />
                    )
                  })}
                </div>
                <span className="hidden font-mono-tabular text-[10.5px] text-white/40 sm:inline">
                  00:42:18
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setPlaybackSpeed((s) => (s === 1 ? 1.25 : s === 1.25 ? 1.5 : 1))
                  }
                  className="cursor-pointer rounded-full px-2 py-0.5 font-mono-tabular text-[10.5px] text-white/65 hover:bg-white/10 hover:text-white"
                >
                  {playbackSpeed.toFixed(playbackSpeed === 1 ? 1 : 2)}x
                </button>
                <Volume2 className="hidden h-3.5 w-3.5 text-white/50 sm:block" />
              </div>
            </div>
          )}

          {/* Right Drawer: Attendees & Voiceprint Enrollment */}
          <AnimatePresence>
            {mode === 'voiceprint' && (
              <motion.div
                initial={{ x: '100%', opacity: 0.5 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                className="liquid-sheet absolute inset-y-0 right-0 z-20 flex w-full max-w-[330px] flex-col justify-between rounded-[18px] p-4"
              >
                {selectedSpeakerCode === null ? (
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-3 flex items-start justify-between">
                        <div>
                          <h4 className="text-[14.5px] font-semibold text-white">参会发言统计</h4>
                          <p className="text-[11px] text-white/50">
                            按发言时长降序 · 录一次声纹下次自动认人
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMode('review')}
                          className="cursor-pointer rounded-full border border-white/12 bg-white/[0.06] p-1 text-white/65 hover:text-white"
                          aria-label="关闭抽屉"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        {SPEAKER_STATS.map((sp) => {
                          const named = enrolledSpeakers[sp.code]
                          return (
                            <div
                              key={sp.code}
                              className="rounded-[12px] border border-white/10 bg-white/[0.04] p-2.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 font-mono-tabular text-[10px] font-semibold text-white">
                                    {sp.code}
                                  </span>
                                  <div>
                                    <div className="text-[12px] font-medium text-white">
                                      {named ? `${named}（${sp.code}）` : sp.name}
                                    </div>
                                    <div className="font-mono-tabular text-[10.5px] text-white/45">
                                      发言 {sp.duration}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <span className="font-mono-tabular text-[10.5px] text-white/60">
                                    {sp.percent}%
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedSpeakerCode(sp.code)
                                      setSpeakerAlias(named ?? sp.name.split(' · ')[0])
                                    }}
                                    className="cursor-pointer rounded-full border border-[#A8F03C]/35 bg-[#A8F03C]/12 px-2.5 py-0.5 text-[10.5px] font-medium text-[#C6F972] hover:bg-[#A8F03C]/24"
                                  >
                                    {named ? '已录入' : '录入'}
                                  </button>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div className="rounded-[11px] border border-white/10 bg-white/[0.03] p-2.5 text-[11px] text-white/55">
                      声纹向量完全在你的 Mac 本地提取，不会上传任何声音样本。
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedSpeakerCode(null)}
                          className="cursor-pointer text-[11.5px] text-white/65 hover:text-white"
                        >
                          ← 返回发言统计
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSpeakerCode(null)
                            setMode('review')
                          }}
                          className="cursor-pointer rounded-full border border-white/12 bg-white/[0.06] p-1 text-white/65 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <h4 className="text-[15px] font-semibold text-white">录入发言人</h4>
                      <p className="mt-0.5 text-[11px] text-[#C6F972]">
                        {activeSpeakerStat.name} · 本次共 {activeSpeakerStat.utterances} 处发言
                      </p>

                      <div className="mt-3 space-y-2.5">
                        <div className="rounded-[12px] border border-white/10 bg-white/[0.04] p-2.5">
                          <label className="block text-[10.5px] text-white/50">发言人姓名</label>
                          <input
                            type="text"
                            value={speakerAlias}
                            onChange={(e) => setSpeakerAlias(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#A8F03C]/60 bg-black/30 px-2.5 py-1 text-[12.5px] text-white caret-[#A8F03C] focus:outline-none"
                          />
                        </div>

                        <div className="rounded-[12px] border border-white/10 bg-white/[0.04] p-2.5">
                          <div className="flex items-center justify-between text-[10.5px]">
                            <span className="text-white/55">声音样本片段</span>
                            <span className="font-mono-tabular text-[#C6F972]">
                              {activeSpeakerStat.sampleLen}
                            </span>
                          </div>
                          <div className="mt-2 rounded-[9px] border border-[#A8F03C]/30 bg-[#A8F03C]/[0.06] p-2">
                            <div className="flex items-center justify-between gap-2 text-[11px] text-white/90">
                              <span className="inline-flex items-center gap-1 font-medium">
                                <Check className="h-3 w-3 text-[#A8F03C]" />
                                清晰语段
                              </span>
                              <span className="font-mono-tabular text-[10px] text-white/50">
                                {activeSpeakerStat.sampleRange}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed text-white/65">
                              {activeSpeakerStat.samplePhrase}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="mb-2.5 flex items-center gap-1.5 text-[10.5px] text-white/45">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                        <span>仅在本机读取声音特征，不修改或上传原录音</span>
                      </div>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSpeakerCode(null)}
                          className="liquid-btn-glass cursor-pointer rounded-full px-3 py-1 text-[11.5px] text-white/80"
                        >
                          取消
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const cleanName = speakerAlias.trim() || '林工'
                            setEnrolledSpeakers((prev) => ({
                              ...prev,
                              [activeSpeakerStat.code]: cleanName,
                            }))
                            triggerToast(`已记住 ${cleanName} 的声纹，下次开会自动匹配`)
                            setSelectedSpeakerCode(null)
                            setMode('review')
                          }}
                          className="liquid-btn-accent cursor-pointer rounded-full px-3.5 py-1 text-[11.5px] font-semibold"
                        >
                          确认录入
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Focused 3-Mode Switcher right below window */}
      <div className="mt-3 flex justify-center">
        <div className="liquid-dock inline-flex flex-wrap items-center justify-center gap-1 rounded-full p-1">
          {(
            [
              { id: 'review', label: '纪要与原声溯源', icon: CheckCircle2, dot: 'text-[#C6F972]' },
              { id: 'live', label: '开会中静默记录', icon: Radio, dot: 'text-rose-400' },
              { id: 'voiceprint', label: '谁说了什么（声纹）', icon: Users, dot: 'text-sky-300' },
            ] as const
          ).map((item) => {
            const Icon = item.icon
            const active = mode === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMode(item.id)
                  setTemplateMenuOpen(false)
                  if (item.id === 'voiceprint') setSelectedSpeakerCode(null)
                }}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                  active ? 'text-white' : 'text-white/55 hover:text-white/90'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sandbox-mode-lens"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="liquid-lens absolute inset-0 rounded-full"
                  />
                )}
                <Icon className={`relative z-10 h-3.5 w-3.5 ${item.dot}`} />
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
