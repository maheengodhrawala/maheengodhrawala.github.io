(function () {
  "use strict";

  function initAudio() {
    var audio = document.getElementById("weiAudio");
    var audioBtn = document.getElementById("weiAudioBtn");
    var iconPause = document.getElementById("weiIconPause");
    var iconPlay = document.getElementById("weiIconPlay");

    if (!audio || !audioBtn) {
      return;
    }

    function updateControl(isPlaying) {
      if (iconPlay) iconPlay.style.display = isPlaying ? "none" : "block";
      if (iconPause) iconPause.style.display = isPlaying ? "block" : "none";
      audioBtn.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
      audioBtn.setAttribute("aria-pressed", String(isPlaying));
    }

    audioBtn.addEventListener("click", function () {
      if (audio.paused) {
        var playback = audio.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch(function (error) {
            updateControl(false);
            console.error("Could not play background music.", error);
          });
        }
        updateControl(true);
      } else {
        audio.pause();
        updateControl(false);
      }
    });

    audio.addEventListener("play", function () {
      updateControl(true);
    });
    audio.addEventListener("pause", function () {
      updateControl(false);
    });
    updateControl(false);
  }

  window.WeddingAudio = { init: initAudio };
})();
