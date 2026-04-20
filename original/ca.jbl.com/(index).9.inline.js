var isClickedOnce = true;
function preventSecondClickFire(evt) {
  if (isClickedOnce) {
    isClickedOnce = false;
  } else {
    var e = evt || window.event;
    e.preventDefault();
  }
}
