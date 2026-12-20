document.querySelector(".hero-btn").addEventListener("click", function(event)
{
    event.preventDefault();
    alert("Welcom to our University!");
 
});

document.querySelector(".contact-form").addEventListener("submit",function(event){
    event.preventDefault();
    document.getElementById("success-message").style.display ="block";
    this.reset();
    
});
