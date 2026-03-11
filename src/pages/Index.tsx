import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import TransactionTrace from "@/components/TransactionTrace";
import { mockTransactions, Transaction } from "@/lib/mockData";

const totalFunds = 3400000;

const Dashboard = () => {
  const [activeTrace, setActiveTrace] = useState<Transaction | null>(null);

  return (
    <AppLayout>
      {/* Total Funds */}
      <section>
        <p className="text-xs text-muted-foreground font-body uppercase tracking-widest mb-2">
          Total Funds Under Management
        </p>
        <h2 className="font-display text-5xl font-bold tabular-nums text-foreground">
          UGX {totalFunds.toLocaleString()}.00
        </h2>
      </section>

      {/* Recent Transactions */}
      <section className="mt-section">
        <h3 className="font-display text-lg font-medium text-foreground mb-6">
          Recent Transactions
        </h3>
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-rule text-left">
              <th className="pb-3 font-medium text-muted-foreground">ID</th>
              <th className="pb-3 font-medium text-muted-foreground">School</th>
              <th className="pb-3 font-medium text-muted-foreground">Purpose</th>
              <th className="pb-3 font-medium text-muted-foreground text-right tabular-nums">Amount (UGX)</th>
              <th className="pb-3 font-medium text-muted-foreground text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockTransactions.map((txn) => (
              <tr
                key={txn.id}
                className="border-b border-rule cursor-pointer hover:bg-muted transition-colors duration-200"
                onClick={() => setActiveTrace(txn)}
              >
                <td className="py-4 font-mono-ledger text-primary">{txn.id}</td>
                <td className="py-4">{txn.school}</td>
                <td className="py-4 text-muted-foreground">{txn.purpose}</td>
                <td className="py-4 text-right tabular-nums">{txn.amount.toLocaleString()}</td>
                <td className="py-4 text-right">
                  <span className={txn.status === "confirmed" ? "text-foreground" : "text-muted-foreground"}>
                    {txn.status === "confirmed" ? "✓" : "…"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {activeTrace && (
        <TransactionTrace
          transaction={activeTrace}
          onClose={() => setActiveTrace(null)}
        />
      )}
    </AppLayout>
  );
};

export default Dashboard;
