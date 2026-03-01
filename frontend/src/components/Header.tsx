import { useNavigate, useRouterState } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Settings, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useIsCallerAdmin();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';
  const isAdminPage = routerState.location.pathname === '/admin';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        const err = error as Error;
        if (err?.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <button
            onClick={() => navigate({ to: '/' })}
            className="font-display text-xl font-bold tracking-tight text-foreground hover:text-accent transition-colors"
          >
            Attheaestheticstore
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => {
                navigate({ to: '/' });
                setTimeout(() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase"
            >
              Shop
            </button>
            <a
              href="https://www.pinterest.com/attheaestheticstore"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-muted-foreground hover:text-accent transition-colors tracking-wide uppercase"
            >
              Pinterest
            </a>
            {isAdmin && (
              <button
                onClick={() => navigate({ to: isAdminPage ? '/' : '/admin' })}
                className="flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase"
              >
                <Settings size={14} />
                {isAdminPage ? 'View Site' : 'Admin'}
              </button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleAuth}
              disabled={isLoggingIn}
              className="font-body text-xs tracking-widest uppercase border-foreground/30 hover:border-accent hover:text-accent transition-colors"
            >
              {isLoggingIn ? (
                'Logging in...'
              ) : isAuthenticated ? (
                <><LogOut size={13} className="mr-1.5" />Logout</>
              ) : (
                <><LogIn size={13} className="mr-1.5" />Login</>
              )}
            </Button>
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden border-t border-border py-4 flex flex-col gap-4">
            <button
              onClick={() => {
                setMenuOpen(false);
                navigate({ to: '/' });
                setTimeout(() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase text-left"
            >
              Shop
            </button>
            <a
              href="https://www.pinterest.com/attheaestheticstore"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-muted-foreground hover:text-accent transition-colors tracking-wide uppercase"
              onClick={() => setMenuOpen(false)}
            >
              Pinterest
            </a>
            {isAdmin && (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate({ to: isAdminPage ? '/' : '/admin' });
                }}
                className="flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase text-left"
              >
                <Settings size={14} />
                {isAdminPage ? 'View Site' : 'Admin'}
              </button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => { handleAuth(); setMenuOpen(false); }}
              disabled={isLoggingIn}
              className="font-body text-xs tracking-widest uppercase border-foreground/30 w-fit"
            >
              {isLoggingIn ? 'Logging in...' : isAuthenticated ? 'Logout' : 'Login'}
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
