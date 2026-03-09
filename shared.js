// 言語切り替え
$(function () {
  const lang = $("html").attr("lang");
  const langMap = {
    ja: { text: "日本語", class: ".ja" },
    en: { text: "English", class: ".en" },
    fr: { text: "Français", class: ".fr" },
    it: { text: "Italiano", class: ".it" },
    de: { text: "Deutsch", class: ".de" },
    es: { text: "Español", class: ".es" },
    "zh-cmn-Hant": { text: "繁體中文", class: ".zh-tw" },
    "zh-cmn-Hans": { text: "简体中文", class: ".zh-cn" },
    "pt-BR": { text: "Português (Brasil)", class: ".pt-br" },
  };

  if (langMap[lang]) {
    $(".langBox p").text(langMap[lang].text);
    $(`.langBox ul ${langMap[lang].class}`).remove();
  }

  $(".langBox").on("click", function () {
    $(".langBox p").next().slideToggle(0);
  });

  $(document).on("click touchend", function (e) {
    if ($(".langBox ul").is(":visible") && !$(e.target).closest(".langBox").length) {
      $(".langBox p").next().slideToggle(0);
    }
  });

  // 現在のパスを取得
  const currentPath = window.location.pathname;

  // ベースのパスを定義
  const basePath = "/";

  // 言語ごとのパスを定義
  const langPaths = {
    ja: `${basePath}`,
    en: `${basePath}en/`,
    fr: `${basePath}fr/`,
    it: `${basePath}it/`,
    de: `${basePath}de/`,
    es: `${basePath}es/`,
    "zh-cmn-Hant": `${basePath}zh-tw/`,
    "zh-cmn-Hans": `${basePath}zh-cn/`,
    "pt-BR": `${basePath}pt-br/`,
  };

  // 現在のURLにクエリとしてroma=1があるか確認
  const searchParams = new URLSearchParams(window.location.search);
  const hasRomaParam = searchParams.get("rc") === "1";

  // 現在のパスから言語パスを取り除いたページパスを取得
  let pagePath = currentPath.replace(langPaths[lang] || "", "");
  // pagePathの最初が"ja/"になっていたら削除する
  if (pagePath.startsWith("ja/")) {
    pagePath = pagePath.slice(3);
  }

  // 各言語リンクのhref属性を更新
  $(".langBox a").each(function () {
    const langPath = $(this).attr("href");
    // INSERT_YOUR_CODE
    let newHref = basePath + langPath + pagePath;
    if (hasRomaParam) {
      // hrefにすでにクエリがある場合は&、なければ?で追加
      newHref += (newHref.indexOf('?') === -1 ? '?' : '&') + 'rc=1';
    }
    $(this).attr("href", newHref);
  });
});

// グローバルメニュー関連
$(function () {
  // 展開メニュー処理
  $(".btnMenu").click(function () {
    $(".navArea nav").addClass("opens");
  });
  $(".btnClose").click(function () {
    $(".navArea nav").removeClass("opens");
  });
  $(window).scroll(function () {
    if ($(window).scrollTop() > 50) {
      $(".btnMenu,.navArea nav").addClass("sc");
    } else {
      $(".btnMenu,.navArea nav").removeClass("sc");
    }
  });

  // ナビカレント処理
  var bodyId = $("body").attr("id");
  var bodyClass = "";
  if ($("body").attr("class")) {
    bodyClass = $("body").attr("class").split(" ")[0];
  }
  var contentClass = "";
  if ($(".content").attr("class")) {
    var classes = $(".content").attr("class").split(" ");
    contentClass = classes[classes.length - 1];
  }

  $(".nav li").each(function () {
    if ($(this).hasClass(bodyId)) {
      $(this).addClass("current");
    }
  });
  $(".subNav ul li").each(function () {
    if ($(this).hasClass(bodyClass)) {
      $(this).addClass("current");
    }
  });
  $("#teamInfo .sideBox ul li").each(function () {
    if ($(this).hasClass(contentClass)) {
      $(this).addClass("current");
    }
  });
});

