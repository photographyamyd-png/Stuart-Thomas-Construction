import { Footer, CallBar } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Motion } from "@/components/fx/Motion";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sx">
      <a href="#main" className="sx-skip">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CallBar />
      <Motion />
    </div>
  );
}
