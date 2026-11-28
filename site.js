const dialog=document.getElementById('video-dialog');
const titles={paint:'Prep before you paint',garden:'Build a better garden bed',floor:'Plan your first row',comfort:'Get to know your humidity'};
document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.video;document.getElementById('video-title').textContent=titles[key];const video=dialog.querySelector('video');video.innerHTML=`<source src="./assets/${key}-lesson.mp4" type="video/mp4"><track kind="captions" src="./assets/${key}-lesson.vtt" srclang="en" label="English" default>`;video.load();dialog.showModal();video.play().catch(()=>{});}));
function closeVideo(){dialog.querySelector('video').pause();dialog.close()}
dialog.querySelector('.close').addEventListener('click',closeVideo);dialog.addEventListener('close',()=>dialog.querySelector('video').pause());dialog.addEventListener('click',e=>{if(e.target===dialog)closeVideo()});
