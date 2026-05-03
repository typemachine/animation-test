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
          round: {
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
          }
        },
        animOptions: {
          swap: {
            fadein: {
              speed: 600,
              amt: 1
            },
            fadeout: {
              speed: 600,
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
      calculatedHeight = windowHeight - offsetHeader - (props.height / 2);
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

      if (props.width == 240) {
        topCalculation = (this.opts.machine.height() - props.height) + 80;
      } else if (props.width == 120) {
        topCalculation = (this.opts.machine.height() - props.height) + 40;
      } else if (props.width == 80) {
        topCalculation = this.opts.machine.height() - props.height;
      }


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
(function() {
  var TileApplication;

  TileApplication = (function() {

    function TileApplication() {
      var _ref,
        _this = this;
      this.opts = {
        machine: $('.tilemachine'),
        isMobile: false
      };
      this.opts.isRetina = (_ref = window.devicePixelRatio > 1) != null ? _ref : {
        "true": false
      };
      this.opts.isTouchDevice = function() {
        if (typeof window.ontouchstart !== "undefined") {
          return true;
        } else {
          return false;
        }
      };
      if (this.opts.isTouchDevice) {
        $('.action').tooltip('destroy');
      }
      this._manageDeviceSize();
      this._bindEvents();
      this._enableBackgroundSwap();
      this.opts.machine.trigger('runDefault', this._randomizedSet());
      $(window).resize(function() {
        return _this.opts.machine.trigger('updateTiles', _this._returnCurrent());
      });
    }

    TileApplication.prototype._manageDeviceSize = function() {
      var queries,
        _this = this;
      queries = {
        small: "screen and (max-width: 421px)",
        med: "screen and (max-width: 651px)",
        large: "screen and (min-width: 960px)"
      };
      enquire.register(queries.small, {
        match: function() {
          return _this.opts.isMobile = true;
        },
        unmatch: function() {
          return _this.opts.isMobile = false;
        }
      }).listen(1);
      return enquire.register(queries.large, {
        match: function() {
          return $('.action').tooltip({
            placement: 'bottom'
          });
        },
        unmatch: function() {
          return $('.action').tooltip('destroy');
        }
      }).listen(1);
    };

    TileApplication.prototype._bindEvents = function() {
      var changeBackgroundModal, containers, infoModal, toggles,
        _this = this;
      infoModal = $('.information');
      changeBackgroundModal = $('.change-background');
      containers = $('.toggles li');
      toggles = $('.toggles .toggle');
      $('.info').click(function(e) {
        e.preventDefault();
        return infoModal.modal('toggle');
      });
      $('.change-image').click(function(e) {
        e.preventDefault();
        return changeBackgroundModal.modal('toggle');
      });
      $('.modal').on('hidden', function() {
        $(this).removeClass('error');
        $(this).find('input').val('');
        return $(this).find('.error-notice').hide();
      });
      toggles.click(function(e) {
        var parent, shape;
        e.preventDefault();
        containers.hide();
        parent = $(e.target).parent().next();
        parent.show();
        if (parent.length < 1) {
          containers.hide();
          containers.first().show();
          _this.opts.machine.data('current-shape', 'square');
          return _this.opts.machine.trigger('updateTiles', _this._returnCurrent());
        } else {
          shape = parent.find('.toggle').data('type');
          _this.opts.machine.data('current-shape', shape);
          return _this.opts.machine.trigger('updateTiles', _this._returnCurrent());
        }
      });
      $('.refresh').click(function(e) {
        e.preventDefault();
        return _this.opts.machine.trigger('updateTiles', _this._returnCurrent());
      });
      return $('.resize').click(function(e) {
        e.preventDefault();
        _this._updateCurrent();
        return _this.opts.machine.trigger('updateTiles', _this._returnCurrent());
      });
    };

    TileApplication.prototype._enableBackgroundSwap = function() {
      var action, container, errorMsg, input, menuChangeImage, menuClear;
      container = $('.change-background');
      errorMsg = container.find('.error-notice');
      input = container.find('.input-bg-url');
      action = container.find('.action-changebg');
      menuChangeImage = $('.change-image').parent();
      menuClear = $('.clear-image').parent();
      action.click(function(e) {
        var pattern, url, valid;
        url = input.val();
        pattern = /^(http?|https):\/\/.*(jpeg|jpg|png|gif|bmp)/;
        valid = url.match(pattern);
        if (valid) {
          menuChangeImage.hide();
          menuClear.show();
          $.backstretch(url);
          container.modal('hide');
          return container.removeClass('error');
        } else {
          container.addClass('error');
          return errorMsg.fadeIn();
        }
      });
      return menuClear.click(function(e) {
        var bs;
        e.preventDefault();
        bs = $('#backstretch');
        bs.fadeOut('slow');
        setTimeout(function() {
          return bs.remove();
        }, 1000);
        menuClear.hide();
        return menuChangeImage.show();
      });
    };

    TileApplication.prototype._returnCurrent = function() {
      return {
        shape: this.opts.machine.data('current-shape'),
        size: this.opts.machine.data('current-size')
      };
    };

    TileApplication.prototype._updateCurrent = function() {
      var current, newSize;
      current = this._returnCurrent();
      switch (current.size) {
        case 'small':
          newSize = 'medium';
          break;
        case 'medium':
          newSize = 'large';
          if (this.opts.isMobile || this.opts.isRetina) {
            newSize = 'small';
          }
          break;
        case 'large':
          newSize = 'small';
          break;
        default:
          newSize = 'small';
      }
      return this.opts.machine.data('current-size', newSize);
    };

    TileApplication.prototype._randomizedSet = function() {
      var newShape, newSize, set, shapes, sizes;
      shapes = ['round', 'square', 'mixed'];
      sizes = ['small', 'medium'];
      newShape = this._randomString(shapes);
      newSize = this._randomString(sizes);
      this.opts.machine.data('current-shape', newShape);
      this.opts.machine.data('current-size', newSize);
      $('.toggle').parent().hide();
      $("." + newShape).parent().show();
      set = {
        shape: newShape,
        size: newSize
      };
      return set;
    };

    TileApplication.prototype._randomInteger = function(low, high) {
      return low + Math.floor(Math.random() * (high - low));
    };

    TileApplication.prototype._randomString = function(strings) {
      var len;
      len = strings.length;
      return strings[Math.floor(Math.random() * len)];
    };

    TileApplication.prototype._randomFloat = function(low, high) {
      return low + Math.random() * (high - low);
    };

    return TileApplication;

  })();

  $(function() {
    var app;
    return app = new TileApplication;
  });

}).call(this);
