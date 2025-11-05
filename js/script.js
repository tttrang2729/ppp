let i=$(".header").height()
let z=$(".contents").height()*0.5
let a=$(".main").height()
let b=i+a
let c=i+a+z

$(window).scroll(function(){
    let scrTop=$("html").scrollTop();
    if (scrTop>i){
        $(".menu").addClass("fixed")
        
    }else{
        $(".menu").removeClass("fixed")
        $(".menu>li").removeClass("color")
    }

    if(scrTop>c){
            $(".menu>li:nth-child(3)").addClass("color")
            $(".menu>li:nth-child(3)").siblings().removeClass("color")
        }else if(scrTop>b){
            $(".menu>li:nth-child(2)").addClass("color")
            $(".menu>li:nth-child(2)").siblings().removeClass("color")
        }else if(scrTop>a){
            $(".menu>li:nth-child(1)").addClass("color")
            $(".menu>li:nth-child(1)").siblings().removeClass("color")
        }
})

//page
$(".page").hide();
$(".con1").click(function(){
    $(".page1").show();
    $(".page2,.page3,.page4,.page5,.page6,.page7,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con2").click(function(){
    $(".page2").show();
    $(".page1,.page3,.page4.page5,.page6,.page7,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con3").click(function(){
    $(".page3").show();
    $(".page1,.page2,.page4,.page5,.page6,.page7,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con4").click(function(){
    $(".page4").show();
    $(".page1,.page2,.page3.page5,.page6,.page7,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con5").click(function(){
    $(".page5").show();
    $(".page1,.page2,.page3.page4,.page6,.page7,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con6").click(function(){
    $(".page6").show();
    $(".page1,.page2,.page3.page4,.page5,.page7,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con7").click(function(){
    $(".page7").show();
    $(".page1,.page2,.page3.page4,.page5,.page6,.page8,.page9,.page10,.page11,.page12").hide();
});
$(".con8").click(function(){
    $(".page8").show();
    $(".page1,.page2,.page3.page4,.page5,.page6,.page7,.page9,.page10,.page11,.page12").hide();
});
$(".con9").click(function(){
    $(".page9").show();
    $(".page1,.page2,.page3.page4,.page5,.page6,.page7,.page8,.page10,.page11,.page12").hide();
});
$(".con10").click(function(){
    $(".page10").show();
    $(".page1,.page2,.page3.page4,.page5,.page6,.page7,.page8,.page9,.page11,.page12").hide();
});
$(".con11").click(function(){
    $(".page11").show();
    $(".page1,.page2,.page3.page4,.page5,.page6,.page7,.page8,.page9,.page10,.page12").hide();
});
$(".con12").click(function(){
    $(".page12").show();
    $(".page1,.page2,.page3.page4,.page5,.page6,.page7,.page8,.page9,.page10,.page11").hide();
});
$(".close").click(function(){
    $(".page").hide();
});

  AOS.init();
