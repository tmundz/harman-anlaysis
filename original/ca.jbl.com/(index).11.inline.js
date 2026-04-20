$(document).ready(function () {
  $("#hamburger-2").click(function () {
    $(this).toggleClass("is-active");
  });
  var headerElement = document.querySelector(".headroom");
  if (headerElement) {
    var headroom = new Headroom(headerElement, {});
    headroom.init();
  }
});
$(".main-nav__items .item").mouseover(function () {
  $(".overlay").addClass("active-overlay");
});
$(".main-nav__items .item").mouseleave(function () {
  $(".overlay").removeClass("active-overlay");
});
