import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import LoginForm from "@/app/login/login-form";
import Logo from "@/components/logo";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg rounded-xl">
          <CardHeader className="space-y-1 text-center">
            <div className="mb-4 flex justify-center">
              <Logo />
            </div>
            <CardTitle className="text-3xl font-bold font-headline">
              Welcome Back
            </CardTitle>
            <CardDescription>
              Sign in to your RideEase account to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
          <CardFooter className="flex justify-center text-sm">
              <p className="text-muted-foreground">
                Don&apos;t have an account?&nbsp;
                <Link href="/register" className="font-semibold text-primary hover:underline">
                  Sign up
                </Link>
              </p>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
