import { ArrowRight, BarChart3, Database, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const chartBars = ['h-20', 'h-28', 'h-16', 'h-32', 'h-24', 'h-36', 'h-28'];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-kepco-navy text-white"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-grid-soft bg-[length:42px_42px] opacity-70" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />

      <div className="section-shell relative grid items-center gap-12 pb-24 pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:pb-28 lg:pt-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-kepco-yellow">
            <Zap className="h-4 w-4" aria-hidden="true" />
            22.9kV 이하 배전 실무에서 전력 데이터 분석으로
          </div>
          <h1 id="hero-title" className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            전력 데이터를 이해하는 데이터 분석가로 전향하기
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100 sm:text-xl">
            전기공학 전공과 한국전력공사 배전 실무 경험을 바탕으로, SQL·Python·통계·Power BI·생성형 AI를 활용해 전력 데이터 분석가로 성장하는 12개월 커리큘럼
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#roadmap"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-kepco-yellow px-5 py-3 text-base font-bold text-kepco-navy shadow-soft transition hover:bg-yellow-300"
            >
              12개월 로드맵 보기
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#portfolio"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-base font-bold text-white transition hover:bg-white hover:text-kepco-navy"
            >
              포트폴리오 주제 보기
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['12개월', '기초부터 포트폴리오까지'],
              ['100%', '가상·설명용 데이터 기준'],
              ['AI 활용', '학습과 자동화 보조'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-md border border-white/15 bg-white/10 p-4">
                <dt className="text-2xl font-bold text-kepco-yellow">{value}</dt>
                <dd className="mt-1 text-sm text-blue-100">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="rounded-md border border-white/20 bg-white/12 p-5 shadow-panel backdrop-blur">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="text-sm font-semibold text-kepco-yellow">전력 데이터 분석 화면 예시</p>
                <h2 className="mt-1 text-2xl font-bold">배전망 운영 인사이트</h2>
              </div>
              <ShieldCheck className="h-8 w-8 text-kepco-yellow" aria-hidden="true" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: '고장', value: '유형별 패턴', icon: Database },
                { label: '부하', value: '시계열 예측', icon: BarChart3 },
                { label: 'AI', value: '분석 자동화', icon: Sparkles },
              ].map((item) => (
                <div key={item.label} className="rounded-md bg-white p-4 text-kepco-navy">
                  <item.icon className="mb-3 h-5 w-5 text-kepco-blue" aria-hidden="true" />
                  <p className="text-sm font-semibold text-kepco-muted">{item.label}</p>
                  <p className="mt-1 font-bold">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-md bg-white p-5 text-kepco-navy">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-bold">월별 가상 고장 추이</p>
                <span className="rounded-full bg-kepco-sky px-3 py-1 text-xs font-bold text-kepco-blue">
                  샘플
                </span>
              </div>
              <div className="flex h-40 items-end gap-3 border-b border-l border-kepco-line px-2">
                {chartBars.map((height, index) => (
                  <div
                    key={`${height}-${index}`}
                    className={`${height} flex-1 rounded-t bg-gradient-to-t from-kepco-blue to-kepco-teal`}
                  />
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-kepco-muted sm:grid-cols-4">
                <span>설비유형</span>
                <span>지역</span>
                <span>원인</span>
                <span>복구시간</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-blue-100">
            실제 내부 데이터, 고객 정보, 설비 위치, 보안 정보는 포함하지 않으며 모든 사례는 가상 데이터 기준입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
