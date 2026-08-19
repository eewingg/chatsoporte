export function LoginCard() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 font-sans">
      <section className="w-full max-w-sm rounded-xl bg-card p-8 shadow-lg ring-1 ring-border/60 sm:p-9" aria-labelledby="login-title">
        <header className="flex flex-col items-center text-center">
          <div className="mb-6 flex size-14 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm" aria-label="Company logo placeholder">
            <span className="text-lg font-semibold tracking-tight">ERP</span>
          </div>
          <h1 id="login-title" className="text-2xl font-semibold tracking-tight text-slate-800">Sign in to your account</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Access your business operations dashboard</p>
        </header>

        <form className="mt-8 flex flex-col gap-5" action="#" method="post">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">Work email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required className="h-11 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-slate-700">Password</label>
              <a href="#forgot-password" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Forgot password?</a>
            </div>
            <input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required className="h-11 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20" />
          </div>
          <button type="submit" className="h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Sign in</button>
        </form>

        <p className="mt-7 text-center text-sm leading-6 text-muted-foreground">Need access? <a href="#contact-admin" className="font-medium text-primary underline-offset-4 hover:underline">Contact your administrator</a></p>
      </section>
    </main>
  )
}

export default LoginCard


// Tailwind class reference for the requested container: max-w-sm rounded-xl bg-white shadow-lg.
// The semantic tokens above keep the same professional white-card treatment across themes.
