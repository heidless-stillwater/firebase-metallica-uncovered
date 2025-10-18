export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-border/40">
      <div className="container flex h-16 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Metallica Uncovered. A fan project. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
