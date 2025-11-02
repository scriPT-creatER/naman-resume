setTimeout(() => {
  document.getElementById("splash").style.display = "none";
  document.getElementById("main-content").style.display = "block";
}, 1000); // same as animation time

// function enableScrollPause(selector) {
//     const boxes = document.querySelectorAll(selector);

//   boxes.forEach((box) => {  
//     if (!box) return;
    
//     let scrollPos = 0;
//     let isPaused = false;

//     box.innerHTML += box.innerHTML + box.innerHTML;

//     function moveScroll() {
//        if (!isPaused) {
//         scrollPos += 1;
//         if (scrollPos >= box.scrollWidth / 2) {
//             scrollPos = 0;
//         }
//         box.scrollLeft = scrollPos;
//        }
//        requestAnimationFrame(moveScroll);
//     }

//     box.addEventListener("mouseenter", () => (isPaused = true));
//     box.addEventListener("mouseleave", () => (isPaused = false));

//     moveScroll();
//   });
// }

// enableScrollPause(".skills-box");

function enableScrollPause(selector) {
    const boxes = document.querySelectorAll(selector);

    boxes.forEach((box) => {
        if (!box) return;

        let scrollPos = 0;
        let isPaused = false;

        box.innerHTML += box.innerHTML;

        function moveScroll() {
            if (!isPaused) {
              scrollPos += 2
              if (scrollPos >= box.scrollWidth / 2) {
                  scrollPos = 0;
              }
              box.scrollLeft = scrollPos;
            }
            requestAnimationFrame(moveScroll);
        }

        box.addEventListener("mouseenter", () => (isPaused = true));
        box.addEventListener("mouseleave", () => (isPaused = false));

        moveScroll();
    })
}

enableScrollPause(".certs_box")
