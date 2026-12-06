// 見本のページ（demo/video.html）：動画サイトと同じ流れで、再生前の広告を出すかを決める。
// 動画サイトのプレーヤーは、ページを読み終えてから準備をして、そのときにプレーヤーの情報を読む。
// 情報に広告が残っていれば、再生前の広告を流す
window.addEventListener('load', function () {
  setTimeout(function () {
    var player = document.getElementById('movie_player');
    var info = window.ytInitialPlayerResponse || {};
    if (info.adPlacements && info.adPlacements.length) {
      player.classList.add('ad-showing');
    }
    player.classList.remove('demo-vp-wait');
  }, 600);
});
