// ============= INTRO PAGE ANIMATIONS =============

// Create rose petals
function createPetals() {
  const container = document.getElementById("petals-container");
  const petalCount = 30;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = Math.random() * 10 + 10 + "s";
    petal.style.animationDelay = Math.random() * 5 + "s";
    petal.style.width = Math.random() * 15 + 10 + "px";
    petal.style.height = petal.style.width;
    container.appendChild(petal);
  }
}

// Enter main site
function enterSite() {
  const introPage = document.getElementById("intro-page");
  const mainContent = document.getElementById("main-content");

  introPage.classList.add("hidden");

  setTimeout(() => {
    mainContent.classList.add("visible");
  }, 500);
}

// ============= MAIN CONTENT FUNCTIONS =============

// Flip love note
function flipNote(element) {
  element.classList.toggle("flipped");
}

// Scroll to letter section
function scrollToLetter() {
  document.getElementById("love-letter").scrollIntoView({
    behavior: "smooth",
  });
}

// Voice message control
let isVoicePlaying = false;
const voiceAudio = document.getElementById("voiceAudio");
const voiceBtn = document.getElementById("voiceBtn");
const voiceInstructions = document.getElementById("voiceInstructions");

function toggleVoice() {
  if (!voiceAudio.src || voiceAudio.src === window.location.href) {
    alert(
      'To add your voice message:\n\n1. Record a voice message (you can use your phone\'s voice recorder)\n2. Save it as an MP3 file\n3. Add it to the same folder as this HTML file\n4. Edit the HTML and add: <source src="your-voice-message.mp3" type="audio/mpeg"> inside the <audio id="voiceAudio"> tag\n\nYou can also add it from a URL if you upload it to a file hosting service!',
    );
    return;
  }

  if (isVoicePlaying) {
    voiceAudio.pause();
    voiceAudio.currentTime = 0;
    voiceBtn.textContent = "▶️";
    voiceBtn.classList.remove("playing");
  } else {
    voiceAudio.play();
    voiceBtn.textContent = "⏸";
    voiceBtn.classList.add("playing");
    voiceInstructions.textContent = "Listening...";
  }
  isVoicePlaying = !isVoicePlaying;
}

// Reset voice button when audio ends
voiceAudio.addEventListener("ended", function () {
  voiceBtn.textContent = "▶️";
  voiceBtn.classList.remove("playing");
  isVoicePlaying = false;
  voiceInstructions.textContent = "Click to play again";
});

// Check if voice file is loaded
voiceAudio.addEventListener("loadedmetadata", function () {
  voiceInstructions.textContent = "Click the button to hear my message ❤️";
});

// Background music control
let isMusicPlaying = false;
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function toggleMusic() {
  if (isMusicPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove("playing");
    musicBtn.textContent = "🎵";
  } else {
    bgMusic.play().catch(function (error) {
      alert(
        'Could not play music. Make sure the file "lover.mp3" is in the same folder as this HTML file.',
      );
    });
    musicBtn.classList.add("playing");
    musicBtn.textContent = "🎶";
  }
  isMusicPlaying = !isMusicPlaying;
}

// Initialize
createPetals();
