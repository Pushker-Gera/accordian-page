const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
    header.addEventListener("click", () => {
        const openItem = document.querySelector(".accordion-header.active");

        if (openItem && openItem !== header) {
            openItem.classList.remove("active");
            openItem.nextElementSibling.style.maxHeight = null;
            
            const prevArrow = openItem.querySelector(".right-side svg");
            prevArrow.style.transform = "rotate(0deg)";
        }

        header.classList.toggle("active");
        const body = header.nextElementSibling;
        const arrow = header.querySelector(".right-side svg");

        if (header.classList.contains("active")) {
            body.style.maxHeight = body.scrollHeight + "px";
            arrow.style.transition = "transform 0.3s ease";
            arrow.style.transform = "rotate(180deg)";
        } else {
            body.style.maxHeight = null;
            arrow.style.transition = "transform 0.3s ease";
            arrow.style.transform = "rotate(0deg)";
        }
    });
});

