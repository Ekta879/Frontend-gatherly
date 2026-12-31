import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
  type: 'login' | 'register';
}

export default function AuthLayout({ children, type }: AuthLayoutProps) {
  const isRegister = type === 'register';

  return (
    <main className="auth-page">
      <header className="navbar">
        <Link href="/" className="logo" aria-label="Gatherly home">
          <Image
            src="/logo/logo.png"
            alt="Gatherly"
            width={350}
            height={120}
            priority
          />
        </Link>

        <label className="nav-search">
          <Image src="/search-interface-symbol.png" alt="" width={16} height={16} />
          <input type="search" placeholder="Search Events" aria-label="Search events" />
        </label>

        <button className="nav-location" type="button">
          <Image src="/location.png" alt="" width={14} height={14} />
          <span>Location</span>
          <Image
            className="location-chevron"
            src="/arrow-down-sign-to-navigate.png"
            alt=""
            width={10}
            height={10}
          />
        </button>

        <div className="header-nav-group">
          <nav className="nav-links" aria-label="Main navigation">
            <Link href="/">Find Events</Link>
            <Link href="/auth/register">Create Events</Link>
            <Link href="/">Find my tickets</Link>
          </nav>

          <Link className="nav-signup" href="/auth/register">
            SignUp
          </Link>
        </div>

        <Image
          className="user-avatar"
          src="/person.png"
          alt="Your profile"
          width={30}
          height={30}
        />
      </header>

      <section className={`auth-main ${type}`}>
        <div className="auth-panel">
          <div className="auth-message">
            <div className="auth-message-top">
              <h1>{isRegister ? 'Register Your Account!' : 'Login Your Account'}</h1>
              <p>For the purpose of industry regulation, your details are required.</p>
            </div>

            <p className="auth-switch">
              {isRegister ? 'Already have an Account?' : 'Don’t have an account?'}{' '}
              <Link href={isRegister ? '/auth/login' : '/auth/register'}>
                {isRegister ? 'Click Here to Login' : 'Register'}
              </Link>
            </p>
          </div>

          <div className="auth-card">{children}</div>
        </div>
      </section>

      <footer className="footer">
        <Link href="/" className="footer-logo" aria-label="Gatherly home">
          <Image src="/logo/logo-white.png" alt="Gatherly" width={350} height={120} />
        </Link>
        <span className="footer-divider" aria-hidden="true" />
        <p className="footer-tagline">Discover.Book.Experience.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/">About Us</Link>
          <Link href="/">Help</Link>
          <Link href="/">Contact</Link>
          <Link href="/">Privacy Policy</Link>
          <Link href="/">Terms &amp; Conditions</Link>
        </nav>
        <div className="social-links" aria-label="Social media">
          <a href="https://instagram.com" aria-label="Instagram">
            <Image src="/instagram.png" alt="" width={14} height={14} />
          </a>
          <a href="https://facebook.com" aria-label="Facebook">
            <Image src="/facebook-app-symbol.png" alt="" width={14} height={14} />
          </a>
          <a href="https://twitter.com" aria-label="Twitter">
            <Image src="/twitter.png" alt="" width={14} height={14} />
          </a>
          <a href="https://youtube.com" aria-label="YouTube">
            <Image src="/youtube.png" alt="" width={15} height={15} />
          </a>
        </div>
      </footer>
    </main>
  );
}
