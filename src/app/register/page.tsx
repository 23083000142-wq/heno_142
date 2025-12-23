import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import RegisterForm from "@/app/register/register-form";
import Logo from "@/components/logo";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-lg">
        <Card className="shadow-lg rounded-xl">
          <CardHeader className="space-y-1 text-center">
             <div className="mb-4 flex justify-center">
              <Logo />
            </div>
            <CardTitle className="text-3xl font-bold font-headline">
              Create an Account
            </CardTitle>
            <CardDescription>
              Enter your details below to start renting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
          </CardContent>
           <CardFooter className="flex justify-center text-sm">
              <p className="text-muted-foreground">
                Already have an account?&nbsp;
                <Link href="/login" className="font-semibold text-primary hover:underline">
                  Sign in
                </Link>
              </p>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
