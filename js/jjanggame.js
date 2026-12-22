// $(function () {
//     $('.ranking-box').mouseent(function () {
//         $('.ranking-img').stop().animate({
//             height:'100px'
//         },500)
//     })

//     $('.ranking-img').mouselemove(function(){
//         $('.ranking-img').stop().animate({
//             height:'0'
//         },500)

//     })



// })
// $(function () {
//     $('.ranking-box').mouseenter(function () {
//        $('.ranking-img').stop().toggleClass('on')
//    })

//    $('.ranking-img').mouselemove(function () {
//        $('.ranking-img').stop().animate({
//            height: '0'
//        }, 500)



// })

//     })
$(function(){
    $('.ranking li').eq(0).find('.ranking-img').slideDown()
    $('.ranking li').mouseenter(function(){
        $(this).find('.ranking-img').stop().slideDown()
        $(this).siblings('li').find('.ranking-img').stop().slideUp()
        $(this).find('.ranking-box').addClass('on')
        $(this).siblings('li').find('.ranking-box').stop().removeClass('on')
    })
    $('.topbutton').click(function(){
        $('html, body').animate({
            scrollTop: 0
        })
    })
    $(window).scroll(function(){
        if($(window).scrollTop()>=600){
            $('.topbutton').fadeIn()
        }else{
            $('.topbutton').fadeOut()
        }
    })
})