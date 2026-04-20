//<!--
/* <![CDATA[ */
function trackPage() {
  try {
    var trackingUrl =
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/__Analytics-Start";
    var dwAnalytics = dw.__dwAnalytics.getTracker(trackingUrl);
    if (typeof dw.ac == "undefined") {
      dwAnalytics.trackPageView();
    } else {
      dw.ac.setDWAnalytics(dwAnalytics);
    }
  } catch (err) {}
}
/* ]]> */
// -->
