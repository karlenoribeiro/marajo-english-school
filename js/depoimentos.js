// vars
'use strict';
var testim = document.getElementById("testim"),
    testimDots = Array.prototype.slice.call(document.getElementById("testim-dots").children),
    testimContent = Array.prototype.slice.call(document.getElementById("testim-content").children),
    testimLeftArrow = document.getElementById("left-arrow"),
    testimRightArrow = document.getElementById("right-arrow"),
    testimSpeed = 4500,
    currentSlide = 0,
    currentActive = 0,
    testimTimer,
    touchStartPos,
    touchEndPos,
    touchPosDiff,
    ignoreTouch = 30;

/* === Altura mínima com folga bem pequena (para dots colados) === */
function computeAndSetMinHeight(){
  var cont = document.getElementById('testim-content');
  if(!cont) return;

  var maxH = 0;
  testimContent.forEach(function(slide){
    var prev = {
      position: slide.style.position,
      opacity: slide.style.opacity,
      visibility: slide.style.visibility
    };
    slide.style.position = 'static';
    slide.style.opacity = '1';
    slide.style.visibility = 'hidden';

    var h = slide.offsetHeight;
    if(h > maxH) maxH = h;

    slide.style.position = prev.position || '';
    slide.style.opacity  = prev.opacity  || '';
    slide.style.visibility = prev.visibility || '';
  });

  // Folga mínima (desktop 6px, mobile 4px) – como no bloco preto
  var isMobile = window.matchMedia('(max-width: 480px)').matches;
  var extra = isMobile ? 4 : 6;
  cont.style.minHeight = (maxH + extra) + 'px';
}
/* ================================================================= */

window.onload = function() {
  function playSlide(slide) {
    for (var k = 0; k < testimDots.length; k++) {
      testimContent[k].classList.remove("active");
      testimContent[k].classList.remove("inactive");
      testimDots[k].classList.remove("active");
    }

    if (slide < 0) slide = currentSlide = testimContent.length - 1;
    if (slide > testimContent.length - 1) slide = currentSlide = 0;

    if (currentActive !== currentSlide) {
      testimContent[currentActive].classList.add("inactive");
    }
    testimContent[slide].classList.add("active");
    testimDots[slide].classList.add("active");

    currentActive = currentSlide;

    clearTimeout(testimTimer);
    testimTimer = setTimeout(function() {
      playSlide(currentSlide += 1);
    }, testimSpeed);

    computeAndSetMinHeight(); // recalcula a cada troca
  }

  testimLeftArrow.addEventListener("click", function() {
    playSlide(currentSlide -= 1);
  });
  testimRightArrow.addEventListener("click", function() {
    playSlide(currentSlide += 1);
  });
  for (var l = 0; l < testimDots.length; l++) {
    testimDots[l].addEventListener("click", function() {
      playSlide(currentSlide = testimDots.indexOf(this));
    });
  }

  playSlide(currentSlide);

  document.addEventListener("keyup", function(e) {
    switch (e.keyCode) {
      case 37: testimLeftArrow.click(); break;
      case 39: testimRightArrow.click(); break;
      default: break;
    }
  });

  testim.addEventListener("touchstart", function(e) {
    touchStartPos = e.changedTouches[0].clientX;
  });
  testim.addEventListener("touchend", function(e) {
    touchEndPos = e.changedTouches[0].clientX;
    touchPosDiff = touchStartPos - touchEndPos;

    if (touchPosDiff > 0 + ignoreTouch) {
      testimLeftArrow.click();
    } else if (touchPosDiff < 0 - ignoreTouch) {
      testimRightArrow.click();
    } else {
      return;
    }
  });

  window.addEventListener('resize', computeAndSetMinHeight);
  computeAndSetMinHeight();
};
