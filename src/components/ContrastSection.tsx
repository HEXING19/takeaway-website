import { ArrowRight, Headphones, Layers3, Mic, Sparkles } from 'lucide-react'
import { SUPPORTED_PLATFORMS } from '../data/botlessData'

const WAVE_BARS = [28, 44, 72, 92, 54, 86, 62, 38, 76, 95, 58, 42, 68, 48, 30]

export function ContrastSection() {
  return (
    <section id="why" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-20 sm:px-6 lg:pt-24">
      {/* Unified Editorial Header */}
      <div className="mb-8 max-w-[680px]">
        <p className="mb-2.5 text-[12.5px] font-medium text-[#C6F972]">为什么用 Takeaway</p>
        <h2 className="text-balance text-[28px] font-bold tracking-tight text-white/45 sm:text-[38px]">
          别的工具只帮你记下来，
          <span className="block text-white">Takeaway 让你敢直接用。</span>
        </h2>
        <p className="mt-3 text-[14.5px] leading-relaxed text-white/58">
          不挑会议软件，也不只给一段似是而非的总结——从多端收音、原声对齐到会后接力，一次打通。
        </p>
      </div>

      {/* Unified 3-Pillar Liquid Glass Bento Canvas */}
      <div className="liquid-window overflow-hidden rounded-[24px]">
        <div className="grid divide-y divide-white/8 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Pillar 01: Multi-source capture */}
          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              {/* Compact Visual Schematic */}
              <div className="mb-6 flex h-[132px] flex-col justify-between rounded-[16px] border border-white/8 bg-black/35 p-4">
                <div className="flex flex-wrap gap-1.5">
                  {SUPPORTED_PLATFORMS.map((name) => (
                    <span
                      key={name}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/72"
                    >
                      {name}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/8 pt-2.5 text-[11.5px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#C6F972]">
                    <Mic className="h-3.5 w-3.5" />
                    <span>不看主持人权限</span>
                  </span>
                  <span className="text-white/45">Mac 统一收归本机</span>
                </div>
              </div>

              <p className="text-[11.5px] font-medium text-[#C6F972]">01 · 打破平台与身份限制</p>
              <h3 className="mt-1.5 text-[17.5px] font-semibold tracking-tight text-white">
                声音经过 Mac，就能安静录下
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/58">
                告别“非主持人不能开录制”和微信语音、线下会议漏记。所有渠道的声音统一沉淀到你自己的本地库。
              </p>
            </div>
          </div>

          {/* Pillar 02: Verifiable against audio */}
          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              {/* Compact Visual Schematic */}
              <div className="mb-6 flex h-[132px] flex-col justify-between rounded-[16px] border border-white/8 bg-black/35 p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-lg border border-[#A8F03C]/22 bg-[#A8F03C]/[0.06] px-2.5 py-1.5 text-[11.5px]">
                    <span className="font-medium text-[#C6F972]">结论</span>
                    <span className="text-white/80">明确共识与拍板结果</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-amber-400/20 bg-amber-400/[0.05] px-2.5 py-1.5 text-[11.5px]">
                    <span className="font-medium text-amber-300">分歧</span>
                    <span className="text-white/75">保留异议，不抹平前提</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/8 pt-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] text-white/65">
                    <Headphones className="h-3.5 w-3.5 text-[#C6F972]" />
                    <span>1 秒直达原话</span>
                  </span>
                  <div className="flex items-center gap-[3px]" aria-hidden="true">
                    {WAVE_BARS.map((h, i) => (
                      <span
                        key={i}
                        className={`w-[2.5px] rounded-full ${
                          i >= 3 && i <= 9 ? 'bg-[#A8F03C]' : 'bg-white/25'
                        }`}
                        style={{ height: `${Math.max(4, Math.round(h * 0.14))}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-[11.5px] font-medium text-[#C6F972]">02 · 告别“不敢直接信”</p>
              <h3 className="mt-1.5 text-[17.5px] font-semibold tracking-tight text-white">
                结论分歧拆明，每条钉在原声上
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/58">
                发群前不用重听整场会议。每一条总结都绑定时间轴角标，点一下直接回听那几秒原声确认。
              </p>
            </div>
          </div>

          {/* Pillar 03: Structured reuse */}
          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              {/* Compact Visual Schematic */}
              <div className="mb-6 flex h-[132px] flex-col justify-between rounded-[16px] border border-white/8 bg-black/35 p-4">
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <span className="rounded-lg border border-[#A8F03C]/30 bg-[#A8F03C]/10 px-2.5 py-1.5 text-[#C6F972]">
                    用户调研 · 旅程表
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/75">
                    需求沟通 · 边界
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/75">
                    复盘总结 · 根因
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/50">
                    +4 种视角模板
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-white/8 pt-2.5 text-[11.5px]">
                  <span className="inline-flex items-center gap-1.5 text-white/65">
                    <Layers3 className="h-3.5 w-3.5 text-[#C6F972]" />
                    <span>Markdown 导出</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#C6F972]">
                    <Sparkles className="h-3 w-3" />
                    <span>本地 Agent 只读</span>
                    <ArrowRight className="h-3 w-3 opacity-70" />
                  </span>
                </div>
              </div>

              <p className="text-[11.5px] font-medium text-[#C6F972]">03 · 会后不吃灰</p>
              <h3 className="mt-1.5 text-[17.5px] font-semibold tracking-tight text-white">
                按场景重组导出，还能交给 AI 接力
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/58">
                7 种结构化模板随需切换、保留表格与时间戳导出；也可安全授权本地 AI 助手只读摘要续写任务。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
