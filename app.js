(function () {
    'use strict';

    // كل فيديو ليه مسار نسبي جوه الريبو في data-src على .portal-media،
    // والـ src مبيتحطش غير لما المستخدم يطلب يشغّل الفيديو،
    // فمفيش أي تحميل للخمسة مع بعض.

    var medias = [].slice.call(document.querySelectorAll('.portal-media'));

    function showError(media, message) {
        media.classList.add('is-ready');
        var note = media.querySelector('.portal-error');
        if (!note) {
            note = document.createElement('p');
            note.className = 'portal-error';
            media.appendChild(note);
        }
        note.textContent = message;
    }

    function activate(media) {
        var video = media.querySelector('video');
        if (!video) return null;
        if (!media.classList.contains('is-ready')) {
            var src = media.getAttribute('data-src');
            if (!src) {
                showError(media, 'مسار الفيديو غير محدد.');
                return null;
            }
            media.classList.add('is-ready');
            video.src = src;
            video.load();
            video.addEventListener('error', function () {
                showError(media, 'الفيديو مش موجود في المسار: ' + src);
            });
        }
        return video;
    }

    function play(media) {
        var video = activate(media);
        if (!video) return;
        var attempt = video.play();
        if (attempt && typeof attempt.catch === 'function') {
            attempt.catch(function () {
                // المتصفح ممكن يرفض التشغيل التلقائي؛ الكونترولز موجودة للمستخدم
            });
        }
    }

    function pause(media) {
        var video = media.querySelector('video');
        if (video && !video.paused) video.pause();
    }

    function pauseOthers(current) {
        medias.forEach(function (other) {
            if (other !== current) pause(other);
        });
    }

    // فيديو الكلية
    var heroStart = document.querySelector('.portal-hero-start');
    if (heroStart) {
        heroStart.addEventListener('click', function () {
            var media = heroStart.closest('.portal-media');
            if (!media) return;
            pauseOthers(media);
            play(media);
        });
    }

    // كروت الأقسام
    var cards = [].slice.call(document.querySelectorAll('.portal-card'));

    function closeCard(card) {
        card.classList.remove('is-open');
        var button = card.querySelector('.portal-card-button');
        if (button) button.setAttribute('aria-expanded', 'false');
        var icon = card.querySelector('.portal-icon');
        if (icon) icon.textContent = '▶';
        var panel = card.querySelector('.portal-panel');
        if (panel) panel.hidden = true;
        var media = card.querySelector('.portal-media');
        if (media) pause(media);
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
            var panel = card.querySelector('.portal-panel');
            if (panel) panel.hidden = false;
            var media = card.querySelector('.portal-media');
            if (media) {
                pauseOthers(media);
                play(media);
            }
        });
    });
}());
