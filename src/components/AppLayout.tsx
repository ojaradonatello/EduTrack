import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <main className="ml-sidebar">
        <div className="max-w-content mx-auto px-8 py-12">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
