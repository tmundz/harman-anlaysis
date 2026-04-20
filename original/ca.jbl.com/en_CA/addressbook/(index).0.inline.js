(function () {
  /*var urls = [
'/on/demandware.static/Sites-JB-CA-Site/-/en_CA/v1776650498712/css/iconfonts.css',
'/on/demandware.static/Sites-JB-CA-Site/-/en_CA/v1776650498712/css/fonts.css'
],
append = function (url) {
var link = document.createElement('link');
link.type = 'text/css';
link.rel = 'stylesheet';
link.href = url;
link.async = true;
document.getElementsByTagName('head')[0].appendChild(link);
};
while (urls.length) {
//remove and return last array value to convert to stylesheet include
append(urls.pop());
}*/
  document.addEventListener("DOMContentLoaded", function (event) {
    try {
      if (
        window.app &&
        window.app.preferences &&
        window.app.preferences.currentLocale == "vi_VN"
      ) {
        if (
          !$(
            "link[href='" +
              "/on/demandware.static/Sites-JB-CA-Site/-/en_CA/v1776650498712/css/fonts_vi_VN.css'" +
              "]",
          ).length
        )
          append(
            "/on/demandware.static/Sites-JB-CA-Site/-/en_CA/v1776650498712/css/fonts_vi_VN.css",
          );
      }
    } catch (err) {
      console.log("vi_VN font error");
    }
  });
})();
