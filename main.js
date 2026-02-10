const showBtn = document.getElementById('showBtn');
const videoContainer = document.getElementById('videoContainer');
const hideBtn = document.getElementById('hideBtn');
const ytIframe = document.getElementById('ytIframe');

// IPAPAKITA LANG ANG VIDEO PAG PININDOT ANG BUTTON
showBtn.addEventListener('click', () => {
    videoContainer.style.display = 'block';
    setTimeout(() => {
        videoContainer.style.opacity = '1';
    }, 50);
});

// TIGIL TALAGA ANG VIDEO PAG PININDOT ANG CLOSE
hideBtn.addEventListener('click', () => {
    videoContainer.style.opacity = '0';
    // I-RESET ANG VIDEO PARA MABABAGUHAN ULIT NG PLAY
    ytIframe.src = "https://www.youtube.com/embed/yCFRotIiKN0";
    setTimeout(() => {
        videoContainer.style.display = 'none';
    }, 500);
});
