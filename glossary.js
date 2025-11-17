$(document).ready(function(){
	$(".botanic").hide();
	$(".imgdiv").hide();

	$("h1, h2")
	.mouseover(function(){
		$(this).css('color','red');
	})
	.mouseout(function(){
		$(this).css('color','darkgreen');
	});
	
	$(".flower").click(function(){
		$(".botanic").hide();
		$(this).children('.botanic').show();
	});

	$(".pic").hover(function(){
		var idPic = '#' + $(this).attr('title');
		var posX = $(this).offset().left + 150;
		var posY = $(this).offset().top;
		$(idPic).css({top: posY, left: posX});
		$(idPic).show();
	},
	function(){
		var idPic = '#' + $(this).attr('title');
		$(idPic).hide();
	});
	
	$(document).on('keypress', function(e) {
		var key = String.fromCharCode(e.which);
		var lowerkey = key.toLowerCase();
		var id = "#" + lowerkey;
		$([document.documentElement]).animate({
			scrollTop: $(id).offset().top
		},800);
		
	});
});// JavaScript Document