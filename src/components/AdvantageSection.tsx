import { BrainCircuit, ClipboardCheck, Database, Network, Target, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { advantages } from '../data/curriculum';

const icons = [Zap, Network, ClipboardCheck, Target, Database];

export default function AdvantageSection() {
  return (
    <section id="advantage" className="bg-kepco-sky/60" aria-labelledby="advantage-title">
      <div className="section-shell">
        <SectionHeading
          kicker="왜 유리한가"
          title="전력 데이터는 도메인을 아는 사람이 더 멀리 봅니다"
          description="일반 데이터 분석가는 전력 데이터를 이해하기 어렵지만, 배전 실무자는 설비·고장·정전·공사·민원·부하 데이터의 의미를 현장에서 이해하고 있습니다."
          titleId="advantage-title"
        />

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-md bg-kepco-navy p-7 text-white shadow-panel">
            <BrainCircuit className="h-10 w-10 text-kepco-yellow" aria-hidden="true" />
            <h3 className="mt-6 text-2xl font-bold">분석의 시작은 질문입니다</h3>
            <p className="mt-4 leading-8 text-blue-100">
              배전 현장을 아는 사람은 데이터 컬럼을 보기 전에 업무 질문을 세울 수 있습니다. 예를 들어 “어느 지역의 어떤 설비가 왜 반복 고장나는가?”라는 질문은 단순 통계보다 강한 분석 출발점입니다.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map((item, index) => {
              const Icon = icons[index] ?? Zap;
              return (
                <article key={item.title} className="rounded-md border border-kepco-line bg-white p-6 shadow-soft">
                  <Icon className="h-7 w-7 text-kepco-blue" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-bold text-kepco-navy">{item.title}</h3>
                  <p className="mt-3 leading-7 text-kepco-muted">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
