//<!--
/* <![CDATA[ (viewCategoryProduct-active_data.js) */
(function () {
  try {
    if (dw.ac) {
      var search_params = {};
      search_params.persd = "false";
      search_params.refs =
        '[{\"name\":\"isRefurbished\",\"value\":\"false\"},{\"name\":\"isSupport\",\"value\":\"false\"},{\"name\":\"Category\",\"value\":\"headphones\"}]';
      search_params.sort = "availability";
      search_params.imageUUID = "";
      search_params.searchID = "f277f918-6a61-4feb-9ac8-e165ed2573f2";
      search_params.locale = "en_CA";
      search_params.queryLocale = "en_CA";
      search_params.showProducts = "true";
      dw.ac.applyContext({ category: "headphones", searchData: search_params });
      if (typeof dw.ac._scheduleDataSubmission === "function") {
        dw.ac._scheduleDataSubmission();
      }
    }
  } catch (err) {}
})();
/* ]]> */
// -->
