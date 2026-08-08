
let boxes=document.querySelectorAll(".image-box img");

//so basically 
/* boxes=[

    <img src="/images/uploads/<%=product.box1image%>" >, 
    <img src="/images/uploads/<%=product.box2image%>" >,
    <img src="/images/uploads/<%=product.box3image%>"
    etc....

]*/

let mainimagebox=document.querySelector(".main-image-box img");
boxes.forEach((box)=>{

    //whenever a box is clicked the src of main-image should change to src of the box
    box.addEventListener("click",()=>{
        mainimagebox.src=box.src;
    })
})