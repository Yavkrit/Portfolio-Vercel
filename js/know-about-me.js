// Know About Me — custom play/pause for the embedded intro video
(function() {
  const video = document.getElementById('kam-video');
  const btn   = document.getElementById('kam-play-btn');
  if (!video || !btn) return;

  function toggle() {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }

  btn.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  video.addEventListener('play',  () => btn.classList.add('is-playing'));
  video.addEventListener('pause', () => btn.classList.remove('is-playing'));
})();
