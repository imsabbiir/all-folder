const menuBarIcon = document.getElementById('menuBarIcon');
const menu = document.getElementById('menu');
const navLinks = document.querySelectorAll('ul li a');
const sections = document.querySelectorAll('section');
const taps = document.querySelectorAll('.tab-btn');
const navAndTab = document.getElementById('navandtab');
const body = document.querySelector('body');
const darkLightBtn = document.getElementById('dark-light-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const filterItems = document.querySelectorAll('.filter');
menuBarIcon.addEventListener('click', () => {
    menuBarIcon.classList.toggle('fa-xmark');
    menu.style.right = (menu.style.right != "0%") ? "0%" : "-110%";
});

window.onscroll = () => {
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 100;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('menu-active');
                document.querySelector(`ul li a[href*='${id}']`).classList.add('menu-active');
            });
        }
    });
    menuBarIcon.classList.remove('fa-xmark');
    menu.style.right = "-110%";
};

taps.forEach(tap => {
    tap.addEventListener('click', () => {
        taps.forEach(t => t.classList.remove('tab-active', 'md:tab-active-arrow'));
        tap.classList.add('tab-active', 'md:tab-active-arrow');
        const c = tap.innerHTML;
        navAndTab.style.top = (c === "Skills") ? "0px" : (c === "Experience") ? "-384px" : "-768px";
    });
});

darkLightBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    darkLightBtn.classList.toggle('fa-sun');
    darkLightBtn.classList.toggle('fa-moon');
});



/*=============== filter tabs ===============*/

filterBtns.forEach(filterBtn => {
    filterBtn.addEventListener("click", () => {
        filterBtns.forEach(btn => {
            btn.classList.remove("active-filter-btn");
        });
        filterBtn.classList.add("active-filter-btn");
        const btnAttr = filterBtn.getAttribute("data-filter");
        
        filterItems.forEach(filteritem => {
            const itemAttr = filteritem.getAttribute('data-item');
            if (btnAttr === itemAttr || btnAttr === 'all') {
                filteritem.style.display = 'block';
                filteritem.animate([
                    { opacity: '0' },
                    { opacity: '1' }
                ], {
                    duration: 500,
                    fill: 'forwards'
                });
            } else {
                filteritem.animate([
                    { opacity: '1' },
                    { opacity: '0' }
                ], {
                    duration: 500,
                    fill: 'forwards',
                    easing: 'ease-out'
                }).onfinish = () => {
                    filteritem.style.display = 'none';
                };
            }
        });
    });
});


let bottomToTopBtn = document.querySelector('.bottomToTopBtn');
header.classList.remove('stickyHeader');

bottomToTopBtn.addEventListener('click', ()=>{
    window.scrollTo(0, 0);
});

window.addEventListener("scroll", () => {
    if(window.scrollY >= 100){
        header.classList.add('stickyHeader');
        bottomToTopBtn.style.display = "flex";
    }
    else{
        header.classList.remove('stickyHeader');
        bottomToTopBtn.style.display = "none";
    }
});
