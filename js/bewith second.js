// JavaScript Document

$(document).ready(function(){
//load
	$("nav").load("nav.html");
	$("footer").load("footer.html");

//menu
	$(".menu").click(function(){ 
		$("nav").slideToggle();
	});

//menu rwd
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});

//click event
	$(".list").click(function(){
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
    getcon('js/list.json', $(this).data("file"));
		var _index = $(this).index();//取得點擊的索引值
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600); 
	});

//JSON
function getcon(filename, type) {
	
	$.getJSON(filename, function(data){//讀取JSON檔案
		
		$(".content").empty();
		
		$.each(data, function(index, en){	//逐筆取出JSON資料
		
      var html = '<!--card-->';
      html +='<div class="card">';
      html +='<a href="#">';
      html +='<div class="imgbox">';
      html +='<img src="'+en.image+'">';
      html +='</div>';
      html +='<h3>'+en.title+'</h3>';//標題
      html +='<span>'+en.material+'</span><br>';
      html +='<span>'+en.size+'</span><br>';
      html +='<span>'+en.year+'</span><br>';
      html +='</a>';
      html +='</div>' //最後不用分號

      if(en.type == type){//判斷type是否相符
		    $(".content").append(html);//將資料放入content
		  }
		
		});
	});
	return false;
}

//first but
$(".list").eq(0).addClass("ch_bg");
$(".list").eq(0).click();

//swiper
	var swiper = new Swiper('.mySwiper', {
        speed:3000,
		spaceBetween: 0,
        centeredSlides: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });

});
