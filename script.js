console.log("Welcom to Spotify");

//Initialize the Variables
let songIndex=0
let audioElement = new Audio('songs/1.mp3')
let masterPlay = document.getElementById('masterPlay')
let myProgressBar = document.getElementById('myProgressBar')
let gif = document.getElementById('gif')
let masterSongName = document.getElementById('masterSongName')
let songItems = Array.from(document.getElementsByClassName('songItem'))  

let songs = [
    {songName: "Shape of You - Ed Sheeran",filePath:"songs/1.mp3", coverPath:"cover/1.jpg"},
    {songName: "Despacito -  Luis Fonsi",filePath:"songs/2.mp3", coverPath:"cover/2.jpg"},
    {songName: "Levitating - Dua Lipa",filePath:"songs/3.mp3", coverPath:"cover/3.jpg"},
    {songName: "PAN India - Gurjit Gill, Guru Randhawa, and Lavish Dhiman",filePath:"songs/4.mp3", coverPath:"cover/4.jpg"},
    {songName: "AZLU - Gurjit Gill, Guru Randhawa, and Lavish Dhiman",filePath:"songs/5.mp3", coverPath:"cover/5.jpg"},
    {songName: "Perfect -  Ed Sheeran",filePath:"songs/6.mp3", coverPath:"cover/6.jpg"},
    {songName: "Calm Down - Rema and Selena Gomez",filePath:"songs/7.mp3", coverPath:"cover/7.jpg"},
    {songName: "Senorita - Selena Gomez",filePath:"songs/8.mp3", coverPath:"cover/8.jfif"},
    {songName: "Softly - Ikky and Karan Aujla",filePath:"songs/9.mp3", coverPath:"cover/9.jfif"},
    {songName: "No Lie - Sean Paul, Dua Lipa",filePath:"songs/10.mp3", coverPath:"cover/10.jfif"},
]

songItems.forEach((element, i)=>{
  element.getElementsByTagName('img')[0].src = songs[i].coverPath
  element.getElementsByClassName('songName')[0].innerText = songs[i].songName
})

//audioElement.play()

//handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play()

       masterPlay.classList.remove('fa-circle-play')
       masterPlay.classList.add('fa-circle-pause')

        gif.style.opacity = 1

        makeAllPlays();
        document.getElementById(songIndex).classList.remove('fa-circle-play');
        document.getElementById(songIndex).classList.add('fa-circle-pause');
        masterSongName.innerText = songs[songIndex].songName;

    }
     else {
        audioElement.pause()

        masterPlay.classList.remove('fa-circle-pause')
        masterPlay.classList.add('fa-circle-play')

        gif.style.opacity = 0
        makeAllPlays();
    }
})
 
//Listen to events
audioElement.addEventListener('timeupdate',()=>{
   
  //update seekbar
  var progress = parseInt((audioElement.currentTime/audioElement.duration)*100)
   
  myProgressBar.value = progress
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100
})

const makeAllPlays = () =>{
   Array.from (document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.classList.remove('fa-circle-pause')
    element.classList.add('fa-circle-play')
   })
}

Array.from (document.getElementsByClassName('songItemPlay')).forEach((element)=>{
  element.addEventListener('click', (e)=>{
            const clickedIndex = parseInt(e.target.id);

        // 🔁 SAME SONG CLICKED → TOGGLE PAUSE
        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();

            e.target.classList.remove('fa-circle-pause');
            e.target.classList.add('fa-circle-play');

            masterPlay.classList.remove('fa-circle-pause');
            masterPlay.classList.add('fa-circle-play');

            gif.style.opacity = 0;
        } 
        else {
            // ▶ PLAY NEW SONG
            makeAllPlays();
            songIndex = clickedIndex;

            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');

            audioElement.src = `songs/${songIndex + 1}.mp3`;
            audioElement.currentTime = 0;
            audioElement.play();

            masterSongName.innerText = songs[songIndex].songName;

            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');

            gif.style.opacity = 1;
        }
    });
});

const updateSongListIcon = () => {
    makeAllPlays();
    document.getElementById(songIndex).classList.remove('fa-circle-play');
    document.getElementById(songIndex).classList.add('fa-circle-pause');
};
 
document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex++;
    }

    audioElement.src = `songs/${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');

    gif.style.opacity = 1;

    // 🔥 UPDATE LIST ICON
    updateSongListIcon();
});

document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = songs.length - 1;
    } else {
        songIndex--;
    }

    audioElement.src = `songs/${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');

    gif.style.opacity = 1;

    // 🔥 UPDATE LIST ICON
    updateSongListIcon();
});

