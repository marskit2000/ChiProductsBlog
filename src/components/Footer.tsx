export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} ProductsBlog — exploring the coolest things made in China.</p>
        <p>Built with React, TypeScript & a cozy hi-tech design system.</p>
      </div>
    </footer>
  );
}
