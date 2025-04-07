import Slider from "react-slick";

const Testimonial3 = () => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 4000,        
        responsive: [
          {
            breakpoint: 1399,
            settings: {
              slidesToShow: 1,
            }
          },
          {
            breakpoint: 1199,
            settings: {
              slidesToShow: 1,
            }
          },{
            breakpoint: 575,
            settings: {
              slidesToShow: 1,
            }
          }
        ]
      };  

    const testimonialContent = [
        {img:'/assets/img/simonBolivar.jpg', subtitle:'Patria', title:'Simón Bolívar', content:' "La libertad cuesta caro, y es necesario, o resignarse a vivir sin ella, o decidirse a comprarla por su precio."'},
        {img:'/assets/img/nelsonMandela.webp', subtitle:'Educación', title:'Nelson Mandela', content:' "La educación es el arma más poderosa que puedes usar para cambiar el mundo."'},
      ]; 

    return (
        <section className="testimonial-section-3 section-padding pt-0">
            {/* <div className="overlay-shape">
                <img src="/assets/img/testimonial/overlay-shape.png" alt="img" />
            </div>
            <div className="overlay-shape-2">
                <img src="/assets/img/testimonial/overlay-shape-2.png" alt="img" />
            </div>
            <div className="left-shape">
                <img src="/assets/img/testimonial/left-shape.png" alt="img" />
            </div>
            <div className="right-shape">
                <img src="/assets/img/testimonial/right-shape.png" alt="img" />
            </div> */}
            <div className="container">
                <div className="testimonial-wrapper-3">
                    <div className="client-1">
                        <img style={{width:'80px'}} src="/assets/img/libro2.webp" alt="img" />
                    </div>
                    <div className="client-2">
                        <img style={{width:'80px'}} src="/assets/img/pluma2.png" alt="img" />
                    </div>
                    <div className="client-3">
                        <img style={{width:'80px'}} src="/assets/img/libro1.webp" alt="img" />
                    </div>
                    <div className="client-4">
                        <img style={{width:'80px'}} src="/assets/img/pluma1.png" alt="img" />
                    </div>
                    <div className="swiper testimonial-slider-2">
                        <div className="swiper-wrapper">
                            
                        <Slider {...settings}>
                        {testimonialContent.map((item, i) => (                            
                            <div key={i} className="swiper-slide">
                                <div className="testimonial-content">
                                    <div className="icon">
                                        <img src="/assets/img/testimonial/quote.png" alt="img" />
                                    </div>
                                    <p>
                                    {item.content}
                                    </p>
                                    <div className="client-info">
                                        <div className="client-img">
                                            <img style={{width:'80px'}} src={item.img} alt="img" />
                                        </div>
                                        <div className="content">
                                            <h6>{item.title}</h6>
                                            <span>{item.subtitle}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            ))}
                            </Slider>


                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonial3;