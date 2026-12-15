import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AppleLogo, BrandMark } from './BrandMark'

interface NavbarProps {
  onOpenDownload: () => void
}

const NAV_LINKS = [
  { href: '#demo', label: '产品界面' },
  { href: '#why', label: '对比' },
  { href: '#workflow', label: '工作流' },
  { href: '#privacy', label: '数据与隐私' },
  { href: '#faq', label: '常见问题' },
]

export function Navbar({ onOpenDownload }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#0B0D12]/88 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1220px] items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <BrandMark size={26} className="transition-transform duration-200 group-hover:scale-105" />
          <span className="text-[15px] font-semibold tracking-tight text-white">Takeaway</span>
          <span className="hidden text-[12px] text-white/40 sm:inline">for macOS</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="主导航">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#maker"
            className="hidden text-[13px] text-white/55 transition-colors hover:text-white lg:inline-flex"
          >
            关于作者
          </a>
          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#A8F03C] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0D1206] transition-colors hover:bg-[#bcf759]"
          >
            <AppleLogo className="h-3.5 w-3.5" />
            <span>下载 macOS 版</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </button>
        </div>
      </div>
    </header>
  )
}
