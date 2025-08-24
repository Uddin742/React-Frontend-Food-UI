
// import './App.css'
import './index.css';
import { useState } from 'react';
import Header from './Header.jsx'
import FrontPage from './FrontPage.jsx';
import PopularCategory from './PopularCategory.jsx';
import PopularCategoryCard from './Popular_CategoryCard.jsx'
import AboutUs from './AboutUs.jsx';
import Footer from './Footer.jsx';
import PopularCardsCarousel from './PopularCardsCarousel.jsx';
import CardSwiper from './CardSwiper.jsx';
import pizzaImg1 from './assets/pizza1.png';
import pizzaImg2 from './assets/pizza2.png';
import pizzaImg3 from './assets/pizza3.png';
import pizzaImg4 from './assets/pizza4.png';
import { Carousel } from "@material-tailwind/react";

function App() {


  return (
    <>
      <Header />
      <FrontPage />
      <PopularCategory />
      {/* <div className="cards-container">
        <PopularCategoryCard img={pizzaImg1} name="Cheese Pizza" category="Napoli" price="$10.99" />
        <PopularCategoryCard img={pizzaImg2} name="Pepperoni Pizza" category="Napoli" price="$13.99" />
        <PopularCategoryCard img={pizzaImg3} name="Vegetarian Pizza" category="Cosa di Mario" price="$12.99" />
        <PopularCategoryCard img={pizzaImg4} name="Mediterranean Pizza" category="Milano" price="$15.99" />
      </div> */}
      {/* <CardSwiper /> */}
      <PopularCardsCarousel />
      <AboutUs />
      <Footer />



    </>
  )
}

export default App
