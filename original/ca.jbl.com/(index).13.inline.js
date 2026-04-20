$(document).ready(function () {
  // DECLARE VARS FOR LATER USE
  var instances = plyr.setup(),
    heroCarousel = $(".hero--carousel");
  // ON PLYR INSTANCES, ADD METHOD TO RETURN PARENT ID, IF THERE ARE MULITPLE VIDEOS
  // THIS IS IN CASE THERE ARE MULTIPLE VIDEOS IN SLIDER, WE CAN SEPARATE THEM BY ID
  $.each(instances, function (i, el) {
    instances[i].parentId = function () {
      var pId = $(instances[i].getContainer()).parent().attr("id");
      return pId;
    };
  });
  function pauseAllVideos() {
    $.each(instances, function (i, el) {
      el.pause();
    });
  }
  // CHECK CURRENT ACTIVE SLIDE FOR VIDEO BY CHECKING FOR THE PRESENCE OF .hero--carousel__video
  // IF WE HAVE .hero--carousel__video, GO THROUGH INSTANCES AND FIND THE INSTANCE WITH SAME ID
  function checkForVideo() {
    var activeSlide = $(heroCarousel).find(".slick-active").eq(0),
      heroVid = $(activeSlide).find(".hero--carousel__video"),
      video = false;
    if (heroVid.length > 0) {
      var vId = heroVid.attr("id");
      $.each(instances, function (i, el) {
        var pId = el.parentId();
        if (pId === vId) {
          video = pId;
        }
      });
    }
    return video;
  }
  // TOGGLE VIDEO PLAY STATE0
  function toggleVideo(vId, action) {
    var instance = false;
    $.each(instances, function (i, el) {
      var pId = el.parentId();
      if (pId === vId && screen.width > 600) {
        if (action === "play") {
          instances[i].play();
          instance = instances[i];
        } else if (action === "pause") {
          instances[i].pause();
        }
      }
    });
    return instance;
  }
  // BIND PLAYER EVEBTS TO SLIDER CHANGES
  // INIT CALLS ON SLICK SLIDER MUST BE CALLED BEFORE SLIDER IS INSTANTED
  heroCarousel.on("init", function (slick) {
    var activeSlide = $(heroCarousel).find(".slick-active").eq(0),
      heroVid = $(activeSlide).find(".hero--carousel__video");
    if (heroVid.length > 0 && screen.width > 600) {
      var vId = checkForVideo(),
        video = toggleVideo(vId, "play");
      video.on("ready", function (event) {
        var instance = event.detail.plyr;
        instance.setVolume(0);
        instance.play();
      });
    }
    if (screen.width < 600) {
      $(".hero--carousel__video").addClass("hero--carousel__video--mobile");
      $(".plyr__video-wrapper > button").addClass("plyr--mobile_play");
      $(".hero--carousel__video").on("click", function (e) {
        $(e.currentTarget).addClass("show-video");
      });
    }
  });
  heroCarousel.on("afterChange", function (slick, currentSlide) {
    pauseAllVideos();
    var vId = checkForVideo();
    toggleVideo(vId, "play");
  });
  var autoSlideSpeed = parseInt($("#autoslideSpeed").text());
  // STORE SLICK CAROUSEL IN VAR FOR LATER EVENT BINDING
  heroCarousel.slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: true,
    arrows: false,
    adaptiveHeight: false,
    useTransform: false,
    autoplay: true,
    lazyLoad: "ondemand",
    autoplaySpeed: autoSlideSpeed,
    responsive: [
      {
        breakpoint: 1101,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
