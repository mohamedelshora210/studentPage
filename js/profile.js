'use strict'

let requestBtns = document.querySelectorAll('.request')

let aboutOffset = $('#profileContent').offset().top;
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

const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
  const tooltipList = [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));

  /*الدورات التدريبية */
addBtn.addEventListener("click", () => {
  const newInput = document.createElement("input");
  newInput.type = "text";
  newInput.placeholder = "أدخل الدورات التدريبية";
  newInput.className = "user-input";
  
  
  newInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && newInput.value.trim() !== "") {
      const h6 = document.createElement("h6");
      h6.textContent = `- ${newInput.value.trim()}`;
      resultContainer.appendChild(h6);
      newInput.remove(); // إزالة الحقل بعد الإضافة
    }
  });

  inputsContainer.appendChild(newInput);
  newInput.focus();
});
 /*الدورات العملية */
addBtnInfo.addEventListener("click", () => {
  const newInput = document.createElement("input");
  newInput.type = "text";
  newInput.placeholder = "أدخل الخبرات العملية";
  newInput.className = "user-input";
  newInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && newInput.value.trim() !== "") {
      const h6 = document.createElement("h6");
      h6.textContent = `- ${newInput.value.trim()}`;
      resultInfo.appendChild(h6);
      newInput.remove();  
    }
  });

  inputsInfo.appendChild(newInput);
  newInput.focus();
});
/* الاهتمامات */
addBtnInformation.addEventListener("click", () => {
  const newInput = document.createElement("input");
  newInput.type = "text";
  newInput.placeholder = "أدخل الاهتمامات";
  newInput.className = "user-input";
  newInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && newInput.value.trim() !== "") {
      const h6 = document.createElement("h6");
      h6.textContent = `- ${newInput.value.trim()}`;
      resultInformation.appendChild(h6);
      newInput.remove();  
    }
  });

  inputsInformation.appendChild(newInput);
  newInput.focus();
});


