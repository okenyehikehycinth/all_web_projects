const slides= document.querySelector('.slides');
const prev_btn= document.querySelector('.prev');
const next_btn= document.querySelector('.next');
const images= document.querySelectorAll('.slides img');


// console.log(images)


// console.log(prev_btn)
let index=0;
let total=images.length;

function showslides (i){
      if(i<0){
        index=total-1;
}
else if(i>=total){
      index=0;
}
else{
    index=i;
}

slides.style.transform=`translatex(${-index * 100}%)`;
}

// Auto slide every 10s
setInterval(()=>{                       
      showslides(index+1);
},10000);


// Buttons
prev_btn.addEventListener('click',()=>{
    showslides(index-1);
});
next_btn.addEventListener('click',()=>{
    showslides(index+1);
});