import { BarChart3, CheckCircle2, LineChart, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { goalStages } from '../data/curriculum';

const icons = [BarChart3, LineChart, Sparkles];

export default function GoalSection() {
  return (
    <section id="goal" className="bg-white" aria-labelledby="goal-title">
      <div className="section-shell">
        <SectionHeading
          kicker="최종 목표"
          title="현업형 분석에서 AI 활용 분석가까지"
          description="목표는 코딩 기술만 늘리는 것이 아니라, 배전 업무를 이해하는 분석가로서 업무 데이터의 문제 정의, 분석, 보고, 자동화까지 연결하는 것입니다."
          center
          titleId="goal-title"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {goalStages.map((stage, index) => {
            const Icon = icons[index] ?? BarChart3;
            return (
              <article key={stage.step} className="relative rounded-md border border-kepco-line bg-white p-7 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-kepco-sky px-3 py-1 text-sm font-bold text-kepco-blue">
                    {stage.step}
                  </span>
                  <Icon className="h-8 w-8 text-kepco-blue" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-kepco-navy">{stage.title}</h3>
                <ul className="mt-5 space-y-3">
                  {stage.items.map((item) => (
                    <li key={item} className="flex gap-3 text-kepco-muted">
                      <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-kepco-teal" aria-hidden="true" />
                      <span className="leading-7">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
