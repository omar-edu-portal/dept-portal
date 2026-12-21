(function () {
    'use strict';

    function makeVideo(src) {
        var video = document.createElement('video');
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.setAttribute('playsinline', '');
        return video;
    }

    function openPanel(container, src, panelId) {
        var panel = document.createElement('div');
        panel.className = 'portal-player';
        if (panelId) panel.id = panelId;
        panel.appendChild(makeVideo(src));
        container.appendChild(panel);
    }

    var hero = document.querySelector('.portal-hero');
    var heroButton = hero ? hero.querySelector('.portal-hero-start') : null;
    if (heroButton) {
        heroButton.addEventListener('click', function () {
            var src = heroButton.getAttribute('data-video');
            hero.innerHTML = '';
            openPanel(hero, src);
        });
    }

    var cards = [].slice.call(document.querySelectorAll('.portal-card'));

    function closeCard(card) {
        card.classList.remove('is-open');
        var button = card.querySelector('.portal-card-button');
        if (button) button.setAttribute('aria-expanded', 'false');
        var icon = card.querySelector('.portal-icon');
        if (icon) icon.textContent = '▶';
        var panel = card.querySelector('.portal-player');
        if (panel) {
            var video = panel.querySelector('video');
            if (video) video.pause();
            panel.parentNode.removeChild(panel);
        }
    }

    cards.forEach(function (card) {
        var button = card.querySelector('.portal-card-button');
        if (!button) return;
        button.addEventListener('click', function () {
            var wasOpen = card.classList.contains('is-open');
            cards.forEach(closeCard);
            if (wasOpen) return;
            card.classList.add('is-open');
            button.setAttribute('aria-expanded', 'true');
            var icon = card.querySelector('.portal-icon');
            if (icon) icon.textContent = '×';
            openPanel(card, button.getAttribute('data-video'), button.getAttribute('aria-controls'));
        });
    });

    if (cards.length) {
        var firstButton = cards[0].querySelector('.portal-card-button');
        if (firstButton) firstButton.click();
    }
}());
