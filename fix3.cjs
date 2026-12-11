const fs = require('fs');
let code = fs.readFileSync('src/pages/Home.jsx', 'utf8');

const searchStr = `            <div className="responsive-social-links" style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>\n          <div className="marquee-item"><i className="devicon-nextjs-original"></i> <span>Next.js</span></div>`;

const replaceStr = `            <div className="responsive-social-links" style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <HoverSocialLink href="https://linkedin.com/in/santhosh-s" color="#0077b5" iconClass="fa-brands fa-linkedin-in" shadowColor="rgba(0,119,181,0.3)" />
              <HoverSocialLink href="https://instagram.com/" color="#E1306C" iconClass="fa-brands fa-instagram" shadowColor="rgba(225,48,108,0.3)" />
              <HoverSocialLink href="#" color="#1877F2" iconClass="fa-brands fa-facebook-f" shadowColor="rgba(24,119,242,0.3)" />
              <HoverSocialLink href="#" color="#FF0000" iconClass="fa-brands fa-youtube" shadowColor="rgba(255,0,0,0.3)" />
              <HoverSocialLink href="https://twitter.com/" color="#000000" iconClass="fa-brands fa-x-twitter" shadowColor="rgba(0,0,0,0.3)" />
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-container">
        <div className="marquee-content">
          {/* Set 1 */}
          <div className="marquee-item"><i className="devicon-mongodb-plain"></i> <span>MongoDB</span></div>
          <div className="marquee-item"><i className="devicon-express-original"></i> <span>Express</span></div>
          <div className="marquee-item"><i className="devicon-react-original"></i> <span>React</span></div>
          <div className="marquee-item"><i className="devicon-nodejs-plain"></i> <span>Node.js</span></div>
          <div className="marquee-item"><i className="devicon-nextjs-original"></i> <span>Next.js</span></div>`;

if (code.includes(searchStr)) {
  fs.writeFileSync('src/pages/Home.jsx', code.replace(searchStr, replaceStr));
  console.log('Successfully repaired Home.jsx tags');
} else {
  console.log('Search string not found in Home.jsx');
}
