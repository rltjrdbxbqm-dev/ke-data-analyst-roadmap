import { CalendarRange, CheckCircle2, FileText } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { roadmapItems } from '../data/curriculum';

const toneStyles = {
  blue: {
    badge: 'bg-kepco-blue text-white',
    border: 'border-kepco-blue',
    fill: 'bg-kepco-blue',
  },
  teal: {
    badge: 'bg-kepco-teal text-white',
    border: 'border-kepco-teal',
    fill: 'bg-kepco-teal',
  },
  yellow: {
    badge: 'bg-kepco-yellow text-kepco-navy',
    border: 'border-kepco-yellow',
    fill: 'bg-kepco-yellow',
  },
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="bg-kepco-navy text-white" aria-labelledby="roadmap-title">
      <div className="section-shell">
        <SectionHeading
          kicker="12개월 전체 로드맵"
          title="기초 도구에서 전력 데이터 포트폴리오까지"
          description="월별로 하나의 역량과 하나의 결과물을 만들도록 설계했습니다. 학습 흐름은 Excel → Python → SQL → 통계 → 시각화 → 프로젝트 → 예측 → AI 자동화 순서입니다."
          inverse
          titleId="roadmap-title"
        />

        <div className="relative">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-white/20 lg:block" aria-hidden="true" />
          <div className="grid gap-5">
            {roadmapItems.map((item) => {
              const style = toneStyles[item.tone];
              return (
                <article
                  key={item.period}
                  className={`relative rounded-md border ${style.border} bg-white p-6 text-kepco-ink shadow-panel lg:ml-14`}
                >
                  <span
                    className={`absolute -left-[4.45rem] top-6 hidden h-8 w-8 rounded-full ${style.fill} ring-8 ring-kepco-navy lg:block`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className={`inline-flex rounded-full px-3 py-1 text-sm font-bold ${style.badge}`}>
                        {item.period}
                      </span>
                      <h3 className="mt-4 text-2xl font-bold text-kepco-navy">{item.title}</h3>
                      <p className="mt-3 leading-7 text-kepco-muted">{item.summary}</p>
                    </div>
                    <CalendarRange className="h-8 w-8 flex-none text-kepco-blue" aria-hidden="true" />
                  </div>

                  <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {item.focus.map((focus) => (
                        <li key={focus} className="flex items-center gap-2 text-sm font-semibold text-kepco-muted">
                          <CheckCircle2 className="h-4 w-4 text-kepco-teal" aria-hidden="true" />
                          {focus}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-3 rounded-md bg-kepco-sky p-4">
                      <FileText className="mt-1 h-5 w-5 flex-none text-kepco-blue" aria-hidden="true" />
                      <p className="text-sm leading-6 text-kepco-ink">
                        <span className="font-bold">결과물: </span>
                        {item.deliverable}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
