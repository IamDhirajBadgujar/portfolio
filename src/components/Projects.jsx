import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function Projects() {
  return (
    <section className="projects">
      <h2>Projects</h2>

      <Swiper spaceBetween={20} slidesPerView={1} autoplay>
        <SwiperSlide>
          <div className="project-card">
            <h3>ShopStream</h3>
            <p>Microservices-based e-commerce backend using Kafka, Spring Boot, MySQL, MongoDB.</p>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="project-card">
            <h3>Event Management System</h3>
            <p>User-based platform with authentication, event lifecycle handling, and RBAC.</p>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
