import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { Grid2x2, Mail, OctagonAlert } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = { title: "Sign in · Email Agent" }

/**
 * S1 sign-in. Auth.js with the Microsoft Entra ID provider replaces the link.
 * `?error=no-access` shows the "no mailbox access" state.
 */
export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <Suspense fallback={<SignInCard noAccess={false} />}>
      <SignInWithParams searchParams={searchParams} />
    </Suspense>
  )
}

async function SignInWithParams({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  const { error } = await searchParams
  return <SignInCard noAccess={error === "no-access"} />
}

function SignInCard({ noAccess }: { noAccess: boolean }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <main className="flex w-[26.25em] max-w-full flex-col gap-6 rounded-3xl border border-border bg-card p-5 sm:p-10">
        {noAccess ? (
          <>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl leading-8 font-semibold">Email Agent</h1>
              <p className="text-[0.9375rem] leading-[1.375rem] text-muted-foreground">Signed in as ben@sepatra.ai</p>
            </div>
            <div role="alert" className="flex flex-wrap gap-2.5 rounded-[0.625em] border border-red-border bg-red-bg px-3.5 py-3 text-sm text-red">
              <OctagonAlert className="mt-[0.0625em] size-[1.125em] shrink-0" strokeWidth={2} aria-hidden />
              <span>
                <strong>Your account has no mailbox access yet.</strong> Ask your admin to add you to a mailbox group.
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/sign-in" className={buttonVariants({ variant: "outline", className: "h-10 font-medium" })}>
                Sign in with another account
              </Link>
              <a href="#" className={buttonVariants({ variant: "ghost", className: "h-10 font-medium text-accent-foreground" })}>
                Contact admin
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="flex size-11 items-center justify-center rounded-[0.625em] bg-primary text-primary-foreground">
              <Mail className="size-6" strokeWidth={2} aria-hidden />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl leading-8 font-semibold">Email Agent</h1>
              <p className="text-[0.9375rem] leading-[1.375rem] text-muted-foreground">
                Reads incoming customer emails, drafts replies with the right facts, and waits for you to check and send.
              </p>
            </div>
            <Link href="/welcome" className={buttonVariants({ variant: "inverse", className: "h-11 gap-2.5 text-[0.9375rem]" })}>
              <Grid2x2 className="size-[1.125em]" strokeWidth={2} aria-hidden />
              Sign in with Microsoft
            </Link>
            <p className="text-[0.8125rem] leading-[1.125rem] text-faint">
              Use your SEPATRA work account. No new password needed.{" "}
              <a href="#" className="text-accent-foreground hover:text-foreground">
                Help signing in
              </a>
            </p>
          </>
        )}
      </main>
    </div>
  )
}
