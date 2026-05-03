(function() {
  var TileMaker;

  TileMaker = (function() {

    function TileMaker() {
      var _ref,
        _this = this;
      this.opts = {
        shapes: {
          square: {
            small: {
              available: 50,
              width: 80,
              height: 80
            },
            medium: {
              available: 50,
              width: 120,
              height: 120
            },
            large: {
              available: 50,
              width: 240,
              height: 240
            }
          },
          round: {
            small: {
              available: 50,
              width: 80,
              height: 80
            },
            medium: {
              available: 50,
              width: 120,
              height: 120
            },
            large: {
              available: 50,
              width: 240,
              height: 240
            }
          },
          mixed: {
            small: {
              available: 61,
              width: 80,
              height: 80
            },
            medium: {
              available: 56,
              width: 120,
              height: 120
            },
            large: {
              available: 50,
              width: 240,
              height: 240
            }
          },
        },
        animOptions: {
          swap: {
            fadein: {
              speed: 600,
              amt: 1
            },
            fadeout: {
              speed: 300,
              amt: 0
            }
          }
        },
        machine: $('.tilemachine')
      };
      this.opts.isRetina = (_ref = window.devicePixelRatio > 1) != null ? _ref : {
        "true": false
      };
      this.opts.machine.bind({
        'runDefault': function(event, self) {
          _this._generateTiles(self.shape, self.size);
          return _this._bindTileEvents(self.shape, self.size);
        },
        'updateTiles': function(event, current) {
          _this._generateTiles(current.shape, current.size);
          return _this._bindTileEvents(current.shape, current.size);
        }
      });
    }

    TileMaker.prototype._bindTileEvents = function(shape, size) {
      var images, props, setHover, setSwap, _this;
      props = this._getShapeProps(shape, size);
      _this = this;
      images = $('.image-box');
      setSwap = this.opts.animOptions.swap;
      setHover = this.opts.animOptions.hover;
      return images.click(function(e) {
        var img, newImg, orig, randomInt;
        randomInt = _this._getRandomByLength(props.length);
        img = $(this).find('img');
        orig = parseInt(img.attr('src').split('-')[2].split('.')[0]);
        if (randomInt === orig) {
          randomInt = _this._getRandomByLength(props.length);
        }
        if (_this.opts.isRetina) {
          newImg = "images/tiles/" + shape + "/size-" + props.width + "/tile-" + randomInt + "@2x.png";
        } else {
          newImg = "images/tiles/" + shape + "/size-" + props.width + "/tile-" + randomInt + ".png";
        }
        return img.stop().animate({
          opacity: setSwap.fadeout.amt
        }, setSwap.fadeout.speed).queue(function() {
          img.attr('src', newImg);
          return $(this).dequeue();
        }).animate({
          opacity: setSwap.fadein.amt
        }, setSwap.fadein.speed);
      });
    };

    TileMaker.prototype._generateTiles = function(shape, size) {
      var actualHeight, actualWidth, calculatedHeight, calculatedWidth, columns, container, html, i, images, j, loader, offsetHeader, props, row, rows, topCalculation, values, windowHeight, wrapper, _i, _j,
        _this = this;
      props = this._getShapeProps(shape, size);
      container = $('.tiling-images');
      container.empty();
      container.removeAttr('style');
      windowHeight = $(window).height();
      loader = $('.loader-container').show();
      offsetHeader = $('.header').height();
      values = {};
      values.shape = shape;
      values.width = props.width;
      if (this.opts.isRetina) {
        props.width = props.width * 2;
        props.height = props.height * 2;
      }
      calculatedWidth = container.width() - (props.width / 2);
      calculatedHeight = windowHeight - offsetHeader - (props.height / 3);
      this.opts.machine.height(calculatedHeight);
      columns = Math.floor(calculatedWidth / props.width);
      rows = Math.floor(calculatedHeight / props.height);
      for (i = _i = 1; 1 <= rows ? _i <= rows : _i >= rows; i = 1 <= rows ? ++_i : --_i) {
        wrapper = "<div class='row row-" + i + "'></div>";
        container.append(wrapper);
        row = container.find(".row-" + i);
        for (j = _j = 1; 1 <= columns ? _j <= columns : _j >= columns; j = 1 <= columns ? ++_j : --_j) {
          values.int = this._getRandomByLength(props.length);
          html = this._stringBuilder(values);
          row.append(html);
        }
      }
      actualWidth = columns * props.width;
      actualHeight = rows * props.height;
      topCalculation = this.opts.machine.height() - props.height;
      container.css({
        width: actualWidth,
        height: actualHeight,
        position: 'absolute',
        left: '50%',
        top: '50%',
        marginLeft: -actualWidth / 2,
        marginTop: -topCalculation / 2
      });
      images = $('.image-box img');
      loader.fadeOut(1500);
      return setTimeout(function() {
        $('.tiling-images').delay(3000).removeClass('hide');
        return _this._sparkleTiles(images);
      }, 1500);
    };

    TileMaker.prototype._stringBuilder = function(values) {
      var end, img, src, start;
      start = "<div class='image-box'>";
      end = "</div>";
      img = "<img class='tile' style='opacity:0;'";
      if (this.opts.isRetina) {
        src = "src='images/tiles/" + values.shape + "/size-" + values.width + "/tile-" + values.int + "@2x.png' />";
      } else {
        src = "src='images/tiles/" + values.shape + "/size-" + values.width + "/tile-" + values.int + ".png' />";
      }
      return start + img + src + end;
    };

    TileMaker.prototype._sparkleTiles = function(images) {
      var total;
      total = images.length;
      return images.each(function() {
        var randomInt;
        randomInt = Math.random(10) * 3000;
        return $(this).fadeTo(randomInt, 1);
      });
    };

    TileMaker.prototype._getShapeProps = function(shape, size) {
      return {
        'width': this.opts.shapes[shape][size].width,
        'height': this.opts.shapes[shape][size].height,
        'length': this.opts.shapes[shape][size].available
      };
    };

    TileMaker.prototype._getRandomByLength = function(length) {
      return Math.ceil(Math.random() * length);
    };

    return TileMaker;

  })();

  $(function() {
    var tilemachine;
    return tilemachine = new TileMaker;
  });

}).call(this);
