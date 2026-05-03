(function() {

  $(function() {
    var Color;
    Color = {
      colors: {
        1: jQuery.Color("#f05c69"),
        2: jQuery.Color("#3abba8"),
        3: jQuery.Color("#4e4da0"),
        4: jQuery.Color("#cedee3"),
        5: jQuery.Color("#fee36e")
      },
      init: function() {
        var delay, timer;
        delay = 5000;
        return timer = setInterval($.proxy(this.animate_color, this), delay);
      },
      animate_color: function() {
        var color, duration;
        color = this.return_random(5);
        duration = 30000;
        return $('html').animate({
          backgroundColor: this.colors[color]
        }, duration);
      },
      return_random: function(max) {
        return Math.ceil(Math.random() * max);
      }
    };
    return Color.init();
  });

}).call(this);
