//<!--
/* <![CDATA[ (viewCategoryProduct-active_data.js) */
(function () {
  try {
    if (dw.ac) {
      var search_params = {};
      search_params.persd = "false";
      search_params.refs =
        '[{\"name\":\"isRefurbished\",\"value\":\"false\"},{\"name\":\"isSupport\",\"value\":\"false\"},{\"name\":\"Category\",\"value\":\"gaming\"}]';
      search_params.sort = "availability";
      search_params.imageUUID = "";
      search_params.searchID = "a77ade25-75bf-48c7-b8df-bec18ca3e941";
      search_params.locale = "en_CA";
      search_params.queryLocale = "en_CA";
      search_params.showProducts = "true";
      dw.ac.applyContext({ category: "gaming", searchData: search_params });
      if (typeof dw.ac._scheduleDataSubmission === "function") {
        dw.ac._scheduleDataSubmission();
      }
    }
  } catch (err) {}
})();
/* ]]> */
// -->
