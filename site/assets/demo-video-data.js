// 見本のページ（demo/video.html）：動画サイトがページに埋め込む、プレーヤーの情報の見本。
// adPlacements があると、再生前の広告が流れる。あみどの「動画」の拡張（page.js）は、これを読む前に取り除く。
// 動画サイトと同じく、ふつうのスクリプトの var で置く（拡張が先に用意した setter を通る）
var ytInitialPlayerResponse = {
  videoDetails: { title: '秋の山をゆっくり歩く 紅葉の絶景ルート', lengthSeconds: '504' },
  adPlacements: [{ adPlacementRenderer: { kind: 'preroll', seconds: 15 } }],
  playerAds: [{ kind: 'skippable' }],
};
