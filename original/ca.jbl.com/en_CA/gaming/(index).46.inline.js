//<!--
/* <![CDATA[ */
(function () {
  try {
    if (window.CQuotient) {
      var cq_params = {};

      cq_params.cookieId = window.CQuotient.getCQCookieId();
      cq_params.userId = window.CQuotient.getCQUserId();
      cq_params.emailId = CQuotient.getCQHashedEmail();
      cq_params.loginId = CQuotient.getCQHashedLogin();
      cq_params.accumulate = true;
      cq_params.products = [
        {
          id: "QUANTUM-STREAM-WIRELESS",
          sku: "",
        },
      ];
      cq_params.categoryId = "gaming";
      cq_params.refinements =
        '[{\"name\":\"isRefurbished\",\"value\":\"false\"},{\"name\":\"isSupport\",\"value\":\"false\"},{\"name\":\"Category\",\"value\":\"gaming\"}]';
      cq_params.personalized = "false";
      cq_params.sortingRule = "availability";
      cq_params.imageUUID = "__UNDEFINED__";
      cq_params.realm = "AAUJ";
      cq_params.siteId = "JB-CA";
      cq_params.instanceType = "prd";
      cq_params.queryLocale = "en_CA";
      cq_params.locale = window.CQuotient.locale;

      if (window.CQuotient.sendActivity)
        window.CQuotient.sendActivity(
          CQuotient.clientId,
          "viewCategory",
          cq_params,
        );
      else
        window.CQuotient.activities.push({
          activityType: "viewCategory",
          parameters: cq_params,
        });
    }
  } catch (err) {}
})();
/* ]]> */
// -->
