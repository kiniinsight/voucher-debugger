'use client';

import { useState } from 'react';
import { TrendingUp, Info, ArrowLeft, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export default function CLVCalculator() {
  const [arpu, setArpu] = useState(''); 
  const [margin, setMargin] = useState(''); 
  const [churn, setChurn] = useState(''); 
  const [cac, setCac] = useState(''); 

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    if (!arpu || !margin || !churn || !cac) {
      alert('모든 값을 입력해주세요!');
      return;
    }
    const arpuVal = parseFloat(arpu);
    const marginVal = parseFloat(margin) / 100;
    const churnVal = parseFloat(churn) / 100;
    const cacVal = parseFloat(cac);

    const ltv = (arpuVal * marginVal) / churnVal;
    const ratio = ltv / cacVal;

    let status = '';
    let color = '';
    let advice = '';

    if (ratio < 1) {
      status = '💀 적자 구조 (위험)';
      color = 'text-red-600';
      advice = '지금 마케팅하면 손해입니다. 정부 지원금 받아도 금방 소진될 구조입니다.';
    } else if (ratio < 3) {
      status = '⚠️ 개선 필요';
      color = 'text-amber-600';
      advice = '생존은 가능하지만 확장이 어렵습니다. LTV를 높이거나 CAC를 줄여야 합니다.';
    } else {
      status = '🚀 성장 궤도 (안정)';
      color = 'text-green-600';
      advice = '훌륭합니다! 이 구조라면 지원금을 투입했을 때 폭발적으로 성장할 수 있습니다.';
    }

    setResult({ ltv, ratio, status, color, advice });
  };

  return (
    <main className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100 mt-10 font-sans">
      <div className="mb-6">
        <Link href="/" className="text-xs text-slate-400 flex items-center gap-1 mb-4 hover:text-slate-600">
          <ArrowLeft size={12} /> 바우처 디버거로 돌아가기
        </Link>
        <h1 className="text-xl font-bold flex items-center gap-2 text-slate-800">
          <TrendingUp className="text-blue-500" />
          비즈니스 모델(BM) 검증기
        </h1>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          지원금보다 중요한 건 '자생력'입니다.<br/>
          고객 생애 가치(LTV)를 계산해 사업의 지속 가능성을 확인하세요.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-slate-500 mb-1 block">객단가 (ARPU)</label>
          <input type="number" value={arpu} onChange={e => setArpu(e.target.value)} placeholder="예: 50000" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 ring-blue-500 outline-none font-mono" />
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs font-bold text-slate-500 mb-1 block">마진율 (%)</label>
            <input type="number" value={margin} onChange={e => setMargin(e.target.value)} placeholder="30" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 ring-blue-500 outline-none font-mono" />
          </div>
          <div className="flex-1">
            <label className="text-xs font-bold text-slate-500 mb-1 block">월 이탈률 (%)</label>
            <input type="number" value={churn} onChange={e => setChurn(e.target.value)} placeholder="5" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 ring-blue-500 outline-none font-mono" />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-500 mb-1 block">고객 획득 비용 (CAC)</label>
          <input type="number" value={cac} onChange={e => setCac(e.target.value)} placeholder="예: 15000" className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 ring-blue-500 outline-none font-mono" />
        </div>

        <button onClick={calculate} className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
          BM 건전성 진단하기
        </button>

        {result && (
          <div className="mt-6 p-5 bg-slate-50 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-bottom-2">
            <div className={`text-center font-black text-xl mb-1 ${result.color}`}>{result.status}</div>
            <p className="text-xs text-center text-slate-500 mb-4 px-2">{result.advice}</p>
            
            <div className="flex justify-between text-sm mt-4 text-slate-600 border-t border-slate-200 pt-3">
              <span>예상 LTV</span>
              <span className="font-bold text-slate-900">{Math.round(result.ltv).toLocaleString()}원</span>
            </div>
            <div className="flex justify-between text-sm mt-2 text-slate-600">
              <span>LTV : CAC 비율</span>
              <span className="font-bold text-slate-900">1 : {result.ratio.toFixed(2)}</span>
            </div>
            
            <button onClick={() => setResult(null)} className="mt-4 w-full flex items-center justify-center gap-1 text-xs text-slate-400 hover:text-slate-600">
              <RefreshCcw size={10} /> 다시 계산하기
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-dashed border-slate-200 text-[10px] text-slate-400 leading-relaxed text-center">
        <Info size={10} className="inline mr-1" />
        5년 차 개발자가 직접 만든 비즈니스 도구입니다.
      </div>
    </main>
  );
}