import { Logo } from './Logo';
import { Twitter, Github, Linkedin } from 'lucide-react';

const columns = [
  { title: 'Product', links: ['Features', 'AI Interviews', 'Frontend Labs', 'Roadmaps', 'Pricing'] },
  { title: 'Resources', links: ['Blog', 'Challenges', 'Cheatsheets', 'Changelog', 'Community'] },
  { title: 'Company', links: ['About', 'Careers', 'Contact', 'Privacy', 'Terms'] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted leading-relaxed">
              The premium AI-powered platform helping frontend developers ace their interviews.
            </p>
            <div className="mt-6 flex gap-2">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted hover:text-white hover:border-border-light transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-8">
          <p className="text-sm text-muted-dark">© 2025 FrontendAce. All rights reserved.</p>
          <p className="text-sm text-muted-dark">Crafted for frontend developers, by frontend developers.</p>
        </div>
      </div>
    </footer>
  );
}
