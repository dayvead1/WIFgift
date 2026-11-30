import type { ReactNode } from "react";
import Navbar from "../../components/navbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <Navbar />
      <main className="page-shell">{children}</main>
    </div>
  );
}
