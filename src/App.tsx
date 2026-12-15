import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AppleLogo } from './components/BrandMark'
import { CapabilitiesBento } from './components/CapabilitiesBento'
import { ContrastSection } from './components/ContrastSection'
import { DownloadModal } from './components/DownloadModal'
import { DualStageSection } from './components/DualStageSection'
import { FaqAndDownload } from './components/FaqAndDownload'
import { InteractiveShowcase } from './components/InteractiveShowcase'
import { Navbar } from './components/Navbar'
import { FALLBACK_DMG_URL } from './data/botlessData'

interface GitHubAsset {
  name: string
  browser_download_url: string
}

interface GitHubReleaseResponse {
  assets?: GitHubAsset[]
}

export function App() {
  const [downloadOpen, setDownloadOpen] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState(FALLBACK_DMG_URL)

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/repos/HEXING19/bot-less-releases/releases/latest', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? (res.json() as Promise<GitHubReleaseResponse>) : null))
      .then((data) => {
        const dmg = data?.assets?.find((a) => a.name.endsWith('.dmg'))
        if (dmg?.browser_download_url) {
          setDownloadUrl(dmg.browser_download_url)
        }
      })
      .catch(() => {
        // Safely retain fallback latest DMG link when offline
      })

    return () => controller.abort()
  }, [])

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-[#0B0D12] text-white">
      {/* Subtle Ambient macOS Dark Horizon Wallpaper Layer */}
      <div
        className="pointer-events-none fixed inset-0 -z-20"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 45% at 15% 12%, rgba(56, 86, 128, 0.14), transparent 65%), radial-gradient(50% 42% at 88% 18%, rgba(168, 240, 60, 0.06), transparent 60%), radial-gradient(55% 45% at 78% 72%, rgba(182, 114, 58, 0.1), transparent 68%)',
        }}
      />

      <Navbar onOpenDownload={() => setDownloadOpen(true)} />

      <main>
        {/* CHAPTER 1: AIRY SPLIT HERO */}
        <section
          id="demo"
          className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-12 pb-10 sm:px-6 lg:pt-16 lg:pb-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[410px_1fr] xl:grid-cols-[430px_1fr] xl:gap-14">
            {/* Left Column: Clean, spacious, zero clutter */}
            <div className="text-center lg:text-left">
              <p className="mb-4 text-[13px] font-medium text-[#C6F972]">
                macOS 原生 · 本地优先的高密度会议纪要
              </p>

              <h1 className="text-balance text-[34px] font-bold leading-[1.15] tracking-tight text-white sm:text-[48px] xl:text-[52px]">
                会开完了，
                <br />
                <span className="bg-gradient-to-r from-white via-white to-[#C6F972] bg-clip-text text-transparent">
                  <span className="whitespace-nowrap">重点留下了。</span>
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-[420px] text-pretty text-[15.5px] leading-relaxed text-white/62 lg:mx-0">
                不管企业微信、腾讯会议、飞书还是线下沟通，在 Mac 上安静录下每一场会，整理出能直接听原声核对的结论、分歧与待办。
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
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
                  onClick={() => setDownloadOpen(true)}
                  className="liquid-btn-glass inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[14px] font-medium text-white/80"
                >
                  <span>安装说明</span>
                </button>
              </div>

              <p className="mt-6 text-[12.5px] text-white/45">
                全场景拾音 · 每句可回听原声 · 资料只留在本机
              </p>
            </div>

            {/* Right Column: Clean Interactive Product Window */}
            <div className="min-w-0">
              <InteractiveShowcase />
            </div>
          </div>
        </section>

        {/* CHAPTER 2: WHY TAKEAWAY */}
        <ContrastSection />

        {/* CHAPTER 3: ANIMATED 3-STAGE WORKFLOW */}
        <DualStageSection />

        {/* CHAPTER 4: DATA & PRIVACY BOUNDARY */}
        <CapabilitiesBento />

        {/* CHAPTER 5: EDITORIAL FAQ + MAKER CLOSING */}
        <FaqAndDownload
          onOpenDownload={() => setDownloadOpen(true)}
          downloadUrl={downloadUrl}
        />
      </main>

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        downloadUrl={downloadUrl}
      />
    </div>
  )
}

export default App
