import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">
        <h1 className="font-display text-5xl font-semibold text-ink mb-2">404</h1>
        <p className="font-body text-lg text-ink-soft mb-8">This page drifted away like steam off a hot towel.</p>
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full px-8">
          <Link to="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
