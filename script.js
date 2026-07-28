const header = document.querySelector(".top-bar");

window.onscroll = () => {

    const scrollPos = window.pageYOffset;

    if (scrollPos >= 100) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }

};
