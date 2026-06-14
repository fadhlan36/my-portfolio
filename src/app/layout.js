import "./globals.css";
import Navbar from "./components/Navbar";
import { seo } from "@/data/data";
import Footer from "./components/Footer";

export const metadata = {
  title: `${seo.title}`,
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  description: `${seo.description}`,
  keywords: `${seo.keywords}`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />

        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=menu"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Rethink+Sans:ital,wght@0,400..800;1,400..800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="antialiased overflow-auto">
        {/* Developer Doodles */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          {/* Top Left */}
          <div className="absolute top-10 left-6 border border-base-content/10 rounded-xl p-3 opacity-10 font-mono text-xs rotate-[-8deg]">
            <p>{"const app = {"}</p>
            <p>{"  portfolio: true"}</p>
            <p>{"}"}</p>
          </div>

          <div className="absolute top-32 left-32 text-5xl font-mono opacity-10 rotate-[10deg]">
            {"</>"}
          </div>

          <div className="absolute top-60 left-10 border border-base-content/10 rounded-lg px-3 py-2 opacity-10 font-mono text-xs rotate-[-5deg]">
            git commit
          </div>

          {/* Top Center */}
          <div className="absolute top-20 left-1/2 -translate-x-1/2 text-6xl font-mono opacity-8">
            {"{}"}
          </div>

          <div className="absolute top-48 left-[55%] border border-base-content/10 rounded-lg px-3 py-2 opacity-10 font-mono text-xs rotate-[7deg]">
            npm run dev
          </div>

          {/* Top Right */}
          <div className="absolute top-16 right-10 border border-base-content/10 rounded-xl p-3 opacity-10 font-mono text-[10px] rotate-[8deg]">
            <p>{"const projects ="}</p>
            <p>{"await prisma.project"}</p>
            <p>{"  .findMany();"}</p>
          </div>

          <div className="absolute top-52 right-28 text-5xl font-mono opacity-10 rotate-[-8deg]">
            {"[]"}
          </div>

          {/* Middle Left */}
          <div className="absolute top-[35%] left-[8%] text-7xl font-mono opacity-8">
            {"()"}
          </div>

          <div className="absolute top-[45%] left-[5%] border border-base-content/10 rounded-lg px-4 py-2 opacity-10 font-mono text-xs rotate-[-10deg]">
            React
          </div>

          {/* Middle Right */}
          <div className="absolute top-[42%] right-[10%] text-7xl font-mono opacity-8">
            {"<>"}
          </div>

          <div className="absolute top-[55%] right-[25%] border border-base-content/10 rounded-lg px-4 py-2 opacity-10 font-mono text-xs rotate-[6deg]">
            SQL
          </div>

          {/* Center */}
          <div className="absolute top-[50%] left-[25%] border border-base-content/10 rounded-lg px-4 py-2 opacity-10 font-mono text-xs rotate-[-6deg]">
            API
          </div>

          <div className="absolute top-[55%] left-[45%] text-5xl font-mono opacity-8 rotate-[15deg]">
            {"=>"}
          </div>

          <div className="absolute top-[60%] left-[55%] border border-base-content/10 rounded-lg px-4 py-2 opacity-10 font-mono text-xs rotate-[8deg]">
            Tailwind
          </div>

          {/* Bottom Left */}
          <div className="absolute bottom-52 left-10 text-6xl font-mono opacity-8 rotate-[10deg]">
            {"</>"}
          </div>

          <div className="absolute bottom-36 left-24 border border-base-content/10 rounded-lg px-3 py-2 opacity-10 font-mono text-xs rotate-[-8deg]">
            Next.js
          </div>

          <div className="absolute bottom-24 left-8 border border-base-content/10 rounded-lg px-3 py-2 opacity-10 font-mono text-xs rotate-[5deg]">
            TypeScript
          </div>

          {/* Bottom Center */}
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-7xl font-mono opacity-8">
            {"{}"}
          </div>

          <div className="absolute bottom-16 left-[45%] border border-base-content/10 rounded-lg px-3 py-2 opacity-10 font-mono text-xs rotate-[8deg]">
            PostgreSQL
          </div>

          {/* Bottom Right */}
          <div className="absolute bottom-48 right-12 border border-base-content/10 rounded-xl p-3 opacity-10 font-mono text-xs rotate-[10deg]">
            <p>{"fetch('/api')"}</p>
            <p>{".then(...)"}</p>
          </div>

          <div className="absolute bottom-28 right-20 text-5xl font-mono opacity-10 rotate-[-10deg]">
            {"[]"}
          </div>

          <div className="absolute bottom-12 right-10 border border-base-content/10 rounded-lg px-3 py-2 opacity-10 font-mono text-xs rotate-[6deg]">
            Node.js
          </div>
        </div>

        <div className="w-[100%] md:w-[700px] m-auto">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
