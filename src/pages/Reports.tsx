import AppLayout from "@/components/AppLayout";

const ReportsPage = () => {
  return (
    <AppLayout>
      <section>
        <h2 className="font-display text-2xl font-bold text-foreground mb-8">
          Reports
        </h2>
        <p className="text-sm text-muted-foreground">
          Report generation will be available once connected to the blockchain backend.
        </p>
      </section>
    </AppLayout>
  );
};

export default ReportsPage;
