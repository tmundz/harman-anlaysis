(function () {
  $("<div></div>", {
    class: "overlay",
  }).prependTo($("body"));
})();
$(document).ready(function () {
  $("#hamburger-1").click(function () {
    $(this).toggleClass("is-active");
  });
});
