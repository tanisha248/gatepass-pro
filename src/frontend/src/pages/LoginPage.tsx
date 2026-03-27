import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, Shield } from "lucide-react";
import { useEffect } from "react";
import { UserRole } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useUserRole } from "../hooks/useQueries";

export default function LoginPage() {
  const { login, isLoggingIn, isLoginSuccess, identity } =
    useInternetIdentity();
  const { data: role, isLoading: roleLoading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoginSuccess && identity && !roleLoading) {
      if (role === UserRole.admin) {
        navigate({ to: "/dashboard" });
      } else if (role === UserRole.guest) {
        navigate({ to: "/guard" });
      } else {
        navigate({ to: "/request" });
      }
    }
  }, [isLoginSuccess, identity, role, roleLoading, navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <Shield className="w-9 h-9 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              GatePass Pro
            </span>
          </Link>
          <p className="mt-2 text-muted-foreground text-sm">
            Secure visitor management platform
          </p>
        </div>

        <Card className="shadow-card border-border" data-ocid="login.card">
          <CardHeader className="text-center pb-2">
            <h1 className="text-xl font-bold text-foreground">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Sign in with your identity to continue
            </p>
          </CardHeader>
          <CardContent className="pt-4 pb-8 px-8">
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full bg-primary text-primary-foreground hover:opacity-90 font-semibold h-11"
              data-ocid="login.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Shield className="mr-2 h-4 w-4" />
                  Sign in with Internet Identity
                </>
              )}
            </Button>

            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">
                By signing in, you agree to our{" "}
                <span className="text-primary cursor-pointer">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-primary cursor-pointer">
                  Privacy Policy
                </span>
                .
              </p>
            </div>

            <div className="mt-4 p-3 bg-accent rounded-lg border border-border">
              <p className="text-xs text-muted-foreground text-center">
                🔐 Your identity is secured by Internet Identity — a
                decentralized, passwordless authentication system.
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center mt-6 text-sm text-muted-foreground">
          <Link to="/" className="text-primary hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
