import React from 'react'
import './Home.css'
import img1 from './image/img1.jpg'
import img2 from './image/img2.jpg'
import img3 from './image/img3.jpg'
import img4 from './image/img4.jpg'

import trendingimg1 from './image/trending img1.jpg'
import trendingimg2 from './image/trending img2.jpg'
import trendingimg3 from './image/trending img3.jpg'
import trendingimg4 from './image/trending img4.jpeg'

import dressimg1 from './image/dress img1.jpg'
import dressimg2 from './image/dress img2.jpg'
import dressimg3 from './image/dress img3.jpg'
import dressimg4 from './image/dress img4.jpg'
import dressimg5 from './image/dress img5.jpg'
import dressimg6 from './image/dress img6.jpg'
import dressimg7 from './image/dress img7.jpg'
import dressimg8 from './image/dress img8.jpg'
import dressimg9 from './image/dress img9.jpg'
import dressimg10 from './image/dress img10.jpg'
import dressimg11 from './image/dress img11.jpg'
import dressimg12 from './image/dress img12.jpg'
import dressimg13 from './image/dress img13.jpg'
import dressimg14 from './image/dress img14.jpg'
import dressimg15 from './image/dress img15.jpg'
import dressimg16 from './image/dress img16.jpg'
import aboutimage from './image/about image.jpeg'

export default function Home() {
  return (
  <div className="scroll-container">
    <div className="scroll-items">
      <h2>"Step into a world of fashion where every piece is thoughtfully curated to reflect your unique style—offering high-quality, trendy, and affordable clothing that makes you feel confident, comfortable, and effortlessly stylish, whether you're dressing for everyday moments or special occasions."
        {/* <br/> */}
        <button className="visit-our-products-btn">Visit Our Products →</button>
      </h2>
      <img src={img4} alt="..." className="Home-first-image" />

    </div>

    {/* <div className="scroll-items">
      <h2>
        "Explore a seamless shopping experience where fashion meets functionality—featuring a wide selection of modern, chic, and timeless apparel designed to empower your everyday look, elevate your special moments, and bring out the best version of you, all from the comfort of your home."
        <button className="visit-our-products-btn">Visit Our Products →</button>
      </h2>
      <img src="/image/img3.jpg" className="Home-second-image"></img>
    </div> */}

<div className="services">
  <h2>Why Choose Us..?</h2>
    <div className="why-we-container">
  <div className="why-we">
    <i class="fa-solid fa-truck-fast"></i>
    <h3>FREE SHIPPING</h3>
    <p>Free shipping on all order above ₹200</p>
  </div>

  <div className="why-we">
    <i class="fa-solid fa-box"></i>
    <h3>30 DAYS RETURN</h3>
    <p>Simply return it within 30 days for an exchange</p>
  </div>

  <div className="why-we">
    <i class="fa-solid fa-lock"></i>
    <h3>100% PAYMENT SECURE</h3>
    <p>Your transactions are safe with our specialized secure system</p>
  </div>
</div>
</div>


<div className="trend">
<h2>TRENDING</h2>
<div className="trending">
  <div className="trending-card">
    <img src={trendingimg1} alt="men shirt" />
    <div className="overlay">
      {/* <h3>MEN'S SHIRT</h3> */}
      <button>Shop Now</button>
    </div>
  </div>

  <div className="trending-card">
    <img src={trendingimg2} alt="men kurta" />
    <div className="overlay">
      {/* <h3>MEN'S KURTA</h3> */}
      <button>Shop Now</button>
    </div>
  </div>

  <div className="trending-card">
    <img src={trendingimg3} alt="women" />
    <div className="overlay">
      {/* <h3>WOMEN'S WEAR</h3> */}
      <button>Shop Now</button>
    </div>
  </div>

  <div className="trending-card">
    <img src={trendingimg4} alt="others" />
    <div className="overlay">
      {/* <h3>COLLECTION</h3> */}
      <button>Shop Now</button>
    </div>
  </div>
</div>
</div>

{/* dresses */}

<div class="dresses-section">
    <h2>DRESSES</h2>
    <div class="dresses-grid">
      <div class="dresses-card">
        <img src={dressimg1} alt="Dress 1"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg2} alt="Dress 2"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg3} alt="Dress 3"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg4} alt="Dress 4"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg5} alt="Dress 5"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg6} alt="Dress 6"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg7} alt="Dress 7"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg8} alt="Dress 8"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg9} alt="Dress 9"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg10} alt="Dress 10"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg11} alt="Dress 11"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg12} alt="Dress 12"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg13} alt="Dress 13"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg14} alt="Dress 14"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg15} alt="Dress 15"></img>
        <button>Buy Now</button>
      </div>
      <div class="dresses-card">
        <img src={dressimg16} alt="Dress 16"></img>
        <button>Buy Now</button>
      </div>
    </div>
  </div>

