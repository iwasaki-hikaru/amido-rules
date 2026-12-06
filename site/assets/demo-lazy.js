// 見本のページ（demo/fullpage.html）の写真を、画面に入ってから読み込む（多くのサイトと同じ「あとで読み込む」作り）。
// data-src の写真は、画面に入ったときに src を入れる。
(() => {
  const images = document.querySelectorAll('img.demo-lazy[data-src]');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target;
      if (!image.getAttribute('src')) image.src = image.dataset.src;
      observer.unobserve(image);
    }
  });
  images.forEach((image) => observer.observe(image));
})();
