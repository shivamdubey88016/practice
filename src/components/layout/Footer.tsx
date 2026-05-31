import { Link } from 'react-router-dom';
import { Dumbbell, MapPin, Phone, Mail } from 'lucide-react';
import { GYM_INFO } from '../../data/seed';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-light">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                <Dumbbell className="h-5 w-5 text-primary" />
              </div>
              <span className="font-display text-xl font-bold">
                Fit<span className="text-primary">Life</span>
              </span>
            </div>
            <p className="text-sm text-muted">
              Transform your body, transform your life. Join the FitLife community and achieve your fitness goals.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link to="/workouts" className="hover:text-primary">Workout Routines</Link></li>
              <li><Link to="/diet" className="hover:text-primary">Diet Plans</Link></li>
              <li><Link to="/plans" className="hover:text-primary">Membership</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
                {GYM_INFO.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary" />
                {GYM_INFO.phone}
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                {GYM_INFO.email}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display font-semibold text-white">Follow Us</h4>
            <div className="flex gap-3">
              {[
                { label: 'FB', href: GYM_INFO.social.facebook },
                { label: 'IG', href: GYM_INFO.social.instagram },
                { label: 'X', href: GYM_INFO.social.twitter },
                { label: 'YT', href: GYM_INFO.social.youtube },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-xs font-bold text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  {label}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              Mon-Fri: {GYM_INFO.hours.weekdays}<br />
              Sat-Sun: {GYM_INFO.hours.weekends}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} FitLife Gym. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
