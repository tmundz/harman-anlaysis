$(document).ready(function () {
  confirmPageLoaded();
  if (
    $(".order-confirmation.fluid-templates-OrderConfirmationTemplate").length
  ) {
    var baseURL =
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/GTM-GTMOrderConfirmation";
    baseURL = app.util.appendParamToURL(
      baseURL,
      "orderID",
      utag_data_dynamic.order_id,
    );
    baseURL = app.util.appendParamToURL(
      baseURL,
      "confirmPageRendered",
      JSON.stringify(window.purchaseEventData),
    );
    $.ajax({ url: baseURL });
  }
});
