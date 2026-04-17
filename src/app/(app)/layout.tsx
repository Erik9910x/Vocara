import AppSidebar from "@/components/AppSidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <AppSidebar />
      <main className="lg:ml-[260px] p-6 lg:p-10 pb-24 lg:pb-10">
        {children}
      </main>
    </div>
  );
}
