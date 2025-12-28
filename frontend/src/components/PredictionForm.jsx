import React from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Battery, Gauge, MapPin } from 'lucide-react';

const PredictionForm = ({ onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      battery_percentage: '',
      displayed_range: '',
      actual_mileage: ''
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
      <h2 className="text-xl font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
        <span className="w-1 h-6 bg-ev-primary rounded-full"></span>
        数据录入
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Date Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Calendar className="w-4 h-4 text-ev-primary" />
            日期
          </label>
          <input
            type="date"
            {...register("date", { required: "请选择日期" })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-ev-primary outline-none transition-all"
          />
          {errors.date && <span className="text-red-500 text-xs">{errors.date.message}</span>}
        </div>

        {/* Battery Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Battery className="w-4 h-4 text-ev-primary" />
            表显电量 (%)
          </label>
          <input
            type="number"
            step="0.1"
            {...register("battery_percentage", { 
              required: "请输入电量",
              min: { value: 0, message: "最小值为 0" },
              max: { value: 100, message: "最大值为 100" }
            })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-ev-primary outline-none transition-all"
            placeholder="0-100"
          />
          {errors.battery_percentage && <span className="text-red-500 text-xs">{errors.battery_percentage.message}</span>}
        </div>

        {/* Displayed Range Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Gauge className="w-4 h-4 text-ev-primary" />
            表显剩余里程 (km)
          </label>
          <input
            type="number"
            step="0.1"
            {...register("displayed_range", { 
              required: "请输入表显里程",
              min: { value: 0, message: "必须大于 0" }
            })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-ev-primary outline-none transition-all"
            placeholder="例如: 450"
          />
          {errors.displayed_range && <span className="text-red-500 text-xs">{errors.displayed_range.message}</span>}
        </div>

        {/* Actual Mileage Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <MapPin className="w-4 h-4 text-ev-primary" />
            实际行驶里程 (km)
          </label>
          <input
            type="number"
            step="0.1"
            {...register("actual_mileage", { 
              required: "请输入实际里程",
              min: { value: 0, message: "必须大于 0" }
            })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-ev-primary outline-none transition-all"
            placeholder="例如: 400"
          />
          {errors.actual_mileage && <span className="text-red-500 text-xs">{errors.actual_mileage.message}</span>}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-8 w-full bg-gradient-to-r from-ev-secondary to-ev-primary hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
      >
        {isLoading ? '计算中...' : '提交并计算'}
      </button>
    </form>
  );
};

export default PredictionForm;
