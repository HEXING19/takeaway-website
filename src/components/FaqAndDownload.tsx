import { useState } from 'react'
import { ArrowUpRight, Github, Minus, Plus } from 'lucide-react'
import { FAQ_ITEMS, GITHUB_LATEST_RELEASE_PAGE } from '../data/botlessData'
import { AppleLogo, BrandMark } from './BrandMark'

interface FaqAndDownloadProps {
  onOpenDownload: () => void
  downloadUrl: string
}

export function FaqAndDownload({ onOpenDownload, downloadUrl }: FaqAndDownloadProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <>
      {/* Editorial 2-Column Hairline FAQ */}
      <section id="faq" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-20 sm:px-6 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-2.5 text-[12.5px] font-medium text-[#C6F972]">常见问题</p>
            <h2 className="text-[28px] font-bold tracking-tight text-white sm:text-[32px]">
              下载前，
              <br />
              你可能想确认的事
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/55">
              把录音权限、离线支持与存储方式先讲清楚。
            </p>
            <button
              type="button"
              onClick={onOpenDownload}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#C6F972] underline underline-offset-4 hover:text-[#D1FA86]"
            >
              <span>查看安装与权限说明</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div key={item.q} className="group relative py-5">
                  {isOpen && (
                    <span
                      className="absolute top-5 bottom-5 -left-3 w-[2px] rounded-full bg-[#A8F03C]"
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-start justify-between gap-6 text-left"
                  >
                    <span
                      className={`text-[15.5px] font-medium transition-colors ${
                        isOpen ? 'text-white' : 'text-white/80 group-hover:text-white'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span className="mt-0.5 shrink-0 text-white/45 transition-colors group-hover:text-white">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#C6F972]" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-[14px] leading-relaxed text-white/60">
                      {item.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Unified Maker Story + Closing Download */}
      <section id="maker" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-20 pb-14 sm:px-6 lg:pt-24">
        <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-b from-white/[0.04] to-white/[0.015] px-7 py-12 sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#A8F03C]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2.5">
                <BrandMark size={26} />
                <span className="text-[12.5px] font-medium text-[#C6F972]">开发初衷</span>
              </div>

              <h3 className="text-[24px] font-bold tracking-tight text-white sm:text-[28px]">
                为什么做了 Takeaway？
              </h3>
              <p className="mt-3 max-w-[540px] text-[14.5px] leading-relaxed text-white/68">
                常在企业微信、腾讯会议、微信语音和线下会议室之间切换，云端记录分散难找，摘要又不敢直接信。所以我做了 Takeaway——安静留在你的 Mac 上，把每场会的结论、分歧、待办和能直接点回原声的依据，一起交还给你自己。
              </p>
            </div>

            <div className="flex flex-col items-start border-t border-white/10 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <h2 className="text-balance text-[28px] font-bold tracking-tight text-white sm:text-[34px]">
                会开完了，
                <br />
                把重点留给自己。
              </h2>
              <p className="mt-2.5 text-[13.5px] text-white/55">
                支持 macOS 14 及以上的 Apple Silicon 与 Intel Mac。
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn-accent inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-semibold"
                >
                  <AppleLogo className="h-4 w-4" />
                  <span>下载 macOS 版</span>
                  <ArrowUpRight className="h-4 w-4 opacity-75" />
                </a>
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="cursor-pointer px-2 py-2 text-[13px] font-medium text-white/60 transition-colors hover:text-white"
                >
                  安装说明 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer (Dead contact link removed) */}
      <footer className="mx-auto max-w-[1180px] border-t border-white/8 px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 text-[12.5px] text-white/45 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <BrandMark size={20} />
            <span className="font-medium text-white/80">Takeaway</span>
            <span>·</span>
            <span>专为 macOS 打造的高密度会议纪要</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#top" className="transition-colors hover:text-white/85">
              回到顶部
            </a>
            <a href="#maker" className="transition-colors hover:text-white/85">
              关于作者
            </a>
            <a
              href={GITHUB_LATEST_RELEASE_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white/85"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Releases</span>
            </a>
            <span className="font-mono-tabular text-white/35">© 2026 Takeaway</span>
          </div>
        </div>
      </footer>
    </>
  )
}