// スクロールのドラッグ有効化
jQuery.prototype.mousedragscrollable = function () {
  let target;
  $(this).each(function (i, e) {
    $(e).mousedown(function (event) {
      event.preventDefault();
      target = $(e);
      $(e).data({
        down: true,
        move: false,
        x: event.clientX,
        y: event.clientY,
        scrollleft: $(e).scrollLeft(),
        scrolltop: $(e).scrollTop(),
      });
      return false;
    });
    $(e).click(function (event) {
      if ($(e).data("move")) {
        return false;
      }
    });
  });
  $(document)
    .mousemove(function (event) {
      if ($(target).data("down")) {
        event.preventDefault();
        let move_x = $(target).data("x") - event.clientX;
        let move_y = $(target).data("y") - event.clientY;
        if (move_x !== 0 || move_y !== 0) {
          $(target).data("move", true);
        } else {
          return;
        }
        $(target).scrollLeft($(target).data("scrollleft") + move_x);
        $(target).scrollTop($(target).data("scrolltop") + move_y);
        return false;
      }
    })
    .mouseup(function (event) {
      $(target).data("down", false);
      return false;
    });
};
// スクロールバーが出ているときだけドラッグスクロールを有効化
$(window).on("load resize", function () {
  var $charaList = $(".charaListResult");
  if ($charaList.get(0) && ($charaList.get(0).scrollWidth > $charaList.get(0).clientWidth || $charaList.get(0).scrollHeight > $charaList.get(0).clientHeight)) {
    $charaList.mousedragscrollable();
    $charaList.addClass("glab");
  } else {
    $charaList.removeClass("glab");
  }
});

// スクロールヒント
new ScrollHint(".charaListResult", {
  suggestiveShadow: true,
  i18n: {
    scrollable: "スクロールできます", //表示されるテキストを変更
  },
});

// フィルター表示関連（イベントの多重バインド防止＆最適化）
$(function () {
  // セレクトボックスをクリアする共通関数
  function clearFilterSelect(index) {
    const $select = $(".filterBox .filterSelect > li").eq(index).find("select");
    $select.val(null).trigger("change");
    // caret-color: auto でカーソルを再表示
    $select.parent().find(".select2-search__field").css("caret-color", "auto");
  }

  $(".btnFilter").on("click", function () {
    $(".filterBox").slideToggle(200);
    $(this).toggleClass("active");
  });

  // フィルターを閉じる
  $("#charaList .filterBox").hide();
  $("#charaList .btnFilter").removeClass("active");

  // 閉じるボタンのイベントは一度だけバインド
  $(document).on("click", ".filterBox .filterSelect li .close", function () {
    const $li = $(this).closest("li");
    const index = $li.index();
    $li.slideUp(200, function () {
      // すべて非表示なら.mbクラスを削除
      if ($li.siblings(":visible").length === 0 && !$li.is(":visible")) {
        $(".filterBox .filter").removeClass("mb");
      }
    });
    $(".filterBox .filter li").eq(index).removeClass("active");
    //選択されたセレクトボックスをクリアする
    clearFilterSelect(index);
  });

  // フィルターリストのクリック
  $(".filterBox .filter li").on("click", function () {
    const $this = $(this);
    const index = $this.index();
    $(".filterBox .filter").addClass("mb");
    $this.toggleClass("active");
    $(".filterBox .filterSelect > li").eq(index).slideToggle(200);
    //選択されたセレクトボックスをクリアする
    clearFilterSelect(index);
  });

  $(".btnDetail").on("click", function () {
    $(".sideBox .filterParamBox").slideToggle(200).show();
    $(".sideBox .tabBox").slideToggle(200).show();
    $(this).toggleClass("active");
  });
});

// セレクトボックスの検索／複数選択機能
$(function () {
  $(".selectSearch").each(function () {
    const placeholder = $(this).attr('text-placeholder');
    const errormsg = $(this).attr('text-err');
    $(this).select2({
      placeholder: placeholder,
      language: {
        noResults: function () {
          return errormsg;
        },
      },
      //allowClear: true,
    });
  });
  // 選択後にカーソルを非表示にする
  $(".selectSearch").on("select2:select", function (e) {
    $(this).parent().find(".select2-search__field").css("caret-color", "transparent");
  });
  // 選択解除時に全て未選択ならカーソルを再表示
  $(".selectSearch").on("select2:unselect", function (e) {
    if (!$(this).val() || $(this).val().length === 0) {
      $(this).parent().find(".select2-search__field").css("caret-color", "auto");
    }
  });
});

