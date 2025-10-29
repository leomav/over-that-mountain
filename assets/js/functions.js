let images = {
  large: [
    "/assets/images/songs/large/L_01.webp",
    "/assets/images/songs/large/L_02.webp",
    "/assets/images/songs/large/L_03.webp",
    "/assets/images/songs/large/L_04.webp",
    "/assets/images/songs/large/L_05.webp",
    "/assets/images/songs/large/L_06.webp",
    "/assets/images/songs/large/L_07.webp",
    "/assets/images/songs/large/L_08.webp",
    "/assets/images/songs/large/L_09.webp",
    "/assets/images/songs/large/L_10.webp",
    "/assets/images/songs/large/L_11.webp",
    "/assets/images/songs/large/L_12.webp",
  ],
  medium: [
    "/assets/images/songs/medium/m-01.webp",
    "/assets/images/songs/medium/m-02.webp",
    "/assets/images/songs/medium/m-03.webp",
    "/assets/images/songs/medium/m-04.webp",
    "/assets/images/songs/medium/m-05.webp",
    "/assets/images/songs/medium/m-06.webp",
    "/assets/images/songs/medium/m-07.webp",
    "/assets/images/songs/medium/m-08.webp",
    "/assets/images/songs/medium/m-09.webp",
    "/assets/images/songs/medium/m-10.webp",
    "/assets/images/songs/medium/m-11.webp",
    "/assets/images/songs/medium/m-12.webp",
  ],
  small: [
    "/assets/images/songs/small/s-1.webp",
    "/assets/images/songs/small/s-2.webp",
    "/assets/images/songs/small/s-3.webp",
    "/assets/images/songs/small/s-4.webp",
    "/assets/images/songs/small/s-5.webp",
    "/assets/images/songs/small/s-6.webp",
    "/assets/images/songs/small/s-7.webp",
    "/assets/images/songs/small/s-8.webp",
    "/assets/images/songs/small/s-9.webp",
    "/assets/images/songs/small/s-10.webp",
    "/assets/images/songs/small/s-11.webp",
    "/assets/images/songs/small/s-12.webp",
  ],
};

// const audioForwardsPageFlip = new Audio("./Audio/page-flip-01a.mp3");
// const audioBackwardsPageFlip = new Audio("./Audio/page-flip-02.mp3");

// const largeImages = document.querySelectorAll("#large_slider img");
// const mediumImages = document.querySelectorAll("#medium_slider img");
// const smallImages = document.querySelectorAll("#small_slider img");
// const images = {
//   large: largeImages,
//   medium: mediumImages,
//   small: smallImages,
// };

const direction = {
  FORWARDS: true,
  BACKWARDS: false,
};

var counters = {
  large: 0,
  medium: 0,
  small: 0,
};

function slide(id, forwards) {
  forwards ? (counters[id] += 1) : (counters[id] += 11);
  counters[id] %= 12;

  console.log(counters[id]);
  var image = document.getElementById(id);
  image.src = images[id][counters[id]];
}

function first_half(clientX) {
  const vw_half =
    Math.max(
      document.documentElement.clientWidth || 0,
      window.innerWidth || 0
    ) / 2;
  const x = clientX;

  return x < vw_half;
}
function update_cursor(id) {
  if (first_half(event.clientX)) {
    if (document.getElementById(id).classList.contains("cursor-prev-page")) {
      return;
    } else {
      if (document.getElementById(id).classList.contains("cursor-next-page"))
        document.getElementById(id).classList.remove("cursor-next-page");
      document.getElementById(id).classList.add("cursor-prev-page");
      return;
    }
  } else {
    if (document.getElementById(id).classList.contains("cursor-next-page")) {
      return;
    } else {
      if (document.getElementById(id).classList.contains("cursor-prev-page"))
        document.getElementById(id).classList.remove("cursor-prev-page");
      document.getElementById(id).classList.add("cursor-next-page");
      return;
    }
  }
}

function change_song(id) {
  /// Compare the click coordinates with half the viewport width
  first_half(event.clientX)
    ? slide(id, direction.BACKWARDS)
    : slide(id, direction.FORWARDS);
}

function shuffle(random) {
  // get images by ids

  var imagesIDs = ["small", "medium", "large"];

  imagesIDs.forEach((image) => {
    var id = random ? 0 : Math.floor(Math.random() * 11 + 0);
    console.log(id);
    counters[image] = id;
    console.log(counters);

    var imageElement = document.getElementById(image);
    imageElement.src = images[image][id];
  });
}

// function slide(id, forwards) {
//   if (forwards) {
//     console.log(`Forwards: ${counters[id]} -> ${counters[id] + 1}`);
//     if (counters[id] == 3) {
//       console.log("no more");
//       return;
//     }
//     counters[id]++;
//     images[id][counters[id]].classList.add(`${id}_leftTranslate`);
//     audioForwardsPageFlip.play();
//   } else {
//     console.log(`Backwards: ${counters[id]} -> ${counters[id] - 1}`);
//     if (counters[id] == 0) {
//       console.log("no more");
//       return;
//     }
//     images[id][counters[id]].classList.remove(`${id}_leftTranslate`);
//     images[id][counters[id]].classList.add(`${id}_rightTranslate`);
//     counters[id]--;
//     audioBackwardsPageFlip.play();
//   }
// }

// function change_song(id) {
//   /// Compare the click coordinates with half the viewport width
//   const vw_half =
//     Math.max(
//       document.documentElement.clientWidth || 0,
//       window.innerWidth || 0
//     ) / 2;
//   const x = event.clientX;

//   x < vw_half ? slide(id, direction.BACKWARDS) : slide(id, direction.FORWARDS);
// }
