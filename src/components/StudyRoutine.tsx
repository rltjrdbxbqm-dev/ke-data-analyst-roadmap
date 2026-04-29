import { CalendarDays, Clock3, ListChecks, NotebookPen } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { weekdayRoutine, weekendRoutine, type RoutineItem } from '../data/curriculum';

export default function StudyRoutine() {
  return (
    <section id="routine" className="bg-kepco-sky/60" aria-labelledby="routine-title">
      <div className="section-shell">
        <SectionHeading
          kicker="하루 공부 루틴"
          title="꾸준히 쌓이도록 작게 반복하는 학습 구조"
          description="근무와 병행하는 전환 준비는 긴 시간보다 반복 가능한 리듬이 중요합니다. 평일은 1시간, 주말은 프로젝트 중심으로 구성합니다."
          center
          titleId="routine-title"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <RoutineCard
            icon={Clock3}
            title="평일"
            description="짧게 배우고 바로 실습한 뒤 기록합니다."
            items={weekdayRoutine}
          />
          <RoutineCard
            icon={CalendarDays}
            title="주말"
            description="복습과 포트폴리오 산출물을 함께 진행합니다."
            items={weekendRoutine}
          />
        </div>

        <div className="mt-8 overflow-hidden rounded-md border border-kepco-line bg-white shadow-soft">
          <div className="border-b border-kepco-line bg-kepco-navy px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <ListChecks className="h-5 w-5 text-kepco-yellow" aria-hidden="true" />
              <h3 className="font-bold">월말 점검 체크리스트</h3>
            </div>
          </div>
          <div className="grid gap-0 md:grid-cols-4">
            {['실습 코드 4개 이상', '분석 노트 1개', '시각화 2개', '다음 달 질문 3개'].map((item) => (
              <div key={item} className="flex items-center gap-3 border-b border-kepco-line p-5 md:border-b-0 md:border-r last:md:border-r-0">
                <NotebookPen className="h-5 w-5 flex-none text-kepco-blue" aria-hidden="true" />
                <span className="font-semibold text-kepco-navy">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type RoutineCardProps = {
  icon: typeof Clock3;
  title: string;
  description: string;
  items: RoutineItem[];
};

function RoutineCard({ icon: Icon, title, description, items }: RoutineCardProps) {
  return (
    <article className="rounded-md border border-kepco-line bg-white p-6 shadow-soft">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-md bg-kepco-navy text-kepco-yellow">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-2xl font-bold text-kepco-navy">{title}</h3>
          <p className="mt-1 text-sm text-kepco-muted">{description}</p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-md border border-kepco-line">
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead className="bg-kepco-sky text-kepco-navy">
            <tr>
              <th className="w-20 px-4 py-3 font-bold">시간</th>
              <th className="px-4 py-3 font-bold">활동</th>
              <th className="px-4 py-3 font-bold">결과</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={`${title}-${item.time}-${item.activity}`} className="border-t border-kepco-line">
                <td className="px-4 py-4 font-bold text-kepco-blue">{item.time}</td>
                <td className="px-4 py-4 text-kepco-ink">{item.activity}</td>
                <td className="px-4 py-4 text-kepco-muted">{item.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
