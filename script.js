const reels = [
  {
      username: "parth.dev",
      likeCount: 1240,
      isLiked: false,
      commentCount: 86,
      caption: "Learning JavaScript DOM is fun 🔥",
      video: "https://www.pexels.com/download/video/7092079/",
      userprofile: "https://randomuser.me/api/portraits/men/32.jpg",
      shareCount: 45,
      isFollowed: false
    },
    {
      username: "codewithamit",
      likeCount: 9820,
      isLiked: true,
      commentCount: 312,
      caption: "Day 45 of my coding journey 🚀",
      video: "https://www.pexels.com/download/video/5495899/",
      userprofile: "https://randomuser.me/api/portraits/men/45.jpg",
      shareCount: 210,
      isFollowed: true
    },
    {
      username: "ui.designer",
      likeCount: 4560,
      isLiked: false,
      commentCount: 134,
      caption: "Minimal UI makes everything better ✨",
      video: "https://www.pexels.com/download/video/31341741/",
      userprofile: "https://randomuser.me/api/portraits/women/65.jpg",
      shareCount: 98,
      isFollowed: false
    },
    {
      username: "frontend.daily",
      likeCount: 3210,
      isLiked: true,
      commentCount: 145,
      caption: "Flexbox vs Grid — which one do you use? 🤔",
      video: "https://www.pexels.com/download/video/34459460/",
      userprofile: "https://randomuser.me/api/portraits/men/22.jpg",
      shareCount: 120,
      isFollowed: true
    },
    {
      username: "js.mastery",
      likeCount: 18750,
      isLiked: true,
      commentCount: 520,
      caption: "Stop using var ❌ Start using let & const ✅",
      video: "https://www.pexels.com/download/video/30301787/",
      userprofile: "https://randomuser.me/api/portraits/men/78.jpg",
      shareCount: 640,
      isFollowed: true
    },
    {
      username: "tech.girl",
      likeCount: 6740,
      isLiked: false,
      commentCount: 201,
      caption: "Debugging is an art 🎨",
      video: "https://www.pexels.com/download/video/5897644/",
      userprofile: "https://randomuser.me/api/portraits/women/18.jpg",
      shareCount: 155,
      isFollowed: false
    },
    {
      username: "daily.codes",
      likeCount: 2450,
      isLiked: false,
      commentCount: 67,
      caption: "Small progress every day 💪",
      video: "https://www.pexels.com/download/video/5846394/",
      userprofile: "https://randomuser.me/api/portraits/men/90.jpg",
      shareCount: 60,
      isFollowed: false
    },
    {
      username: "react.player",
      likeCount: 10980,
      isLiked: true,
      commentCount: 289,
      caption: "Components are just functions 😎",
      video: "https://www.pexels.com/download/video/2887463/",
      userprofile: "https://randomuser.me/api/portraits/men/56.jpg",
      shareCount: 330,
      isFollowed: true
    },
    {
      username: "bug.hunter",
      likeCount: 1580,
      isLiked: false,
      commentCount: 49,
      caption: "That feeling when the bug is finally fixed 😌",
      video: "https://www.pexels.com/download/video/7280531/",
      userprofile: "https://randomuser.me/api/portraits/men/11.jpg",
      shareCount: 25,
      isFollowed: false
    },
    {
      username: "web.wizard",
      likeCount: 22340,
      isLiked: true,
      commentCount: 610,
      caption: "HTML, CSS & JS — the holy trinity 🧙‍♂️",
      video: "https://www.pexels.com/download/video/3626151/",
      userprofile: "https://randomuser.me/api/portraits/men/99.jpg",
      shareCount: 890,
      isFollowed: true
    }
];

var allReels = document.querySelector(".all-reels");


function addData(){
var sum = ''
reels.forEach((val,idx)=>{
    sum += `<div class="reels">
                    <video autoplay loop muted src=${val.video}></video>
                    <div class="bottom">
                        <div class="user">
                            <img src=${val.userprofile} alt="">
                            <h4>${val.username}</h4>
                            <button id=${idx} class='follow'>${val.isFollowed?"Unfollow":"follow"}</button>
                        </div>
                        <h3>${val.caption}</h3>
                    </div>
                    <div class="right">
                        <div id=${idx} class="like">
                            <h4 class="like-icon icon">${val.isLiked?'<i class="love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
                            <h6>${val.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${val.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>${val.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>
                </div>`
})

allReels.innerHTML = sum;
}
addData();


allReels.addEventListener('click',(val)=>{
  // like count and dislike
  
  if(val.target.className == 'like'){
    if(!reels[val.target.id].isLiked){
    reels[val.target.id].likeCount++;
    reels[val.target.id].isLiked = true;
  }
  else{
  reels[val.target.id].likeCount--;
  reels[val.target.id].isLiked = false;
  }
  }
  // check follow or unfollow
  if(val.target.className == 'follow'){
    if(reels[val.target.id].isFollowed == true){
      val.target.style.backgroundColor = "white";
      reels[val.target.id].isFollowed = false;
    }
    else{
      reels[val.target.id].isFollowed = true;
    }
  }
  addData();
})

