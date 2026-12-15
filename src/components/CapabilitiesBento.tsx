import { CloudOff, HardDrive, KeyRound, Lock } from 'lucide-react'

export function CapabilitiesBento() {
  return (
    <section id="privacy" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-20 sm:px-6 lg:pt-24">
      {/* Header */}
      <div className="mb-10 max-w-[660px]">
        <p className="mb-2.5 text-[12.5px] font-medium text-[#C6F972]">数据与隐私边界</p>
        <h2 className="text-balance text-[28px] font-bold tracking-tight text-white sm:text-[38px]">
          你的电脑之外，
          <span className="text-white/45">没有你的会议副本。</span>
        </h2>
        <p className="mt-3 text-[14.5px] leading-relaxed text-white/58">
          不建云端账号，也不设网盘。录音、声纹与逐字稿全部留在本地；需要整理纪要时，由你自行填入 API Key 直连大模型。
        </p>
      </div>

      {/* Single Unified Boundary View */}
      <div className="liquid-window rounded-[24px] p-6 sm:p-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.1fr_auto_1fr]">
          {/* Left: What stays strictly on user's Mac */}
          <div className="rounded-[18px] border border-[#A8F03C]/25 bg-gradient-to-br from-[#A8F03C]/[0.06] to-black/35 p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-white">
                <HardDrive className="h-4 w-4 text-[#C6F972]" />
                你的 Mac 本机
              </span>
              <span className="text-[12px] text-emerald-300">完全由你掌控</span>
            </div>

            <ul className="space-y-4 text-[13.5px]">
              <li className="border-b border-white/8 pb-4">
                <div className="font-medium text-white">录音、声纹与离线逐字稿</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-white/58">
                  音频采集、认人与转写全在本机完成，转完后台静默压缩省空间，词库越用越准。
                </p>
              </li>
              <li className="border-b border-white/8 pb-4">
                <div className="font-medium text-white">只采音轨不录屏 · 本地 Agent 只读纪要</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-white/58">
                  仅采集声音绝不截屏；授权本地 AI 助手读取摘要续写工作流时，原始录音永不开放。
                </p>
              </li>
              <li>
                <div className="font-medium text-white">API Key 存 macOS 钥匙串</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-white/58">
                  你填入的密钥由系统钥匙串加密保存，不经过 Takeaway 中转或留存。
                </p>
              </li>
            </ul>
          </div>

          {/* Center: Clean Physical Boundary */}
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-2 rounded-full border border-white/12 bg-black/45 px-3.5 py-2 text-[11.5px] text-white/60 lg:flex-col lg:rounded-[16px] lg:px-2.5 lg:py-6">
              <Lock className="h-3.5 w-3.5 text-rose-300" />
              <span className="lg:[writing-mode:vertical-rl]">物理隔离</span>
            </div>
          </div>

          {/* Right: External & Cloud Boundary */}
          <div className="flex flex-col justify-between rounded-[18px] border border-dashed border-white/14 bg-black/25 p-6">
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-white/85">
                  <CloudOff className="h-4 w-4 text-white/45" />
                  外部与云端
                </span>
                <span className="rounded-full border border-white/12 px-2.5 py-0.5 text-[11.5px] text-white/65">
                  Takeaway 服务器 0 留存
                </span>
              </div>

              <ul className="space-y-4 text-[13.5px]">
                <li className="border-b border-white/8 pb-4">
                  <div className="inline-flex items-center gap-1.5 font-medium text-white">
                    <KeyRound className="h-3.5 w-3.5 text-[#C6F972]" />
                    <span>不默认内置 Key，需用户自行填入</span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/58">
                    软件不附带、不代付任何模型额度。只在你填入自己的 API Key（如 DeepSeek、Qwen 等）并点击整理时，直连对应模型接口。
                  </p>
                </li>
                <li>
                  <div className="font-medium text-white">断网可完整录转，联网也只发文本</div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/58">
                    录音与转写可 0 字节外发；调用自填模型生成纪要时，仅传出纯文本内容。
                  </p>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-[12px] text-white/50">
              <span>任何状态下</span>
              <span className="text-rose-300">原始录音均不离开本机</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
