var classificationMap = {
  necessary: "C0001",
  performance: "C0002",
  functional: "C0003",
  targeting: "C0004",
  social_media: "C0005",
};
function isConsentGivenNow() {
  let consentTimeStamp = ("; " + document.cookie)
    .split(`; OptanonAlertBoxClosed=`)
    .pop()
    .split(";")[0];
  if (consentTimeStamp == "") {
    return false;
  } else {
    let consentTime = new Date(consentTimeStamp).getTime();
    let currentTime = new Date().getTime();
    //if Consent is given within 1000 milliseconds from now
    if (currentTime - consentTime < 1000) {
      console.log("Onetrust consent opted bu user");
      return true;
    }
  }
  return false;
}
function isCookieEnabled(cookieId) {
  var groups;
  document.cookie.split(";").find((element) => {
    if (element.includes("OptanonConsent")) {
      element.split("&").find((subelement) => {
        if (subelement.includes("groups")) {
          groups = subelement.slice(subelement.indexOf("=") + 1);
        }
      });
    }
  });
  var uri = decodeURIComponent(groups).split(",");
  for (let i = 0; i < uri.length; i++) {
    let elemn = uri[i];
    if (elemn.includes(cookieId)) {
      if (elemn[elemn.length - 1] == 0) {
        return false;
      } else if (elemn[elemn.length - 1] == 1) {
        return true;
      }
    }
  }
  return -1;
}
Object.defineProperty(window, "OptanonWrapper", {
  //make writable false so that GTM cannot override it with empty function.
  writable: false,
  value: function () {
    if (!!window.coMoState && !!window.gtag && isConsentGivenNow()) {
      gtag("consent", "update", {
        ad_storage:
          coMoState.ad_storage[isCookieEnabled(classificationMap.targeting)],
        ad_user_data:
          coMoState.ad_user_data[isCookieEnabled(classificationMap.targeting)],
        ad_personalization:
          coMoState.ad_personalization[
            isCookieEnabled(classificationMap.functional)
          ],
        analytics_storage:
          coMoState.analytics_storage[
            isCookieEnabled(classificationMap.performance)
          ],
      });
    }
  },
});
