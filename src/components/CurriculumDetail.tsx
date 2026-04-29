import { ChevronDown, ClipboardList, Dumbbell, ListChecks } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { curriculumStages } from '../data/curriculum';

export default function CurriculumDetail() {
  return (
    <section id="curriculum" className="bg-white" aria-labelledby="curriculum-title">
      <div className="section-shell">
        <SectionHeading
          kicker="단계별 상세 커리큘럼"
          title="매월 배우는 것과 직접 만들어볼 결과물"
          description="각 단계는 개념 학습, 도구 실습, 배전 업무형 예제 적용으로 구성했습니다. 내부 데이터가 없어도 가상 데이터로 충분히 연습할 수 있습니다."
          titleId="curriculum-title"
        />

        <div className="space-y-4">
          {curriculumStages.map((stage, index) => (
            <details
              key={stage.period}
              open={index === 0}
              className="group rounded-md border border-kepco-line bg-white shadow-soft"
            >
              <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-md p-5 [&::-webkit-details-marker]:hidden">
                <div className="flex items-center gap-4">
                  <span className="hidden h-12 w-12 flex-none items-center justify-center rounded-md bg-kepco-navy text-sm font-bold text-kepco-yellow sm:flex">
                    {stage.period.replace('개월차', '')}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-kepco-blue">{stage.period}</p>
                    <h3 className="mt-1 text-xl font-bold text-kepco-navy">{stage.title}</h3>
                  </div>
                </div>
                <ChevronDown className="h-6 w-6 flex-none text-kepco-muted transition group-open:rotate-180" />
              </summary>

              <div className="grid gap-5 border-t border-kepco-line p-5 lg:grid-cols-[1fr_0.8fr]">
                <div>
                  <div className="mb-4 flex items-center gap-2 text-sm font-bold text-kepco-navy">
                    <ListChecks className="h-5 w-5 text-kepco-blue" aria-hidden="true" />
                    학습 내용
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {stage.topics.map((topic) => (
                      <li key={topic} className="rounded-md bg-kepco-sky px-4 py-3 text-sm leading-6 text-kepco-ink">
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-kepco-line bg-white p-5">
                  <div className="mb-3 flex items-center gap-2 text-sm font-bold text-kepco-navy">
                    <Dumbbell className="h-5 w-5 text-kepco-teal" aria-hidden="true" />
                    실습
                  </div>
                  <p className="leading-7 text-kepco-muted">{stage.practice}</p>
                  <div className="mt-5 flex items-center gap-2 rounded-md bg-kepco-navy px-4 py-3 text-sm font-semibold text-white">
                    <ClipboardList className="h-5 w-5 text-kepco-yellow" aria-hidden="true" />
                    가상 데이터로만 수행
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
