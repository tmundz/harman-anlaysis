$(document).ready(function () {
  if (pageType == "search") {
    if ($(".selected_refs_mobile .selected_refs li").length > 0) {
      $(".filterButton").addClass("active");
    } else {
      $(".filterButton").removeClass("active");
    }
  }
});
