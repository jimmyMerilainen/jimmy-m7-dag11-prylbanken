import type { ReactNode } from "react";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import ErrorBoundary from "./ErrorBoundary.tsx";

type LayoutProps = {
  antalFavoriter: number; // Layout skickar bara vidare till Header
  children: ReactNode;
};

export default function Layout({ antalFavoriter, children }: LayoutProps) {
  return (
    <>
      <Header antalFavoriter={antalFavoriter} />
      <ErrorBoundary>
        <main id="start">{children}</main>
      </ErrorBoundary>
      <Footer />
    </>
  );
}