// マイチーム関連処理
$(function () {
  // フォーメーションの表示切り替え
  $(".formationSelect").on("change", function () {
    var selectedIndex = $(this).prop("selectedIndex");
    $(".formation").each(function (index) {
      if (index === selectedIndex) {
        $(this).fadeIn();
      } else {
        $(this).hide();
      }
    });
  });

  // モーダル表示・非表示の共通関数
  function showModal(...selectors) {
    $(selectors.join(", ")).fadeIn();
  }
  function hideModal(...selectors) {
    $(selectors.join(", ")).fadeOut();
  }

  // // フォーメーション選択でマイチームモーダル表示
  // $(document).on("click", ".formation li", function () {
  //   showModal(".myTeamModal", ".bgModal");
  // });

  // // マイチームモーダルを閉じる処理
  // $(document).on("click", ".myTeamModal .closeBtn, .myTeamModal ul li", function (e) {
  //   hideModal(".myTeamModal", ".bgModal");
  //   e.stopPropagation();
  // });

  // // 削除ボタンで削除確認モーダル表示
  // $(document).on("click", ".memberBox .removeBtn", function () {
  //   showModal(".myTeamDeleteModal", ".bgModal");
  // });

  // // リセットボタンでリセット確認モーダル表示
  // $(document).on("click", ".memberBox .btnReset", function () {
  //   showModal(".myTeamResetModal", ".bgModal");
  // });

  // // 削除確認モーダルを閉じる処理
  // $(document).on("click", ".myTeamDeleteModal .closeBtn, .myTeamDeleteModal .deleteBtn, .myTeamResetModal .closeBtn, .myTeamResetModal .deleteBtn", function (e) {
  //   hideModal(".myTeamDeleteModal", ".myTeamResetModal", ".bgModal");
  //   e.stopPropagation();
  // });

  // マイチーム上限エラーで通知モーダル表示
  $(document).on("click", ".charaListResult .errorTxt", function () {
    showModal(".myTeamLimitModal", ".bgModal");
  });

  // マイチーム上限エラーで通知モーダルを閉じる処理
  $(document).on("click", ".myTeamLimitModal .closeBtn", function (e) {
    hideModal(".myTeamLimitModal", ".bgModal");
    e.stopPropagation();
  });

  // 背景モーダルクリック時は全モーダルを閉じる
  $(document).on("click", ".bgModal", function () {
    hideModal(".myTeamModal", ".myTeamDeleteModal", ".myTeamResetModal", ".myTeamLimitModal", ".bgModal");
  });
});

$(function () {
  // マイチームガイドのモーダル表示（colorbox）
  $(".modal_guide").click(function () {
    $("body").addClass("myTeamGuideModal");
    var iWidth = $(window).width() * 0.96;
    if ($(window).width() >= 1906) {
      var mWidth = $(window).width() * 0.36;
    } else {
      var mWidth = 560;
    }
    $(".modal_guide").colorbox({
      inline: true,
      reposition: false,
      innerWidth: iWidth,
      maxWidth: mWidth,
      onComplete: function () {
        $("#cboxClose").fadeIn();
      },
      onClosed: function () {
        $("#cboxClose").fadeOut();
        $("body").removeClass("myTeamGuideModal");
      },
    });
  });

  $(document).on("click", ".btnStart", function () {
    $.colorbox.close();
  });

  $(".myTeamModal ul li,.memberBox ul li").each(function () {
    if ($(this).hasClass("selected") || $(this).hasClass("placed-elsewhere")) {
      $(this).find("div").addClass("wBox");
    }
  });
});

//モーダルムービー（colorbox）
$(function () {
  function openModal(selector, options) {
    var iWidth = $(window).width() * 0.96;
    var mWidth, mHeight;
    if ($(window).width() >= 1906) {
      mWidth = $(window).width() * 0.6;
      mHeight = mWidth * 0.5625 + 96;
    } else {
      mWidth = 1100;
      mHeight = 652;
    }
    var colorboxOptions = Object.assign(
      {
        fastIframe: false,
        innerWidth: iWidth,
        innerHeight: iWidth * 0.5625,
        maxWidth: mWidth,
        maxHeight: mHeight,
        reposition: false,
        returnFocus: false,
        onComplete: function () {
          $("#cboxClose").fadeIn();

          // モーダル表示完了後にvideoを再初期化
          // video.jsのプレイヤーを再初期化
          if (typeof videojs !== "undefined" && document.getElementById("videoSkill")) {
            var player = videojs("videoSkill");
            player.pause();
            player.currentTime(0);
            player.load(); // サムネイル（ポスター画像）を再表示
          }

          // 通常のvideoタグも再初期化
          $(selector)
            .find("video")
            .each(function () {
              this.pause();
              this.currentTime = 0;
              this.load(); // 動画を再読み込み
            });
        },
        onClosed: function () {
          $("#cboxClose").fadeOut();
          $("body").removeClass(options.bodyClass);
          // .modal_inline内のvideoタグを停止・リセット
          // video.jsのプレイヤーも停止・リセット
          if (typeof videojs !== "undefined" && document.getElementById("videoSkill")) {
            var player = videojs("videoSkill");
            player.pause();
            setTimeout(function () {
              player.currentTime(0);
              player.load(); // サムネイル（ポスター画像）を再表示
            }, 100);
          }
          // 通常のvideoタグも停止・リセット（念のため）
          $(selector)
            .find("video")
            .each(function () {
              this.pause();
              this.currentTime = 0;
            });
        },
      },
      options
    );
    $(selector).colorbox(colorboxOptions);
  }

  $(".modal_movie").on("click", function () {
    $("body").addClass("modalMovie");
    openModal(".modal_movie", { iframe: true, bodyClass: "modalMovie" });
  });

  $(".modal_inline").on("click", function () {
    var movieUrl = this.getAttribute("data-movie-url");
    var webmUrl = movieUrl.replace(/\.([a-z0-9]+)$/, ".webm");
    var mp4Url = movieUrl.replace(/\.([a-z0-9]+)$/, ".mp4");
    var posterUrl = this.getAttribute("data-poster-url");

    // video.jsプレイヤーをリロードして新しいソースを読み込み
    if (typeof videojs !== "undefined" && document.getElementById("videoSkill")) {
      var elemVideoSkill = document.getElementById("videoSkill_html5_api");
      if (elemVideoSkill)
      {
        elemVideoSkill.setAttribute("poster", posterUrl);
      }
      var player = videojs("videoSkill");
      player.src([
        { type: "video/webm", src: webmUrl },
        { type: "video/mp4",  src: mp4Url  }
      ]);
      player.load();
    }
        
    $("body").addClass("modalInline");
    openModal(".modal_inline", {
      inline: true,
      bodyClass: "modalInline",
    });
  });
});

