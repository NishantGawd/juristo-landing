export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row text-sm text-muted-foreground">
        <p>&#169; {new Date().getFullYear()} Juristo. All rights reserved.</p>
      </div>
    </footer>
  )
}