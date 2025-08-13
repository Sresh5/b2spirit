import { ArrowRight, Brain, TrendingUp, Rocket } from "lucide-react";

/* ------- Small inline SVGs for the design bits ------- */
const Star = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path d="M12 2l1.9 5.8h6.1l-4.95 3.6 1.9 5.8L12 13.6 7.95 17.2l1.9-5.8L4.9 7.8h6.1L12 2z" fill="currentColor"/>
  </svg>
);

const Sparkle = (props) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
    <path d="M16 3l2.2 5.5L24 11l-5.5 2.2L16 19l-2.2-5.8L8 11l5.8-2.5L16 3z" fill="currentColor" />
  </svg>
);

/* ------- Rotating “GET STARTED” circle ------- */
function RotatingStamp() {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 select-none pointer-events-none hidden lg:block">
      <div className="relative h-40 w-40">
        <svg viewBox="0 0 200 200" className="absolute inset-0 spin-slow">
          <defs>
            <path id="circlePath" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
          </defs>
          <text fontSize="16" letterSpacing="2" fill="#0C1B2A">
            <textPath href="#circlePath">
              • GET STARTED • GET STARTED • GET STARTED • GET STARTED
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-soft">
            <ArrowRight className="h-6 w-6 text-ink-900" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------- UI atoms ------- */
function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-soft backdrop-blur-sm">
      <Star className="h-3.5 w-3.5 text-blue-600" />
      {children}
      <Star className="h-3.5 w-3.5 text-blue-600" />
    </span>
  );
}

function LogoStack() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-md bg-blue-600 text-white font-extrabold">B2</div>
      <div className="leading-tight">
        <div className="text-[15px] font-extrabold tracking-tight">B-2 Spirit</div>
        <div className="text-[11px] text-ink-700/70 -mt-0.5">Advisory</div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-transparent">
      <nav className="container-grid flex h-20 items-center justify-between">
        <LogoStack />

        {/* centered pill with links */}
        <ul className="hidden md:flex items-center gap-6 rounded-full bg-white/80 px-6 py-2 shadow-soft backdrop-blur-md border border-black/5">
          <li><a href="#" className="text-sm font-medium text-ink-800 underline-offset-4 decoration-transparent hover:decoration-blue-600">Home</a></li>
          <li><a href="#" className="text-sm text-ink-700 hover:text-ink-900">About</a></li>
          <li><a href="#" className="text-sm text-ink-700 hover:text-ink-900">Team</a></li>
          <li><a href="#" className="text-sm text-ink-700 hover:text-ink-900">Services</a></li>
          <li><a href="#" className="text-sm text-ink-700 hover:text-ink-900">Industries</a></li>
          <li><a href="#" className="text-sm text-ink-700 hover:text-ink-900">Portfolio</a></li>
          <li><a href="#" className="text-sm text-ink-700 hover:text-ink-900">Blog</a></li>
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-ink-800 transition"
        >
          Contact Us
          <ArrowRight className="h-4 w-4" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-4">
      {/* decorative sparkles */}
      <Sparkle className="absolute right-[18%] top-28 h-6 w-6 text-blue-400/80" />
      <Sparkle className="absolute right-[22%] top-40 h-10 w-10 text-blue-300/70" />

      <div className="container-grid text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Badge>AI Powerhouse</Badge>
          <Badge>Elite Experts</Badge>
          <Badge>Fractional Cost</Badge>
          <Badge>Exponential Growth</Badge>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4 text-blue-800">
          <Brain className="h-10 w-10" />
          <h1 className="text-[40px] sm:text-6xl md:text-7xl font-extrabold tracking-tight">
            B-2 SPIRIT ADVISORY
          </h1>
        </div>

        <p className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
          <span className="text-blue-700">Strategic AI</span> <span className="text-ink-900">Leadership Vision</span>
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg text-ink-700/80">
          Our vision at B-2 Spirit Advisory. AI is to empower the startups and scaleups to harness the full
          potential of AI, transforming cutting-edge technology into sustainable business growth and competitive
          advantage of Go To Market with accelerated frameworks to scale and grow.
        </p>
      </div>
    </section>
  );
}

function Card({ icon, title, children }) {
  return (
    <div className="rounded-[22px] border border-blue-100/60 bg-white/90 p-6 shadow-soft ring-1 ring-black/[0.02] backdrop-blur-sm hover:shadow-lg transition">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 shadow-soft">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-ink-900">{title}</h3>
      <p className="mt-2 text-sm text-ink-700/80 leading-relaxed">{children}</p>
    </div>
  );
}

function Challenges() {
  return (
    <section className="py-12">
      <div className="container-grid">
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight">
          Key Challenges We Address
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm sm:text-base text-ink-700/80">
          We help clients overcome critical obstacles in their AI journey.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card icon={<TrendingUp className="h-6 w-6" />} title="Bridging The Technology-Value Gap">
            Transforming AI capabilities into tangible business outcomes with rapid scalable deployment.
          </Card>

          <Card icon={<Brain className="h-6 w-6" />} title="Combating The Growth Plateau">
            Providing clear AI strategies to overcome stagnation and drive exponential growth.
          </Card>

          <Card icon={<Rocket className="h-6 w-6" />} title="Accelerating Go-To-Market">
            Streamlining the launch and adoption of new AI products and services, especially for innovators.
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-black/5 py-10">
      <div className="container-grid flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink-700/70">
        <span>© {new Date().getFullYear()} B-2 Spirit Advisory</span>
        <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">
          Get Started <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Challenges />
      <Footer />
      <RotatingStamp />
    </>
  );
}
