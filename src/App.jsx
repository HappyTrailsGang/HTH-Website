import React from 'react';
import SiteLayout from './SiteLayout.jsx';

export default function App() {
  return (
    <SiteLayout>
      <section className="hero" aria-labelledby="hero-title">
        <picture className="hero-photo">
          <source media="(max-width: 630px)" srcSet="./mountain-trail-small.webp" />
          <img
            src="./mountain-trail.webp"
            alt="A hiker on a rocky trail along a mountain ridge."
            width="1920"
            height="1440"
            fetchPriority="high"
          />
        </picture>

        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">A nonprofit for the hiking community</p>
            <h1 id="hero-title">Trail magic<br /><span>for hikers.</span></h1>
            <p>Helping hikers build connections on the trail and back home.</p>
            <a className="hero-link" href="#about">
              About us <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="about-heading">
          <p className="eyebrow about-eyebrow">Who we are</p>
          <h2 id="about-title">On the trail.<br /><span>Back home.</span></h2>
        </div>
        <div className="about-copy">
          <p>Happy Trails Hiking provides resources that help hikers connect with one another and with their communities back home.</p>
        </div>
      </section>

      <section className="story" id="our-story" aria-labelledby="story-title">
        <div className="story-inner">
          <h2 id="story-title">Our story</h2>
          <div className="story-copy">
            <p>In 2022, Grommit hiked the Appalachian Trail. She wound up using Instagram to share pictures with folks back home and found that they didn't give a sense of place. (It's hard to communicate what it's like to hike 2,192.7 miles!)</p>
            <p>Later, she built <a href="./demo/">this page</a> to share what it was like to hike that far.</p>
            <p>And now, with an amazing team, we're building a mobile application to develop the best offline composing and sharing experience and to tell the stories of hikers the world round. We're hoping to launch in March 2027.</p>
          </div>
          <a className="contact-link" href="mailto:happytrailsHikingAdmin@gmail.com">Contact us</a>
        </div>
      </section>
    </SiteLayout>
  );
}
