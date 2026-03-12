import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { getRecentEntries, generateRuleBasedInsights } from '../utils/insights';

function InsightsPage() {
  const [loading, setLoading] = useState(true);
  const [entries, setEntries] = useState([]);
  const [insights, setInsights] = useState(null);

  const fetchInsights = () => {
    setLoading(true);
    const recent = getRecentEntries(30);
    setEntries(recent);
    const result = generateRuleBasedInsights(recent);
    setInsights(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const hasData = entries.length > 0;

  return (
    <div className="space-y-4">
      <section className="endo-card">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-full bg-endo-light/10 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-endo-dark" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-endo-dark">
              Your gentle insights
            </h2>
            <p className="text-[11px] text-slate-500">
              Based on the last 30 days you have logged.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchInsights}
          className="mb-3 inline-flex items-center gap-1 rounded-full border border-endo-light/60 px-3 py-1 text-xs font-medium text-endo-dark bg-endo-light/5 hover:bg-endo-light/10 transition"
          disabled={loading}
        >
          <Sparkles className="h-3 w-3" />
          {loading ? 'Checking your recent pattern…' : 'Get my insights'}
        </button>

        {!hasData && !loading && (
          <p className="text-sm text-slate-600">
            Once you add a few symptom entries, this screen will highlight gentle patterns and
            questions you might want to take to your doctor.
          </p>
        )}

        {insights && (
          <div className="mt-2 space-y-3">
            <div className="rounded-xl bg-gradient-to-br from-endo-light/10 to-endo-peach/10 px-3 py-2.5">
              <p className="text-xs font-semibold text-endo-dark mb-1">
                What we&apos;re noticing
              </p>
              <p className="text-sm text-slate-700">{insights.summary}</p>
            </div>

            {insights.flags?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-1">
                  Patterns from your logs
                </p>
                <ul className="space-y-1.5">
                  {insights.flags.map((f, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-700 flex gap-1.5 items-start"
                    >
                      <span className="mt-0.5 text-[10px]">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {insights.doctorQuestions?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-1">
                  Questions you could ask your doctor
                </p>
                <ul className="space-y-1.5">
                  {insights.doctorQuestions.map((q, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-700 flex gap-1.5 items-start"
                    >
                      <span className="mt-0.5 text-[10px]">•</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
              <p className="text-xs font-semibold text-slate-700 mb-0.5">
                Gentle reminder
              </p>
              <p className="text-xs text-slate-600">{insights.tip}</p>
            </div>

            <p className="text-[11px] text-slate-500 mt-1">
              This is not medical advice. It&apos;s a simple summary of your own notes to help you
              feel more prepared when speaking with a health worker.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default InsightsPage;
