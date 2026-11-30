import type React from "react";
import { Link, Navigate } from "react-router";
import { AnimatedBackground } from "@/components/organisms/animated_background/AnimatedBackground";
import { buttonVariants } from "@/components/ui/button";
import { useUser } from "@/context/user/UserContext.hook";
import { cn } from "@/lib/utils";

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className={"size-5"} aria-hidden="true">
    <path
      fill="#FFC107"
      d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
    />
    <path
      fill="#FF3D00"
      d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
    />
  </svg>
);

export const SignInView: React.FC = () => {
  const href = `${process.env.RETRO_WEB_API_URL}google/redirect`;
  const { user } = useUser();

  if (user) {
    return <Navigate to={"/"} />;
  }

  return (
    <AnimatedBackground className={"items-center"}>
      <main
        className={
          "m-4 flex w-full max-w-md flex-col overflow-hidden rounded-2xl border-2 border-walnut-deep bg-card shadow-md"
        }
      >
        <div
          className={
            "flex flex-col items-center gap-1 bg-linear-to-b from-walnut to-walnut-deep px-6 py-8 text-secondary-foreground"
          }
        >
          <Link
            to={"/"}
            className={"font-harlow-solid-italic text-5xl select-none"}
          >
            Retromachine
          </Link>
          <span className={"text-sm opacity-85"}>
            powered by{" "}
            <a href="https://newbies.pl" className={"underline"}>
              Newbies
            </a>
          </span>
        </div>

        <div
          className={"flex flex-col items-center gap-5 px-6 py-8 text-center"}
        >
          <h1 className={"m-0 text-2xl font-semibold"}>Zaloguj się</h1>
          <p className={"m-0 text-muted-foreground"}>
            Wystarczy konto Google. Zespół zaprosisz potem jednym linkiem.
          </p>

          <a
            href={href}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 w-full gap-3 bg-note text-base",
            )}
          >
            <GoogleIcon />
            Zaloguj się przez Google
          </a>

          <span className={"text-sm text-muted-foreground"}>
            Logując się, akceptujesz{" "}
            <Link to={"/privacy"} className={"underline"}>
              politykę prywatności
            </Link>
            .
          </span>
        </div>
      </main>
    </AnimatedBackground>
  );
};
