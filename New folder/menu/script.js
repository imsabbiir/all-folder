let icon = document.getElementById('icon');
let menu = document.getElementById('menu');
let header = document.getElementById('header');
let navLinks = document.querySelectorAll("ul li a");
let sections = document.querySelectorAll("section");
let filterBtns = document.querySelectorAll('button');
let dataItems = document.querySelectorAll('.image-gellary img');
icon.addEventListener('click', ()=>{
    if(menu.style.right != '0%'){
        menu.style.right = '0%';
        icon.classList.add('fa-xmark');
    }else{
        menu.style.right = '-110%';
        icon.classList.remove('fa-xmark');
    }
})
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if (top >= offset && top< offset + height){
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('ul li a[href*=' + id + ']').classList.add('active'); 
            })
        }
    })
    icon.classList.remove("fa-xmark");
    menu.style.right = "-110%";
}
window.addEventListener('scroll', ()=>{
    if(this.scrollY > 100){
        header.classList.add('sticky');
    }else{
        header.classList.remove('sticky');
    }
})


filterBtns.forEach(btn => {
    btn.addEventListener('click', ()=>{
        let dataFilter = btn.getAttribute('data-filter');
        filterBtns.forEach(filterBtn =>{
            filterBtn.classList.remove('filter-btn-active');
        });
        btn.classList.add('filter-btn-active');
        dataItems.forEach(item =>{
            let itemFilter = item.getAttribute('data-item');
            console.log(itemFilter);
            item.classList.add('hide');
            if(itemFilter === dataFilter || dataFilter === 'all'){
                item.classList.remove('hide');
            }
        });
    });
});