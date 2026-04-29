import { Bot, CheckCircle2, Code2, FileText, LockKeyhole, MessageSquareText, ShieldAlert } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { aiUseCases, aiWarnings, promptExample } from '../data/curriculum';

const useCaseIcons = [MessageSquareText, Code2, Bot, FileText, CheckCircle2];

export default function AISection() {
  return (
    <section id="ai" className="bg-white" aria-labelledby="ai-title">
      <div className="section-shell">
        <SectionHeading
          kicker="생성형 AI 활용"
          title="AI는 공부 도구이자 분석 보조자입니다"
          description="AI를 공부 도구, 코딩 보조, 오류 해결, 보고서 작성, 분석 설계 도구로 활용합니다. 단, 사내 민감 데이터는 절대 그대로 입력하지 않습니다."
          titleId="ai-title"
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
          <div className="grid gap-4">
            {aiUseCases.map((useCase, index) => {
              const Icon = useCaseIcons[index] ?? CheckCircle2;
              return (
                <div key={useCase} className="flex gap-4 rounded-md border border-kepco-line bg-white p-5 shadow-soft">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-md bg-kepco-sky text-kepco-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="leading-7 text-kepco-muted">{useCase}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-md border border-kepco-line bg-kepco-navy p-6 text-white shadow-panel">
            <div className="flex items-center gap-3">
              <LockKeyhole className="h-7 w-7 text-kepco-yellow" aria-hidden="true" />
              <h3 className="text-2xl font-bold">AI 사용 시 보안 체크리스트</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {aiWarnings.map((warning) => (
                <li key={warning} className="flex gap-3 text-blue-100">
                  <ShieldAlert className="mt-1 h-5 w-5 flex-none text-kepco-yellow" aria-hidden="true" />
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-md border border-kepco-line bg-kepco-sky p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <MessageSquareText className="h-6 w-6 text-kepco-blue" aria-hidden="true" />
            <h3 className="text-xl font-bold text-kepco-navy">프롬프트 예시</h3>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-md bg-white p-5 text-sm leading-7 text-kepco-ink shadow-soft">
            {promptExample}
          </pre>
        </div>
      </div>
    </section>
  );
}
