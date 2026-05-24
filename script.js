function prosesKlik(idSekarang, idSelanjutnya, durasiTombol, isMedia, durasiMedia) {
  const tombolSekarang = document.getElementById(idSekarang);
  tombolSekarang.style.display = 'none';

  if (idSelanjutnya !== '') {
    document.getElementById(idSelanjutnya).style.display = 'block';
  }

  if (isMedia === true) {
    const kontainerMedia = document.getElementById('kontainerMedia');
    const audio = document.getElementById('myAudio');
    
    kontainerMedia.style.display = 'block';
    audio.currentTime = 0; 
    audio.play().catch(error => console.log("Audio diblokir browser"));

    setTimeout(function() {
      kontainerMedia.style.display = 'none';
      audio.pause();
    }, durasiMedia * 340);
  }

  if (idSekarang === 'btnA') {
    setTimeout(function() {
      tombolSekarang.style.display = 'block';
    }, durasiTombol * 5000);
  }
}