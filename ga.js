// Google Analytics 4
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-6Q7TSHY6KD');

// 전화·카카오톡 클릭 기록
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var href = a.getAttribute('href');
  if (href.indexOf('tel:') === 0) gtag('event', 'phone_click');
  else if (href.indexOf('pf.kakao.com') !== -1) gtag('event', 'kakao_click');
});
