// Demo video modal: the button stays hidden until the video file exists.
const playBtn = document.querySelector('.play');
const modal = document.querySelector('.video-modal');
if (playBtn && modal) {
  const video = modal.querySelector('video');
  fetch(playBtn.dataset.video, { method: 'HEAD' })
    .then((r) => { if (r.ok) playBtn.hidden = false; })
    .catch(() => {});
  playBtn.addEventListener('click', () => {
    if (!video.src) video.src = playBtn.dataset.video;
    modal.showModal();
    video.play().catch(() => {});
  });
  const close = () => { video.pause(); modal.close(); };
  modal.querySelector('.close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.addEventListener('close', () => video.pause());
}
