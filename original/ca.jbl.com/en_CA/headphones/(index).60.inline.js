var $basket = $("#mini-cart"),
  basketItems = $basket
    .find(".product_quantity .products_number")
    .text()
    .replace(/\s/g, ""),
  retUrl = "https://" + window.location.hostname + "/cart";
// Update all links that contain support.jbl.com
$(document).ready(function () {
  $('a[href*="support.jbl.com"]').each(function () {
    var href = $(this).attr("href"),
      hrefSuffix = ~href.indexOf("?")
        ? "&basketContents=" + basketItems + "&basketUrl=" + retUrl
        : "?basketContents=" + basketItems + "&basketUrl=" + retUrl;
    $(this).attr("href", href + hrefSuffix);
  });
});
