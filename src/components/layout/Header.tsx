export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="font-bold tracking-tight">Juristo AI</div>
        <nav className="flex items-center gap-6 text-sm font-medium">
          {/* Nav links will go here */}
        </nav>
      </div>
    </header>
  )
}