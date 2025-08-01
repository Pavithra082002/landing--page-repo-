document.addEventListener('DOMContentLoaded', () =>
 {


    const openModalBtn = document.getElementById('openModalBtn');
    const callbackModal = document.getElementById('callbackModal');
    const closeModalBtn = callbackModal.querySelector('.close-btn');

    function openModal() {
        callbackModal.classList.add('active');
    }

    function closeModal() 
    {
        callbackModal.classList.remove('active');
    }
    openModalBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    callbackModal.addEventListener('click', (event) => {
        if (event.target === callbackModal) {
            closeModal();
        }
    });

});




document.addEventListener('DOMContentLoaded', function () {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');

        header.addEventListener('click', () => {
            const wasActive = item.classList.contains('active');
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.plus-minus').textContent = '+';
            });
            
            if (!wasActive) {
                item.classList.add('active');
                item.querySelector('.plus-minus').textContent = '-';
            }
        });
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else
             {
            
            }
        });
    });
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});