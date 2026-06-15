
 

setTimeout(function() {
    document.getElementById('loadingSection').classList.add('hide');
    document.getElementById('passwordSection').classList.remove('hide');
    document.getElementById('mainContainer').classList.add('mirror_effect');
}, 6000); 

function showSpeedUpText() {
    const passField = document.getElementById('passField');
    const speedUpSection = document.getElementById('speedUpSection');
    
    if (passField.value.length > 0) {
        speedUpSection.classList.remove('hide_text');
    } else {
        speedUpSection.classList.add('hide_text');
    }
}

function checkPassword(event) {
    event.preventDefault();
    const password = document.getElementById('passField').value;
    
    if(password === "1234") {
        
        window.location.href = "gallery.html"; 
        
    } else {
        alert("كلمة المرور خاطئة، حاول مرة أخرى!");
    }
}


// !!!!!!!!!!!!!!!!!!!!!!!!!!!


//! 2007/7/12
function updateCounter() {
    const startDate = new Date("2025-11-08T00:00:00");

    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += previousMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);

// !!!!!!!!!!!!!!!

function flipCard(card) {
    if (!card.classList.contains('flipped')) {
        card.classList.add('flipped');
        
        setTimeout(() => {
            card.classList.add('pulse-effect');
        }, 300);
    } else {
        card.classList.remove('flipped');
        card.classList.remove('pulse-effect');
    }
}

// !!!!!!!!!!!!!!!!!!!!!!!!!!111



const music = document.getElementById('bg-music');
const musicBtn = document.querySelector('.music-toggle-btn');
const musicIcon = document.getElementById('music-icon');

window.addEventListener('DOMContentLoaded', () => {
    music.muted = true; 
    music.play().then(() => {
        musicBtn.classList.add('music-playing');
        if(musicIcon) musicIcon.className = "fa-solid fa-compact-disc";
    }).catch(err => console.log("جاري انتظار تفاعل المستخدم..."));
});

function activateAudio() {
    if (music.muted) {
        music.muted = false; 
    }
    if (music.paused && !musicBtn.classList.contains('manually-paused')) {
        playMusic();
    }
}

document.addEventListener('click', activateAudio, { once: true });
document.addEventListener('touchstart', activateAudio, { once: true });
document.addEventListener('scroll', activateAudio, { once: true });

function playMusic() {
    music.play().then(() => {
        musicBtn.classList.add('music-playing');
        if(musicIcon) musicIcon.className = "fa-solid fa-compact-disc";
    }).catch(err => console.log("خطأ في التشغيل:", err));
}

function pauseMusic() {
    music.pause();
    musicBtn.classList.remove('music-playing');
    if(musicIcon) musicIcon.className = "fa-solid fa-music";
}

musicBtn.addEventListener('click', function(e) {
    e.stopPropagation(); 
    
    if (music.paused) {
        musicBtn.classList.remove('manually-paused');
        music.muted = false;
        playMusic();
    } else {
        musicBtn.classList.add('manually-paused');
        pauseMusic();
    }
});


// !!!!!!!!!!!!!!!!!!!!!!!!!!!!


const loveBtn = document.getElementById('loveBtn');
const letterModal = document.getElementById('letterModal');
const typedTextElement = document.getElementById('typedText');

const messageText = "  ربنا يخليكي ليا ومايحرمنيش منك ابدا يا\ روح قلبي و يارب العمر كله مع بعض\n \ Kagome ❤️";

loveBtn.addEventListener('click', () => {
  letterModal.style.display = 'flex';
  
  typedTextElement.innerHTML = '';
  
  let index = 0;
  function typeWriter() {
    if (index < messageText.length) {
      typedTextElement.innerHTML += messageText.charAt(index);
      index++;
      setTimeout(typeWriter, 100); 
    }
  }
  
  typeWriter();
});

window.addEventListener('click', (e) => {
  if (e.target === letterModal) {
    letterModal.style.display = 'none';
  }
});
