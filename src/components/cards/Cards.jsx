import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiEyeLine,
  RiHeartLine,
} from '@remixicon/react';
import './Cards.scss';

const Cards = () => {
  return (
    <section className="cards-section">
      <div className="cards-top">
        <h2>Barcha Mahsulotlarimiz</h2>

        <div className="cards-arrows">
          <button type="button" aria-label="Oldingi">
            <RiArrowLeftSLine size={18} />
          </button>
          <button type="button" aria-label="Keyingi">
            <RiArrowRightSLine size={18} />
          </button>
        </div>
      </div>

      <div className="cards-grid">
        <div className="single-card">
          <div className="card-image">
            <span className="new-badge">NEW</span>
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/ps.png" alt="Kids Electric Car" />
          </div>
          <h3>Kids Electric Car</h3>
          <div className="price-row">
            <span className="new-price">$960</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(65)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/chair.png" alt="Breed Dry Dog Food" />
          </div>
          <h3>Breed Dry Dog Food</h3>
          <div className="price-row">
            <span className="new-price">$100</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(35)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/nootbook.png" alt="ASUS FHD Gaming Laptop" />
          </div>
          <h3>ASUS FHD Gaming Laptop</h3>
          <div className="price-row">
            <span className="new-price">$700</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(325)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/wooman.png" alt="Curology Product Set" />
          </div>
          <h3>Curology Product Set</h3>
          <div className="price-row">
            <span className="new-price">$500</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(145)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <span className="new-badge">NEW</span>
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/ps.png" alt="Kids Electric Car" />
          </div>
          <h3>Kids Electric Car</h3>
          <div className="price-row">
            <span className="new-price">$960</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(65)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/nootbook.png" alt="ASUS FHD Gaming Laptop" />
          </div>
          <h3>ASUS FHD Gaming Laptop</h3>
          <div className="price-row">
            <span className="new-price">$700</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(325)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <span className="new-badge">NEW</span>
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/tv.png" alt="GP11 Shooter USB Gamepad" />
          </div>
          <h3>GP11 Shooter USB Gamepad</h3>
          <div className="price-row">
            <span className="new-price">$660</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(55)</span>
          </div>
        </div>

        <div className="single-card">
          <div className="card-image">
            <span className="new-badge">NEW</span>
            <div className="card-actions">
              <button type="button" aria-label="Sevimli">
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>
            <img src="/img/tv.png" alt="GP11 Shooter USB Gamepad" />
          </div>
          <h3>GP11 Shooter USB Gamepad</h3>
          <div className="price-row">
            <span className="new-price">$660</span>
            <img src="/img/stars.png" alt="Reyting" className="stars" />
            <span className="count">(55)</span>
          </div>
        </div>
      </div>

      <button className="cards-more" type="button">
        Barchasini ko'rish
      </button>
    </section>
  );
};

export default Cards;
