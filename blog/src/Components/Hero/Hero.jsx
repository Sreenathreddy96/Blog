import React from "react";
import "./Hero.css";
import Frame447 from '../assets/Frame 447.png'
import Frame298 from '../assets/Frame 298.png'

function HeroPage() {
  return (
    <div className="contaianer-container">
      <div className="contaianer-main">
        <h1 className="contaianer-title">
          The Rise of Handmade Hair Accessories: Why They’re the Perfect Style Statement
        </h1>
          <img src={Frame447} alt="Main contaianer" className="contaianer-image" />

        <div className="contaianer-meta">
          <div>
            <p className="label">Author</p>
            <p className="value">Sophia Turner</p>
          </div>
          <div>
            <p className="label">Published on</p>
            <p className="value">17 Sep 2025</p>
          </div>
          <div>
            <p className="label">Time</p>
            <p className="value">3:00 min</p>
          </div>
        </div>

        <h3>Introduction</h3>
        <p>
          In a world where fast fashion often takes the spotlight, handmade hair accessories are
          making a comeback. From delicate bows to chic scrunchies and statement hair clips, these
          pieces aren’t just accessories—they’re reflections of craftsmanship, individuality, and style.
        </p>

        <h3>Why Handmade Hair Accessories Stand Out</h3>
        <ol>
          <li>
            <b>Unique Designs</b> – Unlike mass-produced items, handmade hair accessories carry a
            touch of originality. Each piece tells its own story.
          </li>
          <li>
            <b>Quality Materials</b> – Most handmade accessories use premium fabrics, beads, and
            embellishments that last longer and feel more personal.
          </li>
          <li>
            <b>Sustainable Choice</b> – Supporting handmade products means choosing eco-friendly
            fashion over disposable trends.
          </li>
        </ol>

        <h3>Styling Tips for Every Occasion</h3>
        <ul>
          <li>
            <b>Everyday Look:</b> Pair a neutral scrunchie with casual outfits for effortless style.
          </li>
          <li>
            <b>Work-Ready:</b> Sleek metallic hair clips add a polished touch to your office look.
          </li>
          <li>
            <b>Festive Vibes:</b> Bold bows and embellished pins are perfect for weddings and
            celebrations.
          </li>
        </ul>

        <h3>The Perfect Gift</h3>
        <p>
          Handmade hair accessories are not only for personal use but also make thoughtful gifts.
          They bring a sense of warmth and care that factory-made items can’t replicate.
        </p>

        <h3>Conclusion</h3>
        <p>
          Hair accessories may be small, but their impact on style is big. Choosing handmade means
          you’re not just buying a product—you’re supporting creativity, sustainability, and artistry.
        </p>
      </div>

      <div className="contaianer-sidebar">
        <h4>Recommended For You</h4>

        <div className="sidebar-card">
          <img src={Frame298} alt="card 1" />
          <div className="card-text">
            <h5>NEW DESIGN OF BRANDS ECO-FRIENDLY</h5>
            <p>
              Discover quality furniture that reflects your style and makes everyday living more
              enjoyable
            </p>
            <a href="#">DETAILS</a>
          </div>
        </div>

        <div className="sidebar-card">
          <img src={Frame298} alt="card 2" />
          <div className="card-text">
            <h5>NEW DESIGN OF BRANDS ECO-FRIENDLY</h5>
            <p>
              Discover quality furniture that reflects your style and makes everyday living more
              enjoyable
            </p>
            <a href="#">DETAILS</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroPage;