// video.js関連処理
$(function () {
  if(typeof videojs == "undefined" || !document.getElementById("videoSkill")) { return; }
  
  var player = videojs("videoSkill");
  // タッチデバイスの場合、タップで再生／停止を切り替え
  player.ready(function () {
    // デフォルト音量を50%に設定
    player.volume(0.5);
    var videoEl = document.getElementById("videoSkill_html5_api");
    if (videoEl) {
      videoEl.addEventListener("touchend", function (e) {
        e.preventDefault();
        if (player.paused()) {
          player.play();
        } else {
          player.pause();
        }
      });
    }
  });

  // 再生開始時
  player.on("play", function () {
    var btn = document.querySelector(".vjs-big-play-button");
    if (btn) {
      btn.style.display = "none";
    }
  });

  // 停止時は何もしない
  player.on("pause", function () {
    var btn = document.querySelector(".vjs-big-play-button");
    if (btn) {
      btn.style.display = "";
    }
  });

  // 再生終了時にplayer.load()でポスター画像を再表示
  player.on("ended", function () {
    player.load(); // ビデオをリロードしてポスター画像を再表示
    var btn = document.querySelector(".vjs-big-play-button");
    if (btn) {
      btn.style.display = "";
    }
  });
});

// 高さ揃え関連処理
$(window).on("load resize", function () {
  var $window = $(window);
  var width = $window.width();
  var tileCountA = width <= 751 ? 1 : width <= 1185 ? 2 : 3;
  var tileCountB = width <= 751 ? 1 : 2;

  $(".itemListBox.uniform").each(function () {
    $(this).find("li .detailBox").tile(tileCountA);
  });

  $(".itemListBox:not(.uniform) li,.skillListBox li").each(function () {
    $(this).find(".other .main dd").tile(tileCountB);
  });

  $("#soccerFormation .formationBox .other").each(function () {
    $(this).find("li dd").tile(tileCountA);
  });

  $("#soccerGameList .resultBox .harfBox .basicList").each(function () {
    $(this).find("li dd").tile(tileCountA);
  });
});

// アンカーリンク処理
$(".anchor").click(function () {
  var speed = 400;
  var headerHight = 20;
  var href = $(this).attr("href");
  var target = $(href == "#" || href == "" ? "html" : href);
  var position = target.offset().top - headerHight;
  $("body,html").animate({ scrollTop: position }, speed, "swing");
  return false;
});

// チームアコーディオン処理
$(".teamBox li dt").click(function () {
  $(this).toggleClass("open");
  $(this).next("dd").slideToggle();
});

$("#teamInfo .sideBox h4").click(function () {
  $(this).toggleClass("open");
  $(this).next("ul").slideToggle();
});

// チームタブ切り替え処理
$("#teamInfo .resultBox .tabBox li").on("click", function () {
  var $this = $(this);
  if ($this.hasClass("current")) return;
  var index = $this.index();
  $this.addClass("current").siblings().removeClass("current");
  var $details = $("#teamInfo .resultBox .detailBox > li");
  $details.stop(true, true).hide().eq(index).fadeIn();
});

