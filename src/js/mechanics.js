import Swiper from 'swiper';
import 'swiper/css/bundle';

const mechanicsLeftArrow = document.getElementById('mechanicsLeftArrow');
const mechanicsRightArrow = document.getElementById('mechanicsRightArrow');

let mechanicsSwiper;

mechanicsSwiper = new Swiper('.mechanics-swiper-container', {
  direction: 'horizontal',
  loop: false,
  centeredSlides: true,
  slidesPerView: 1,
  slidesPerGroup: 1,
  initialSlide: 0,
  spaceBetween: 20,
  speed: 500,
  allowTouchMove: true,
  grabCursor: true,
  breakpoints: {
    1440: {
      slidesPerView: 'auto',
      centeredSlides: false,
    },
  },

  on: {
    init(swiper) {
      document
        .querySelector('.mechanics-swiper-container')
        .classList.add('show');
      updateMechanicsArrows(swiper);
    },
    slideChange(swiper) {
      updateMechanicsArrows(swiper);
    },
    reachEnd(swiper) {
      mechanicsRightArrow.disabled = true;
    },
    fromEdge(swiper) {
      mechanicsRightArrow.disabled = false;
    },
  },
});

updateMechanicsArrows(mechanicsSwiper);

function updateMechanicsArrows(swiper) {
  mechanicsLeftArrow.disabled = swiper.isBeginning;
  mechanicsRightArrow.disabled = swiper.isEnd;
}

mechanicsLeftArrow.addEventListener('click', () => {
  mechanicsSwiper.slidePrev();
});

mechanicsRightArrow.addEventListener('click', () => {
  mechanicsSwiper.slideNext();
});
