import React, { useEffect, useState } from 'react';
import { RefreshCw, Clock, Sparkles } from 'lucide-react';
import { useStudent } from '../state/StudentContext';

interface RetentionItem {
  skill_id: string;
  p_mastery: number;
  stability_days: number;
  retention_prob: number;
  status: string;
}

export const FSRSReviewWidget: React.FC = () => {
  const { studentId } = useStudent();
  const [dueReviews, setDueReviews] = useState<RetentionItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchFSRS = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`http://localhost:8000/api/agents/fsrs/${studentId}`);
        if (res.ok) {
          const data = await res.json();
          setDueReviews(data.due_reviews || []);
        }
      } catch {
        // Fallback demo state if offline
        setDueReviews([
          {
            skill_id: 'phy-ohm-01',
            p_mastery: 0.75,
            stability_days: 6.2,
            retention_prob: 0.82,
            status: 'DUE_FOR_REVIEW'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFSRS();
  }, [studentId]);

  if (dueReviews.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-purple-950/40 via-indigo-950/40 to-slate-900 border border-purple-500/30 rounded-2xl p-4 mb-4 flex items-center justify-between gap-4 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Agent 5: FSRS Spaced Repetition Due
            </span>
            <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[11px] font-semibold">
              {dueReviews.length} skill(s) decaying
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-0.5">
            Memory retention R(t,S) dropped below 85% for{' '}
            <b className="text-purple-300">{dueReviews[0].skill_id}</b>. Complete a 60-second micro-review before forgetting!
          </p>
        </div>
      </div>

      <button
        onClick={() => {
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
        className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5 whitespace-nowrap"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Quick 60s Review</span>
      </button>
    </div>
  );
};
