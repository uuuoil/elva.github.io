const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

/* SMOOTH APPEAR */

const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 120){

            section.classList.add('show');

        }

    });

});