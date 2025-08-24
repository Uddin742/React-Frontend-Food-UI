import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

import PopularCategoryCard from "./Popular_CategoryCard";

import pizzaImg1 from "./assets/pizza1.png";
import pizzaImg2 from "./assets/pizza2.png";
import pizzaImg3 from "./assets/pizza3.png";
import pizzaImg4 from "./assets/pizza4.png";

export default function PopularCardsCarousel() {
    const cards = [
        { img: pizzaImg1, name: "Cheese Pizza", category: "Napoli", price: "$10.99" },
        { img: pizzaImg2, name: "Pepperoni Pizza", category: "Napoli", price: "$13.99" },
        { img: pizzaImg3, name: "Vegetarian Pizza", category: "Cosa di Mario", price: "$12.99" },
        { img: pizzaImg4, name: "Mediterranean Pizza", category: "Milano", price: "$15.99" },

        { img: pizzaImg1, name: "Cheese Pizza", category: "Napoli", price: "$10.99" },
        { img: pizzaImg2, name: "Pepperoni Pizza", category: "Napoli", price: "$13.99" },
        { img: pizzaImg3, name: "Vegetarian Pizza", category: "Cosa di Mario", price: "$12.99" },
        { img: pizzaImg4, name: "Mediterranean Pizza", category: "Milano", price: "$15.99" },
    ];

    return (
        <div className="w-full flex justify-center my-16">
            <div className="max-w-[1300px] w-full relative ">
                <Swiper
                    slidesPerView="auto"
                    spaceBetween={80}
                    loop={true}
                    navigation={true}
                    pagination={{ clickable: true }}
                    modules={[Pagination, Navigation]}
                    className="pb-16 h-[300px]"  // add padding inside swiper container
                >
                    {cards.map((card, i) => (
                        <SwiperSlide key={i} style={{ width: "250px", paddingLeft: "13px" }} className="flex justify-center">
                            <PopularCategoryCard {...card} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>

    );
}
