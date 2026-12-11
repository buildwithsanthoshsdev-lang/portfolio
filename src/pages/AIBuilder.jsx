import React, { useEffect } from 'react';
import HostingerAIBuilderSection from '../components/HostingerAIBuilderSection';

export default function AIBuilder() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'AI Website & Chatbot Studio • Webnovas Studio | Santhosh Dev';
  }, []);

  return (
    <div className="ai-builder-page-wrapper" style={{ background: '#ffffff', minHeight: '100vh', width: '100%' }}>
      <HostingerAIBuilderSection />
    </div>
  );
}
