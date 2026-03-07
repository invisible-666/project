$(document).ready(function() {
    let condition = false;

    function openMenu() {
        $('.menu-small').addClass('active');
        $('.menu_small_icon').addClass('active');
        $('.overlay').addClass('active');
        $('body').addClass('menu-open');
        
        anime({
            targets: '.menu-small',
            translateX: ['100%', '0'],
            duration: 400,
            easing: 'easeOutCubic'
        });
        
        condition = true;
    }
    
    function closeMenu() {
        $('.menu_small_icon').removeClass('active');
        $('.overlay').removeClass('active');
        $('body').removeClass('menu-open');
        
        anime({
            targets: '.menu-small',
            translateX: ['0', '100%'],
            duration: 400,
            easing: 'easeInCubic',
            complete: function() {
                $('.menu-small').removeClass('active');
            }
        });
        
        condition = false;
    }
    
    $('#burgerBtn').click(function(event) {
        event.preventDefault();
        event.stopPropagation();
        
        if (!condition) {
            openMenu();
        } else {
            closeMenu();
        }
        
        return false;
    });
    
    $('.overlay').click(function() {
        closeMenu();
    });
    
    $('.menu-small a').click(function() {
        closeMenu();
    });
    
    $('.menu-small').click(function(event) {
        event.stopPropagation();
    });
    
    $(document).keyup(function(e) {
        if (e.key === "Escape" && condition) {
            closeMenu();
        }
    });
    
    $('.scroll').click(function(event) {
        event.preventDefault();
        var target = $(this).attr('href');
        $('html, body').animate({
            scrollTop: $(target).offset().top - 90
        }, 1000);
        
        if (condition) {
            closeMenu();
        }
    });

    // scrollspy: update active menu item while scrolling
    function updateActiveOnScroll() {
        var scrollPos = $(window).scrollTop();
        $('.navigation ul li a').each(function() {
            var currLink = $(this);
            var refElement = $(currLink.attr("href"));
            if (refElement.length && refElement.offset().top - 100 <= scrollPos && refElement.offset().top + refElement.outerHeight() > scrollPos) {
                $('.navigation ul li').removeClass("active");
                currLink.closest('li').addClass("active");
            }
        });
    }
    $(window).on('scroll', updateActiveOnScroll);

    // active state for fancy desktop menu
    var list = document.querySelectorAll('.list');
    list.forEach(function(item) {
        item.addEventListener('click', function() {
            list.forEach(function(i) { i.classList.remove('active'); });
            this.classList.add('active');
        });
    });
});


$('.bxslider').bxSlider({
    captions: true,
    nextText: '',
    prevText: '',
    easing: 'jswing',
    ticker: true,
    speed: 9000,
    adaptiveHeight: true,
    slideWidth: 170,
    minSlides: 4,
    maxSlides: 4,
    slideMargin: 10,
    responsive: [
        {
            breakpoint: 768,
            settings: {
                slideWidth: 120,
                minSlides: 2,
                maxSlides: 2,
                slideMargin: 8
            }
        },
        {
            breakpoint: 480,
            settings: {
                slideWidth: 100,
                minSlides: 1,
                maxSlides: 1,
                slideMargin: 0
            }
        }
    ]
});