
import { Navigation, Pagination, Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './Intro.scss';

const Intro = () => {
  const slides = [1, 2, 3];

  return (
    <section className="intro-section">
      <Swiper
        modules={[Navigation, Pagination, Scrollbar]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
      >
        {slides.map((item) => (
          <SwiperSlide key={item}>
            <div className="intro-slide">
              <img className="intro-bg" src="/img/Mramor.png" alt="Mramor foni" />
              <img className="intro-laptop" src="/img/nootbook.png" alt="Noutbuk rasmi" />
              <div className="intro-content">
                <h1>New Laptop</h1>
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <button type="button">Shop now</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Intro;
