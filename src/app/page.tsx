import {
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  ChevronsUpDown,
  Circle,
  CircleAlert,
  CircleCheck,
  Clock,
  FileSpreadsheet,
  Globe,
  Heart,
  Images,
  IndianRupee,
  Layers,
  LayoutDashboard,
  Lock,
  MessageCircle,
  QrCode,
  Settings,
  Sparkles,
  SquareCheckBig,
  Store,
  UserCheck,
  Users,
  Video,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Make My Marriage — Plan together. Celebrate better.",
};

export default function Home() {
  return (
    <div
      id="top"
      className="flex min-h-svh flex-col antialiased selection:bg-secondary-container selection:text-on-secondary-container"
    >
      <a
        className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:bg-white focus:p-3"
        href="#main"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1 scroll-mt-20" tabIndex={-1}>
        <Hero />
        <ProductBenefits />
        <PlanningComparison />
        <FeatureShowcase />
        <FamilyCollaboration />
        <HowItWorks />
        <PhotoSharing />
        <WebsiteThemes />
        <PrivacyDetails />
        <FinalCallToAction />
      </main>
      <Footer />
    </div>
  );
}

function BrandMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#164E4A"></rect>
      <path
        d="M8 25V13.5C8 11.8 10.1 11 11.3 12.2L15.5 16.5L19.7 12.2C20.9 11 23 11.8 23 13.5V25"
        stroke="#FAF8F3"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <path
        d="M13 25V13.5C13 11.8 15.1 11 16.3 12.2L20.5 16.5L24.7 12.2C25.9 11 28 11.8 28 13.5V25"
        stroke="#C5A477"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <circle cx="18" cy="19" r="1.75" fill="#FAF8F3"></circle>
    </svg>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ivory border-b border-outline-variant/60">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-2 sm:gap-gutter-md lg:gap-gutter-xl">
        <a
          href="#top"
          className="inline-flex items-center gap-3 min-w-0 [&>svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[8px]"
        >
          <BrandMark size={28} />
          <span className="font-headline text-title-md text-on-surface tracking-tight sm:whitespace-nowrap">
            Make My Marriage
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-10"
        >
          <a
            href="#features"
            className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
          >
            How it works
          </a>
          <a
            href="#for-couples"
            className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
          >
            For couples
          </a>
        </nav>

        <div className="flex items-center gap-6 shrink-0">
          <a
            href="#demo"
            className="inline-flex items-center justify-center min-h-[44px] px-3 sm:px-5 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ivory transition-colors duration-150 whitespace-nowrap"
          >
            <span className="font-label text-label-md">See the demo</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-gutter-2xl pb-section px-gutter-md lg:px-gutter-lg bg-ivory">
      <div className="max-w-[1240px] mx-auto flex flex-col items-center text-center">
        <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-gutter-md">
          FOR INDIAN WEDDINGS
        </p>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface max-w-[780px] text-balance mb-gutter-md">
          Your wedding.
          <br />
          <span className="font-editorial text-editorial-lg-mobile lg:text-editorial-lg italic font-medium text-primary">
            Beautifully organized.
          </span>
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-[500px] text-pretty mb-gutter-xl">
          Events, guests, tasks, and expenses in one calm family workspace.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md mb-gutter-md">
          <a
            href="#demo"
            className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ivory transition-colors duration-150 whitespace-nowrap"
          >
            <span className="font-label text-label-lg">See the demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#features"
            className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-[8px] bg-surface text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ivory transition-colors duration-150 whitespace-nowrap"
          >
            <span className="font-label text-label-lg">Explore features</span>
          </a>
        </div>

        <p className="font-label text-label-md text-on-surface-variant mb-gutter-2xl">
          Invite family · No guest accounts
        </p>

        <div
          id="demo"
          role="region"
          aria-label="Sample wedding workspace"
          className="scroll-mt-24 w-full max-w-[1160px] bg-surface border border-outline-variant rounded-[20px] shadow-[0_16px_48px_rgba(22,78,74,0.08)] overflow-hidden text-left"
        >
          <div className="min-h-[44px] px-gutter-md py-2 bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-2">
            <div className="hidden sm:flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-outline-variant"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-outline-variant"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-outline-variant"></span>
            </div>
            <div className="px-gutter-md py-1 rounded-[8px] bg-surface border border-outline-variant font-label text-label-md text-on-surface flex items-center gap-2">
              <Lock
                className="w-3.5 h-3.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>demo / aarav-and-dhruvi</span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
              <span>Demo workspace</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            <aside className="lg:col-span-3 bg-ivory border-b lg:border-b-0 lg:border-r border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="p-gutter-sm rounded-[12px] bg-surface border border-outline-variant flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-[8px] bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                      AD
                    </div>
                    <div>
                      <p className="font-title text-title-md text-on-surface leading-tight">
                        Aarav &amp; Dhruvi
                      </p>
                      <p className="font-label text-label-md text-on-surface-variant">
                        14 Feb 2027
                      </p>
                    </div>
                  </div>
                  <ChevronsUpDown
                    className="w-4 h-4 text-on-surface-variant shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <div
                  aria-label="Workspace preview"
                  className="hidden lg:flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-lg">
                    <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                    <span>Overview</span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <span className="flex items-center gap-2.5">
                      <CalendarDays className="w-4 h-4" aria-hidden="true" />
                      Events
                    </span>
                    <span className="font-label text-label-md tabular-nums">
                      5
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <span className="flex items-center gap-2.5">
                      <SquareCheckBig className="w-4 h-4" aria-hidden="true" />
                      Tasks
                    </span>
                    <span className="font-label text-label-md tabular-nums">
                      12
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <span className="flex items-center gap-2.5">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      Guests
                    </span>
                    <span className="font-label text-label-md tabular-nums">
                      320
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <IndianRupee className="w-4 h-4" aria-hidden="true" />
                    <span>Expenses</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <Store className="w-4 h-4" aria-hidden="true" />
                    <span>Vendors</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                    <span>Wedding Website</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <Images className="w-4 h-4" aria-hidden="true" />
                    <span>Photos</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <Video className="w-4 h-4" aria-hidden="true" />
                    <span>Live Stream</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-on-surface-variant font-label text-label-lg">
                    <Settings className="w-4 h-4" aria-hidden="true" />
                    <span>Settings</span>
                  </div>
                </div>
              </div>

              <div className="p-gutter-sm rounded-[12px] bg-surface-container-low border border-outline-variant flex items-center justify-between">
                <div className="flex -space-x-2">
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary border-2 border-ivory flex items-center justify-center font-label text-label-md">
                    A
                  </span>
                  <span className="w-7 h-7 rounded-full bg-accent text-on-accent border-2 border-ivory flex items-center justify-center font-label text-label-md">
                    D
                  </span>
                  <span className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container border-2 border-ivory flex items-center justify-center font-label text-label-md">
                    RS
                  </span>
                  <span className="w-7 h-7 rounded-full bg-surface text-on-surface border-2 border-ivory flex items-center justify-center font-label text-label-md">
                    PS
                  </span>
                </div>
                <span className="font-label text-label-md text-primary">
                  5 members
                </span>
              </div>
            </aside>

            <div className="lg:col-span-9 p-gutter-md lg:p-gutter-lg bg-surface flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
                <div>
                  <p className="font-label text-label-md text-on-surface-variant mb-1">
                    14 February 2027 · Udaipur
                  </p>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    Your big day is coming together.
                  </h2>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <div className="px-gutter-md py-gutter-sm rounded-[12px] bg-secondary-container text-on-secondary-container flex items-center gap-2 whitespace-nowrap">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span className="font-label text-label-lg tabular-nums">
                      76 days to go
                    </span>
                  </div>
                  <div className="px-gutter-md py-gutter-sm rounded-[12px] bg-primary text-on-primary font-label text-label-lg whitespace-nowrap">
                    + Add event
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                <div className="p-gutter-md rounded-[12px] bg-ivory border border-outline-variant">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Events
                  </span>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    5 events
                  </p>
                </div>

                <div className="p-gutter-md rounded-[12px] bg-ivory border border-outline-variant">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Tasks
                  </span>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    24 of 36
                  </p>
                  <div className="w-full h-1.5 rounded-full bg-outline-variant mt-2 overflow-hidden">
                    <div className="h-full w-2/3 bg-primary rounded-full"></div>
                  </div>
                </div>

                <div className="p-gutter-md rounded-[12px] bg-ivory border border-outline-variant">
                  <span className="font-label text-label-md text-on-surface-variant">
                    RSVPs
                  </span>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    210 / 320
                  </p>
                </div>

                <div className="p-gutter-md rounded-[12px] bg-ivory border border-outline-variant">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Expenses
                  </span>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    ₹4,85,000
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
                <div className="lg:col-span-7 p-gutter-md rounded-[12px] bg-ivory border border-outline-variant flex flex-col gap-3">
                  <h3 className="font-title text-title-md text-on-surface">
                    Ceremonies
                  </h3>
                  <div className="flex flex-col gap-2">
                    <div className="p-2.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-7 rounded-full bg-accent shrink-0"></span>
                        <div>
                          <p className="font-label text-label-lg text-on-surface">
                            Mehendi
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            12 Feb · 2:00 PM · Courtyard
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-landing-success text-on-success font-label text-label-md shrink-0">
                        Confirmed
                      </span>
                    </div>

                    <div className="p-2.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-7 rounded-full bg-landing-warning shrink-0"></span>
                        <div>
                          <p className="font-label text-label-lg text-on-surface">
                            Haldi &amp; Sangeet
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            13 Feb · Lotus Pavilion
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md shrink-0">
                        In progress
                      </span>
                    </div>

                    <div className="p-2.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-7 rounded-full bg-primary shrink-0"></span>
                        <div>
                          <p className="font-label text-label-lg text-on-surface">
                            Wedding &amp; Reception
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            14 Feb · Grand Mandap
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-landing-success text-on-success font-label text-label-md shrink-0">
                        Booked
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-gutter-md rounded-[12px] bg-ivory border border-outline-variant flex flex-col gap-3">
                  <h3 className="font-title text-title-md text-on-surface">
                    Assigned tasks
                  </h3>
                  <div className="flex flex-col gap-2">
                    <div className="p-2.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Circle
                          className="w-4 h-4 text-outline shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-on-surface">
                          Sangeet playlist
                        </span>
                      </div>
                      <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label text-label-md shrink-0">
                        KV
                      </span>
                    </div>

                    <div className="p-2.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Circle
                          className="w-4 h-4 text-outline shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-on-surface">
                          Review catering menu
                        </span>
                      </div>
                      <span className="w-6 h-6 rounded-full bg-accent/25 text-on-surface flex items-center justify-center font-label text-label-md shrink-0">
                        RS
                      </span>
                    </div>

                    <div className="p-2.5 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <CircleCheck
                          className="w-4 h-4 text-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md line-through text-on-surface-variant">
                          Mehendi invites
                        </span>
                      </div>
                      <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                        D
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductBenefits() {
  return (
    <section className="py-gutter-xl px-gutter-md lg:px-gutter-lg bg-surface border-y border-outline-variant">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg lg:gap-0 lg:divide-x lg:divide-outline-variant">
        <div className="lg:px-gutter-lg flex items-center gap-3">
          <Layers
            className="w-5 h-5 text-primary shrink-0"
            aria-hidden="true"
          />
          <p className="font-title text-title-md text-on-surface">
            Shared workspace
          </p>
        </div>
        <div className="lg:px-gutter-lg flex items-center gap-3">
          <Sparkles
            className="w-5 h-5 text-primary shrink-0"
            aria-hidden="true"
          />
          <p className="font-title text-title-md text-on-surface">
            Built for Indian weddings
          </p>
        </div>
        <div className="lg:px-gutter-lg flex items-center gap-3">
          <Users className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <p className="font-title text-title-md text-on-surface">
            Family collaboration
          </p>
        </div>
        <div className="lg:px-gutter-lg flex items-center gap-3">
          <UserCheck
            className="w-5 h-5 text-primary shrink-0"
            aria-hidden="true"
          />
          <p className="font-title text-title-md text-on-surface">
            No guest accounts
          </p>
        </div>
      </div>
    </section>
  );
}

