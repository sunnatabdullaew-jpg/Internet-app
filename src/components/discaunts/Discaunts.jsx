import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { RiEyeLine, RiHeartLine } from '@remixicon/react';
import './Discaunts.scss';

const Discaunts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error('Products olishda xatolik:', err);
      });
  }, []);

  return (
    <section className="discaunts-section">
      <div className="discaunts-top">
        <h2>Yangi chegirmalar</h2>

        <div className="discaunts-timer">
          <div>
            <span>Days</span>
            <strong>03</strong>
          </div>
          <b>:</b>
          <div>
            <span>Hours</span>
            <strong>23</strong>
          </div>
          <b>:</b>
          <div>
            <span>Minutes</span>
            <strong>19</strong>
          </div>
          <b>:</b>
          <div>
            <span>Seconds</span>
            <strong>56</strong>
          </div>
        </div>

        <div className="discaunts-arrows">
          <button type="button" aria-label="Oldingi">&#8592;</button>
          <button type="button" aria-label="Keyingi">&#8594;</button>
        </div>
      </div>

      <div className="discaunts-list">
        {products.map((item) => (
          <div className="discaunts-card" key={item.id}>
            <span className="sale">-30%</span>

            <div className="card-actions">
              <button
                type="button"
                aria-label="Sevimli"
              >
                <RiHeartLine size={15} />
              </button>
              <button type="button" aria-label="Ko'rish">
                <RiEyeLine size={15} />
              </button>
            </div>

            <img src="/img/chair.png" alt={item.title} />

            <h3>{item.title}</h3>

            <div className="card-bottom">
              <div className="price">
                <span className="new">${Math.round(item.price)}</span>
                <span className="old">$400</span>
              </div>
              <button type="button">Buyurtma berish</button>
            </div>
          </div>
        ))}
      </div>

      <button className="show-more" type="button">
        Barcha ko'rish
      </button>
    </section>
  );
};

export default Discaunts;
