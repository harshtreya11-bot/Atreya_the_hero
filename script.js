console.log("Script is running!");
var scrolling = false;
$(window).on('scroll', function () {
    if (!scrolling) {
        scrolling = true;
        (!window.requestAnimationFrame)
            ? setTimeout(autoHideHeader, 250)
            : requestAnimationFrame(autoHideHeader);
    }
});

var previousTop = 0;
var currentTop = 0;
var scrollDelta = 10;
var scrollOffset = 150;

function autoHideHeader() {
    var currentTop = $(window).scrollTop();

    //check if user is scrolling up
    if (previousTop - currentTop > scrollDelta) {
        //if scrolling up...
        $('.cd-auto-hide-header').removeClass('is-hidden');
    } else if (currentTop - previousTop > scrollDelta && currentTop > scrollOffset) {
        //if scrolling down...
        $('.cd-auto-hide-header').addClass('is-hidden');
    }

    previousTop = currentTop;
    scrolling = false;
}

const searchForm = document.querySelector('.search-form');
const navbar = document.querySelector('.navbar');
const watchLater = document.querySelector('.watch-later-container');
const menuBtn = document.querySelector('#menu-btn');
const searchBtn = document.querySelector('#search-btn');
const watchLaterBtn = document.querySelector('#watch-later-btn');

if (menuBtn && navbar) {
    menuBtn.onclick = () => {
        navbar.classList.toggle('active');
        if (searchForm) searchForm.classList.remove('active');
        if (watchLater) watchLater.classList.remove('active');
    }
}

if (searchBtn && searchForm) {
    searchBtn.onclick = () => {
        searchForm.classList.toggle('active');
        if (navbar) navbar.classList.remove('active');
        if (watchLater) watchLater.classList.remove('active');
    }
}

if (watchLaterBtn && watchLater) {
    watchLaterBtn.onclick = () => {
        watchLater.classList.toggle('active');
        if (navbar) navbar.classList.remove('active');
        if (searchForm) searchForm.classList.remove('active');
    }
}

window.onscroll = () => {
    if (searchForm) searchForm.classList.remove('active');
    if (navbar) navbar.classList.remove('active');
    if (watchLater) watchLater.classList.remove('active');
}