import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface MetricCardProps {
  id: string;
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColorClass?: string;
  bgColorClass?: string;
}

export default function MetricCard({
  id,
  title,
  value,
  subtitle,
  icon: Icon,
  iconColorClass = 'text-slate-600',
  bgColorClass = 'bg-white',
}: MetricCardProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-2xl border border-slate-100 p-6 ${bgColorClass} shadow-xs transition-shadow duration-300 hover:shadow-md`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            {title}
          </p>
          <h3 className="text-3xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs font-medium text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-3 bg-slate-50 ${iconColorClass}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-slate-100 to-transparent opacity-50" />
    </motion.div>
  );
}
