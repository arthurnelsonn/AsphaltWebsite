
const prevButton = document.querySelector('.carousel-button.prev');
const nextButton = document.querySelector('.carousel-button.next');
const carouselContainer = document.querySelector('.carousel-container');

let currentIndex = 0;

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : carouselContainer.children.length - 1;
    updateCarousel();
});

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex < carouselContainer.children.length - 1) ? currentIndex + 1 : 0;
    updateCarousel();
});

function updateCarousel() {
    carouselContainer.style.transform = `translateX(${-currentIndex * 100}%)`;
}

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 0) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});





const hamburgerMenu = document.querySelector('.hamburger-menu');
        const navUl = document.querySelector('nav ul');

        hamburgerMenu.addEventListener('click', () => {
            navUl.classList.toggle('open');
        });

        window.onscroll = function() {
            const header = document.querySelector('header');
            if (window.pageYOffset > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }








function autoNext() {
    nextButton.click();
}
setInterval(autoNext, 2000);


function validateForm() {

    let fullName = document.forms["myForm"]["fname"].value;
    let email = document.forms["myForm"]["email"].value;
    let dob = document.forms["myForm"]["dob"].value;
    let gender = document.forms["myForm"]["gender"].value;
    let terms = document.forms["myForm"]["terms"].checked;


    document.getElementById('fnameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('dobError').textContent = '';
    document.getElementById('genderError').textContent = '';
    document.getElementById('termsError').textContent = '';
    document.getElementById('result').textContent = '';

    let isValid = true;


    if (fullName === '' || fullName.length < 3) {
        document.getElementById('fnameError').textContent = 'Min 3 character';
        isValid = false;
    }


    if (email === '' || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        document.getElementById('emailError').textContent = 'with @';
        isValid = false;
    }


    if (dob === '') {
        document.getElementById('dobError').textContent = 'input Date';
        isValid = false;
    }


    if (gender === '') {
        document.getElementById('genderError').textContent = 'Select Gender';
        isValid = false;
    }


    if (!terms) {
        document.getElementById('termsError').textContent = 'Check';
        isValid = false;
    }

    
    if (isValid) {
        document.getElementById('result').textContent = 'Form Submited succesfully!';
        alert ("Succesfully submited Form")
        return true; 
    } else {
        return false; 
    }
}

