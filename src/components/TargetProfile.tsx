import { CheckCircle2, ClipboardCheck, Database, GraduationCap, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { targetProfiles } from '../data/curriculum';

const icons = [GraduationCap, Zap, ClipboardCheck, Database, CheckCircle2];

export default function TargetProfile() {
  return (
    <section id="target" className="bg-white" aria-labelledby="target-title">
      <div className="section-shell">
        <SectionHeading
          kicker="대상자"
          title="배전 실무 경험을 분석 역량으로 바꾸는 출발점"
          description="Python, SQL, 통계가 처음이어도 괜찮습니다. 이미 갖고 있는 전기공학과 배전 업무 맥락을 데이터 분석의 차별점으로 전환하는 커리큘럼입니다."
          titleId="target-title"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {targetProfiles.map((profile, index) => {
            const Icon = icons[index] ?? CheckCircle2;
            return (
              <article
                key={profile}
                className="rounded-md border border-kepco-line bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-kepco-blue"
              >
                <Icon className="h-7 w-7 text-kepco-blue" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-kepco-navy">{profile}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
