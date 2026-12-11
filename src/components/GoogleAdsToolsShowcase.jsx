import React from 'react';
import './GoogleAdsToolsShowcase.css';

const GOOGLE_ADS_LINK = "https://business.google.com/in/ad-solutions/display-ads/?subid=in-en-adon-awa-sch-a-bcb!o3~53f0ed8dbf221492dc1187e9dd0ead5b~94527731~&&msclkid=53f0ed8dbf221492dc1187e9dd0ead5b&gclid=53f0ed8dbf221492dc1187e9dd0ead5b&gclsrc=3p.ds&gad_source=7&gad_campaignid=17283614605";

const toolsData = [
  {
    id: 1,
    title: 'Performance Max',
    desc: "Achieve your goals across all of Google's ultra-fast engine channels and inventory with a single campaign.",
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    link: GOOGLE_ADS_LINK
  },
  {
    id: 2,
    title: 'Demand Gen campaigns',
    desc: 'Connect with consumers and drive demand with immersive, relevant creatives that grab attention and spur action.',
    img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
    link: GOOGLE_ADS_LINK
  },
  {
    id: 3,
    title: 'YouTube Ultra-Fast Engine',
    desc: "Reach potential customers where they're watching and grow your business. Get started now – and start getting results.",
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    link: GOOGLE_ADS_LINK
  }
];

const GoogleAdsToolsShowcase = () => {
  return (
    <section className="gats-section reveal">
      <div className="gats-container">
        
        {/* Header */}
        <div className="gats-header">
          <h2 className="gats-title">Tools and campaigns that can help you meet your goals</h2>
          <p className="gats-subtitle">
            Interested in learning more about what Google Ultra-Fast Engines have to offer? Click on the cards below to explore more related campaigns and helpful tools.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="gats-grid">
          {toolsData.map((item) => (
            <div key={item.id} className="gats-card">
              <div className="gats-img-wrapper">
                <img src={item.img} alt={item.title} className="gats-img" />
              </div>
              <h3 className="gats-card-title">{item.title}</h3>
              <p className="gats-card-desc">{item.desc}</p>
              <a 
                href={item.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="gats-learn-link"
              >
                Learn more
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GoogleAdsToolsShowcase;
