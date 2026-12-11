import React, { useEffect } from 'react';
import ExploreEngineeringDeals from '../components/ExploreEngineeringDeals';

export default function SpecialDeals() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Special Deals & High-Performance Engineering Solutions | Santhosh S';
  }, []);

  return <ExploreEngineeringDeals />;
}

