import React from 'react';
import './News.scss';

const News = () => {
  return (
    <section className="news-section">
      <h2>Yangi mahsulotlar</h2>

      <div className="news-grid">
        <div className="news-card news-card-big">
          <img src="/img/ps.png" alt="PlayStation 5" />
          <div className="news-content">
            <h3>PlayStation 5</h3>
            <p>Black and White version of the PS5 coming out on sale.</p>
            <button type="button">Shop Now</button>
          </div>
        </div>

        <div className="news-right">
          <div className="news-card news-card-top">
            <img src="/img/wooman.png" alt="Women collection" />
            <div className="news-content">
              <h3>Women’s Collections</h3>
              <p>Featured woman collections that give you another vibe.</p>
              <button type="button">Shop Now</button>
            </div>
          </div>

          <div className="news-small-grid">
            <div className="news-card news-card-small">
              <img src="/img/ps.png" alt="Speakers" />
              <div className="news-content">
                <h3>Speakers</h3>
                <p>Amazon wireless speakers</p>
                <button type="button">Shop Now</button>
              </div>
            </div>

            <div className="news-card news-card-small">
              <img src="/img/ps.png" alt="Perfume" />
              <div className="news-content">
                <h3>Perfume</h3>
                <p>GUCCI INTENSE OUD EDP</p>
                <button type="button">Shop Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
