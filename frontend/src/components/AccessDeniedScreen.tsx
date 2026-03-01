import { useNavigate } from '@tanstack/react-router';
import { ShieldX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AccessDeniedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
          <ShieldX size={36} className="text-destructive" />
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground mb-3">Access Denied</h1>
        <p className="font-body text-muted-foreground mb-8">
          Admin privileges are required to access this page. Please log in with an admin account.
        </p>
        <Button
          onClick={() => navigate({ to: '/' })}
          className="bg-rose text-cream-light hover:bg-rose-dark font-body text-xs tracking-widest uppercase px-8 rounded-none"
        >
          Return Home
        </Button>
      </div>
    </div>
  );
}
