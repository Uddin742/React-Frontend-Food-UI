
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Navigation, Pagination } from "swiper/modules";

import PopularCategoryCard from "./Popular_CategoryCard";

import pizzaImg1 from "./assets/pizza1.png";
import pizzaImg2 from "./assets/pizza2.png";
import pizzaImg3 from "./assets/pizza3.png";
import pizzaImg4 from "./assets/pizza4.png";

function CardSwiper() {
    const cards = [
        { img: pizzaImg1, name: "Cheese Pizza", category: "Napoli", price: "$10.99" },
        { img: pizzaImg2, name: "Pepperoni Pizza", category: "Napoli", price: "$13.99" },
        { img: pizzaImg3, name: "Vegetarian Pizza", category: "Cosa di Mario", price: "$12.99" },
        { img: pizzaImg4, name: "Mediterranean Pizza", category: "Milano", price: "$15.99" },


    ];

    return (
        <div className="w-full px-6 my-12">
            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                pagination={{ clickable: true }}
                navigation
                loop={true}
                breakpoints={{
                    640: { slidesPerView: 2 }, // 2 cards on small screens
                    1024: { slidesPerView: 3 }, // 3 cards on medium screens
                    1280: { slidesPerView: 4 }, // 4 cards on large screens
                }}
                className="pb-12"
            >
                {cards.map((card, index) => (
                    <SwiperSlide key={index} className="flex justify-center">
                        <PopularCategoryCard {...card} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default CardSwiper;
