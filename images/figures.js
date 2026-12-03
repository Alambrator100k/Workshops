/* Explanatory diagrams extracted from the course lectures (Workshops).
   Injects the figures into the matching sections of the encyclopedia. */
(function () {
  var CSS = '.diagram-figure{text-align:center;margin:25px auto;max-width:680px}' +
    '.diagram-figure img{max-width:100%;height:auto;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.15);background:#fff;padding:8px;border:1px solid rgba(0,0,0,.08)}' +
    '.diagram-figure figcaption{margin-top:10px;font-size:.95em;opacity:.85;line-height:1.6}';
  var style = document.createElement('style');
  style.appendChild(document.createTextNode(CSS));
  document.head.appendChild(style);

  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }

  function findEl(needle) {
    var n = norm(needle);
    var all = document.querySelectorAll('p, .note-box, h3, h4, li, td');
    for (var i = 0; i < all.length; i++) {
      if (norm(all[i].textContent).indexOf(n) !== -1) return all[i];
    }
    return null;
  }

  function makeFig(o) {
    var f = document.createElement('figure');
    f.className = 'diagram-figure';
    var im = document.createElement('img');
    im.src = o.src;
    im.alt = o.alt;
    im.loading = 'lazy';
    var cap = document.createElement('figcaption');
    cap.textContent = o.cap;
    f.appendChild(im);
    f.appendChild(cap);
    return f;
  }

  function after(anchor, figs) {
    var el = findEl(anchor);
    if (!el) return 0;
    var ref = el;
    for (var i = 0; i < figs.length; i++) {
      var f = makeFig(figs[i]);
      ref.insertAdjacentElement('afterend', f);
      ref = f;
    }
    return figs.length;
  }

  function before(anchor, figs) {
    var el = findEl(anchor);
    if (!el) return 0;
    for (var i = 0; i < figs.length; i++) {
      el.insertAdjacentElement('beforebegin', makeFig(figs[i]));
    }
    return figs.length;
  }

  var moldAR = [
    { src: 'images/sand-mold-parts.svg',
      alt: 'الرسم الهندسي التوضيحي لأجزاء القالب الرملي',
      cap: 'الرسم الهندسي التوضيحي لأجزاء القالب الرملي: النصف العلوي (Cope)، النصف السفلي (Drag)، الدليك (Core)، المغذي (Riser)، المجرى (Runner) وفتحة الدخول (In gate)، ولوح القاعدة (Bottom board).' },
    { src: 'images/mold-core-parting.svg',
      alt: 'موضع الدليك داخل القالب وخط الانفصال',
      cap: 'موضع الدليك (Core) داخل تجويف القالب الرملي وخط الانفصال (Parting line) بين نصفي القالب.' },
    { src: 'images/sprue-gate-misrun.svg',
      alt: 'مصب المعدن والمجرى',
      cap: 'مصب المعدن (Sprue) والمجرى (Gate) الذي يوصل المعدن المنصهر إلى تجويف القالب.' }
  ];
  var moldEN = [
    { src: 'images/sand-mold-parts.svg',
      alt: 'Illustrated engineering drawing of the sand mold parts',
      cap: 'Illustrated engineering drawing of the sand mold parts: Cope, Drag, Core, Riser, Runner and In gate, and the Bottom board.' },
    { src: 'images/mold-core-parting.svg',
      alt: 'Core position inside the mold and the parting line',
      cap: 'Core position inside the sand mold cavity and the parting line between the two mold halves.' },
    { src: 'images/sprue-gate-misrun.svg',
      alt: 'Sprue and gate',
      cap: 'The sprue and gate that deliver molten metal to the mold cavity.' }
  ];

  var castingAR = [
    { src: 'images/casting-classification.svg',
      alt: 'تصنيف عمليات السباكة حسب نوع القالب',
      cap: 'تصنيف عمليات السباكة حسب نوع القالب: قوالب فانية (رملية، قشرية، بالشمع المفقود) وقوالب دائمة (سباكة في قوالب معدنية، سباكة بالطرد المركزي).' },
    { src: 'images/sand-casting-steps.svg',
      alt: 'خطوات السباكة الرملية',
      cap: 'خطوات السباكة الرملية: تجهيز القالب والرمل وصندوق الدليك، ثم التجميع في صندوق السباكة، والصب، حتى المنتج النهائي.' },
    { src: 'images/mold-assembly-pouring.svg',
      alt: 'القالب مجمع وجاهز للصب',
      cap: 'القالب مُجمَّع وجاهز للصب مع فتحات التهوية (Vent holes) لخروج الغازات.' }
  ];
  var castingEN = [
    { src: 'images/casting-classification.svg',
      alt: 'Classification of casting processes by mould type',
      cap: 'Classification of casting processes by mould type: expendable moulds (sand, shell, investment) and permanent moulds (die casting, permanent mould casting, centrifugal casting).' },
    { src: 'images/sand-casting-steps.svg',
      alt: 'Sand casting steps',
      cap: 'Sand casting steps: preparing the mould, sand and core box, assembling in the flask, pouring, up to the finished part.' },
    { src: 'images/mold-assembly-pouring.svg',
      alt: 'Assembled mold ready for pouring',
      cap: 'The mold assembled and ready for pouring, with vent holes for gas escape.' }
  ];

  var patternAR = [
    { src: 'images/pattern-allowances.svg',
      alt: 'سماحيات النموذج',
      cap: 'سماحيات النموذج على رسمة واحدة: سماح الانكماش (Shrinkage allowance)، سماح التشغيل (Machining allowance)، السلبية (Draft)، تدوير الأركان (Fillets)، وركائز الدليك.' },
    { src: 'images/shrinkage-allowance.svg',
      alt: 'نسب سماح الانكماش لبعض المعادن',
      cap: 'نسب سماح الانكماش (Shrinkage allowance %) لبعض المعادن المسبوكة في قوالب الرمل.' },
    { src: 'images/draft-angle.svg',
      alt: 'زاوية السلبية',
      cap: 'تأثير زاوية السلبية (Draft angle): بدونها يتهشم الرمل عند سحب النموذج (Poor)، ومعها يُسحب بسلاسة (Good).' },
    { src: 'images/core-prints.svg',
      alt: 'ركائز الدليك',
      cap: 'ركائز الدليك (Core prints) تثبت الدليك داخل تجويف القالب عند خط الانفصال، وقد تُدعَّم بدعامات معدنية (Chaplet).' },
    { src: 'images/core-box.svg',
      alt: 'صندوق الدليك',
      cap: 'صندوق الدليك (Core box) ببنوز التثبيت (Dowel pins) والدليك الناتج منه.' }
  ];
  var patternEN = [
    { src: 'images/pattern-allowances.svg',
      alt: 'Pattern allowances',
      cap: 'Pattern allowances in one drawing: shrinkage allowance, machining allowance, draft, fillets, and core prints.' },
    { src: 'images/shrinkage-allowance.svg',
      alt: 'Shrinkage allowance for some metals',
      cap: 'Normal shrinkage allowance (%) for some metals cast in sand molds.' },
    { src: 'images/draft-angle.svg',
      alt: 'Draft angle',
      cap: 'Effect of the draft angle: without it the sand is damaged on withdrawal (Poor); with it the pattern releases cleanly (Good).' },
    { src: 'images/core-prints.svg',
      alt: 'Core prints',
      cap: 'Core prints support the core inside the mold cavity at the parting line, sometimes backed by metal chaplets.' },
    { src: 'images/core-box.svg',
      alt: 'Core box',
      cap: 'A core box with dowel pins and the core produced from it.' }
  ];

  var placed = 0;
  placed += after('بناءً على الرسم الهندسي المعتمد للقالب الرملي', moldAR);
  placed += after('Based on the approved engineering drawing of the sand mold', moldEN);
  placed += after('(حديد زهر، صلب، ألومنيوم، نحاس...)', castingAR);
  placed += after('(cast iron, steel, aluminum, copper...)', castingEN);
  placed += before('ج. مقارنة بين قوالب الرمل الأخضر وقوالب الرمل الجاف', patternAR);
  placed += before('C. Comparison: Green Sand vs. Dry Sand Molds', patternEN);
  window.__diagramFiguresPlaced = placed;
})();
