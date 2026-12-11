const fs = require('fs');
let code = fs.readFileSync('src/pages/Home.jsx', 'utf8');

const searchStr = `            </div>\n          </div>\n                M`;

const replaceStr = `            </div>
          </div>
        </div>
      </section>

      <section className="growth-marketing-section reveal" style={{ padding: '120px 8%', background: '#ffffff', position: 'relative', borderTop: '1px solid rgba(0, 0, 0, 0.03)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(36px, 4.5vw, 56px)', fontWeight: '800', color: '#111111', lineHeight: '1.15', letterSpacing: '-1.5px', marginBottom: '24px' }}>
            Why Some <span style={{ color: 'var(--accent-emerald)' }}>Brands Grow</span> Fast
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: '400', fontSize: 'clamp(18px, 2vw, 22px)', color: '#6b7280', marginBottom: '50px', maxWidth: '600px' }}>
            (And Others Stay Stuck)
          </p>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', position: 'relative', transform: 'translateZ(0)' }}>
            <img src="/marketting2.png" alt="Marketing Growth Strategy" style={{ maxWidth: '100%', height: 'auto', filter: 'contrast(1.05) saturate(1.05) brightness(1.02)', imageRendering: 'crisp-edges', WebkitFontSmoothing: 'antialiased', transform: 'translateZ(0)' }} />
          </div>
        </div>
      </section>

      <section className="digital-marketing-section reveal" style={{ padding: '80px 5%', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', borderTop: '1px solid rgba(0, 0, 0, 0.05)', overflow: 'hidden', position: 'relative' }}>

        <div style={{ width: '100%', maxWidth: '1600px', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Arial Black', 'Montserrat', Impact, sans-serif", fontSize: 'clamp(30px, 7vw, 100px)', fontWeight: '900', letterSpacing: '2px', lineHeight: '1.2' }}>

            {/* M - Blue */}
            <div style={{ position: 'relative', display: 'inline-flex', justifyContent: 'center', margin: '0 1.5vw' }}>
              <span style={{ color: '#4285F4', textShadow: '0 1px 0 #3367d6, 0 2px 0 #3367d6, 0 3px 0 #3367d6, 0 4px 0 #2b5ebf, 0 5px 0 #2b5ebf', position: 'relative', zIndex: 5 }}>
                M`;

if (code.includes(searchStr)) {
  fs.writeFileSync('src/pages/Home.jsx', code.replace(searchStr, replaceStr));
  console.log('Successfully repaired Home.jsx');
} else {
  console.log('Search string not found in Home.jsx');
}
