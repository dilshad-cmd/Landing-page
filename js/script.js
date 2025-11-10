$(document).ready(function(){
    $('.single-slider').slick({
        autoplay: false,
        autoplaySpeed: 3800,
        dots:true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 3,
        arrows: true,
        speed: 1800,
        pauseOnHover:false,
        responsive: [
            {
                breakpoint: 800,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: false,
                }
            }
        ]
    });
});

$(document).ready(function(){
    $('.toggle-but').click(function(){
        $('.nav').toggle();
    });
});

$(document).ready(function(){
    $('.down-but').click(function(){
        $('.sub-services').toggle();
    });
});