document.querySelector("#paragraph");



$(document).ready(function() {
    const p = $("#paragraph").click(function() {
        alert("jquery");
        console.log(p);
     });

     $("#hover").hover(function() {
        $(this).hide();
     });
     $("#click").click(function() {
        $(this).hide();
     });
     $("#doubleclick").dblclick(function() {
        $(this).hide();
     });
     $("#leave").mouseout(function() {
        $(this).hide();
     });
});


$(document).ready(function() {
   $(".header-ul").click(function() {
      $("nav").slideToggle(function() {   //they have more function like hide show fadeIn fade Out fadeToggle
         // slideUp slideDown slideToggle
            document.querySelector(".header-ul");
         
      });
   });
});

$(document).ready(function() {
   $(".info-title").click(function() {
      $(".info-content").slideToggle('slow', function() {
      });
   });
});


$(document).ready(function() {

   $(".animate-box").click(function() {
      $(".animate-box").animate({
         width:'100%',
         height:'50vh'
      },1000);
      $(".animate-after").show().animate({
         opacity:'1'
      },1000);
      $(".animate-box") //.hide(2000);
   });
});


$(document).ready(function() {

   $(".login").click(function() {
      $(".login-form").fadeIn(function() {
         document.querySelector(".info-box").style.display="none";
         document.querySelector(".animate-box").style.display="none";
         document.querySelector("body").style.background="rgb(148, 145, 145)";
      });
   });
});

$(document).ready(function() {

   $(".close-form").click(function() {
      $(".login-form").fadeIn(function() {
         document.querySelector(".info-box").style.display="flex";
         document.querySelector(".animate-box").style.display="flex";
         document.querySelector("body").style.background="none";
         $(".login-form").fadeOut();

      });
   });
});


$(document).ready(function() {

   $("#btn1").click(function() {
      console.log($("#text1").text(`content here`));
   });

   $("#btn2").click(function() {
      console.log($("#text2").html(`<h1>hello world</h1>`));
   });

   $("#btn3").click(function() {
      console.log($("#text3").val());
   });
});

let viewLoginPwd = false;

function changePwdView() {

   let getPwdView = $("#viewPwdLogin");

   if(viewLoginPwd === false){
      getPwdView.attr("type", "text");
      viewLoginPwd = true;
   }else if (viewLoginPwd === true){
      getPwdView.attr("type", "password");
      viewLoginPwd = false;
       
   }
}


$(document).ready(function() {
   $("#container").prepend("a new content");  //prepend append befor after
});

