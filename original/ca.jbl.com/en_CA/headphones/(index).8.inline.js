//<!--
/* <![CDATA[ (head-cquotient.js) */
var CQuotient = (window.CQuotient = {});
CQuotient.clientId = "aauj-JB-CA";
CQuotient.realm = "AAUJ";
CQuotient.siteId = "JB-CA";
CQuotient.instanceType = "prd";
CQuotient.locale = "en_CA";
CQuotient.fbPixelId = "__UNKNOWN__";
CQuotient.activities = [];
CQuotient.cqcid = "";
CQuotient.cquid = "";
CQuotient.cqeid = "";
CQuotient.cqlid = "";
CQuotient.apiHost = "api.cquotient.com";
/* Turn this on to test against Staging Einstein */
/* CQuotient.useTest= true; */
CQuotient.useTest = "true" === "false";
CQuotient.initFromCookies = function () {
  var ca = document.cookie.split(";");
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == " ") c = c.substring(1, c.length);
    if (c.indexOf("cqcid=") == 0) {
      CQuotient.cqcid = c.substring("cqcid=".length, c.length);
    } else if (c.indexOf("cquid=") == 0) {
      var value = c.substring("cquid=".length, c.length);
      if (value) {
        var split_value = value.split("|", 3);
        if (split_value.length > 0) {
          CQuotient.cquid = split_value[0];
        }
        if (split_value.length > 1) {
          CQuotient.cqeid = split_value[1];
        }
        if (split_value.length > 2) {
          CQuotient.cqlid = split_value[2];
        }
      }
    }
  }
};
CQuotient.getCQCookieId = function () {
  if (window.CQuotient.cqcid == "") window.CQuotient.initFromCookies();
  return window.CQuotient.cqcid;
};
CQuotient.getCQUserId = function () {
  if (window.CQuotient.cquid == "") window.CQuotient.initFromCookies();
  return window.CQuotient.cquid;
};
CQuotient.getCQHashedEmail = function () {
  if (window.CQuotient.cqeid == "") window.CQuotient.initFromCookies();
  return window.CQuotient.cqeid;
};
CQuotient.getCQHashedLogin = function () {
  if (window.CQuotient.cqlid == "") window.CQuotient.initFromCookies();
  return window.CQuotient.cqlid;
};
CQuotient.trackEventsFromAC = function (/* Object or Array */ events) {
  try {
    if (Object.prototype.toString.call(events) === "[object Array]") {
      events.forEach(_trackASingleCQEvent);
    } else {
      CQuotient._trackASingleCQEvent(events);
    }
  } catch (err) {}
};
CQuotient._trackASingleCQEvent = function (/* Object */ event) {
  if (event && event.id) {
    if (event.type === dw.ac.EV_PRD_DETAIL) {
      CQuotient.trackViewProduct({ id: "", alt_id: event.id, type: "raw_sku" });
    } // not handling the other dw.ac.* events currently
  }
};
CQuotient.trackViewProduct = function (/* Object */ cqParamData) {
  var cq_params = {};
  cq_params.cookieId = CQuotient.getCQCookieId();
  cq_params.userId = CQuotient.getCQUserId();
  cq_params.emailId = CQuotient.getCQHashedEmail();
  cq_params.loginId = CQuotient.getCQHashedLogin();
  cq_params.product = cqParamData.product;
  cq_params.realm = cqParamData.realm;
  cq_params.siteId = cqParamData.siteId;
  cq_params.instanceType = cqParamData.instanceType;
  cq_params.locale = CQuotient.locale;

  if (CQuotient.sendActivity) {
    CQuotient.sendActivity(CQuotient.clientId, "viewProduct", cq_params);
  } else {
    CQuotient.activities.push({
      activityType: "viewProduct",
      parameters: cq_params,
    });
  }
};
/* ]]> */
// -->
