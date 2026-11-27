const BentoGrid = () => {
  return (
    <section
      id="features"
      className="py-24 px-6 max-auto border-t border-dark-border"
    >
      <div className="mb-16">
        <h2 className="text xs font-bold uppercase tracking-widest text-brand-accent mb-3">
          Core Platform Modules
        </h2>
        <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Engineer for mission-critical reliability.
        </p>
      </div>

      <div className="grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-dark-card border border-dark-border hover:border-brand-500/50 rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 group">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-accent flex items-center justify-center text-2xl font-bold mb-6 group-hover:110 transition-transform">
              ⚡
            </div>
            <h3 className="text 2xl font-bold text-white mb-3">
              Asynchronous Event Streaming
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
              Process millions of event triggers concurrently with low-latency
              pub/sub pipelines, event sourcing, and non-blocking I/0 runtime
              integration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
