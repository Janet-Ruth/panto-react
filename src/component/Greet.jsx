import React from 'react'
import "./myStyle.css"
export default function Greet() {
  return (
   <div>

         <div className="hero">
    <header>
       <div className="logo-head">
          <h2 className="logo">Panto</h2>
      </div>  
     <nav>
      <ul>
        <li><a href="#">Furniture <i className="fa-solid fa-chevron-down"></i></a></li>
        <li><a href="#">Shop</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Contact</a></li>
        
      </ul>
    </nav> 
         <div className="icon-shopping">
            <p className="zero">0</p>
            <i className="fa-solid fa-bag-shopping"></i>
        </div>  

    </header>    
        <div className="main-text">
        <div className="interior-head">
          <h2 className="interior">Make your interior more
            minimalistic & modern</h2>

        </div>
              <div className="modern">
                <div className="room-paragraph">
                  <p className="para_room">Turn your room with panto into a lot more minimalist<br/> and modern with ease and speed</p>
                </div>
                
              </div>
        
            <div className="search-container">
            <input type="text" placeholder="Search furniture"/>
            <div className="search_parent">
              <button className="search-btn">
                <i className="fa fa-search"></i>
              </button>

            </div>

          </div> 
      </div> 

    <div className="transperant_circle">
       <div className="parent-circle">
        <div className="child-circle"></div>
       </div>
    </div> 

       <div className="container-bubble">
       <div className="bubble-content">
        <div className="bubble">
          <div className="circle orange"><i className="fa-solid fa-check"></i></div>
          <div className="circle teal"></div>
          <div className="circle gray"></div>
        </div>
      </div> 
  
       <div className="bubble_circle">
        <div className="child_circle">
          <div className="child_circle-small"></div>
          
        </div>
      </div> 

    </div> 






     <div className="transperant_circle1">
       <div className="parent-circle1">
        <div className="child-circle1"></div>
       </div>
</div>  
    <div className="transperant_circle2">
       <div className="parent-circle2">
        <div className="child-circle2"></div>
       </div>
</div> 

    </div>
 <div className="choosing-container">


    <div className="choosing-content">
     <h2 className="choosing">Why Choosing Us</h2>
  </div> 
  <div className="choosing-content1">
     <div className="luxury_content">
       <h2 className="luxury">Luxury facilities</h2>
     </div>
     <div className="luxury_para">
          <p className="luxury_text">The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.</p>
     </div>
      <div className="info-content">
         <div className="info_lay">
            <p className="info-para">More Info</p>
            <div className="icon-arrow">
                 <i className="fa-solid fa-arrow-right-long"></i>
            </div>
         </div>
      </div>
  </div> 
   <div className="choosing-content2">
     <div className="affordable_content">
       <h2 className="affordable">Affordable Price</h2>
      </div>
      <div className="affordable_para">
        <p className="affordable_text">You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.</p>
      </div>
       <div className="info-content">
         <div className="info_lay">
            <p className="info-para">More Info</p>
            <div className="icon-arrow">
                 <i className="fa-solid fa-arrow-right-long"></i>
            </div>
         </div>
      </div>
  </div> 
   <div className="choosing-content3">
      <div className="choices_content">
       <h2 className="choices">Many Choices</h2>
      </div> 
    <div className="choices_para">
        <p className="choices_text">We provide many unique work space choices so that you can choose the workspace to your liking.</p>
      </div>
       <div className="info-content">
         <div className="info_lay">
            <p className="info-para">More Info</p>
            <div className="icon-arrow">
                 <i className="fa-solid fa-arrow-right-long"></i>
            </div>
         </div>
      </div>

  </div>  

 </div>  


 <div className="product-container">

           <div className="selling-content">
             <div className="selling-head">
               <h2 className="selling-product">Best Selling Product</h2>
             </div>
           </div>
            <div className="product-content">
             <div className="product-name">
                 <div className="chairs">
                    <p className="chairs-para">Chair</p>
                 </div>
                 <div className="chairs1">
                     <p className="chairs-para1">Beds</p>
                 </div>
                 <div className="chairs2">
                    <p className="chairs-para2">Sofa</p>
                 </div>
                 <div className="chairs3">
                   <p className="chairs-para2">Lamp</p>
                 </div>
             </div>
           </div> 



           <div className="display-container">
                   <div className="arrow-container">
                     <div className="circle-arrow_left">
                         <span className="left">&larr;</span>
                       </div>

                     <div className="circle-arrow_right">
                       <span className="right">&rarr;</span>
                     </div>

                   </div>

            </div> 




         

                <div className="card-container">
                   <div className="card-flow">
                     <div className="card">
                        <img src="./images/chair1.png" alt="" className="image1"/>
                         <div className="card-back1">
                           <div className="card-content">
                             <p>Chair</p>
                             <div className="head-detail">
                               <p className="card-detail">Sakarias Armchair</p>
                             </div>
                             <i className="fa-solid fa-star" id="star" ></i>
                             <i className="fa-solid fa-star" id="star"></i>
                             <i className="fa-solid fa-star" id="star"></i>
                             <i className="fa-solid fa-star" id="star"></i>
                             <i className="fa-solid fa-star" id="star"></i>

                             <div className="price-content">
                               <div className="amount">
                                 <span>$</span>
                                 <p className="price">392</p>
                               </div>
                               <div className="plus-icon">
                                 <i className="fa-solid fa-circle-plus"></i>
                               </div>
                             </div>

                         </div>
  
                         </div>
  
                  </div> 
  
                    <div className="card">
                        <img src="./images/chair2.png" alt="" className="image2"/>
                        <div className="card-back">
                          <div className="card-content2">
                             <p>Chair</p>
                             <div className="head-detail">
                               <p className="card-detail"></p>Baltsar Chair<p/>
                             </div>
                            <i className="fa-solid fa-star"id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>

                            <div className="price-content2">
                             <div className="amount">
                               <span>$</span>
                               <p className="price">299</p>
                             </div>
                             <div className="plus-icon">
                               <i className="fa-solid fa-circle-plus"></i>
                             </div>
                           </div>

                        </div>
  
                        </div>
  
                  </div>
                    <div className="card">
                        <img src="./images/chair3.png" alt="" className="image3"/>
                        <div className="card-back">
                          <div className="card-content3">
                           <p>Chair</p>
                           <div className="head-detail">
                             <p className="card-detail" >Anjay Chair</p>
                           </div>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star"id="star"></i>
                            <i className="fa-solid fa-star"id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <div className="price-content2">
                             <div className="amount">
                               <span>$</span>
                               <p className="price">519 </p>
                             </div>
                             <div className="plus-icon">
                               <i className="fa-solid fa-circle-plus"></i>
                             </div>
                           </div>
                        </div>
  
                        </div>
                  </div>
                    <div className="card">
                        <img src="./images/chair4.png" alt="" className="image4"/>
                        <div className="card-back">
                          <div className="card-content4">
                           <p>Chair</p>
                           <div className="head-detail">
                             <p className="card-detail" >Nyantuy Chair</p>
                           </div>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <i className="fa-solid fa-star" id="star"></i>
                            <div className="price-content2">
                             <div className="amount">
                               <span>$</span>
                               <p className="price">921 </p>
                             </div>
                             <div className="plus-icon">
                               <i className="fa-solid fa-circle-plus"></i>
                             </div>
                           </div>
                        </div>
  
                        </div>
                  </div>

                   </div>

                


             </div>  

    
         <div className="view_container">
              <p className="view-para">View All</p>
            <div className="icon-arrow">
                 <i className="fa-solid fa-arrow-right-long"></i>
             </div>
          </div> 
     </div>    
 
<div className="experience-container">
              <div className="image-container">
                  <div className="image-content1">
                   <div className="image-content2">
                     <div className="image-content">
                        <div className="sofa-container">
                          <img src="./images/long sofa.png" alt="Furniture" className="furniture-image"/>
                      </div>
                   </div>

                   </div>

                  </div>
              



                  <div className="experience-overhead">
                    <div className="experiences-content">
                         <p className="experiences">experiences</p>
                    </div>
                    <div className="provide-container">
                       <h2 className="provision">we provide you the best experience</h2>
                    </div>
                    <div className="experience-subhead">
                       <p className="result">You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
                    </div>



                     <div className="info-content3">
                      <div className="info_lay">
                        <p className="info-para">More Info</p>
                        <div className="icon-arrow">
                              <i className="fa-solid fa-arrow-right-long"></i>
                        </div>
                      </div>
                  </div>

                  </div>
              </div>

          </div>    

  <div className="material-display">

                <div className="material-overhead">
                  <div className="material-content">
                       <p className="material">Materials</p>
                  </div>
                  <div className="material-container">
                     <h2 className="mate-furniture">Very serious materials for making furniture</h2>
                  </div>
                  <div className="material-subhead">
                     <p className="design">Because panto was very serious about designing furniture for our environment, using a very expensive and famous capital but at a relatively low price</p>
                  </div>
  
  
  
                   <div className="info-content3">
                    <div className="info_lay">
                      <p className="info-para">More Info</p>
                      <div className="icon-arrow">
                            <i className="fa-solid fa-arrow-right-long"></i>
                      </div>
                    </div>
                </div>
  
                </div>

                 <div className="image__display">
                   <div className="box-image_content">
                        <div className="box-image1">
                          <img src="./images/single chair.png" alt="" className="single-image"/>
                        </div>
                        <div className="box-image2">
                          <img src="./images/double sitter.png" alt="" className="double-image"/>
                        </div>
                   </div>
                     <div className="box-image_content1">
                       <div className="box-image3">
                        <img src="./images/double chair.png" alt="" className="group-chair"/>
                       </div>
                     </div>

                 </div>
              </div>     

<div className="general-testimonial">

             <div className="testimonial-container">
               <div className="testimonial-content">
                  <div className="testimonial-head">
                    <h2 className="testimonial">Testimonials</h2>
                  </div>
                </div>
             </div>
     
             <div className="review-container">
               <div className="review-content">
                  <div className="review-head">
                    <h2 className="review">Our Client Reviews</h2>
                  </div>
                </div>
             </div>
     
     
     
            <div className="container__testimonial">
                   <div className="arrow-container1">
                          <div className="circle-arrow_left1">
                              <span className="left1">&larr;</span>
                            </div>
     
                          <div className="circle-arrow_right1">
                            <span className="right1">&rarr;</span>
                          </div>
     
                        </div> 
     
              <div className="card_testimonial1">
                <img src="./images/test1.png" alt="background" class="bg"/>
                  <div className="testimonial-box">
                  <div className="profile-pic">
                    <img src="./images/face1.png" alt="Profile"/>
                  </div>
                  <h3>Bang Upin</h3>
                  <p className="role">Pedagang Asongan</p>
                  <div className="read-test">
                    <p className="text">“Terimakasih banyak, kini ruanganku menjadi lebih mewah dan terlihat mahal!”</p>
                  </div>
                  <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                  </div>
                </div>  
              </div>
     
              
              <div className="card_testimonial1">
                <img src="./images/test2.png" alt="background" class="bg"/>
                 <div className="testimonial-box">
                  <div className="profile-pic">
                    <img src="./images/face2.png" alt="Profile"/>
                  </div>
                  <h3>Ibuk Sukijan</h3>
                  <p className="role">Ibu Rumah Tangga</p>
                  <div className="read-test">
                    <p className="text">“Makasih Panto, aku sekarang berasa tinggal di apartment karena barang-barang yang terlihat mewah“</p>
                  </div>
                  <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                  </div>
                </div> 
              </div>
     
              <div className="card_testimonial1">
                <img src="./images/test3.png" alt="background" className="bg"/>
                 <div className="testimonial-box">
                  
                  <div className="profile-pic">
                    <img src="./images/face3.png" alt="Profile"/>
                  </div>
                  <h3>Mpok Ina</h3>
                  <p className="role">Karyawan Swasta</p>
                   <div className="read-test1">
                     <p className="text">“Sangat terjangkau untuk kantong saya yang tidak terlalu banyak“</p>
                   </div>
                  <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                  </div>
     
                </div> 
              </div>
            </div> 
           </div>   

<div className="footer-container">
           <div className="footer-content">
              <div className="footer-box1">
                <h2 className="footer-head">Panto</h2>
                <div className="footer-sub">
                  <p className="workspace">The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.</p>
                </div>
              </div>
              <div className="footer-box2">

                <h3 className="footer-head1">Services</h3>
                <div className="footer-list">
                  <ul>
                    <li>Email Marketing</li>
                    <li>Campaigns</li>
                    <li>Branding</li>
                  </ul>
                </div>

              </div>
              <div className="footer-box3">

              <h3 className="footer-head1">Furniture</h3>
                <div className="footer-list">
                  <ul>
                    <li>Beds</li>
                    <li>Chair</li>
                    <li>All</li>
                  </ul>
                </div>

              </div>
              <div className="footer-box4">
                   <h3 className="footer-head1">Follow Us</h3>
                <div className="footer-list">
                  <ul>
                    <div className="social-item">
                      <li><i className="fa-brands fa-facebook-f"></i><span>Facebook</span></li>
                    </div>
                    <div className="social-item">
                      <li><i className="fa-brands fa-twitter"></i><span>Twitter</span></li>
                    </div>
                    <div className="social-item">
                      <li><i className="fa-brands fa-instagram"></i><span>Instagram</span></li>
                    </div>
                  </ul>
                </div>
              </div>
             </div> 


              <div className="copyright-content">
              <div className="copy">
                <p className="year">Copyright © 2021</p>
              </div>
              <div className="terms-poicy">
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>

              </div>
             </div> 



</div>
 </div>
  );
}
