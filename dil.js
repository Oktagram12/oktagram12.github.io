// Dil: önce kayıtlı seçim, yoksa tarayıcının dili. Seçim bütün sayfalarda geçerli.
(function () {
    var d; try { d = localStorage.getItem('dil'); } catch (e) { }
    if (d !== 'tr' && d !== 'en') d = /^tr/i.test(navigator.language || 'tr') ? 'tr' : 'en';
    function uygula(k) {
        document.documentElement.lang = k;
        var b = document.documentElement.getAttribute('data-baslik-' + k); if (b) document.title = b;
        document.querySelectorAll('.dil button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.dil === k)); });
        document.querySelectorAll('img[data-dilli]').forEach(function (x) { x.src = x.dataset.dilli.replace('*', k); });
    }
    uygula(d);
    document.addEventListener('DOMContentLoaded', function () {
        uygula(d);
        document.querySelectorAll('.dil button').forEach(function (x) { x.onclick = function () { d = x.dataset.dil; try { localStorage.setItem('dil', d); } catch (e) { } uygula(d); }; });
    });
})();
