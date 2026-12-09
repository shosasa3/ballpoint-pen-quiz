/***********************************************************


	OKBボールペンシルエット

  TODO:
  - フォントライセンス表示


***********************************************************/

//phina.js をグローバル領域に展開
phina.globalize();

// 画面サイズ（16:9）
let SCREEN_WIDTH   = 960;
let SCREEN_HEIGHT  = 540;

/******************************************

	アセット関連

******************************************/
// ボールペンデータ
let PEN_LIST = [
	{ name: "pen1", image: "./images/pen1.png", silhouette: "./images/pen1_sil.png", hint: "./images/pen1_hint.png", title: "モノグフライト 水性ゲルボールペン", maker: "トンボ鉛筆", description:"人気のモノグラフシリーズ最新作", url:"https://www.tombow.com/products/monograph_lite_bj/" },
	{ name: "pen2", image: "./images/pen2.png", silhouette: "./images/pen2_sil.png", hint: "./images/pen2_hint.png", title: "Juice+（ジュースプラス）", maker: "パイロット", description:"シナジーチップを100円台で！", url:"https://www.pilot.co.jp/promotion/juiceplus/"},
	{ name: "pen3", image: "./images/pen3.png", silhouette: "./images/pen3_sil.png", hint: "./images/pen3_hint.png", title: "ケセラボールペン", maker: "KAYOU", description:"新たな「消せるボールペン」爆誕！", url:"https://sailor.co.jp/product/81-5800/"},
  { name: "pen4", image: "./images/pen4.png", silhouette: "./images/pen4_sil.png", hint: "./images/pen4_hint.png", title: "Fleura（フルーラ）", maker: "三菱鉛筆", description:"人懐っこいのに品がある", url:"https://kayouplus.com/lineup/fleura/" },
  { name: "pen5", image: "./images/pen5.png", silhouette: "./images/pen5_sil.png", hint: "./images/pen5_hint.png", title: "&knot カラビナ付きボールペン ジェットストリームインサイド", maker: "トンボ鉛筆", description:"持ち運びボールペンの最適解2026", url:"https://www.mpuni.co.jp/products/ballpoint_pens/ballpoint/andknot.html" },
  { name: "pen6", image: "./images/pen6.png", silhouette: "./images/pen6_sil.png", hint: "./images/pen6_hint.png", title: "アートペン", maker: "PENON（ペノン）", description:"手の中に、世界の名画を。", url:"https://shop.penon.co.jp/view/category/artpen" },
  { name: "pen7", image: "./images/pen7.png", silhouette: "./images/pen7_sil.png", hint: "./images/pen7_hint.png", title: "エナージェル インフリー", maker: "ぺんてる（アストラム）", description:"ゲルインクボールペン界の王者はこれ！", url:"https://www.pentel.co.jp/products/ballpointpen/energel_infree/" },
  { name: "pen8", image: "./images/pen8.png", silhouette: "./images/pen8_sil.png", hint: "./images/pen8_hint.png", title: "エナージェル ユーロ", maker: "ぺんてる（アストラム）", description:"キャップ式で安定感のあるユーロモデル", url:"https://www.pentel.co.jp/products/ballpointpen/energel_euro/" },
  { name: "pen9", image: "./images/pen9.png", silhouette: "./images/pen9_sil.png", hint: "./images/pen9_hint.png", title: "エナージェル フィログラフィ", maker: "ぺんてる（アストラム）", description:"実用性とオトナ感を両立したハイエンドモデル", url:"https://www.pentel.co.jp/products/ballpointpen/energel_philography/" },
  { name: "pen10", image: "./images/pen10.png", silhouette: "./images/pen10_sil.png", hint: "./images/pen10_hint.png", title: "ゲルインクボールペンME", maker: "コクヨ", description:"推し色を楽しむコーディネート文具", url:"https://www.kokuyo.com/stationery/category/writing/ballpoint-pen/8015/" },
  { name: "pen11", image: "./images/pen11.png", silhouette: "./images/pen11_sil.png", hint: "./images/pen11_hint.png", title: "サクラクラフトラボ 005", maker: "サクラクレパス", description:"これぞ日本の高級「サクラ」ペン！", url:"https://craft.lab.craypas.com/005.html" },
  { name: "pen12", image: "./images/pen12.png", silhouette: "./images/pen12_sil.png", hint: "./images/pen12_hint.png", title: "サラサクリップ", maker: "ゼブラ", description:"若者から絶大な支持を受ける“裏王者”", url:"https://www.zebra.co.jp/pro/detail/sarasa-clip/" },
  { name: "pen13", image: "./images/pen13.png", silhouette: "./images/pen13_sil.png", hint: "./images/pen13_hint.png", title: "サラサグランド", maker: "ゼブラ", description:"人気のサラサの“オトナモデル”", url:"https://www.zebra.co.jp/pro/detail/sarasagrand/" },
  { name: "pen14", image: "./images/pen14.png", silhouette: "./images/pen14_sil.png", hint: "./images/pen14_hint.png", title: "サラサR", maker: "ゼブラ", description:"「R（令和）」の時代に「R（リニューアル）」", url:"https://www.zebra.co.jp/pro/detail/sarasa-r/" },
  { name: "pen15", image: "./images/pen15.png", silhouette: "./images/pen15_sil.png", hint: "./images/pen15_hint.png", title: "ローラーゲルGS02", maker: "OHTO（オート）", description:"キリッとハンサムな美フォルムペン", url:"https://ohto.co.jp/?product=gs02" },
  { name: "pen16", image: "./images/pen16.png", silhouette: "./images/pen16_sil.png", hint: "./images/pen16_hint.png", title: "キャップノックゲルボールペンGP-1", maker: "アンテリック", description:"レトロな振りして中身はしっかり現代っ子", url:"https://anterique.com/gel-ink-ball-point-pen/" },
  { name: "pen17", image: "./images/pen17.png", silhouette: "./images/pen17_sil.png", hint: "./images/pen17_hint.png", title: "ジュースアップ 04 / 05", maker: "パイロット", description:"現代ゲルインクペンのトップランナー", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100000942" },
  { name: "pen18", image: "./images/pen18.png", silhouette: "./images/pen18_sil.png", hint: "./images/pen18_hint.png", title: "TUZU（ツヅ） ボールペン", maker: "セーラー万年筆", description:"高級感と柔らかさの両立、意外とレア", url:"https://sailor.co.jp/product/81-0241/" },
  { name: "pen19", image: "./images/pen19.png", silhouette: "./images/pen19_sil.png", hint: "./images/pen19_hint.png", title: "ハイテックC04", maker: "パイロット", description:"これが元祖「カリカリ系」！", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100000892" },
  { name: "pen20", image: "./images/pen20.png", silhouette: "./images/pen20_sil.png", hint: "./images/pen20_hint.png", title: "フリクションボールノックゾーン07", maker: "パイロット", description:"消せるボールペン、2.0へ。", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100003273" },
  { name: "pen21", image: "./images/pen21.png", silhouette: "./images/pen21_sil.png", hint: "./images/pen21_hint.png", title: "ボールサイン iD シングル", maker: "サクラクレパス", description:"見た目も書き味もさすがの知能派", url:"https://www.craypas.co.jp/products/ball/001/0141/256812.html" },
  { name: "pen22", image: "./images/pen22.png", silhouette: "./images/pen22_sil.png", hint: "./images/pen22_hint.png", title: "ユニボール シグノ", maker: "三菱鉛筆", description:"硬質な書き味はまさに質実剛健", url:"https://www.mpuni.co.jp/products/ballpoint_pens/gel/signo/signo.html" },
  { name: "pen23", image: "./images/pen23.png", silhouette: "./images/pen23_sil.png", hint: "./images/pen23_hint.png", title: "ユニボール シグノ RT1", maker: "三菱鉛筆", description:"バランスのとれたオールラウンダー", url:"https://www.mpuni.co.jp/products/ballpoint_pens/gel/signo/rt1.html" },
  { name: "pen24", image: "./images/pen24.png", silhouette: "./images/pen24_sil.png", hint: "./images/pen24_hint.png", title: "ユニボール シグノ 307", maker: "三菱鉛筆", description:"カスレ知らずの速書きマスター", url:"https://www.mpuni.co.jp/products/ballpoint_pens/gel/signo/307.html" },
  { name: "pen25", image: "./images/pen25.png", silhouette: "./images/pen25_sil.png", hint: "./images/pen25_hint.png", title: "ユニボール ワン F", maker: "三菱鉛筆", description:"極上ボディの使い心地をFeelしろ", url:"https://www.mpuni.co.jp/products/ballpoint_pens/gel/uniball_one/one_f.html" },
  { name: "pen26", image: "./images/pen26.png", silhouette: "./images/pen26_sil.png", hint: "./images/pen26_hint.png", title: "アクロ300 0.5極細", maker: "パイロット", description:"震撼せよ。この価格でこれはヤバイ！", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100000599" },
  { name: "pen27", image: "./images/pen27.png", silhouette: "./images/pen27_sil.png", hint: "./images/pen27_hint.png", title: "アクロボール150 0.7細字", maker: "パイロット", description:"初代低粘度油性インク、もう一方の雄", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100000572" },
  { name: "pen28", image: "./images/pen28.png", silhouette: "./images/pen28_sil.png", hint: "./images/pen28_hint.png", title: "エアプレス", maker: "トンボ鉛筆", description:"逆さま筆記でもグイグイ書ける加圧式", url:"https://www.tombow.com/products/airpress/" },
  { name: "pen29", image: "./images/pen29.png", silhouette: "./images/pen29_sil.png", hint: "./images/pen29_hint.png", title: "Calme（カルム）", maker: "ぺんてる（アストラム）", description:"心がととのう「静音ペン」", url:"https://www.pentel.co.jp/products/ballpointpen/calme/" },
  { name: "pen30", image: "./images/pen30.png", silhouette: "./images/pen30_sil.png", hint: "./images/pen30_hint.png", title: "クリスタル オリジナルファイン 0.8", maker: "BIC（ビック）", description:"目指せ、ボールペン界の「新女王」", url:"https://www.bic-japan.co.jp/products/stationery/ballpen_oil_based_cap/" },
  { name: "pen31", image: "./images/pen31.png", silhouette: "./images/pen31_sil.png", hint: "./images/pen31_hint.png", title: " G-FREE（ジーフリー） 0.7 ボールペン", maker: "セーラー万年筆", description:"ノックに技あり。隠れた変態ボールペン", url:"https://sailor.co.jp/product/16-5222/" },
  { name: "pen32", image: "./images/pen32.png", silhouette: "./images/pen32_sil.png", hint: "./images/pen32_hint.png", title: "ジェットストリーム エッジ", maker: "三菱鉛筆", description:"使いこなせるか？ クセ強な激細ペン", url:"https://www.mpuni.co.jp/products/ballpoint_pens/jetstream/jetstream_edge/edge.html" },
  { name: "pen33", image: "./images/pen33.png", silhouette: "./images/pen33_sil.png", hint: "./images/pen33_hint.png", title: "ジェットストリーム シングル（Lite touch ink搭載）", maker: "三菱鉛筆", description:"第二代OKB王者、2連覇なるか!?", url:"https://www.mpuni.co.jp/products/ballpoint_pens/jetstream/jetstream/lt_standard.html" },
  { name: "pen34", image: "./images/pen34.png", silhouette: "./images/pen34_sil.png", hint: "./images/pen34_hint.png", title: "ジェットストリーム スタンダード", maker: "三菱鉛筆", description:"王者の座、奪還なるか!?", url:"https://www.mpuni.co.jp/products/ballpoint_pens/jetstream/jetstream/standard.html" },
  { name: "pen35", image: "./images/pen35.png", silhouette: "./images/pen35_sil.png", hint: "./images/pen35_hint.png", title: "ジョッター ブラックCT ボールペン", maker: "パーカー", description:"ノックボールペンの名作 since 1954", url:"https://www.parker-japan.jp/product-page/w-b-u-b-nct-y" },
  { name: "pen36", image: "./images/pen36.png", silhouette: "./images/pen36_sil.png", hint: "./images/pen36_hint.png", title: "ドクターグリップ Gスペック ソフトグリップ", maker: "パイロット", description:"学生時代には大変お世話になりました", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100000631" },
  { name: "pen37", image: "./images/pen37.png", silhouette: "./images/pen37_sil.png", hint: "./images/pen37_hint.png", title: "パワータンク スタンダード", maker: "三菱鉛筆", description:"受領サインや校正作業にオススメです", url:"https://www.mpuni.co.jp/products/ballpoint_pens/ballpoint/powertank/standerd.html" },
  { name: "pen38", image: "./images/pen38.png", silhouette: "./images/pen38_sil.png", hint: "./images/pen38_hint.png", title: "ブレン 0.5 / 0.7", maker: "ゼブラ", description:"2020年代の主役はもらった", url:"https://www.zebra.co.jp/pro/detail/blen/" },
  { name: "pen39", image: "./images/pen39.png", silhouette: "./images/pen39_sil.png", hint: "./images/pen39_hint.png", title: "ブレンＵ（ユー） 0.7", maker: "ゼブラ", description:"ブレないブレンが真っ直ぐに進化しました。", url:"https://www.zebra.co.jp/pro/detail/blen_u/" },
  { name: "pen40", image: "./images/pen40.png", silhouette: "./images/pen40_sil.png", hint: "./images/pen40_hint.png", title: "FLOATUNE（フローチューン）", maker: "ぺんてる（アストラム）", description:"これ本当に油性なの!?　新次元のなめらかインク！", url:"https://www.pentel.co.jp/products/ballpointpen/floatune/" },
  { name: "pen41", image: "./images/pen41.png", silhouette: "./images/pen41_sil.png", hint: "./images/pen41_hint.png", title: "モノグラフライト 油性ボールペン", maker: "トンボ鉛筆", description:"この激細油性、唯一無二", url:"https://www.tombow.com/products/monograph_lite/" },
  { name: "pen42", image: "./images/pen42.png", silhouette: "./images/pen42_sil.png", hint: "./images/pen42_hint.png", title: "LAMY safari JETSTREAM INSIDE（ラミーサファリ・ジェットストリームインサイド）", maker: "LAMY", description:"文具界最高峰のコラボがついに爆誕!!", url:"https://www.lamy.com/ja-jp/lamy-safari-jetstream" },
  { name: "pen43", image: "./images/pen43.png", silhouette: "./images/pen43_sil.png", hint: "./images/pen43_hint.png", title: "水性ボールペン CR01", maker: "OHTO（オート）", description:"見た目も滑らかさも別格の「黒」", url:"https://ohto.co.jp/?product=cr01" },
  { name: "pen44", image: "./images/pen44.png", silhouette: "./images/pen44_sil.png", hint: "./images/pen44_hint.png", title: "Vコーン", maker: "パイロット", description:"Simple is BEAUTIFUL", url:"https://webcatalog.pilot.co.jp/products/DispDetail.do?volumeName=00004&itemID=t000100001085" },
  { name: "pen45", image: "./images/pen45.png", silhouette: "./images/pen45_sil.png", hint: "./images/pen45_hint.png", title: "水性ボールペン 筆ボール", maker: "OHTO（オート）", description:"これはボールペンやない、筆や！！", url:"https://ohto.co.jp/?product=%E7%AD%86%E3%83%9C%E3%83%BC%E3%83%AB" },
  { name: "pen46", image: "./images/pen46.png", silhouette: "./images/pen46_sil.png", hint: "./images/pen46_hint.png", title: "ボールPentel", maker: "ぺんてる（アストラム）", description:"「和」を感じるやわらぎペン", url:"https://www.pentel.co.jp/about/design/740195/" },
  { name: "pen47", image: "./images/pen47.png", silhouette: "./images/pen47_sil.png", hint: "./images/pen47_hint.png", title: " ローラーボールペン One Hybrid（ワンハイブリッド） C", maker: "シュナイダー", description:"ドイツの老舗が送り出す現代型水性ペン", url:"https://geetex.co.jp/schneider/snd-onehn/" },
  { name: "pen48", image: "./images/pen48.png", silhouette: "./images/pen48_sil.png", hint: "./images/pen48_hint.png", title: "ユニボール ゼント スタンダードモデル", maker: "三菱鉛筆", description:"水性インク、新時代宣言。", url:"https://www.mpuni.co.jp/products/ballpoint_pens/roller/zento/ubnzsc.html" },
];

// アセット
let ASSETS = {
	image: {},
  font: {},
  sound: {},
};

PEN_LIST.forEach(function(pen) {
	ASSETS.image[pen.name] = pen.image;
	ASSETS.image[pen.name + "_sil"] = pen.silhouette;
  ASSETS.image[pen.name + "_hint"] = pen.hint;
});
ASSETS.image.background = "./images/background.jpg";

// フォント読み込み
ASSETS.font.GenShin_B = "./fonts/GenShinGothic-P-Bold.ttf";
ASSETS.font.GenShin_H = "./fonts/GenShinGothic-P-Heavy.ttf";
ASSETS.font.GenShin_L = "./fonts/GenShinGothic-P-Light.ttf";
ASSETS.font.GenShin_M = "./fonts/GenShinGothic-P-Medium.ttf";
ASSETS.font.GenShin_R = "./fonts/GenShinGothic-P-Regular.ttf";

// サウンド読み込み
ASSETS.sound.click = './sounds/click.mp3';

/**********************************************************


	TitleScene class
	#タイトル画面


**********************************************************/
phina.define("TitleScene", {
  superClass: "DisplayScene",

  init: function( param ) {
    this.superInit( param );

    let self = this;

    // 背景表示
    let bg = Sprite("background").addChildTo( this ).setPosition( this.gridX.center(), this.gridY.center() ).setScale( 1,1 );

    Label({
      text: "ボールペンシルエットクイズ",
      fontFamily: 'GenShin_B',
      fontSize: 42,
    }).addChildTo( this ).setPosition( this.gridX.center(), 170 );

    // スタートボタン
    let startButton = Button({
      text: "スタート",
      fontFamily: 'GenShin_R',
      width: 200,
      height: 70,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( this.gridX.center()-200, 330 );

    startButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    startButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');

      //ボールペンリスト画面へ移行
      self.exit({
          nextLabel: "list",
          page: 0
      });
    };

    // ランダムボタン
    let randomButton = Button({
      text: "ランダムに出題",
      fontFamily: 'GenShin_R',
      width: 260,
      height: 70,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( this.gridX.center()+200, 330 );
  
    let randomIndex = Math.floor( Math.random() * PEN_LIST.length );
    randomButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    randomButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');

      //ボールペンクイズ画面へ移行
      self.exit({
          nextLabel: "quiz",
          penIndex: randomIndex,
          page: 0
      });
    };

  } // end init

}); // end TitleScene


/**********************************************************


	ListScene class
	#ボールペンリスト表示画面


**********************************************************/
phina.define("ListScene", {
  superClass: "DisplayScene",

  init: function( param ) {
    this.superInit( param );

    let self = this;

    // 背景表示
    let bg = Sprite("background").addChildTo( this ).setPosition( this.gridX.center(), this.gridY.center() ).setScale( 1,1 );

    // 一覧の設定
    this.cols = 3;
    this.rows = 2;
    this.perPage = this.cols * this.rows;

    // ページ数
    this.page = param.page;

    // 画像の配置間隔
    this.startX = 160;
    this.startY = 150;
    this.spacingX = 320;
    this.spacingY = 170;

    // 画像の表示サイズ上限
    this.imageMaxWidth = 240;
    this.imageMaxHeight = 85;

    // 現在表示しているスプライト
    this.penSprites = [];

    // 画面タイトル
    Label({
        text: "ボールペンリスト",
        fontFamily: 'GenShin_B',
        fontSize: 28,
    }).addChildTo( this )
      .setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.1 );

    // ページ表示
    this.pageLabel = Label({
        text: "",
        fontSize: 18,
    }).addChildTo( this )
      .setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.88 );

    // 前のページ ボタン
    let prevButton = Button({
        text: "前へ",
        fontFamily: 'GenShin_R',
        width: 100,
        height: 45,
        fill: '#ffffff',
        fontColor: '#333333',
        stroke: '#333333',
        strokeWidth: 6,
        cornerRadius: 10,
    }).addChildTo( this )
      .setPosition( SCREEN_WIDTH * 0.1, SCREEN_HEIGHT * 0.88 );
    
    prevButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    prevButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');

      if ( self.page > 0 ) {
          self.page --;
          self.showPage();
      }
      else {
        // 1ページ目で前ページボタンを押したら最後のページに移動
        let maxPage = Math.ceil( PEN_LIST.length / self.perPage ) - 1;

        self.page = maxPage;
        self.showPage();
      }
    };

    // 次のページ ボタン
    let nextButton = Button({
        text: "次へ",
        fontFamily: 'GenShin_R',
        width: 100,
        height: 45,
        fill: '#ffffff',
        fontColor: '#333333',
        stroke: '#333333',
        strokeWidth: 6,
        cornerRadius: 10,
    }).addChildTo( this )
      .setPosition( SCREEN_WIDTH * 0.9, SCREEN_HEIGHT * 0.88 );

    nextButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    nextButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;
      
      // サウンド
      SoundManager.play('click');

      let maxPage = Math.ceil( PEN_LIST.length / self.perPage ) - 1;

        if ( self.page < maxPage ) {
            self.page ++;
            self.showPage();
        }
        else {
          // 最後のページで次ページボタンを押したら最初のページに移動
          self.page = 0;
          self.showPage();
        }
    };

      // 最初のページを表示
      this.showPage();
  },

  /*
    @class showPage()
    
    #ページ内のボールペンを表示する  
  */
  showPage: function() {

      // 以前のページの画像を削除
      this.penSprites.forEach( function( sprite ) {
          sprite.remove();
      });

      this.penSprites = [];

      // 現在のページに表示する範囲
      let startIndex = this.page * this.perPage;
      let endIndex = Math.min( startIndex + this.perPage,PEN_LIST.length );

      // ボールペンを配置
      for ( let i = startIndex; i < endIndex; i++ ) {

          let pen = PEN_LIST[i];

          // ページ内での番号
          let localIndex = i - startIndex;

          // 列と行を計算
          let col = localIndex % this.cols;
          let row = Math.floor( localIndex / this.cols );

          // 表示位置
          let x = this.startX + col * this.spacingX;
          let y = this.startY + row * this.spacingY;

          // ボールペン画像を生成
          let sprite = Sprite( pen.name )
              .addChildTo( this )
              .setPosition( x, y );

          
          // 元画像の縦横比を維持し、
          // 共通の表示枠内に収める
          let scale = Math.min( this.imageMaxWidth / sprite.width, this.imageMaxHeight / sprite.height );

          sprite.setScale( scale );

          // タッチ可能にする
          sprite.setInteractive( true );

          // 選択したボールペンのクイズへ遷移
          sprite.onpointend = () => {
            
              SoundManager.play('click');

              /*
              this.exit({
                  nextLabel: "quiz",
                  penIndex: i,
                  page: this.page
              });
              */
            setTimeout(() => {
              this.exit({
              nextLabel: "quiz",
              penIndex: i,
              page: this.page
              });
            }, 50);

          };     

          this.penSprites.push( sprite );

          // ボールペン名 処理
          let maxCharsPerLine = 18; // 1行あたりの最大文字数
          let titleChars = Array.from(pen.title);
          let titleLines = [];

          // 指定文字数ごとに文字列を分割
          for ( let j = 0; j < titleChars.length; j += maxCharsPerLine ) {
            titleLines.push(
                titleChars.slice(j, j + maxCharsPerLine).join("")
            );
          }
          // 分割した文字列を1行ずつLabelとして表示
          titleLines.forEach( function( line, lineIndex ) {

            let penLabel = Label({
                text: line,
                fontFamily: 'GenShin_B',
                fontSize: 16,
                width: 300,
                align: 'center',
                fill: '#333333',
            }).addChildTo( this )
              .setPosition(
                  x,
                  y + this.imageMaxHeight / 2 + 18
                  + ( lineIndex - ( titleLines.length - 1 ) / 2) * 18
              );

              // ページ切り替え時にLabelも削除できるよう管理配列に追加
              this.penSprites.push( penLabel );

          }, this);

      }

      // ページ番号を更新
      let totalPages = Math.ceil(
          PEN_LIST.length / this.perPage
      );

      this.pageLabel.text =
          ( this.page + 1 ) + " / " + totalPages + " ページ";

  }, // end showPage()

}); //end ListScene


/**********************************************************


	QuizScene class
	#ボールペンクイズ画面


**********************************************************/
phina.define("QuizScene", {
  superClass: "DisplayScene",

  init: function( param ) {
    this.superInit( param );

    let self = this;

    // 背景表示
    let bg = Sprite("background").addChildTo( this ).setPosition( this.gridX.center(), this.gridY.center() ).setScale( 1,1 );

    this.penIndex = param.penIndex;
    this.pen = PEN_LIST[this.penIndex];

    this.showAnswer = false;
    this.showHint   = false;

    // 戻るボタン（リスト画面に戻る）
    this.backButton = Button({
      text: "←",
      fontFamily: 'GenShin_R',
      width: 80,
      height: 60,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.09, SCREEN_HEIGHT * 0.15 );

    this.backButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    this.backButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');

      self.exit({
          nextLabel: "list",
          page: param.page
      });
    };

   // 答えボタン
    this.answerButton = Button({
      text: "答えを見る",
      fontFamily: 'GenShin_R',
      fontSize: 22,
      width: 220,
      height: 80,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.7 );
    
    this.answerButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    this.answerButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');

      self.toggleAnswer( self );
    };

    // ボールペン画像
    this.sprite = Sprite( this.pen.name + "_sil" )
      .addChildTo( this )
      .setPosition( this.gridX.center(), this.gridY.center() - 45 )
      .setScale( 0.8 );

    // ヒントボタン
    this.hintButton = Button({
      text: "ヒントを見る",
      fontFamily: 'GenShin_R',
      fontSize: 22,
      width: 220,
      height: 80,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.24 );
    
    this.hintButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    this.hintButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');
      
      self.toggleHint();  // ヒントを切り替え
    };

    // ランダムボタン
    this.randomButton = Button({
      text: "ランダム",
      fontFamily: 'GenShin_R',
      fontSize: 18,
      width: 160,
      height: 60,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.88, SCREEN_HEIGHT * 0.15 );

    this.randomButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    this.randomButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      // サウンド
      SoundManager.play('click');

      self.showHint = false;
      self.hintButton.text = "ヒントを見る";

      let randomIndex;
      
      // 現在出題されている問題と被らないようにするため
      do {
        randomIndex = Math.floor( Math.random() * PEN_LIST.length );
      } while ( randomIndex === self.penIndex );

      self.showQuiz( randomIndex,self );
    };

    // ボールペン名称 テキスト
    this.answerTitle = Label({
      text: this.pen.title,
      fontFamily: 'GenShin_H',
      fontSize: 24,
      fill: "black",
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.28 );
    this.answerTitle.hide();

    // ボールペンメーカー テキスト
    this.answerMaker = Label({
      text: this.pen.maker,
      fontFamily: 'GenShin_R',
      fontSize: 20,
      fill: "black",
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.2 );
    this.answerMaker.hide();
    
    // ボールペン説明 テキスト
    this.answerDescription = Label({
      text: this.pen.description,
      fontFamily: 'GenShin_R',
      fontSize: 20,
      fill: "black",
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.56 );
    this.answerDescription.hide();

    // ボールペンリンク ボタン
    this.answerLinkButton = Button({
      text: "詳しい紹介はこちら",
      fontFamily: 'GenShin_R',
      fontSize: 18,
      width: 180,
      height: 60,
      fill: '#ffffff',
      fontColor: '#333333',
      stroke: '#333333',
      strokeWidth: 6,
      cornerRadius: 10,
    }).addChildTo( this ).setPosition( SCREEN_WIDTH * 0.5, SCREEN_HEIGHT * 0.87 );
    this.answerLinkButton.hide();

    /*
    this.answerLinkButton.onpointstart = function() {
      this.scaleX = 0.98;
      this.scaleY = 0.98;
    };
    this.answerLinkButton.onpointend = function() {
      this.scaleX = 1.0;
      this.scaleY = 1.0;

      window.open( self.pen.url, "_blank" );

    };
    */

    // なぜかonclickでないと動かない...？
    this.answerLinkButton.onclick = function() {
      window.open( self.pen.url, "_blank" );
    };

  },

  /*
    @class showQuiz()
    @param index...ランダムのPEN_LISTの配列番号

    #クイズ用ボールペンシルエット画像を表示する  
  */
  showQuiz: function( index,self ) {
    this.penIndex = index;
    this.pen = PEN_LIST[this.penIndex];

    // 以前のクイズ画像があれば削除
    if ( this.sprite ) {
      this.sprite.remove();
    }

    // ボールペン画像を更新
    this.sprite = Sprite( this.pen.name + "_sil" )
      .addChildTo( this )
      .setPosition( this.gridX.center(), this.gridY.center() - 45 )
      .setScale( 0.8 );

    // ボールペンテキスト関連を更新
    this.answerTitle.text = this.pen.title;
    this.answerMaker.text = this.pen.maker;
    this.answerDescription.text = this.pen.description;

    // 答え表示状態をリセット
    this.showAnswer = false;

    // ヒント状態をリセット
    this.showHint = false;

    // ボールペンテキストを非表示
    this.answerTitle.hide();
    this.answerMaker.hide();
    this.answerDescription.hide();

    // ボールペン リンクボタン 非表示
    this.answerLinkButton.hide();

    // ヒントボタン表示（ボタンテキストが切り替わりながら表示されるのを防ぐため）
    setTimeout( function() {
      self.hintButton.show();
      self.hintButton.setInteractive( true );
    }, 0.1);

    if ( this.answerButton ) {
      this.answerButton.text = "答えを見る";
    }

  },

  /*
    @class toggleAnswer()
    #シルエットとボールペン画像を切り替える  
  */
  toggleAnswer: function( self ) {
    this.showAnswer = !this.showAnswer;

    if ( this.showAnswer ) {
      this.sprite.setImage( this.pen.name );
      this.answerButton.text = "シルエットに戻す";

      // ボールペンテキストなど表示処理
      this.answerTitle.show();
      this.answerMaker.show();
      this.answerDescription.show();

      // ボールペン リンクボタン 表示
      this.answerLinkButton.show();

      // ヒントボタン 非表示
      this.hintButton.hide();
      this.hintButton.setInteractive( false );
      
    } else {
      this.sprite.setImage( this.pen.name + "_sil" );
      this.answerButton.text = "答えを見る";
      
      // ボールペンテキストなど表示処理
      this.answerTitle.hide();
      this.answerMaker.hide();
      this.answerDescription.hide();

      // ボールペン リンクボタン 非表示
      this.answerLinkButton.hide();

      // ヒントボタン 表示
      this.showHint = false;
      this.hintButton.text = "ヒントを見る";
      //this.hintButton.show();
      
      // ボタンテキストが切り替わりながら表示されるのを防ぐため
      setTimeout( function() {
        self.hintButton.show();
        self.hintButton.setInteractive( true );
      }, 0.1);
      
    }
  },

  /*
    @class toggleHint()
    #シルエットとヒント画像を切り替える  
  */
  toggleHint: function() {
    this.showHint = !this.showHint;

    if ( this.showHint ) {
      this.sprite.setImage( this.pen.name + "_hint" );
      this.hintButton.text = "もとに戻す";      
    
    } else {
      this.sprite.setImage( this.pen.name + "_sil" );
      this.hintButton.text = "ヒントを見る";

    }
  },

}); //end QuizScene


/**********************************************************


	phina.main
	#メイン処理


**********************************************************/
phina.main( function() {

	// アプリケーションを生成
	var app = GameApp({

		// MainScene から開始
		startLabel: 'title',

		width : SCREEN_WIDTH,
		height: SCREEN_HEIGHT,
		
		// アセット読み込み
		assets: ASSETS,

		//独自scene
		scenes: [
		   {
			className: 'TitleScene',
			label: 'title',
		   },

		   {
			className: 'ListScene',
			label: 'list',
		   },
		   
		   {
			className: 'QuizScene',
			label: 'quiz',
		   },

		]

	});
	
	// 実行
	app.run();
});