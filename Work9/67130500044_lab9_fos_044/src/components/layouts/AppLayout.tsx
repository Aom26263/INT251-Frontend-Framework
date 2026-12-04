import type { ReactNode } from "react";
import { Footer } from "../Footer";
import { Header } from "../Header";
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="app">
        <Header />
        {children}
        <Footer />
      </div>
    </>
  );
}
