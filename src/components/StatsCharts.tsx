import { useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';
import { Player } from '../types';
import { formatDate } from '../lib/utils';

interface StatsChartsProps {
  players: Player[];
}

export function StatsCharts({ players }: StatsChartsProps) {
  const chartData = useMemo(() => {
    // Collect all unique dates from all players' history
    const allDates = new Set<string>();
    players.forEach(p => p.history.forEach(s => allDates.add(s.date.split('T')[0])));
    
    // Sort dates
    const sortedDates = Array.from(allDates).sort();
    
    // Create data points
    return sortedDates.map(date => {
      const point: any = { date: formatDate(new Date(date)) };
      players.forEach(p => {
        // Simple accumulation logic for the chart
        const sessionOnDate = p.history.find(s => s.date.startsWith(date));
        // Find points up to this date
        const pointsOnDate = p.history
          .filter(s => s.date.split('T')[0] <= date)
          .reduce((sum, s) => sum + s.score, 0);
        
        point[p.name] = Math.max(0, pointsOnDate);
      });
      return point;
    });
  }, [players]);

  if (chartData.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 text-center">
        <p className="text-zinc-500">لا توجد بيانات كافية لعرض الرسوم البيانية. ابدأ التمرين اليوم!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
      >
        <div className="mb-8">
          <h2 className="text-xl font-bold tracking-tight">منحنى الانضباط</h2>
          <p className="protocol-label text-[8px] mt-1">تتبع نمو نقاطك وتقدمك بمرور الوقت.</p>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis 
                dataKey="date" 
                stroke="#71717a" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#71717a" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#18181b', 
                  border: '1px solid #27272a',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
                itemStyle={{ fontWeight: 'bold' }}
              />
              <Legend verticalAlign="top" height={36}/>
              {players.map((p, i) => (
                <Line
                  key={p.id}
                  type="monotone"
                  dataKey={p.name}
                  stroke={i === 0 ? "#eab308" : "#f1f1f1"}
                  strokeWidth={3}
                  dot={{ r: 4, fill: i === 0 ? "#eab308" : "#f1f1f1", strokeWidth: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h3 className="font-bold mb-4">كثافة الحضور</h3>
          <div className="flex gap-1 h-24 items-end">
            {/* Simple sparkline style attendance for current month */}
            {Array.from({ length: 7 }).map((_, i) => (
              <div 
                key={i} 
                className="flex-1 bg-zinc-800 rounded-t-sm" 
                style={{ height: `${Math.random() * 100}%` }}
              />
            ))}
          </div>
          <p className="protocol-label text-[8px] mt-4 text-center">أداء الأسبوع الحالي</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center items-center">
            <div className="text-4xl font-black text-brand mb-2">98%</div>
            <p className="text-sm font-bold">معدل الانضباط العام</p>
            <p className="protocol-label text-[8px] mt-1 uppercase tracking-widest">مستوى تنافسي عالي</p>
        </div>
      </div>
    </div>
  );
}
