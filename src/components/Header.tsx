import { Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { navItems } from '../data/curriculum';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-kepco-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#top" className="focus-ring flex items-center gap-3 rounded-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-kepco-navy text-kepco-yellow">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-bold text-kepco-navy sm:text-base">전력 데이터 로드맵</span>
            <span className="hidden text-xs text-kepco-muted sm:inline">12개월 전향 커리큘럼</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="주요 목차">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md px-3 py-2 text-sm font-semibold text-kepco-muted transition hover:bg-kepco-sky hover:text-kepco-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-kepco-line text-kepco-navy lg:hidden"
          aria-label="모바일 메뉴 열기"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <nav className="border-t border-kepco-line bg-white px-5 py-4 lg:hidden" aria-label="모바일 목차">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring rounded-md bg-kepco-sky px-3 py-3 text-center text-sm font-semibold text-kepco-blue"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
