import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background relative overflow-hidden">
      {/* Background subtle gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-accent blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-accent blur-[100px]" />
      </div>

      <div className="flex flex-col items-center text-center max-w-2xl animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-brand-primary mb-4">
          Meeting Mode
        </h1>
        
        <p className="text-xl md:text-2xl font-medium text-brand-secondary tracking-wide uppercase mb-8">
          Designed, Not Default
        </p>
        
        <p className="text-lg md:text-xl text-brand-secondary/80 leading-relaxed mb-12 max-w-xl">
          Helping leaders and teams move from Drift to Direction, Distance to Connection, and Detachment to Presence.
        </p>
        
        <Link 
          href="/modes"
          className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white transition-all duration-300 ease-in-out bg-brand-primary rounded-full hover:bg-brand-primary/90 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
        >
          <span>Start Reflection</span>
          <svg 
            className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </main>
  );
}
