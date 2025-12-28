import React from 'react';
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = ({ prediction }) => {
  if (!prediction) {
    return (
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 h-full flex flex-col items-center justify-center text-slate-400">
        <p>请输入数据以获取预测结果</p>
      </div>
    );
  }

  const { predicted_mileage, confidence_lower, confidence_upper, accuracy_score } = prediction;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 h-full flex flex-col">
      <h2 className="text-xl font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
        <span className="w-1 h-6 bg-ev-accent rounded-full"></span>
        实时预测仪表盘
      </h2>

      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">预测实际续航里程</div>
        <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-ev-primary to-ev-accent mb-4">
          {predicted_mileage} <span className="text-2xl text-slate-600 dark:text-slate-300">km</span>
        </div>

        <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-lg p-4 grid grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col items-center border-r border-slate-200 dark:border-slate-600">
            <span className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> 置信区间 (95%)
            </span>
            <span className="font-semibold text-slate-800 dark:text-white">
              {confidence_lower} - {confidence_upper} km
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <CheckCircle className="w-3 h-3" /> 模型准确率
            </span>
            <span className="font-semibold text-slate-800 dark:text-white">
              {(accuracy_score * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded-lg">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>
            该预测基于历史行驶数据与当前电池状态。实际里程可能受驾驶习惯、路况及温度影响。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
