export function About() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '780px' }}>
        <h1 className="page-title">About ProductsBlog</h1>
        <p className="page-subtitle">
          We hunt for the newest, funniest and most inventive products coming out of China and share them in a clean, human way.
        </p>

        <p>
          China has become one of the most exciting places in the world for fast, affordable hardware. The challenge is that most of these products never get the spotlight they deserve. ProductsBlog exists to fix that.
        </p>
        <p>
          Every week we collect submissions, review prototypes and hand-pick the items that make us smile, raise an eyebrow or genuinely solve a problem. Then we write about them with honest opinions and plenty of photos.
        </p>
        <p>
          The site is also a proving ground: the product and blog data is structured as typed JSON objects, so a real database can be swapped in later without touching the frontend.
        </p>

        <div style={{ display: 'grid', gap: 'var(--space-md)', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginTop: 'var(--space-xl)' }}>
          <div className="card" style={{ padding: 'var(--space-md)' }}>
            <h3>🚀 Fast curation</h3>
            <p className="card-text">We focus on products that ship quickly and work out of the box.</p>
          </div>
          <div className="card" style={{ padding: 'var(--space-md)' }}>
            <h3>🎨 Clean design</h3>
            <p className="card-text">A centralized design system makes the whole site easy to restyle.</p>
          </div>
          <div className="card" style={{ padding: 'var(--space-md)' }}>
            <h3>🔌 Future-ready</h3>
            <p className="card-text">JSON data objects are ready to be backed by a real database.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
