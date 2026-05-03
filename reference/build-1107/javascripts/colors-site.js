(function() {

  $(function() {
    var Color;
    Color = {
      colors: {
        1: jQuery.Color("#f25c69"),
        2: jQuery.Color("#025959"),
        3: jQuery.Color("#c8d9c7"),
        4: jQuery.Color("#cae9fc"),
        5: jQuery.Color("#f1d96a")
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
