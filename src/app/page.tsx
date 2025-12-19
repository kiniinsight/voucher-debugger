'use client';

import { useState, useEffect } from 'react';
import { BarChart3, ChevronRight, CheckCircle2, AlertCircle, HelpCircle, Calculator } from 'lucide-react';
import confetti from 'canvas-confetti';

const QUESTIONS = [
  {
    id: 1,
    title: "데이터 활용 로직의 구체성",
    desc: "심사위원은 '어떤 데이터를 어떻게 가공해서 무엇을 만들지' 그 로직을 봅니다.",
    options: [
      { text: "단순 마케팅 DB 확보가 목적입니다.", score: 10 },
      { text: "기존 서비스에 기능을 추가하려 합니다.", score: 20 },
      { text: "AI 학습용 데이터셋 구축 및 자동화 로직이 필요합니다.", score: 40 },
    ]
  },
  {
    id: 2,
    title: "기술적 실현 가능성 (Team)",
    desc: "돈을 줘도 못 만들 것 같으면 탈락입니다. 개발 구조가 잡혀있나요?",
    options: [
      { text: "아이디어만 있고 구현 방법은 모릅니다.", score: 10 },
      { text: "협업할 개발사나 파트너 후보가 있습니다.", score: 20 },
      { text: "내부 개발팀이나 기술 스택이 확정되어 있습니다.", score: 30 },
    ]
  },
  {
    id: 3,
    title: "시장 검증 지표 (PMF)",
    desc: "데이터로 만들 서비스가 시장에서 팔릴지 증명했나요?",
    options: [
      { text: "아직 시장 반응을 확인하지 못했습니다.", score: 10 },
      { text: "트래픽이나 사용자 피드백이 쌓이고 있습니다.", score: 20 },
      { text: "이미 유료 결제 모델이 작동하고 있습니다.", score: 30 },
    ]
  }
];

export default function VoucherBrandingTool() {
  const [step, setStep] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (score: number) => {
    const nextScore = totalScore + score;
    setTotalScore(nextScore);
    if (step < QUESTIONS.length - 1) setStep(step + 1);
    else setShowResult(true);
  };

  useEffect(() => {
    if (showResult && totalScore >= 80) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
  }, [showResult, totalScore]);

  // ✅ 결과 화면 (Result Screen)
  if (showResult) {
    const isSafe = totalScore >= 80;
    const isMid = totalScore >= 50;

    return (
      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden font-sans">
        <div className="pt-6 pb-2 border-b border-gray-50">
          <h1 className="text-xl font-bold flex items-center justify-center gap-2 text-slate-800">
            <BarChart3 className="text-blue-500" />
            바우처 디버거 (Voucher Debugger)
          </h1>
        </div>

        <div className={`p-10 text-center ${isSafe ? 'bg-blue-50' : isMid ? 'bg-amber-50' : 'bg-gray-50'}`}>
          <div className="inline-block p-3 rounded-full bg-white shadow-sm mb-4">
            {isSafe ? <CheckCircle2 className="text-blue-600 w-8 h-8" /> : isMid ? <AlertCircle className="text-amber-600 w-8 h-8" /> : <HelpCircle className="text-gray-400 w-8 h-8" />}
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-1">
            {isSafe ? "합격 안정권입니다" : isMid ? "보완이 필요합니다" : "전략 수정이 필요합니다"}
          </h2>
          <p className="text-slate-500 text-sm">진단 점수: <strong>{totalScore}점</strong></p>
        </div>

        <div className="p-8 space-y-6">
          <div className="text-sm leading-relaxed text-slate-600">
            <strong>💡 5년 차 빌더의 조언:</strong><br/>
            {isSafe ? 
              "기술적 준비는 훌륭합니다. 하지만 정부 지원금은 마중물일 뿐입니다. 지원사업 종료 후에도 생존하려면 '수익 구조(BM)'가 탄탄해야 합니다." :
              "현재 상태로 지원하면 '밑 빠진 독에 물 붓기'가 될 수 있습니다. 지원금보다 중요한 건 '우리 사업이 돈을 벌 수 있는 구조인가'를 검증하는 것입니다."
            }
          </div>

          <div className="space-y-3">
            {/* ✅ 버튼 멘트 수정: 다음 도구(LTV 계산기)와 문맥 일치 */}
            <a href="/clv" className="flex items-center justify-between w-full p-4 bg-slate-900 text-white rounded-xl font-bold group">
              <div className="flex items-center gap-3">
                <Calculator size={20} className="text-blue-400"/>
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 font-normal">Next Step</div>
                  <div>내 사업 수익성(LTV) 진단하기</div>
                </div>
              </div>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button 
              onClick={() => { setShowResult(false); setStep(0); setTotalScore(0); }}
              className="w-full py-4 border border-slate-200 text-slate-500 rounded-xl font-medium hover:bg-slate-50 transition-colors"
            >
              처음부터 다시 하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ✅ 질문 화면 (Quiz Screen)
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden font-sans mt-4">
      <div className="pt-6 pb-2 border-b border-gray-50">
        <h1 className="text-xl font-bold flex items-center justify-center gap-2 text-slate-800">
          <BarChart3 className="text-blue-500" />
          바우처 디버거 (Voucher Debugger)
        </h1>
      </div>

      <div className="bg-slate-900 p-6">
        <div className="flex justify-between items-center text-white mb-2">
          <span className="text-xs font-bold tracking-widest uppercase opacity-60">Diagnosis</span>
          <span className="text-xs font-mono">{step + 1} / {QUESTIONS.length}</span>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}></div>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-xl font-bold text-slate-800 mb-2">{QUESTIONS[step].title}</h3>
        <p className="text-sm text-slate-500 mb-8">{QUESTIONS[step].desc}</p>

        <div className="space-y-3">
          {QUESTIONS[step].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(opt.score)}
              className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all flex justify-between items-center group"
            >
              <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">{opt.text}</span>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
