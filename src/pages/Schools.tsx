import AppLayout from "@/components/AppLayout";
import { mockSchools } from "@/lib/mockData";

const SchoolsPage = () => {
  return (
    <AppLayout>
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-8">
          Schools
        </h2>
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-rule text-left">
              <th className="pb-3 font-medium text-muted-foreground">Name</th>
              <th className="pb-3 font-medium text-muted-foreground">Region</th>
              <th className="pb-3 font-medium text-muted-foreground text-right tabular-nums">Total Funds (UGX)</th>
              <th className="pb-3 font-medium text-muted-foreground text-right tabular-nums">Disbursed (UGX)</th>
              <th className="pb-3 font-medium text-muted-foreground text-right tabular-nums">Balance (UGX)</th>
              <th className="pb-3 font-medium text-muted-foreground text-right">Transactions</th>
            </tr>
          </thead>
          <tbody>
            {mockSchools.map((school) => (
              <tr key={school.id} className="border-b border-rule">
                <td className="py-4 font-medium">{school.name}</td>
                <td className="py-4 text-muted-foreground">{school.region}</td>
                <td className="py-4 text-right tabular-nums">{school.totalFunds.toLocaleString()}</td>
                <td className="py-4 text-right tabular-nums">{school.disbursed.toLocaleString()}</td>
                <td className="py-4 text-right tabular-nums">{school.balance.toLocaleString()}</td>
                <td className="py-4 text-right">{school.transactionCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </AppLayout>
  );
};

export default SchoolsPage;
