import React from 'react';
import SiteLayout from '../SiteLayout.jsx';

export default function DemoPage() {
  return (
    <SiteLayout isDemo>
      <section className="demo" aria-labelledby="demo-title">
        <div className="demo-intro">
          <h1 id="demo-title">Trail map</h1>
          <p>Select a marker to see a photo from the hike.</p>
        </div>
        <div id="trail-map" />
        <noscript>Enable JavaScript to explore the interactive map.</noscript>
      </section>
    </SiteLayout>
  );
}
