/*!
 * Bazaarvoice inline_ratings 2.6.2 config
 * Sat, 28 Sep 2024 00:19:37 GMT
 *
 * http://bazaarvoice.com/
 *
 * Copyright 2024 Bazaarvoice. All rights reserved.
 *
 */
window.performance &&
  window.performance.mark &&
  window.performance.mark("bv_loader_configure_inline_ratings_start");
BV["inline_ratings"].configure({
  apiKey: "79pa78o9ap3qklsottin3u23s",
  showAverageRating: false,
  showReviewCount: true,
  allignRatingstarsLeft: true,
  allignRatingstarsCenter: false,
  allignRatingstarsRight: false,
  showIncentivizedReviews: false,
  enableHideInlineRatings: false,
  displayText: "HIDE_TEXT_FOR_NO_RATINGS",
  styles: {
    stars: {
      shape: {
        points: "",
        path: "M24.8676481,9.0008973 C24.7082329,8.54565507 24.2825324,8.23189792 23.7931772,8.20897226 L16.1009423,8.20897226 L13.658963,0.793674161 C13.4850788,0.296529881 12.9965414,-0.0267985214 12.4623931,0.00174912135 L12.4623931,0.00174912135 C11.9394964,-0.00194214302 11.4747239,0.328465149 11.3146628,0.81767189 L8.87268352,8.23296999 L1.20486846,8.23296999 C0.689809989,8.22949161 0.230279943,8.55030885 0.0640800798,9.0294023 C-0.102119784,9.50849575 0.0623083246,10.0383495 0.472274662,10.3447701 L6.69932193,14.9763317 L4.25734261,22.4396253 C4.08483744,22.9295881 4.25922828,23.4727606 4.68662933,23.7767181 C5.11403038,24.0806756 5.69357086,24.0736812 6.11324689,23.7595003 L12.6333317,18.9599546 L19.1778362,23.7595003 C19.381674,23.9119158 19.6299003,23.9960316 19.8860103,23.9994776 C20.2758842,24.0048539 20.6439728,23.8232161 20.8724402,23.5127115 C21.1009077,23.202207 21.1610972,22.8017824 21.0337405,22.4396253 L18.5917612,14.9763317 L24.6967095,10.3207724 C25.0258477,9.95783882 25.0937839,9.43328063 24.8676481,9.0008973 Z",
      },
      widthAndHeight: "20px",
      fillColor: "#F5BF03",
      backgroundColor: "#CCCCCC",
    },
    labelFontColor: "#333",
    labelFontFamily:
      "Helvetica Neue, Helvetica, Arial, Frutiger, Univers, sans-serif",
    labelFontSize: "13px",
    labelFontStyle: "normal",
    labelFontWeight: "normal",
    labelFontDecoration: "none",
    labelFontTransform: "none",
    labelFontLineHeight: "19.5px",
    incentivizedFontColor: "#333",
    incentivizedFontFamily:
      "Helvetica Neue, Helvetica, Arial, Frutiger, Univers, sans-serif",
    incentivizedFontSize: "13px",
    incentivizedFontStyle: "normal",
    incentivizedFontWeight: "normal",
    incentivizedFontDecoration: "none",
    incentivizedFontTransform: "none",
    incentivizedFontLineHeight: "19.5px",
    reviewTextFontFamily:
      "Helvetica Neue, Helvetica, Arial, Frutiger, Univers, sans-serif",
    reviewTextFontColor: "#333",
    reviewTextFontTransform: "none",
    reviewTextFontSize: "13px",
    reviewTextLineHeight: "19.5px",
    reviewTextFontDecoration: "none",
    reviewTextFontStyle: "normal",
    reviewTextFontWeight: "normal",
  },
  contentLocales: ["en_CA", "en_GB", "en_NO", "en_US", "en_AU"],
  swat_backend_display: false,
  locale: "en_CA",
  messages: {
    categoryGalleryReviewCount:
      "{TotalCount, plural, one {{TotalCount} review} other {{TotalCount} reviews} }",
    offscreen_secondary_rating_summary_stars:
      "{AverageRating} out of {RatingRange} stars.",
    offscreen_secondary_rating_summary:
      "average rating value is {AverageRating} of {RatingRange}.",
    contentIncentivizedSummaries:
      "{IncentivizedReviewCount} of {TotalCount} reviewers received a sample product or took part in a promotion",
    noReviewsTextInlineRating: "No reviews yet",
  },
});
