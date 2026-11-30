function upDate(previewPic) {
  console.log("Event triggered on:", previewPic.alt);
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
  document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
  document.getElementById("image").style.backgroundImage = "url('')";
  document.getElementById("image").innerHTML = "Hover over or focus on an image below to display here.";
}

function addTabFocus() {
  console.log("Page loaded: addTabFocus triggered");
  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Added tabindex to image", i + 1);
  }
}
