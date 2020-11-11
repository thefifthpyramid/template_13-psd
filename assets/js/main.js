$(function(){
    $(window).on('scroll',function(){
        
        if( $(window).scrollTop() >= 100 ){
            $('.btn_top').css({
                bottom:'20px'
            });
        }else{
            //console.log('zz');
            $('.btn_top').css({
                bottom: '-50px',
            });
        }
    });
    
    $('.btn_top').on('click',function(){
        $('body,html').animate({
            scrollTop: 0
        },1000);
    });


   
});

// $('.btn_top').animate({
//     bottom:'20px'
// }, 5000, 'linear', function() {
//     loop();
// });