function PlanningComparison() {
  return (
    <section className="py-section px-gutter-md lg:px-gutter-lg bg-ivory">
      <div className="max-w-[1240px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center mb-gutter-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-gutter-xs">
            Your wedding has enough moving parts.
          </h2>
          <p className="font-editorial text-editorial-md text-primary">
            Your planning shouldn&#39;t be one of them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between mb-gutter-lg">
                <span className="font-label text-label-sm uppercase tracking-wider text-on-surface">
                  Before
                </span>
                <span className="px-2.5 py-1 rounded-full bg-landing-error text-on-error font-label text-label-md">
                  Scattered
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="p-3.5 rounded-[12px] bg-surface border border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface flex items-center gap-2">
                    <MessageCircle
                      className="w-4 h-4 text-on-surface-variant"
                      aria-hidden="true"
                    />
                    Family WhatsApp Group
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-landing-error text-on-error font-label text-label-md tabular-nums">
                    47 unread
                  </span>
                </div>

                <div className="p-3.5 rounded-[12px] bg-surface border border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface flex items-center gap-2">
                    <FileSpreadsheet
                      className="w-4 h-4 text-on-surface-variant"
                      aria-hidden="true"
                    />
                    Guest_List_FINAL_v4.xlsx
                  </span>
                  <CircleAlert
                    className="w-4 h-4 text-landing-warning"
                    aria-hidden="true"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-[12px] bg-surface border border-outline-variant">
                    <p className="font-label text-label-md text-on-surface">
                      Unassigned notes
                    </p>
                  </div>
                  <div className="p-3.5 rounded-[12px] bg-surface border border-outline-variant">
                    <p className="font-label text-label-md text-on-surface">
                      Repeated RSVP calls
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-surface border-2 border-primary/25 rounded-[20px] p-gutter-lg lg:p-gutter-xl shadow-[0_8px_30px_rgba(22,78,74,0.06)] flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between mb-gutter-lg">
                <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                  With Make My Marriage
                </span>
                <span className="px-2.5 py-1 rounded-full bg-landing-success text-on-success font-label text-label-md">
                  Calm
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="p-3.5 rounded-[12px] bg-ivory border border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">
                    5 ceremonies in one timeline
                  </span>
                  <Check className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>

                <div className="p-3.5 rounded-[12px] bg-ivory border border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">
                    Clear family task ownership
                  </span>
                  <span className="font-label text-label-md text-primary tabular-nums">
                    24 / 36
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-[12px] bg-ivory border border-outline-variant">
                    <p className="font-label text-label-md text-on-surface-variant">
                      Guest RSVPs
                    </p>
                    <p className="font-headline text-title-lg text-primary tabular-nums">
                      210 accepted
                    </p>
                  </div>
                  <div className="p-3.5 rounded-[12px] bg-ivory border border-outline-variant">
                    <p className="font-label text-label-md text-on-surface-variant">
                      Expenses
                    </p>
                    <p className="font-headline text-title-lg text-on-surface tabular-nums">
                      ₹4,85,000
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="font-editorial text-body-md italic text-primary border-t border-outline-variant pt-gutter-md">
              &#34;Your family group chat can finally go back to being a family
              group chat.&#34;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureShowcase() {
  return (
    <section
      id="features"
      className="scroll-mt-20 py-section px-gutter-md lg:px-gutter-lg bg-surface border-y border-outline-variant"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="max-w-[540px] mb-gutter-2xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-gutter-sm">
            EVERYTHING IN ONE PLACE
          </p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Every little detail. Beautifully handled.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <article className="lg:col-span-7 bg-ivory border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface mb-1">
                Plan every celebration.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Organize every ceremony, venue, and timing from Mehendi to
                Reception.
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-[16px] p-gutter-md flex flex-col gap-2">
              <div className="flex items-center justify-between py-1.5 border-b border-outline-variant">
                <span className="font-label text-label-lg text-on-surface">
                  Mehendi
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  12 Feb · 2:00 PM · Courtyard
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-outline-variant">
                <span className="font-label text-label-lg text-on-surface">
                  Haldi &amp; Sangeet
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  13 Feb · Lotus Pavilion
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="font-label text-label-lg text-on-surface">
                  Wedding &amp; Reception
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  14 Feb · Grand Mandap
                </span>
              </div>
            </div>
          </article>

          <article className="lg:col-span-5 bg-ivory border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface mb-1">
                Know what happens next.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Assign tasks and keep plans moving forward.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-[12px] bg-surface border border-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface-variant">
                  To Do
                </span>
                <div className="p-2 rounded-[8px] bg-ivory border border-outline-variant font-label text-label-md text-on-surface">
                  Book dhol
                </div>
              </div>
              <div className="p-2.5 rounded-[12px] bg-surface border border-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-md text-on-warning">
                  Active
                </span>
                <div className="p-2 rounded-[8px] bg-ivory border border-outline-variant font-label text-label-md text-on-surface">
                  Tasting
                </div>
              </div>
              <div className="p-2.5 rounded-[12px] bg-surface border border-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-md text-primary">
                  Done
                </span>
                <div className="p-2 rounded-[8px] bg-secondary-container/50 border border-outline-variant font-label text-label-md text-on-surface">
                  Venue
                </div>
              </div>
            </div>
          </article>

          <article className="lg:col-span-5 bg-ivory border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface mb-1">
                Guest lists, minus the guesswork.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Track invitations and RSVPs without follow-up calls.
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-[16px] p-gutter-md flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface-variant">
                  Confirmed
                </span>
                <span className="font-label text-label-md text-on-surface tabular-nums">
                  210 / 320
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-low flex overflow-hidden">
                <div className="h-full bg-landing-success w-[66%]"></div>
                <div className="h-full bg-landing-warning w-[22%]"></div>
                <div className="h-full bg-landing-error w-[12%]"></div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-label text-label-md text-on-surface">
                  Sharma Family (4)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-landing-success text-on-success font-label text-label-md">
                  Attending
                </span>
              </div>
            </div>
          </article>

          <article className="lg:col-span-7 bg-ivory border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface mb-1">
                Keep every rupee accounted for.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Record wedding expenses across ceremonies and vendors.
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-[16px] p-gutter-md grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center">
              <div className="sm:col-span-5 sm:border-r sm:border-outline-variant sm:pr-gutter-md">
                <p className="font-label text-label-md text-on-surface-variant">
                  Total recorded
                </p>
                <p className="font-headline text-headline-md text-on-surface tabular-nums mt-1">
                  ₹4,85,000
                </p>
              </div>
              <div className="sm:col-span-7 flex flex-col gap-2">
                <div className="p-2.5 rounded-[8px] bg-ivory border border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">
                    Marigold Floral Decor
                  </span>
                  <span className="font-label text-label-lg text-on-surface tabular-nums">
                    ₹65,000
                  </span>
                </div>
                <div className="p-2.5 rounded-[8px] bg-ivory border border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">
                    Sangeet Sound
                  </span>
                  <span className="font-label text-label-lg text-on-surface tabular-nums">
                    ₹45,000
                  </span>
                </div>
              </div>
            </div>
          </article>

          <article className="lg:col-span-6 bg-ivory border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface mb-1">
                Your vendors, organized.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Discover local vendors and keep contact details together.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-[12px] bg-surface border border-outline-variant">
                <span className="font-label text-label-md text-primary">
                  Photographer
                </span>
                <p className="font-title text-title-md text-on-surface mt-0.5">
                  Katha Studios
                </p>
              </div>
              <div className="p-3 rounded-[12px] bg-surface border border-outline-variant">
                <span className="font-label text-label-md text-primary">
                  Caterer
                </span>
                <p className="font-title text-title-md text-on-surface mt-0.5">
                  Saffron Kitchen
                </p>
              </div>
            </div>
          </article>

          <article className="lg:col-span-6 bg-ivory border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <h3 className="font-headline text-headline-sm text-on-surface mb-1">
                A corner of the web, just for you.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Share your story, schedule, and venue details online.
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-[16px] p-gutter-md text-center">
              <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-1">
                14 Feb 2027 · Udaipur
              </p>
              <p className="font-editorial text-editorial-md text-on-surface mb-2">
                Aarav &amp; Dhruvi
              </p>
              <span className="inline-block px-3 py-1 rounded-[8px] bg-primary text-on-primary font-label text-label-md">
                Wedding website preview
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function FamilyCollaboration() {
  return (
    <section
      id="for-couples"
      className="scroll-mt-20 py-section px-gutter-md lg:px-gutter-lg bg-secondary-container/45"
    >
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <p className="font-label text-label-sm uppercase tracking-widest text-primary">
            BETTER TOGETHER
          </p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Plan together, not alone.
          </h2>
          <p className="font-body text-body-lg text-on-surface text-pretty">
            Invite parents and siblings into one shared workspace with clear
            roles.
          </p>
          <p className="font-editorial text-title-lg italic text-primary">
            More helping hands. Fewer calls.
          </p>
        </div>

        <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-[20px] p-gutter-lg lg:p-gutter-xl shadow-[0_12px_36px_rgba(22,78,74,0.06)]">
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pb-gutter-lg border-b border-outline-variant">
            <div className="flex items-center gap-3 p-3 rounded-[16px] bg-ivory border border-outline-variant">
              <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md">
                A
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Aarav
                </p>
                <span className="font-label text-label-md text-primary">
                  Admin
                </span>
              </div>
            </div>
            <div className="hidden sm:block h-px w-8 bg-accent"></div>
            <div className="flex items-center gap-3 p-3 rounded-[16px] bg-ivory border border-outline-variant">
              <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md">
                D
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Dhruvi
                </p>
                <span className="font-label text-label-md text-primary">
                  Admin
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-lg">
            <div className="p-gutter-md rounded-[16px] bg-ivory border border-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-full bg-accent/25 text-on-surface flex items-center justify-center font-label text-label-md">
                  RS
                </div>
                <span className="font-label text-label-md text-on-surface-variant">
                  Manager
                </span>
              </div>
              <p className="font-label text-label-lg text-on-surface">
                Rajesh S.
              </p>
              <span className="font-label text-label-md text-primary">
                Catering confirmed
              </span>
            </div>

            <div className="p-gutter-md rounded-[16px] bg-ivory border border-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label text-label-md">
                  PS
                </div>
                <span className="font-label text-label-md text-on-surface-variant">
                  Manager
                </span>
              </div>
              <p className="font-label text-label-lg text-on-surface">
                Priya S.
              </p>
              <span className="font-label text-label-md text-on-surface-variant">
                Menu review
              </span>
            </div>

            <div className="p-gutter-md rounded-[16px] bg-ivory border border-outline-variant flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-full bg-primary/15 text-primary flex items-center justify-center font-label text-label-md">
                  KV
                </div>
                <span className="font-label text-label-md text-on-surface-variant">
                  Manager
                </span>
              </div>
              <p className="font-label text-label-lg text-on-surface">
                Kabir V.
              </p>
              <span className="font-label text-label-md text-primary">
                Sangeet booked
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 py-section px-gutter-md lg:px-gutter-lg bg-ivory"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto mb-gutter-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            From engaged to organized in three steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg mb-gutter-2xl">
          <div className="bg-surface border border-outline-variant rounded-[20px] p-gutter-xl flex flex-col gap-3">
            <span className="font-headline text-headline-md text-primary tabular-nums">
              01
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Create your wedding
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Set your date, city, and ceremonies.
            </p>
          </div>

          <div className="bg-surface border border-outline-variant rounded-[20px] p-gutter-xl flex flex-col gap-3">
            <span className="font-headline text-headline-md text-primary tabular-nums">
              02
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Bring your people together
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Invite family and organize tasks and guests.
            </p>
          </div>

          <div className="bg-surface border border-outline-variant rounded-[20px] p-gutter-xl flex flex-col gap-3">
            <span className="font-headline text-headline-md text-primary tabular-nums">
              03
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface">
              Plan and celebrate
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Manage everything from one calm workspace.
            </p>
          </div>
        </div>

        <div className="text-center">
          <a
            href="#demo"
            className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
          >
            <span className="font-label text-label-lg">See the demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function PhotoSharing() {
  return (
    <section
      id="photo-sharing"
      className="scroll-mt-20 py-section px-gutter-md lg:px-gutter-lg bg-surface border-y border-outline-variant"
    >
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div>
            <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-gutter-sm">
              THE MOMENTS BETWEEN THE MOMENTS
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-gutter-md">
              Everyone takes photos.
              <br />
              Now everyone can{" "}
              <span className="font-editorial italic font-medium text-primary">
                share them.
              </span>
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Bring everyone&#39;s favourite candid moments into one private
              wedding gallery. Guests can share photos without an account.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm">
            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0 mt-0.5 tabular-nums">
                1
              </span>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Share your gallery link or QR
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  On a table, in a message, wherever your guests are.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-accent text-on-accent flex items-center justify-center font-label text-label-md shrink-0 mt-0.5 tabular-nums">
                2
              </span>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Point, scan, and upload
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Guests add photos right from their phone. No app needed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label text-label-md shrink-0 mt-0.5 tabular-nums">
                3
              </span>
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Relive it, together
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Browse, download, and treasure every ceremony.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-center lg:items-end gap-gutter-md">
          <div className="w-full max-w-[540px] flex flex-col gap-3">
            <div className="bg-surface border border-outline-variant rounded-[16px] p-2.5 shadow-[0_12px_32px_rgba(22,78,74,0.08)] lg:-rotate-1">
              <div className="relative aspect-video overflow-hidden rounded-[8px] bg-secondary-container/60">
                <Image
                  src="/wedding-photos/mehendi.webp"
                  alt="A bride laughing with family during an outdoor Mehendi celebration"
                  fill
                  sizes="(max-width: 580px) calc(100vw - 54px), 520px"
                  className="object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-ivory px-3 py-1 font-label text-label-md text-on-surface">
                  Mehendi · Courtyard Lawn
                </span>
              </div>
              <div className="pt-2.5 px-1 flex items-center justify-between text-on-surface-variant">
                <span className="font-body text-body-sm">
                  A little love &amp; laughter
                </span>
                <Heart className="w-4 h-4 text-primary" aria-hidden="true" />
              </div>
            </div>

            <div className="bg-surface border border-outline-variant rounded-[16px] p-2.5 shadow-[0_12px_32px_rgba(22,78,74,0.08)] lg:translate-x-6 lg:-mt-2 lg:rotate-1">
              <div className="relative aspect-video overflow-hidden rounded-[8px] bg-accent/20">
                <Image
                  src="/wedding-photos/sangeet.webp"
                  alt="Wedding guests dancing under string lights at an evening Sangeet"
                  fill
                  sizes="(max-width: 580px) calc(100vw - 54px), 520px"
                  className="object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-ivory px-3 py-1 font-label text-label-md text-on-surface">
                  Sangeet · Lotus Pavilion
                </span>
              </div>
              <div className="pt-2.5 px-1 flex items-center justify-between text-on-surface-variant">
                <span className="font-body text-body-sm">
                  The dance floor memories
                </span>
                <span className="font-label text-label-md text-primary">
                  Sangeet
                </span>
              </div>
            </div>

            <div className="bg-ivory border border-outline-variant rounded-[16px] p-gutter-md shadow-[0_6px_20px_rgba(22,78,74,0.06)] flex items-center gap-gutter-md lg:-mt-2">
              <div className="w-14 h-14 rounded-[12px] bg-surface border border-outline-variant flex items-center justify-center shrink-0">
                <QrCode className="w-8 h-8 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="font-label text-label-sm uppercase tracking-widest text-primary">
                  SCAN TO SHARE THE LOVE
                </p>
                <p className="font-editorial text-editorial-md text-on-surface leading-tight">
                  Aarav &amp; Dhruvi
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Sample gallery card · No app needed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WebsiteThemes() {
  return (
    <section className="py-section px-gutter-md lg:px-gutter-lg bg-ivory">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-gutter-2xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-gutter-sm">
            A LITTLE CORNER OF THE INTERNET, ALL YOURS
          </p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance mb-gutter-sm">
            Your wedding gets a home of its own.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Your names. Your story. Your celebrations. Choose a theme and
            welcome guests before they arrive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-surface border border-outline-variant rounded-[20px] overflow-hidden flex flex-col justify-between">
            <div className="bg-primary text-on-primary p-gutter-xl text-center">
              <p className="font-label text-label-sm uppercase tracking-widest text-primary-container mb-2">
                THE WEDDING CELEBRATION
              </p>
              <p className="font-editorial text-editorial-md italic mb-1">
                A &amp; D
              </p>
              <p className="font-title text-title-md">Editorial Romance</p>
            </div>
            <div className="p-gutter-lg flex flex-col gap-3">
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Classic Indian
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Deep teal and ivory, graceful typography, and a warm welcome.
                </p>
              </div>
              <div className="pt-2 border-t border-outline-variant flex items-center justify-between font-label text-label-md text-primary">
                <span>Theme preview</span>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-outline-variant rounded-[20px] overflow-hidden flex flex-col justify-between">
            <div className="bg-surface-container-low text-on-surface p-gutter-xl text-center border-b border-outline-variant">
              <p className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant mb-2">
                THE WEDDING CELEBRATION
              </p>
              <p className="font-editorial text-editorial-md mb-1">A &amp; D</p>
              <p className="font-title text-title-md">Modern Minimalist</p>
            </div>
            <div className="p-gutter-lg flex flex-col gap-3">
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Minimal Elegant
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Quiet colours and a simple layout that lets your story lead.
                </p>
              </div>
              <div className="pt-2 border-t border-outline-variant flex items-center justify-between font-label text-label-md text-primary">
                <span>Theme preview</span>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-outline-variant rounded-[20px] overflow-hidden flex flex-col justify-between">
            <div className="bg-on-surface text-ivory p-gutter-xl text-center">
              <p className="font-label text-label-sm uppercase tracking-widest text-primary-container mb-2">
                THE WEDDING CELEBRATION
              </p>
              <p className="font-editorial text-editorial-md text-accent mb-1">
                A &amp; D
              </p>
              <p className="font-title text-title-md">The Celebration Edit</p>
            </div>
            <div className="p-gutter-lg flex flex-col gap-3">
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Modern Celebration
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  A crisp, contemporary perspective on your favourite
                  traditions.
                </p>
              </div>
              <div className="pt-2 border-t border-outline-variant flex items-center justify-between font-label text-label-md text-primary">
                <span>Theme preview</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrivacyDetails() {
  return (
    <section className="py-section px-gutter-md lg:px-gutter-lg bg-surface border-t border-outline-variant">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto mb-gutter-2xl">
          <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-gutter-sm">
            THOUGHTFULLY BUILT, FROM THE START
          </p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            For your family. For your peace of mind.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl text-center">
          <div className="flex flex-col items-center gap-2">
            <Lock className="w-5 h-5 text-primary mb-1" aria-hidden="true" />
            <h3 className="font-title text-title-md text-on-surface">
              Private wedding workspace
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Planning details stay with your wedding members.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Users className="w-5 h-5 text-primary mb-1" aria-hidden="true" />
            <h3 className="font-title text-title-md text-on-surface">
              Together, with clear roles
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Admins manage members. Everyone helps with plans.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Heart className="w-5 h-5 text-primary mb-1" aria-hidden="true" />
            <h3 className="font-title text-title-md text-on-surface">
              No guest accounts
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Invitations and galleries open with secure share links.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Images className="w-5 h-5 text-primary mb-1" aria-hidden="true" />
            <h3 className="font-title text-title-md text-on-surface">
              Memories to keep
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              View and download the photos that mean the most.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section className="py-section px-gutter-md lg:px-gutter-lg bg-ivory">
      <div className="relative overflow-hidden max-w-[1160px] mx-auto rounded-[20px] py-gutter-2xl px-gutter-lg lg:px-gutter-2xl bg-primary text-on-primary shadow-[0_16px_48px_rgba(22,78,74,0.12)]">
        <svg
          className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
          viewBox="0 0 1200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M100 350V120L220 240L340 120V350"
            stroke="#FAF8F3"
            strokeWidth="2"
          ></path>
          <path
            d="M280 350V120L400 240L520 120V350"
            stroke="#C5A477"
            strokeWidth="2"
          ></path>
          <path
            d="M740 350V120L860 240L980 120V350"
            stroke="#FAF8F3"
            strokeWidth="2"
          ></path>
          <path
            d="M920 350V120L1040 240L1160 120V350"
            stroke="#C5A477"
            strokeWidth="2"
          ></path>
        </svg>

        <div className="relative z-10 max-w-[680px] mx-auto text-center flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-ivory/10 border border-ivory/20 flex items-center justify-center mb-gutter-md">
            <Heart
              className="w-4 h-4 text-primary-container"
              aria-hidden="true"
            />
          </div>
          <p className="font-label text-label-sm uppercase tracking-widest text-primary-container mb-gutter-sm">
            HERE&#39;S TO THE BEGINNING OF EVERYTHING
          </p>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance mb-gutter-sm">
            More moments.{" "}
            <span className="font-editorial italic font-medium text-primary-container">
              Less managing.
            </span>
          </h2>
          <p className="font-body text-body-lg text-ivory max-w-[460px] mb-gutter-xl">
            Organize everything before the celebration begins.
          </p>
          <div className="flex flex-col items-center gap-gutter-lg">
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-ivory text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory transition-colors duration-150"
            >
              <span className="font-label text-label-lg">See the demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-primary-container font-label text-label-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Made for Indian weddings
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Better with your family
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ivory border-t border-outline-variant py-gutter-2xl px-gutter-md lg:px-gutter-lg">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-variant">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <BrandMark size={24} />
              <span className="font-headline text-title-md text-on-surface">
                Make My Marriage
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant max-w-[280px]">
              One wedding. A thousand little details. One place to bring them
              all together.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5">
            <p className="font-label text-label-sm uppercase tracking-wider text-on-surface">
              Explore
            </p>
            <a
              href="#features"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Our features
            </a>
            <a
              href="#how-it-works"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              How it works
            </a>
            <a
              href="#for-couples"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              For couples
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5">
            <p className="font-label text-label-sm uppercase tracking-wider text-on-surface">
              Celebrate
            </p>
            <a
              href="#features"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Guest invitations
            </a>
            <a
              href="#photo-sharing"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Photo sharing
            </a>
            <a
              href="#how-it-works"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
            >
              Your workspace
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col md:items-end gap-1.5">
              <Heart className="w-4 h-4 text-primary" aria-hidden="true" />
              <p className="font-editorial italic text-title-md text-on-surface md:text-right">
                Less coordinating. More celebrating.
              </p>
            </div>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-primary-hover transition-colors"
            >
              <span>Back to the beginning</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-body-sm text-on-surface-variant">
          <p>© Make My Marriage. All rights reserved.</p>
          <p>Made for the moments that matter.</p>
        </div>
      </div>
    </footer>
  );
}
