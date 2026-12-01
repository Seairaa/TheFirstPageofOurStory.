// PAGE TRANSITION

document.addEventListener('DOMContentLoaded', () => {

    document.body.classList.add('loaded');

    document.querySelectorAll('a[href]').forEach(link => {

        link.addEventListener('click', event => {

            const url = new URL(link.href, location.href);

            if (
                url.origin !== location.origin ||
                !url.pathname.endsWith('.html') ||
                url.pathname === location.pathname
            ) {
                return;
            }

            event.preventDefault();

            document.body.classList.remove('loaded');
            document.body.classList.add('page-leaving');

            setTimeout(() => {
                location.href = url.href;
            }, 500);

        });

    });

});


// FALLING STARS

function createShootingStar() {

    const star = document.createElement('span');

    star.className = 'shooting-star';

    star.style.setProperty(
        '--star-left',
        Math.random() * 100 + 'vw'
    );

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 3000);

}

setInterval(createShootingStar, 3500);


// OPEN ENVELOPE

function openEnvelope() {

    const envelope = document.getElementById('envelopeScene');
    const letter = document.getElementById('loveLetter');
    const button = document.querySelector('.letter-section .button');

    if (!envelope || !letter) return;

    if (envelope.classList.contains('open')) return;

    envelope.classList.add('open');

    if (button) {
        button.textContent = 'A LETTER FOR YOU ♡';
        button.disabled = true;
    }

    setTimeout(() => {

        letter.style.display = 'block';

        requestAnimationFrame(() => {

            letter.classList.add('show');

            letter.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

        });

    }, 850);

}
