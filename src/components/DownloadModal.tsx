import { ArrowUpRight, CheckCircle2, Download, ShieldAlert, ShieldCheck, X } from 'lucide-react'
import { GITHUB_LATEST_RELEASE_PAGE, GITHUB_RELEASES_URL } from '../data/botlessData'
import { AppleLogo, BrandMark } from './BrandMark'

interface DownloadModalProps {
  open: boolean
  onClose: () => void
  downloadUrl: string
}

export function DownloadModal({ open, onClose, downloadUrl }: DownloadModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="liquid-window relative w-full max-w-[490px] rounded-[22px] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭下载窗口"
          className="absolute top-4 right-4 cursor-pointer rounded-full border border-white/12 bg-white/[0.06] p-1.5 text-white/65 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <BrandMark size={42} />
          <div>
            <h3 id="download-modal-title" className="text-[18px] font-bold text-white">
              下载 Takeaway for macOS
            </h3>
            <p className="text-[12.5px] text-[#C6F972]">
              支持 macOS 14 及以上的 Apple Silicon 与 Intel Mac
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 rounded-[14px] border border-white/10 bg-white/[0.03] p-4 text-[13px] text-white/78">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A8F03C]" />
            <span>安装包直连 GitHub Releases 最新版本，自动适配 M 系列与 Intel 芯片</span>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            <span>首次启动可按引导完成录音授权，并填入你自己的模型 API Key 用于纪要生成</span>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2.5 rounded-[12px] border border-amber-400/25 bg-amber-400/[0.06] px-3.5 py-2.5 text-[12px] leading-relaxed text-amber-100/85">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>
            应用当前采用独立签名（未经 Apple 公证），首次打开如遇系统提示，请在「系统设置 → 隐私与安全性」点击“仍要打开”；更新覆盖后系统可能要求重新勾选录音权限。
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn-accent inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold"
          >
            <AppleLogo className="h-4 w-4" />
            <Download className="h-4 w-4" />
            <span>下载最新版 macOS 安装包</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={GITHUB_LATEST_RELEASE_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn-glass inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[12px] text-white/85"
            >
              <span>GitHub 最新发布页</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn-glass inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[12px] text-white/85"
            >
              <span>全部 Releases</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
