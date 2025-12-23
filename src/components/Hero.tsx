export default function Hero() {

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight">
              Health & Wellness Retreat Proposal
            </h1>
            <p className="text-2xl sm:text-3xl text-gray-600 font-light">
              Two-Day Residential Retreat for Eagle Corporation
            </p>
          </div>

          <div className="pt-4">
            <p className="text-lg text-gray-500">
              Presented by <span className="font-semibold text-gray-700">Intelligent Stupid</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
