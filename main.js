// Theme selector

const html = document.querySelector("html");
const themeSelector = document.getElementById("theme-select__dropdown");

themeSelector.addEventListener("change", (event) => {
  html.classList = "";
  html.classList.add(event.target.value);
});

// Sidebar positioning

let scrolled = false;
let scrolled2 = false;

const switchBreakpoint = document.getElementById("switch-breakpoint");
const switchBreakpoint2 = document.getElementById("switch-breakpoint-2");

const bgBar = document.querySelector(".bg-bar");
const aside = document.querySelector("aside");

const hideLeftBar = () => {
  scrolled = true;

  console.log("left-bar-hide");

  bgBar.classList.add("slide-after-left");

  aside.classList.remove("pos-left");
  aside.classList.add("slide-left");
};

const showLeftBar = () => {
  scrolled = false;

  console.log("left-bar-show");

  setTimeout(function () {
    aside.classList.remove("slide-left");
    aside.classList.remove("slide-right");
    aside.classList.add("pos-left");

    bgBar.classList.remove("slide-after-left");
    bgBar.classList.remove("slide-after-right");
    bgBar.classList.remove("pos-right");
  }, 500);
};

const showRightBar = () => {
  scrolled2 = true;

  console.log("right-bar-show");

  aside.classList.remove("slide-left");
  aside.classList.add("slide-right");

  bgBar.classList.remove("slide-after-left");
  bgBar.classList.add("slide-after-right");

  setTimeout(function () {
    bgBar.classList.remove("slide-after-right");
    bgBar.classList.add("pos-right");

    aside.classList.remove("slide-right");
    aside.classList.add("pos-right");
  }, 1);
};

const hideRightBar = () => {
  scrolled2 = false;

  console.log("right-bar-hide");

  aside.classList.remove("pos-right");
  aside.classList.add("slide-right");

  bgBar.classList.add("slide-after-right");
  setTimeout(function () {
    aside.classList.remove("slide-right");
    bgBar.classList.remove("slide-after-right");

    aside.classList.add("slide-left");
    bgBar.classList.add("slide-after-left");
  }, 500);
};

function checkScrollPosition() {
  const breakOneTop = switchBreakpoint.getBoundingClientRect().top;
  const breakTwoTop = switchBreakpoint2.getBoundingClientRect().top;

  if (breakOneTop <= 500 && !scrolled) {
    hideLeftBar();
  } else if (breakOneTop > 500 && scrolled) {
    showLeftBar();
  }

  if (breakTwoTop <= 50 && !scrolled2) {
    showRightBar();
  } else if (breakTwoTop > 50 && scrolled2) {
    hideRightBar();
  }
}

window.addEventListener("scroll", checkScrollPosition);

// Floating bg boxes

function waterfallBoxes() {
  const switchBreakpoint = document.getElementById("switch-breakpoint");
  const switchBreakpoint2 = document.getElementById("switch-breakpoint");
  const scrollTop = window.scrollY;
  const slowerFactor = 0.075;

  const topBoxes = document.querySelectorAll(".bg-box-top");
  const bottomBoxes = document.querySelectorAll(".bg-box-bottom");

  if (switchBreakpoint && scrollTop < switchBreakpoint.offsetTop) {
    topBoxes.forEach((box, index) => {
      const newMarginTop = -scrollTop * (index + 1) * slowerFactor + "px";
      box.style.marginTop = newMarginTop;
    });
  } else if (scrollTop > switchBreakpoint2.offsetTop) {
    const scrollOffset = window.scrollY - switchBreakpoint2.offsetTop;

    bottomBoxes.forEach((box, index) => {
      const newBottom = scrollOffset * (index + 1) * slowerFactor + "px";
      box.style.bottom = newBottom;
    });
  }
}

window.addEventListener("scroll", waterfallBoxes);
