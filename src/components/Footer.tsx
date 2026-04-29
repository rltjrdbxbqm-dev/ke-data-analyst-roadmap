import { ArrowRight, GitBranch, Rocket, ShieldCheck, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-kepco-navy text-white">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
          <div>
            <span className="section-kicker border-white/20 bg-white/10 text-kepco-yellow">최종 결론</span>
            <h2 className="text-3xl font-bold sm:text-4xl">
              단순히 Python을 잘하는 사람이 아니라, 전력·배전 도메인을 이해하는 데이터 분석가가 되는 것이 목표다.
            </h2>
            <p className="mt-5 max-w-3xl text-xl font-semibold text-kepco-yellow">
              “배전 현장을 아는 데이터 분석가”는 희소성이 높다.
            </p>
            <p className="mt-5 max-w-3xl leading-8 text-blue-100">
              이 로드맵은 사내 발표자료, 포트폴리오, 전환 면담 준비 자료로 활용할 수 있도록 구성했습니다. 실제 데이터 대신 가상 데이터로 분석 구조를 만들고, 내부 보안 원칙을 지키는 방식으로 성장 경로를 설계합니다.
            </p>
          </div>

          <div className="rounded-md border border-white/20 bg-white/10 p-6">
            <div className="flex items-center gap-3">
              <Rocket className="h-7 w-7 text-kepco-yellow" aria-hidden="true" />
              <h3 className="text-2xl font-bold">배포 준비 완료 구조</h3>
            </div>
            <ul className="mt-5 space-y-3 text-blue-100">
              {[
                'Vite + React + TypeScript 정적 웹사이트',
                'GitHub 저장소 push 후 Vercel 자동 배포',
                '내용 수정 후 push하면 자동 재배포',
                'README에 초보자용 배포 절차 포함',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 flex-none text-kepco-yellow" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="#roadmap"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-kepco-yellow px-5 py-3 font-bold text-kepco-navy transition hover:bg-yellow-300"
              >
                로드맵 다시 보기
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="#top"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-5 py-3 font-bold text-white transition hover:bg-white hover:text-kepco-navy"
              >
                처음으로
                <Zap className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 KE Distribution Data Analyst Roadmap. 모든 데이터 예시는 가상·설명용입니다.</p>
          <p className="flex items-center gap-2">
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            GitHub + Vercel 배포 기준
          </p>
        </div>
      </div>
    </footer>
  );
}
