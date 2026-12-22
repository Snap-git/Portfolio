// Intrinsic dimensions let the browser reserve image space before decoding.
const dimensions: Record<string, { width: number; height: number; srcSet?: string; sizes?: string }> = {
  "/images/competition/drawings/drawing_1.webp": {
    "width": 812,
    "height": 595
  },
  "/images/competition/drawings/drawing_2.webp": {
    "width": 847,
    "height": 602
  },
  "/images/competition/drawings/drawing_3.webp": {
    "width": 967,
    "height": 541
  },
  "/images/competition/environments/env_1.webp": {
    "width": 7384,
    "height": 5120
  },
  "/images/competition/environments/env_2.webp": {
    "width": 7680,
    "height": 5120
  },
  "/images/competition/environments/env_3.webp": {
    "width": 7680,
    "height": 5120
  },
  "/images/competition/renders/render_1.webp": {
    "width": 6000,
    "height": 5654
  },
  "/images/competition/renders/render_2.webp": {
    "width": 6579,
    "height": 5654
  },
  "/images/competition/renders/render_3.webp": {
    "width": 5784,
    "height": 5654
  },
  "/images/competition/renders/render_4.webp": {
    "width": 4922,
    "height": 5654
  },
  "/images/competition/renders/render_5.webp": {
    "width": 5387,
    "height": 5655
  },
  "/images/competition/renders/render_6.webp": {
    "width": 5318,
    "height": 5654
  },
  "/images/g400/control_variation.png": {
    "width": 1191,
    "height": 662
  },
  "/images/g400/control_variation.webp": {
    "width": 1191,
    "height": 662
  },
  "/images/g400/current.png": {
    "width": 761,
    "height": 708
  },
  "/images/g400/current.webp": {
    "width": 761,
    "height": 708
  },
  "/images/g400/display_integration.png": {
    "width": 1797,
    "height": 814
  },
  "/images/g400/display_integration.webp": {
    "width": 1797,
    "height": 814,
    "srcSet": "/images/g400/display_integration-640.webp 640w, /images/g400/display_integration-1280.webp 1280w, /images/g400/display_integration.webp 1797w",
    "sizes": "100vw"
  },
  "/images/g400/display_to_control_ratio.png": {
    "width": 1345,
    "height": 581
  },
  "/images/g400/display_to_control_ratio.webp": {
    "width": 1345,
    "height": 581
  },
  "/images/g400/form_variation.png": {
    "width": 1817,
    "height": 595
  },
  "/images/g400/form_variation.webp": {
    "width": 1817,
    "height": 595,
    "srcSet": "/images/g400/form_variation-640.webp 640w, /images/g400/form_variation-1280.webp 1280w, /images/g400/form_variation.webp 1817w",
    "sizes": "100vw"
  },
  "/images/g400/info_arc.png": {
    "width": 1988,
    "height": 721
  },
  "/images/g400/info_arc.webp": {
    "width": 1988,
    "height": 721,
    "srcSet": "/images/g400/info_arc-640.webp 640w, /images/g400/info_arc-1280.webp 1280w, /images/g400/info_arc-1920.webp 1920w, /images/g400/info_arc.webp 1988w",
    "sizes": "100vw"
  },
  "/images/g400/moodboard.webp": {
    "width": 1249,
    "height": 975
  },
  "/images/g400/renders/render_1.webp": {
    "width": 2560,
    "height": 1280
  },
  "/images/g400/renders/render_2.webp": {
    "width": 2560,
    "height": 1280
  },
  "/images/g400/renders/render_3.webp": {
    "width": 2560,
    "height": 1280
  },
  "/images/g400/sketch_1.png": {
    "width": 720,
    "height": 485
  },
  "/images/g400/sketch_1.webp": {
    "width": 720,
    "height": 485
  },
  "/images/g400/sketch_2.png": {
    "width": 935,
    "height": 609
  },
  "/images/g400/sketch_2.webp": {
    "width": 935,
    "height": 609
  },
  "/images/g400/sketch_3.png": {
    "width": 897,
    "height": 600
  },
  "/images/g400/sketch_3.webp": {
    "width": 897,
    "height": 600
  },
  "/images/g400/sketch_4.png": {
    "width": 908,
    "height": 591
  },
  "/images/g400/sketch_4.webp": {
    "width": 908,
    "height": 591
  },
  "/images/g400/sketch_5.png": {
    "width": 476,
    "height": 372
  },
  "/images/g400/ui1.png": {
    "width": 345,
    "height": 493
  },
  "/images/g400/ui1.webp": {
    "width": 345,
    "height": 493
  },
  "/images/g400/ui2.png": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui2.webp": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui3.png": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui3.webp": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui4.png": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui4.webp": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui5.png": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui5.webp": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui6.png": {
    "width": 332,
    "height": 493
  },
  "/images/g400/ui6.webp": {
    "width": 332,
    "height": 493
  },
  "/images/guitar/gallery/20240629_170246-ezgif.com-video-to-gif-converter (1).gif": {
    "width": 853,
    "height": 480
  },
  "/images/guitar/gallery/20250318_174445.webp": {
    "width": 4000,
    "height": 3000
  },
  "/images/guitar/gallery/20250320_131944.jpg.webp": {
    "width": 3000,
    "height": 4000
  },
  "/images/guitar/gallery/IMG-20250319-WA0004.webp": {
    "width": 2052,
    "height": 3648
  },
  "/images/olfa/deck/pitch deck-01.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-01.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-01-640.webp 640w, /images/olfa/deck/pitch%20deck-01-1280.webp 1280w, /images/olfa/deck/pitch%20deck-01-1920.webp 1920w, /images/olfa/deck/pitch%20deck-01.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-02.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-02.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-02-640.webp 640w, /images/olfa/deck/pitch%20deck-02-1280.webp 1280w, /images/olfa/deck/pitch%20deck-02-1920.webp 1920w, /images/olfa/deck/pitch%20deck-02.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-03.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-03.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-03-640.webp 640w, /images/olfa/deck/pitch%20deck-03-1280.webp 1280w, /images/olfa/deck/pitch%20deck-03-1920.webp 1920w, /images/olfa/deck/pitch%20deck-03.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-04.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-04.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-04-640.webp 640w, /images/olfa/deck/pitch%20deck-04-1280.webp 1280w, /images/olfa/deck/pitch%20deck-04-1920.webp 1920w, /images/olfa/deck/pitch%20deck-04.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-05.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-05.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-05-640.webp 640w, /images/olfa/deck/pitch%20deck-05-1280.webp 1280w, /images/olfa/deck/pitch%20deck-05-1920.webp 1920w, /images/olfa/deck/pitch%20deck-05.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-06.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-06.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-06-640.webp 640w, /images/olfa/deck/pitch%20deck-06-1280.webp 1280w, /images/olfa/deck/pitch%20deck-06-1920.webp 1920w, /images/olfa/deck/pitch%20deck-06.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-07.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-07.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-07-640.webp 640w, /images/olfa/deck/pitch%20deck-07-1280.webp 1280w, /images/olfa/deck/pitch%20deck-07-1920.webp 1920w, /images/olfa/deck/pitch%20deck-07.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-08.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-08.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-08-640.webp 640w, /images/olfa/deck/pitch%20deck-08-1280.webp 1280w, /images/olfa/deck/pitch%20deck-08-1920.webp 1920w, /images/olfa/deck/pitch%20deck-08.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-09.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-09.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-09-640.webp 640w, /images/olfa/deck/pitch%20deck-09-1280.webp 1280w, /images/olfa/deck/pitch%20deck-09-1920.webp 1920w, /images/olfa/deck/pitch%20deck-09.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-10.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-10.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-10-640.webp 640w, /images/olfa/deck/pitch%20deck-10-1280.webp 1280w, /images/olfa/deck/pitch%20deck-10-1920.webp 1920w, /images/olfa/deck/pitch%20deck-10.webp 5333w",
    "sizes": "100vw"
  },
  "/images/olfa/deck/pitch deck-11.png": {
    "width": 5333,
    "height": 3000
  },
  "/images/olfa/deck/pitch deck-11.webp": {
    "width": 5333,
    "height": 3000,
    "srcSet": "/images/olfa/deck/pitch%20deck-11-640.webp 640w, /images/olfa/deck/pitch%20deck-11-1280.webp 1280w, /images/olfa/deck/pitch%20deck-11-1920.webp 1920w, /images/olfa/deck/pitch%20deck-11.webp 5333w",
    "sizes": "100vw"
  },
  "/images/siraj/draft_1.png": {
    "width": 677,
    "height": 628
  },
  "/images/siraj/draft_1.webp": {
    "width": 677,
    "height": 628
  },
  "/images/siraj/draft_2.png": {
    "width": 532,
    "height": 537
  },
  "/images/siraj/draft_2.webp": {
    "width": 532,
    "height": 537
  },
  "/images/siraj/draft_3.png": {
    "width": 825,
    "height": 735
  },
  "/images/siraj/draft_3.webp": {
    "width": 825,
    "height": 735
  },
  "/images/siraj/draw_1.png": {
    "width": 1931,
    "height": 1390
  },
  "/images/siraj/draw_1.webp": {
    "width": 1931,
    "height": 1390,
    "srcSet": "/images/siraj/draw_1-640.webp 640w, /images/siraj/draw_1-1280.webp 1280w, /images/siraj/draw_1-1920.webp 1920w, /images/siraj/draw_1.webp 1931w",
    "sizes": "100vw"
  },
  "/images/siraj/draw_2.png": {
    "width": 1932,
    "height": 1396
  },
  "/images/siraj/draw_2.webp": {
    "width": 1932,
    "height": 1396,
    "srcSet": "/images/siraj/draw_2-640.webp 640w, /images/siraj/draw_2-1280.webp 1280w, /images/siraj/draw_2-1920.webp 1920w, /images/siraj/draw_2.webp 1932w",
    "sizes": "100vw"
  },
  "/images/siraj/draw_3.png": {
    "width": 1972,
    "height": 1390
  },
  "/images/siraj/draw_3.webp": {
    "width": 1972,
    "height": 1390,
    "srcSet": "/images/siraj/draw_3-640.webp 640w, /images/siraj/draw_3-1280.webp 1280w, /images/siraj/draw_3-1920.webp 1920w, /images/siraj/draw_3.webp 1972w",
    "sizes": "100vw"
  },
  "/images/siraj/lights_off_new.png": {
    "width": 1023,
    "height": 1538
  },
  "/images/siraj/lights_off_new.webp": {
    "width": 1023,
    "height": 1538
  },
  "/images/siraj/lights_on.png": {
    "width": 1023,
    "height": 1537
  },
  "/images/siraj/lights_on.webp": {
    "width": 1023,
    "height": 1537
  },
  "/images/siraj/mock_1.jpeg": {
    "width": 960,
    "height": 1280
  },
  "/images/siraj/mock_1.webp": {
    "width": 960,
    "height": 1280
  },
  "/images/siraj/mock_2.jpeg": {
    "width": 3024,
    "height": 4032
  },
  "/images/siraj/mock_2.webp": {
    "width": 3024,
    "height": 4032,
    "srcSet": "/images/siraj/mock_2-640.webp 640w, /images/siraj/mock_2-1280.webp 1280w, /images/siraj/mock_2-1920.webp 1920w, /images/siraj/mock_2.webp 3024w",
    "sizes": "100vw"
  },
  "/images/siraj/mock_3.jpeg": {
    "width": 960,
    "height": 1280
  },
  "/images/siraj/mock_3.webp": {
    "width": 960,
    "height": 1280
  },
  "/images/siraj/mock_4.jpeg": {
    "width": 3520,
    "height": 1980
  },
  "/images/siraj/mock_4.webp": {
    "width": 3520,
    "height": 1980,
    "srcSet": "/images/siraj/mock_4-640.webp 640w, /images/siraj/mock_4-1280.webp 1280w, /images/siraj/mock_4-1920.webp 1920w, /images/siraj/mock_4.webp 3520w",
    "sizes": "100vw"
  },
  "/images/siraj/moodboard.png": {
    "width": 1188,
    "height": 914
  },
  "/images/siraj/moodboard_new.png": {
    "width": 1415,
    "height": 1111
  },
  "/images/siraj/moodboard_new.webp": {
    "width": 1415,
    "height": 1111
  },
  "/images/siraj/Sketches.png": {
    "width": 1536,
    "height": 1024
  },
  "/images/siraj/Sketches.webp": {
    "width": 1536,
    "height": 1024
  },
  "/images/siraj/SS_1.jpeg": {
    "width": 4032,
    "height": 3024
  },
  "/images/siraj/SS_1.webp": {
    "width": 4032,
    "height": 3024,
    "srcSet": "/images/siraj/SS_1-640.webp 640w, /images/siraj/SS_1-1280.webp 1280w, /images/siraj/SS_1-1920.webp 1920w, /images/siraj/SS_1.webp 4032w",
    "sizes": "100vw"
  },
  "/images/siraj/SS_2.jpeg": {
    "width": 4032,
    "height": 3024
  },
  "/images/siraj/SS_2.webp": {
    "width": 4032,
    "height": 3024,
    "srcSet": "/images/siraj/SS_2-640.webp 640w, /images/siraj/SS_2-1280.webp 1280w, /images/siraj/SS_2-1920.webp 1920w, /images/siraj/SS_2.webp 4032w",
    "sizes": "100vw"
  },
  "/images/siraj/SS_3.jpeg": {
    "width": 3024,
    "height": 4032
  },
  "/images/siraj/SS_3.webp": {
    "width": 3024,
    "height": 4032,
    "srcSet": "/images/siraj/SS_3-640.webp 640w, /images/siraj/SS_3-1280.webp 1280w, /images/siraj/SS_3-1920.webp 1920w, /images/siraj/SS_3.webp 3024w",
    "sizes": "100vw"
  },
  "/images/siraj/SS_4.jpeg": {
    "width": 3024,
    "height": 4032
  },
  "/images/siraj/SS_4.webp": {
    "width": 3024,
    "height": 4032,
    "srcSet": "/images/siraj/SS_4-640.webp 640w, /images/siraj/SS_4-1280.webp 1280w, /images/siraj/SS_4-1920.webp 1920w, /images/siraj/SS_4.webp 3024w",
    "sizes": "100vw"
  }
};

export function imageDimensionsFor(source?: string) {
  if (!source) return {};
  try {
    const path = decodeURIComponent(source.split(/[?#]/, 1)[0]).replace(/^https?:\/\/[^/]+/, '');
    return dimensions[path] ?? {};
  } catch {
    return {};
  }
}
