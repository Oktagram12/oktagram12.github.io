// Dil: önce kayıtlı seçim, yoksa tarayıcının dili. Seçim bütün sayfalarda geçerli.
// Sayfanın dilleri <html data-baslik-xx> ile belli olur; seçilen dil o sayfada yoksa İngilizce gösterilir, seçim silinmez.
(function () {
    var K = document.documentElement, HEPSI = ['tr', 'en', 'de', 'es'];
    var d; try { d = localStorage.getItem('dil'); } catch (e) { }
    if (HEPSI.indexOf(d) < 0) { d = (navigator.language || 'tr').slice(0, 2).toLowerCase(); if (HEPSI.indexOf(d) < 0) d = 'en'; }
    function uygula(k) {
        if (!K.hasAttribute('data-baslik-' + k)) k = 'en';
        K.lang = k;
        var b = K.getAttribute('data-baslik-' + k); if (b) document.title = b;
        document.querySelectorAll('.dil button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.dil === k)); });
        document.querySelectorAll('img[data-dilli]').forEach(function (x) { x.src = x.dataset.dilli.replace('*', k); });
        document.querySelectorAll('img[data-alt-en]').forEach(function (x) { x.alt = x.getAttribute('data-alt-' + k) || x.alt; });
        document.querySelectorAll('a[data-dilli-ek]').forEach(function (x) { x.hash = k; });
    }
    uygula(d);
    document.addEventListener('DOMContentLoaded', function () {
        uygula(d);
        document.querySelectorAll('.dil button').forEach(function (x) { x.onclick = function () { d = x.dataset.dil; try { localStorage.setItem('dil', d); } catch (e) { } uygula(d); }; });
    });
})();
