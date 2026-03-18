import { useEffect, useRef, useState } from 'react';
import { PageHeader } from '@career-copilot/ui';
import { useInterviewsStore } from '../state/useInterviewsStore';
import { QuestionsTab } from './QuestionsTab';
import { AnswerDraftsTab } from './AnswerDraftsTab';
import { MockSimulatorTab } from './MockSimulatorTab';
import { PerformanceHistoryTab } from './PerformanceHistoryTab';

type Tab = 'questions' | 'answers' | 'mock' | 'history';

const TABS: { id: Tab; label: string }[] = [
  { id: 'questions', label: 'Questions' },
  { id: 'answers', label: 'Answer Drafts' },
  { id: 'mock', label: 'Mock Simulator' },
  { id: 'history', label: 'Performance History' },
];

export function InterviewsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('questions');
  const { kits, selectedKitId, isLoading, fetchKits, selectKit } = useInterviewsStore();
  const kit = kits.find((k) => k.id === selectedKitId);
  const tabButtonRefs = useRef<Record<Tab, HTMLButtonElement | null>>({
    questions: null,
    answers: null,
    mock: null,
    history: null,
  });

  const handleTabListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = TABS.findIndex((tab) => tab.id === activeTab);
    if (currentIndex < 0) return;

    if (event.key === 'ArrowRight') {
      const nextIndex = (currentIndex + 1) % TABS.length;
      const nextTab = TABS[nextIndex].id;
      setActiveTab(nextTab);
      tabButtonRefs.current[nextTab]?.focus();
      event.preventDefault();
      return;
    }

    if (event.key === 'ArrowLeft') {
      const prevIndex = (currentIndex - 1 + TABS.length) % TABS.length;
      const prevTab = TABS[prevIndex].id;
      setActiveTab(prevTab);
      tabButtonRefs.current[prevTab]?.focus();
      event.preventDefault();
      return;
    }

    if (event.key === 'Home') {
      const firstTab = TABS[0].id;
      setActiveTab(firstTab);
      tabButtonRefs.current[firstTab]?.focus();
      event.preventDefault();
      return;
    }

    if (event.key === 'End') {
      const lastTab = TABS[TABS.length - 1].id;
      setActiveTab(lastTab);
      tabButtonRefs.current[lastTab]?.focus();
      event.preventDefault();
    }
  };

  useEffect(() => { fetchKits(); }, [fetchKits]);

  return (
    <div className="h-full flex flex-col">
      <div className="px-6 pt-6 pb-0">
        <PageHeader
          title="Interview Prep"
          description={kit ? `${kit.company} — ${kit.jobTitle}` : 'Loading…'}
        />
        {kits.length > 1 && (
          <div className="mt-4 max-w-md">
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Select Company
            </label>
            <label htmlFor="interview-kit-select" className="sr-only">
              Select Company
            </label>
            <select
              id="interview-kit-select"
              value={selectedKitId ?? ''}
              onChange={(e) => selectKit(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {kits.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.company} — {candidate.jobTitle}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Interview preparation sections"
          onKeyDown={handleTabListKeyDown}
          className="flex gap-0 mt-5 border-b border-zinc-800"
        >
          {TABS.map((tab) => (
            <button
              ref={(node) => {
                tabButtonRefs.current[tab.id] = node;
              }}
              id={`interviews-tab-${tab.id}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`interviews-panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
                activeTab === tab.id
                  ? 'border-blue-500 text-zinc-100'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading || !kit ? (
          <div aria-live="polite" className="flex items-center justify-center h-40 text-sm text-zinc-500">Loading…</div>
        ) : (
          <div
            id={`interviews-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`interviews-tab-${activeTab}`}
          >
            {activeTab === 'questions' && <QuestionsTab kit={kit} />}
            {activeTab === 'answers' && <AnswerDraftsTab kit={kit} />}
            {activeTab === 'mock' && <MockSimulatorTab kit={kit} />}
            {activeTab === 'history' && <PerformanceHistoryTab kit={kit} />}
          </div>
        )}
      </div>
    </div>
  );
}
