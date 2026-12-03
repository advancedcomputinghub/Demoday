import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Clock, Menu, X, Download, ExternalLink, Vote } from 'lucide-react';
import { EVENT_DATE, EVENT_TIME_RANGE, EVENT_VENUE, SUBMISSION_DEADLINE_DATE } from '../constants/dates';
import { AGENDA_PDF, BOOKLET_PDF, VOTING_URL } from '../constants/links';

type DocId = 'agenda' | 'booklet';

const DOCS: Record<DocId, { label: string; title: string; blurb: string; src: string; file: string }> = {
  agenda: {
    label: 'Agenda',
    title: 'Agenda Poster',
    blurb: 'The program for the day and every project by zone.',
    src: AGENDA_PDF,
    file: 'CS-Demo-Day-Fall-2026-Agenda.pdf',
  },
  booklet: {
    label: 'Booklet',
    title: 'Demo Day Booklet',
    blurb: 'Project summaries, teams and zones for all selected projects.',
    src: BOOKLET_PDF,
    file: 'CS-Demo-Day-Fall-2026-Booklet.pdf',
  },
};

export default function BookletAgenda() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<DocId>('agenda');
  const showSelectedProjects = new Date() >= SUBMISSION_DEADLINE_DATE;
  const doc = DOCS[active];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goHome = (hash?: string) => {
    setMobileMenuOpen(false);
    if (hash) {
      const sectionId = hash.startsWith('#') ? hash.slice(1) : hash;
      navigate('/', { replace: true, state: { targetSection: sectionId } });
    } else {
      navigate('/', { replace: true });
    }
  };

  const navButtonClass =
    'pb-0.5 border-b-2 transition-all duration-300 text-gray-400 hover:text-white hover:border-white/50 border-transparent hover:[text-shadow:0_0_12px_rgba(255,255,255,0.35),0_0_24px_rgba(192,132,252,0.4),0_0_36px_rgba(139,92,246,0.2)]';
  const navButtonActiveClass =
    'pb-0.5 border-b-2 transition-all duration-300 text-white border-white/70 [text-shadow:0_0_12px_rgba(255,255,255,0.35),0_0_24px_rgba(192,132,252,0.4),0_0_36px_rgba(139,92,246,0.2)]';
  const footerLinkClass =
    'block text-gray-400 hover:text-white transition-all duration-200 hover:[text-shadow:0_0_12px_rgba(255,255,255,0.35),0_0_24px_rgba(192,132,252,0.4),0_0_36px_rgba(139,92,246,0.2)]';
  const mobileItemClass =
    'w-full text-left py-3 px-4 rounded-xl text-lg font-medium transition-all min-h-[48px] text-gray-400 hover:text-white hover:bg-white/5';

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => goHome()}
            className="flex items-center gap-3 shrink-0 whitespace-nowrap text-left cursor-pointer transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0f] rounded-lg"
            aria-label="Back to home"
          >
            <img src={`${import.meta.env.BASE_URL}uw-logo-shield.png`} alt="" className="h-10 w-10 shrink-0 object-contain" />
            <div className="flex flex-col">
              <span className="font-semibold text-lg leading-tight">CS Demo Day</span>
              <span className="text-xs text-gray-400">University of Windsor</span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8 whitespace-nowrap">
            <button onClick={() => goHome('#about')} className={navButtonClass}>About</button>
            <button onClick={() => goHome('#gallery')} className={navButtonClass}>Gallery</button>
            {showSelectedProjects ? (
              <button onClick={() => navigate('/selected-projects')} className={navButtonClass}>Selected Projects</button>
            ) : (
              <button onClick={() => goHome('#submit')} className={navButtonClass}>Apply</button>
            )}
            <button onClick={() => goHome('#attend')} className={navButtonClass}>Attend</button>
            <button onClick={() => goHome('#schedule')} className={navButtonClass}>Schedule</button>
            <button onClick={() => navigate('/booklet-agenda')} className={navButtonActiveClass}>Booklet &amp; Agenda</button>
            <button onClick={() => goHome('#faq')} className={navButtonClass}>FAQ</button>
            <button onClick={() => navigate('/team')} className={navButtonClass}>Our Team</button>
            <a
              href={VOTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium text-sm"
            >
              Vote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" aria-hidden={!mobileMenuOpen}>
          <div className="absolute inset-x-0 top-[56px] bg-[#050509] border-b border-white/10 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {[
                { id: '#about', label: 'About' },
                { id: '#gallery', label: 'Gallery' },
                { id: '#attend', label: 'Attend' },
                { id: '#schedule', label: 'Schedule' },
                { id: '#faq', label: 'FAQ' },
              ].map(({ id, label }) => (
                <button key={id} onClick={() => goHome(id)} className={mobileItemClass}>
                  {label}
                </button>
              ))}
              {showSelectedProjects ? (
                <button onClick={() => { setMobileMenuOpen(false); navigate('/selected-projects'); }} className={mobileItemClass}>
                  Selected Projects
                </button>
              ) : (
                <button onClick={() => goHome('#submit')} className={mobileItemClass}>Apply</button>
              )}
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-left py-3 px-4 rounded-xl text-lg font-medium transition-all min-h-[48px] text-white bg-white/10"
              >
                Booklet &amp; Agenda
              </button>
              <button onClick={() => { setMobileMenuOpen(false); navigate('/team'); }} className={mobileItemClass}>
                Our Team
              </button>
              <a href={VOTING_URL} target="_blank" rel="noopener noreferrer" className={`block ${mobileItemClass} text-purple-300`}>
                Vote for People&apos;s Choice
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 md:pt-32 md:pb-20 md:px-6">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-10 md:mb-12">
            <span className="text-xs md:text-sm uppercase tracking-wider text-purple-400 font-medium">Demo Day</span>
            <h1 className="text-4xl md:text-6xl mt-4 md:mt-6 mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Booklet &amp; Agenda</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400">Everything you need for the day, in one place.</p>
          </div>

          {/* Voting call-out */}
          <div className="mb-10 md:mb-12 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-blue-500/10 to-purple-600/10 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Vote className="w-6 h-6 text-purple-300" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl mb-1">Vote for People&apos;s Choice</h2>
              <p className="text-gray-400">Visit the demos, then cast your vote for your favourite project.</p>
            </div>
            <a
              href={VOTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium"
            >
              Vote now <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Document switcher */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div role="tablist" aria-label="Choose a document" className="inline-flex p-1 rounded-xl bg-white/5 border border-white/10 self-start">
              {(Object.keys(DOCS) as DocId[]).map((id) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active === id}
                  onClick={() => setActive(id)}
                  className={`px-5 py-2 rounded-lg text-sm md:text-base font-medium transition-all ${
                    active === id ? 'bg-white/15 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {DOCS[id].label}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                href={doc.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-sm text-gray-200 hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Open full screen
              </a>
              <a
                href={doc.src}
                download={doc.file}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-sm text-gray-200 hover:bg-white/10 transition-colors"
              >
                <Download className="w-4 h-4" /> Download
              </a>
            </div>
          </div>

          <div className="mb-3">
            <h2 className="text-2xl md:text-3xl">{doc.title}</h2>
            <p className="text-gray-400">{doc.blurb}</p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            <iframe
              key={active}
              src={`${doc.src}#view=FitH`}
              title={`CS Demo Day ${doc.title}`}
              className="w-full h-[75vh] min-h-[520px] bg-white"
            />
          </div>
          <p className="text-gray-500 text-sm mt-3">
            Can&apos;t see the document? Use <span className="text-gray-300">Open full screen</span> or <span className="text-gray-300">Download</span> above.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer id="footer" className="border-t border-white/10 py-8 px-4 sm:px-6 md:py-12 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={`${import.meta.env.BASE_URL}uw-logo-shield.png`} alt="University of Windsor" className="h-10 w-10 shrink-0 object-contain" />
                <div className="flex flex-col">
                  <span className="font-semibold text-lg leading-tight">CS Demo Day</span>
                  <span className="text-xs text-gray-400">University of Windsor</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Hosted by the School of Computer Science at the University of Windsor. Celebrating student innovation and excellence.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button onClick={() => goHome('#about')} className={footerLinkClass}>About</button>
                {showSelectedProjects ? (
                  <button onClick={() => navigate('/selected-projects')} className={footerLinkClass}>Selected Projects</button>
                ) : (
                  <button onClick={() => goHome('#submit')} className={footerLinkClass}>Apply</button>
                )}
                <button onClick={() => goHome('#attend')} className={footerLinkClass}>Attend</button>
                <button onClick={() => goHome('#schedule')} className={footerLinkClass}>Schedule</button>
                <button onClick={() => goHome('#faq')} className={footerLinkClass}>FAQ</button>
                <button onClick={() => navigate('/team')} className={footerLinkClass}>Our Team</button>
                <a href={VOTING_URL} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>Vote for People&apos;s Choice</a>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-4">Event Details</h3>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-start gap-2">
                  <Calendar className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span>{EVENT_DATE.toDateString()}</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>{EVENT_VENUE}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span>{EVENT_TIME_RANGE}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">© 2026 School of Computer Science, University of Windsor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
