import AppLayout from "@/components/AppLayout";
import { mockTransactions } from "@/lib/mockData";
import { useState } from "react";
import TransactionTrace from "@/components/TransactionTrace";
import { Transaction } from "@/lib/mockData";

const TransactionsPage = () => {
  const [activeTrace, setActiveTrace] = useState<Transaction | null>(null);

  return (
    <AppLayout>
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-8">
          Transactions
        </h2>
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-rule text-left">
              <th className="pb-3 font-medium text-muted-foreground">ID</th>
              <th className="pb-3 font-medium text-muted-foreground">Hash</th>
              <th className="pb-3 font-medium text-muted-foreground">School</th>
              <th className="pb-3 font-medium text-muted-foreground">Purpose</th>
              <th className="pb-3 font-medium text-muted-foreground text-right tabular-nums">Amount (UGX)</th>
              <th className="pb-3 font-medium text-muted-foreground text-right">Date</th>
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
                <td className="py-4 font-mono-ledger text-muted-foreground">{txn.hash}</td>
                <td className="py-4">{txn.school}</td>
                <td className="py-4 text-muted-foreground">{txn.purpose}</td>
                <td className="py-4 text-right tabular-nums">{txn.amount.toLocaleString()}</td>
                <td className="py-4 text-right text-muted-foreground">
                  {new Date(txn.timestamp).toLocaleDateString()}
                </td>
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

export default TransactionsPage;
