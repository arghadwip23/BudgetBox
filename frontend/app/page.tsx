import { Layout } from "./components/Layout";
import { BudgetForm } from "./components/BudgetForm";
import { Dashboard } from "./components/Dashboard";
import { SuggestionsList } from "./components/SuggestionList";
import { SyncStatusBadge } from "./components/SyncStatusBadge";
import { SyncButton } from "./components/SyncButton";

export default function Page() {
  return (
    <Layout>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          Your budget is stored locally first and can be synced to the server when online.
        </div>
        <div className="flex items-center gap-3">
          <SyncButton />
          <SyncStatusBadge />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <BudgetForm />
        <div className="space-y-4">
          <Dashboard />
          <SuggestionsList />
        </div>
      </div>
    </Layout>
  );
}
