import TabBar from "@/components/TabBar";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-ivory">
      <div className="mx-auto w-full max-w-3xl px-5 pb-28 pt-7">{children}</div>
      <TabBar />
    </div>
  );
}