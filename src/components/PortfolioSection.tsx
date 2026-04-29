import { BarChart3, ClipboardCheck, Database, FileText, Target, TrendingUp } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioProjects } from '../data/curriculum';

const fieldIcons = {
  problem: Target,
  data: Database,
  methods: BarChart3,
  result: FileText,
  impact: TrendingUp,
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-kepco-sky/60" aria-labelledby="portfolio-title">
      <div className="section-shell">
        <SectionHeading
          kicker="추천 포트폴리오"
          title="사내 전환과 발표에 바로 연결되는 5개 프로젝트"
          description="포트폴리오는 화려한 모델보다 현업 문제가 선명해야 합니다. 아래 주제는 모두 가상 데이터로 구현하되, 배전 실무 경험을 강점으로 드러낼 수 있게 설계했습니다."
          center
          titleId="portfolio-title"
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {portfolioProjects.map((project, index) => (
            <article key={project.title} className="rounded-md border border-kepco-line bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-md bg-kepco-navy text-lg font-bold text-kepco-yellow">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-kepco-blue">Portfolio Project</p>
                  <h3 className="mt-1 text-xl font-bold text-kepco-navy">{project.title}</h3>
                </div>
              </div>

              <div className="grid gap-3">
                <InfoRow icon={fieldIcons.problem} label="문제 정의" text={project.problem} />
                <InfoRow icon={fieldIcons.data} label="사용 데이터" text={project.data} />
                <InfoRow icon={fieldIcons.methods} label="분석 방법" text={project.methods} />
                <InfoRow icon={fieldIcons.result} label="결과물" text={project.result} />
                <InfoRow icon={fieldIcons.impact} label="기대 효과" text={project.impact} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex gap-3 rounded-md border border-kepco-yellow bg-white p-5">
          <ClipboardCheck className="mt-1 h-6 w-6 flex-none text-kepco-blue" aria-hidden="true" />
          <p className="leading-7 text-kepco-muted">
            포트폴리오에는 실제 한국전력공사 내부 데이터, 고객 정보, 정확한 설비 위치, 내부망 정보, 정전 이력 원본, 업체명이 포함된 민감 자료를 넣지 않습니다.
          </p>
        </div>
      </div>
    </section>
  );
}

type InfoRowProps = {
  icon: typeof Target;
  label: string;
  text: string;
};

function InfoRow({ icon: Icon, label, text }: InfoRowProps) {
  return (
    <div className="flex gap-3 rounded-md bg-white p-1">
      <Icon className="mt-1 h-5 w-5 flex-none text-kepco-teal" aria-hidden="true" />
      <p className="text-sm leading-6 text-kepco-muted">
        <span className="font-bold text-kepco-navy">{label}: </span>
        {text}
      </p>
    </div>
  );
}
