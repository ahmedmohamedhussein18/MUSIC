let now_playing = document.querySelector('.now-playing');
let track_art = document.querySelector('.track-art');
let track_name = document.querySelector('.track-name');
let track_artist = document.querySelector('.track-artist');

let playpause_btn = document.querySelector('.playpause-track');
let next_btn = document.querySelector('.next-track');
let prev_btn = document.querySelector('.prev-track');

let seek_slider = document.querySelector('.seek_slider');
let volume_slider = document.querySelector('.volume_slider');
let curr_time = document.querySelector('.current-time');
let total_duration = document.querySelector('.total-duration');
let wave = document.getElementById('wave');
let randomIcon = document.querySelector('.fa-random');
let curr_track = document.createElement('audio');

let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTimer;

const music_list = [
    {
        img : 'hq720.jpg',
        name : 'WORLD CUP 2026',
        artist : 'Shakira',
        music : 'Shakira_Ft_Burna_Boy_-_Dai_Dai_(Primloaded.com).mp3'
    },
    {
        img : 'ux.jpeg',
        name : 'Dreamers',
        artist : 'Jung Kook',
        music : 'Jungkook-Dreamers-FIFA-World-Cup-2022.mp3'
    },
    {
        img : 'key.jpg',
        name : 'Egypt World Cup Song',
        artist : 'My Liberation Music',
        music : 'أغنية منتخب مصر الجديدة كاس العالم 2026 (128).mp3'
    },
    {
        img : 'op.jpg',
        name : 'Arhbo',
        artist : 'QATAR 2022',
        music : 'Arhbo – the Ooredoo song for FIFA World Cup Qatar 2022™ in Arabic (128).mp3'
    }
];

loadTrack(track_index);

function loadTrack(track_index){
    clearInterval(updateTimer);
    reset();

    curr_track.src = music_list[track_index].music;
    curr_track.load();

    track_art.style.backgroundImage = "url(" + music_list[track_index].img + ")";
    track_name.textContent = music_list[track_index].name;
    track_artist.textContent = music_list[track_index].artist;
    now_playing.textContent = "Playing music " + (track_index + 1) + " of " + music_list.length;

    updateTimer = setInterval(setUpdate, 1000);

    curr_track.addEventListener('ended', nextTrack);
    random_bg_color();
}

function random_bg_color(){
    const glowPairs = [
        ['#0b0e14', '#141c2b'],
        ['#0c1018', '#1a1330'],
        ['#0b0e14', '#0f2626'],
        ['#0d0b16', '#2a1420'],
        ['#0b0e14', '#122a2a']
    ];
    let pick = glowPairs[Math.floor(Math.random() * glowPairs.length)];
    document.body.style.background =
        'radial-gradient(circle at 20% 15%, ' + pick[1] + ' 0%, ' + pick[0] + ' 60%)';
}

function reset(){
    curr_time.textContent = "00:00";
    total_duration.textContent = "00:00";
    seek_slider.value = 0;
}
function randomTrack(){
    isRandom ? pauseRandom() : playRandom();
}
function playRandom(){
    isRandom = true;
    randomIcon.classList.add('randomActive');
}
function pauseRandom(){
    isRandom = false;
    randomIcon.classList.remove('randomActive');
}
function repeatTrack(){
    let current_index = track_index;
    loadTrack(current_index);
    playTrack();
}
function playpauseTrack(){
    isPlaying ? pauseTrack() : playTrack();
}
function playTrack(){
    curr_track.play();
    isPlaying = true;
    track_art.classList.add('rotate');
    wave.classList.add('loader');
    playpause_btn.innerHTML = '<i class="fa fa-pause-circle fa-5x"></i>';
}
function pauseTrack(){
    curr_track.pause();
    isPlaying = false;
    track_art.classList.remove('rotate');
    wave.classList.remove('loader');
    playpause_btn.innerHTML = '<i class="fa fa-play-circle fa-5x"></i>';
}
function nextTrack(){
    if(track_index < music_list.length - 1 && isRandom === false){
        track_index += 1;
    }else if(track_index < music_list.length - 1 && isRandom === true){
        let random_index = Number.parseInt(Math.random() * music_list.length);
        track_index = random_index;
    }else{
        track_index = 0;
    }
    loadTrack(track_index);
    playTrack();
}
function prevTrack(){
    if(track_index > 0){
        track_index -= 1;
    }else{
        track_index = music_list.length -1;
    }
    loadTrack(track_index);
    playTrack();
}
function seekTo(){
    let seekto = curr_track.duration * (seek_slider.value / 100);
    curr_track.currentTime = seekto;
}
function setVolume(){
    curr_track.volume = volume_slider.value / 100;
}
function setUpdate(){
    let seekPosition = 0;
    if(!isNaN(curr_track.duration)){
        seekPosition = curr_track.currentTime * (100 / curr_track.duration);
        seek_slider.value = seekPosition;

        let currentMinutes = Math.floor(curr_track.currentTime / 60);
        let currentSeconds = Math.floor(curr_track.currentTime - currentMinutes * 60);
        let durationMinutes = Math.floor(curr_track.duration / 60);
        let durationSeconds = Math.floor(curr_track.duration - durationMinutes * 60);

        if(currentSeconds < 10) {currentSeconds = "0" + currentSeconds; }
        if(durationSeconds < 10) { durationSeconds = "0" + durationSeconds; }
        if(currentMinutes < 10) {currentMinutes = "0" + currentMinutes; }
        if(durationMinutes < 10) { durationMinutes = "0" + durationMinutes; }

        curr_time.textContent = currentMinutes + ":" + currentSeconds;
        total_duration.textContent = durationMinutes + ":" + durationSeconds;
    }
}













function searchTrack(){
    let query = document.getElementById('search_input').value.toLowerCase();
    let results_list = document.getElementById('results_list');
    results_list.innerHTML = '';

    if(query.trim() === '') return;

    let matches = music_list.filter(track =>
        track.name.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query)
    );

    matches.forEach((track) => {
        let real_index = music_list.indexOf(track);
        let li = document.createElement('li');
        li.textContent = track.name + ' — ' + track.artist;
        li.onclick = () => {
            track_index = real_index;
            loadTrack(track_index);
            playTrack();
            results_list.innerHTML = '';
            document.getElementById('search_input').value = '';
        };
        results_list.appendChild(li);
    });
}

function addLocalTrack(event){
    let file = event.target.files[0];
    if(!file) return;

    let objectUrl = URL.createObjectURL(file);
    let track_name_guess = file.name.replace(/\.[^/.]+$/, "");

    music_list.push({
        img: 'images/default-cover.png',
        name: track_name_guess,
        artist: 'Added by you',
        music: objectUrl
    });

    track_index = music_list.length - 1;
    loadTrack(track_index);
    playTrack();
}