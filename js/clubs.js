'use strict'

let requestBtns = document.querySelectorAll('.request')

let aboutOffset = $('.program').offset().top;
let footerOffset = $('footer').offset().top - $(window).height();
$(window).on('scroll',function(){
    let currentScroll = $(window).scrollTop();
    if(currentScroll > aboutOffset)
    {
        $('.top').slideDown(300);
    }
    else
    {
        $('.top').slideUp(300);
    }
});
$('.top').on('click' , ()=>{
    $('html , body').animate({scrollTop : 0 } , 300);
});

$(window).on('scroll',function(){
     let currentScroll = $(window).scrollTop();
     if(currentScroll > footerOffset)
     {
        $('.top').css({
            'background-color' : '#eee',
            'color' : '#2c3e50'
        })
     }
     else
     {
        $('.top').css({
            'background-color' : '#2c3e50',
            'color' : '#eee'
        })
     }
})

$(document).ready(function(){
    setTimeout(() => {
        $('.load').fadeOut(400)
    }, 1000);
});


requestBtns.forEach((requestBtn)=>requestBtn.addEventListener('click',()=>{
    Swal.fire({
  position: "top-start",
  icon: "success",
  title: "تم تقديم الطلب",
  showConfirmButton: false,
  timer: 1500
});
}))

const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
  const tooltipList = [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));






