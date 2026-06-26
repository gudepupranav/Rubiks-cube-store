import { Link } from "react-router-dom";

import cube2 from "../assets/2x2.jpg";
import cube3 from "../assets/3x3.jpg";
import cube4 from "../assets/4x4.jpg";

function Home() {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${cube3})`,
        }}
      >
        <div className="hero-content">
          <h1>CubeVerse</h1>

          <p>
            Premium Speed Cubes for Beginners, Enthusiasts and Professional
            Cubers.
          </p>

          <Link to="/products">
            <button className="primary-btn">Shop Cubes</button>
          </Link>
        </div>
      </section>

      <section className="categories">

        <h2>Popular Categories</h2>

        <div className="products-grid">

          <div className="category-card">
            <img src={cube2} alt="2x2 Cube" />

            <div className="card-content">
              <h3>2×2 Cubes</h3>

              <p>
                Compact and beginner-friendly cubes for learning speed cubing.
              </p>
            </div>
          </div>

          <div className="category-card">
            <img src={cube3} alt="3x3 Cube" />

            <div className="card-content">
              <h3>3×3 Cubes</h3>

              <p>
                The world's most popular cube used in competitions.
              </p>
            </div>
          </div>

          <div className="category-card">
            <img src={cube4} alt="4x4 Cube" />

            <div className="card-content">
              <h3>4×4 Cubes</h3>

              <p>
                Advanced cubes with smoother turning and higher difficulty.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="features">

        <h2>Why Choose CubeVerse?</h2>

        <div className="feature-grid">

          <div className="feature-box">
            🚀
            <h3>Fast Delivery</h3>
            <p>Nationwide delivery within 2–5 days.</p>
          </div>

          <div className="feature-box">
            ⭐
            <h3>Premium Quality</h3>
            <p>Official cubes from GAN, MoYu, QiYi and YJ.</p>
          </div>

          <div className="feature-box">
            💰
            <h3>Best Prices</h3>
            <p>Affordable prices with exclusive student discounts.</p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Home;