let win= document.querySelector(".taskicon .winicon")
let heropopup=document.querySelector("#heropopup")

win.addEventListener("click",function(){
    
    if (getComputedStyle(heropopup).display==="flex"){
        heropopup.style.display="none"
    }

    else{
        heropopup.style.display="flex" 
    }
    
})


let rightclick= document.querySelector(".rightclick")

window.addEventListener("contextmenu",function(e){
    e.preventDefault()
   
    rightclick.style.left=e.clientX +"px"
     rightclick.style.top=e.clientY +"px"

     if(getComputedStyle(rightclick).display==="initial"){
         rightclick.style.display="none"
     }
     else{
         rightclick.style.display="initial"
     }
})

window.addEventListener("click",function(){
    rightclick.style.display="none"
})