// 試合設定検索タブ切り替え処理
$("#soccerGameList .sideBox .tabBox li").on("click", function () {
  var $this = $(this);
  if ($this.hasClass("current")) return;
  var index = $this.index();
  $this.addClass("current").siblings().removeClass("current");
  var $details = $("#soccerGameList .sideBox .filterParamBoxList > li");
  $details.stop(true, true).hide().eq(index).fadeIn();
});

// 試合設定報酬アイテムタブ切り替え処理
$("#soccerGameList .itemListBox > li .tabBox > ul > li").on("click", function () {
  var $this = $(this);
  if ($this.hasClass("current")) return;
  var index = $this.index();
  $this.addClass("current").siblings().removeClass("current");
  var $parent = $this.closest(".itemListBox > li");
  var $details = $parent.find(".tabDetailBox > ul > li");
  $details.stop(true, true).hide().eq(index).fadeIn();
});

// ガイドモーダル関連処理
$(function () {
  const $modalGuide = $(".modalGuide");
  const $bgModalGuide = $(".bgModalGuide");
  const $guideMainLis = $(".guideMain > li");
  const $guideNavLis = $(".guideNav li");

  // guideNav liとguideMain liの連動関数
  function syncGuideNav(index) {
    $guideMainLis.hide().eq(index).fadeIn();
    $guideNavLis.removeClass("current").eq(index).addClass("current");
  }

  // ガイドモーダルを開く
  $(document).on("click", ".btnGuide", function () {
    $modalGuide.add($bgModalGuide).fadeIn();
    syncGuideNav(0);
  });

  // スクロールしたら.btnGuideを非表示にする
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 400) {
      $(".btnGuide").fadeOut();
    } else {
      $(".btnGuide").fadeIn();
    }
  });

  // ガイドモーダルを閉じる
  $(document).on("click", ".btnClose, .bgModalGuide,.btnStart", function () {
    $modalGuide.add($bgModalGuide).fadeOut();
  });

  // ガイド内の「次へ」などのボタン
  $(document).on("click", ".btnNext", function () {
    const $li = $(this).closest("li");
    const index = $li.index();
    $li.hide();
    const nextIndex = index + 1;
    if (nextIndex < $guideMainLis.length) {
      syncGuideNav(nextIndex);
    }
  });

  // guideNav liクリックでguideMain liと連動
  $guideNavLis.on("click", function () {
    const index = $(this).index();
    syncGuideNav(index);
  });
});

// マイチームの文字サイズ関連処理
$(function () {
  $("#myTeam .formationList div p").each(function () {
    var text = $(this).text();

    // 「(」の前で改行を入れる
    var newText = text.replace(/\(/g, "<br>(");
    $(this).html(newText);

    // アルファベット対応
    if (/^[A-Za-z0-9\s\-]+$/.test(text)) {
      $(this).addClass("alphabet");
    }
    // 日本語対応（8文字以上でクラス付与）
    if (/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(text) && text.length >= 8) {
      $(this).addClass("jpTxt");
    }
  });
});

// シークレット画像関連処理
$(function () {
  function addSecretClass(selector, secretImageName) {
    $(selector).each(function () {
      const $item = $(this);
      const imgSrc = $item.find("img").attr("src");
      if (imgSrc && imgSrc.includes(secretImageName)) {
        $item.addClass("secret");
      }
    });
  }
  // アイテム関連
  addSecretClass(".itemListBox .item", "icn_secret_item");
  // 映像関連
  addSecretClass(".skillListBox .movie", "thum_secret_special-move");
});

// キャラクターページのマイチームボタン関連
$(function () {
  if ($("body").attr("id") !== "charaList") return;

  const $btnMyTeamFixed = $(".btnMyTeamFixed");
  const $searchArea = $(".searchArea");

  if ($btnMyTeamFixed.length === 0 || $searchArea.length === 0) return;

  const searchAreaTop = $searchArea.offset().top;
  let isFixed = false; // 状態をキャッシュしてDOM操作を最小化

  $(window).on("scroll", function () {
    const scrollTop = $(this).scrollTop();
    const shouldBeFixed = scrollTop >= searchAreaTop;

    // 状態が変わった時のみDOM操作を実行
    if (shouldBeFixed !== isFixed) {
      isFixed = shouldBeFixed;
      $btnMyTeamFixed.toggleClass("fix", isFixed);
    }
  });
});

// 入手方法アコーディオン
$(document).on("click", ".getTxt > dt", function () {
  $(this).closest(".getTxt").toggleClass("open");
  $(this).next("dd").slideToggle();
});
