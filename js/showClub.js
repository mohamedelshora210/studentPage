'use strict'

let requestBtn = document.querySelector('.request')
$(document).ready(function(){
    setTimeout(() => {
        $('.load').fadeOut(400)
    }, 1000);
})

requestBtn.addEventListener('click',()=>{
    Swal.fire({
  position: "top-start",
  icon: "success",
  title: "تم تقديم الطلب",
  showConfirmButton: false,
  timer: 1500
});
})
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
  const tooltipList = [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));