<div className="contact-us">
  <div className="map">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d450392.43642760743!2d77.00692612068342!3d12.953924783827146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e1!3m2!1sen!2sin!4v1752794498740!5m2!1sen!2sin"
      width="600"
      height="450"
      style={{ border: 0, borderRadius: "20px" }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
  <div className="contact">
    <h2>Contact Us</h2>
    <form>
      <label htmlFor="fname">First Name</label>
      <input type="text" id="fname" name="fname" />
      <label htmlFor="lname">Last Name</label>
      <input type="text" id="lname" name="lname" />
      <label htmlFor="ph-no">Phone No.</label>
      <input type="number" id="ph-no" name="ph-no" />
      <label htmlFor="email-id">Email Id</label>
      <input type="text" id="email-id" name="email-id" />
      <label htmlFor="address">Your Address</label>
      <textarea id="comments" name="comments" rows="4" cols="50"></textarea>
    </form>
  </div>
</div>


    {/* <!--About--> */}


    <div class="about">
   
        <div class="about_image">
            <img src={aboutimage} alt="aboutimage"></img>
        </div>
        <div class="about_tag">
            <h1>About Us</h1>
            <p>
                We pride ourselves on providing an exceptional shopping experience, tailored to your needs. Whether you're looking for personalized recommendations, seamless service, or exclusive deals, we are committed to making your journey through the world of books enjoyable and memorable. Our knowledgeable team is always here to assist you, ensuring that you discover the perfect book to suit your tastes.
            </p>
        </div>
    
    </div>

    




    

    <footer>
        <div class="footer_main">

            <div class="tag">
                {/* <img src="images/DebSu Lit logo.png"> */}
                <p>
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.. .
                </p>

            </div>

            <div class="tag">
                <h1>Quick Link</h1>
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Featured</a>
                <a href="#">Arrivals</a>
                <a href="#">Reviews</a>
                <a href="#">Blog</a>
                
            </div>

            <div class="tag">
                <h1>Contact Info</h1>
                <a href="#"><i class="fas fa-phone-square-alt"></i>+1234567890</a>
                <a href="#"><i class="fas fa-phone-square-alt"></i>+0785236942</a>
                <a href="#"><i class="fas fa-envelope"></i>Velvara@gmail.com</a>
                
            </div>

            <div class="tag">
                <h1>Follow Us</h1>
                <div class="social_link">
                    <i class="fab fa-facebook"></i>
                    <i class="fab fa-instagram"></i>
                    <i class="fab fa-twitter"></i>
                    <i class="fab fa-linkedin"></i>
                </div>
                
            </div>

            <div class="tag">
                <h1>Newsletter</h1>
                <div class="search_bar">
                    <input type="text" placeholder="You email id here" />
                    <button type="submit">Subscribe</button>
                </div>                
            </div>            
            
        </div>

        <p class="end">Design By<span><i class="fa-solid fa-face-grin"></i>Velvara</span></p>
        <p class="end">Copyright © 2025 . Velvara.in All Rights Reserved</p>
    </footer>


  </div>
  )
}
