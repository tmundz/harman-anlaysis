(function ($) {
  $(window).on("load", function () {
    var $waringModalAction = $(".js-warning-modal-action");

    if ($waringModalAction.length) {
      $waringModalAction.off("click").on("click", function (e) {
        var $formID = localStorage.getItem("AssistedSalesFormID");
        if (!!$(this).attr("href")) {
          window.location.replace($(this).attr("href"));
        } else if (
          $(this).attr("data-action") == "yes" &&
          localStorage.getItem("AssistedSalesDynamicProductID")
        ) {
          localStorage.setItem("AssistedSalesDynamicAddToCartHookForce", true);
          $(
            '.cart-button[data-productid="' +
              localStorage.getItem("AssistedSalesDynamicProductID") +
              '"]',
          ).trigger("click");
        } else if ($(this).attr("data-action") == "yes" && $formID) {
          let $form = $("#" + $formID);
          $form.append('<input type="hidden" name="force" value="true">');
          let action = $form.find("#add-to-cart");
          action.trigger("click");
          localStorage.removeItem("AssistedSalesFormID");
        } else if (
          $(this).attr("data-action") == "yes" &&
          localStorage.getItem("AssistedSalesCompareProductID")
        ) {
          let prod = $(
            '.js-product[data-product-id="' +
              localStorage.getItem("AssistedSalesCompareProductID") +
              '"]',
          );
          if (prod.length) {
            prod.find(".add-to-cart").trigger("click");
          }
        } else {
          localStorage.removeItem("AssistedSalesFormID");
        }
      });
    }
  });
})(jQuery);
