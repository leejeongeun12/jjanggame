$(function(){
    // ----- 인기 순위: PC는 마우스 올리기, 모바일은 터치 -----
    function openRank($li){
        $li.find('.ranking-img').stop(true, true).slideDown()
        $li.siblings('li').find('.ranking-img').stop(true, true).slideUp()
        $li.find('.ranking-box').addClass('on')
        $li.siblings('li').find('.ranking-box').removeClass('on')
    }
    openRank($('.ranking li').eq(0))
    $('.ranking li').on('mouseenter', function(){
        openRank($(this))
    })
    $('.ranking li > a').on('click', function(e){
        if($(this).attr('href') === '#') e.preventDefault()
        openRank($(this).parent())
    })

    // ----- 모바일 햄버거 메뉴 -----
    const mobile = window.matchMedia('(max-width: 1200px)')

    function closeMenu(){
        $('.menu, .menu-toggle, .menu li').removeClass('open')
        $('.menu-toggle').attr({'aria-expanded': 'false', 'aria-label': '메뉴 열기'})
    }
    $('.menu-toggle').on('click', function(){
        const open = !$(this).hasClass('open')
        closeMenu()
        if(open){
            $('.menu, .menu-toggle').addClass('open')
            $(this).attr({'aria-expanded': 'true', 'aria-label': '메뉴 닫기'})
        }
    })
    // 큰 메뉴를 누르면 하위 메뉴 펼치기
    $('.menu > ul > li > a').on('click', function(e){
        if(!mobile.matches) return
        e.preventDefault()
        $(this).parent().toggleClass('open').siblings().removeClass('open')
    })
    mobile.addEventListener('change', closeMenu)

    // ----- 맨 위로 버튼 -----
    $('.topbutton').on('click', function(e){
        e.preventDefault()
        $('html, body').animate({ scrollTop: 0 })
    })
    $(window).on('scroll', function(){
        if($(window).scrollTop() >= 600){
            $('.topbutton').stop(true, true).fadeIn()
        }else{
            $('.topbutton').stop(true, true).fadeOut()
        }
    })
})
