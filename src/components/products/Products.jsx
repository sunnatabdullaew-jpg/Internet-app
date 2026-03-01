import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { RiArrowLeftSLine, RiArrowRightSLine, RiEyeLine, RiHeartLine } from '@remixicon/react';
import './Products.scss';

const Products = () => {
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
    <section className="products-section">
      <div className="products-top">
        <h2>Ommabop mahsulotlar</h2>

        <div className="products-arrows">
          <button type="button" aria-label="Oldingi">
            <RiArrowLeftSLine size={18} />
          </button>
          <button type="button" aria-label="Keyingi">
            <RiArrowRightSLine size={18} />
          </button>
        </div>
      </div>

      <div className="products-list">
        {products.slice(0, 4).map((item) => (
          <div className="products-card" key={item.id}>
            <span className="sale">-35%</span>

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

            <img src="/img/tv.png" alt={item.title} />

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
    </section>
  );
};

export default Products;
