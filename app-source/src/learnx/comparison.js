// Built into the offline app. Only the reveal renders identities, outcomes and source links.
var ComparisonLab = (function () {
  function growth(current, previous) { return 100 * (current / previous - 1); }
  function units(n) { return n.toLocaleString("en-IN"); }
  function percent(n) { return n.toFixed(1) + "%"; }
  function row(label, format, get) { return { label: label, format: format, get: get }; }

  var margin = row("FY24 operating margin", percent, c => c.margin24);
  var volumeGrowth = row("FY24 unit growth", percent, c => growth(c.units24, c.units23));
  var cases = [{
    id: "it-margin-2024", sector: "IT services", title: "Who will keep more of each rupee?",
    cutoff: "13 April 2023", question: "Which company will report the higher operating margin for FY24?",
    guide: "Operating margin is operating profit per ₹100 of revenue. Compare today's profit cushion with the pace of revenue growth. Constant-currency growth removes exchange-rate movements.",
    before: [
      row("FY23 operating margin", percent, c => c.margin23),
      row("FY23 constant-currency revenue growth", percent, c => c.growth23)
    ],
    after: [margin, row("FY24 constant-currency revenue growth", percent, c => c.growth24)],
    target: margin,
    lesson: "Infosys grew revenue faster in FY23, while TCS kept more operating profit from each rupee of sales. Both grew more slowly the next year. TCS kept its margin lead. Last year's sales growth alone would have pointed you toward the wrong company.",
    basis: "TCS excludes a one-time legal settlement from its FY24 headline operating margin. The comparison uses each company's published headline measure.",
    companies: [
      {name: "Infosys", margin23: 21.0, growth23: 15.4, margin24: 20.7, growth24: 1.4,
       sources: ["https://www.infosys.com/investors/documents/outcome-board-meeting-13apr2023.pdf#page=30","https://www.infosys.com/investors/reports-filings/quarterly-results/2023-2024/q4/documents/ifrs-inr-press-release.pdf"]},
      {name: "TCS", margin23: 24.1, growth23: 13.7, margin24: 24.6, growth24: 3.4,
       sources: ["https://www.tcs.com/who-we-are/newsroom/press-release/tcs-financial-results-q4-fy-2023","https://www.tcs.com/who-we-are/newsroom/press-release/tcs-financial-results-q4-fy-2024"]}
    ]
  }, {
    id: "auto-volume-2024", sector: "Passenger vehicles", title: "Can the faster grower stay ahead?",
    cutoff: "1 April 2023", question: "Which carmaker will grow domestic passenger-vehicle sales faster in FY24, in percentage terms?",
    guide: "Read the unit counts alongside the growth rate. A smaller company can grow faster in percentage terms even when it adds fewer vehicles. FY23 ended in March 2023.",
    before: [
      row("FY22 domestic units", units, c => c.units22),
      row("FY23 domestic units", units, c => c.units23),
      row("FY23 additional units", units, c => c.units23 - c.units22),
      row("FY23 unit growth", percent, c => growth(c.units23, c.units22))
    ],
    after: [
      row("FY24 domestic units", units, c => c.units24),
      row("FY24 additional units", units, c => c.units24 - c.units23),
      volumeGrowth
    ],
    target: volumeGrowth,
    lesson: "Tata grew faster in percentage terms in FY23. Maruti added more vehicles that year and overtook Tata on percentage growth in FY24. Compare the starting base and the extra units separately before assuming last year's ranking will repeat.",
    basis: "Each release's domestic passenger-vehicle line is used. Tata includes electric vehicles. Maruti reports sales to other manufacturers separately. Growth is calculated from the unrounded unit counts.",
    companies: [
      {name: "Maruti Suzuki", units22: 1331558, units23: 1606870, units24: 1759881,
       sources: ["https://www.marutisuzuki.com/corporate/media/press-releases/2023/april/maruti-suzuki-sales-in-march-2023","https://nsearchives.nseindia.com/corporate/MARUTI_01042024143228_SalesMarch2024signed.pdf#page=2"]},
      {name: "Tata Motors", units22: 370372, units23: 538640, units24: 570955,
       sources: ["https://www.tatamotors.com/wp-content/uploads/2023/10/press-01apr23.pdf#page=2","https://www.tatamotors.com/wp-content/uploads/2024/04/Tata-Motors-Sales-Release-Q4-FY24.pdf#page=2"]}
    ]
  }];

  function records() { return ST.learn.comparisons || (ST.learn.comparisons = {}); }
  function screen(back, title, html, onBack) {
    var root = $("#learnBody");
    root.innerHTML = '<div class="scroll lnScroll lxWrap cmp"><button class="btn" id="cmpBack">' +
      icon("back") + esc(back) + '</button><h1 tabindex="-1">' + esc(title) + "</h1>" + html + "</div>";
    $("#cmpBack", root).onclick = onBack;
    $("h1", root).focus({preventScroll: true});
  }
  function home() {
    var cards = cases.map(function (item, i) {
      var record = records()[item.id];
      var action = !record ? "Start case" : record.revealed ? "Review your call" : "Resume case";
      return '<button class="lnTopic" data-case="' + i + '"><span class="muted">' + item.sector +
        '</span><b>' + item.title + '</b><small>' + item.question + '</small><span class="pill a">' + action + '</span></button>';
    }).join("");
    screen("Learn", "Company Comparison Lab",
      '<p class="muted">Pick a case. Compare the evidence, write your call, then uncover the companies and the following year’s results.</p><div class="lnTopics">' + cards + '</div>', LN.home);
    $$("[data-case]", $("#learnBody")).forEach(button => {
      button.onclick = () => openCase(cases[Number(button.dataset.case)]);
    });
  }
  function evidence(rows, companies, revealed) {
    var headers = companies.map((c, i) => '<th scope="col">Company ' + "AB"[i] +
      (revealed ? "<br>" + esc(c.name) : "") + "</th>").join("");
    return '<div class="card cmpTable"><table class="lnTbl"><thead><tr><th scope="col">Measure</th>' +
      headers + '</tr></thead><tbody>' + rows.map(metric =>
        '<tr><th scope="row">' + metric.label + '</th>' + companies.map(c =>
          '<td>' + metric.format(metric.get(c)) + '</td>').join("") + '</tr>'
      ).join("") + '</tbody></table></div>';
  }
  function openCase(item) {
    var saved = records();
    if (!saved[item.id]) {
      saved[item.id] = { swapped: Math.random() < 0.5, pick: "", reason: "", revealed: false };
      save();
    }
    var rec = saved[item.id];
    var pair = item.companies.slice();
    if (rec.swapped) pair.reverse();
    var intro = '<p class="muted">' + item.sector + ' · Evidence available by ' + item.cutoff + '</p><h2>' +
      item.question + '</h2><p>' + item.guide + '</p>' + evidence(item.before, pair, rec.revealed);
    if (rec.revealed) {
      var winner = item.target.get(pair[0]) > item.target.get(pair[1]) ? 0 : 1;
      var matches = rec.pick === "AB"[winner];
      var links = pair.map(c => '<li>' + esc(c.name) + ' · ' + c.sources.map((url, i) =>
        '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">FY' + (23 + i) + ' results</a>').join(' · ') + '</li>').join("");
      var outcome = '<section class="card cmpVerdict"><h3>' + (matches ? "Your call matched the result" : "The other company led") +
        '</h3><p>You picked Company ' + esc(rec.pick) + '. ' + esc(pair[winner].name) + ' led on ' + item.target.label +
        ' at <b>' + item.target.format(item.target.get(pair[winner])) + '</b>.</p><blockquote>' + esc(rec.reason) +
        '</blockquote></section><h3>What happened in FY24?</h3>' + evidence(item.after, pair, true) + '<p>' +
        item.lesson + '</p><p class="muted">' + item.basis + '</p><h3>Check the company reports</h3><ul>' + links +
        '</ul><button id="cmpMore" class="btn">All comparison cases</button>';
      screen("All cases", item.title, intro + outcome, home);
      $("#cmpMore").onclick = home;
      return;
    }
    var choices = ["A", "B"].map(letter => '<label class="btn"><input type="radio" name="cmpPick" value="' +
      letter + '"' + (rec.pick === letter ? " checked" : "") + '> Company ' + letter + '</label>').join("");
    var form = '<form class="card cmpCall"><fieldset><legend>Your call</legend>' + choices +
      '</fieldset><label for="cmpReason">Which figure supports your choice, and what could change your mind?</label>' +
      '<textarea rows="3" maxlength="1600" id="cmpReason" placeholder="I picked this company because…">' + esc(rec.reason) +
      '</textarea><button type="submit" class="btn acc">Reveal companies and results</button></form>';
    screen("All cases", item.title, intro + form, home);
    var call = $(".cmpCall"), reason = $("#cmpReason"), submit = $("button[type=submit]", call);
    function canReveal() { return !!(rec.pick && rec.reason.trim()); }
    function sync() {
      var selected = $("input:checked", call);
      rec.pick = selected ? selected.value : "";
      rec.reason = reason.value;
      submit.disabled = !canReveal();
      save();
    }
    call.oninput = sync;
    submit.disabled = !canReveal();
    call.onsubmit = function (event) {
      event.preventDefault();
      sync();
      if (!canReveal()) return;
      rec.revealed = true;
      save();
      openCase(item);
      $(".cmpVerdict").scrollIntoView({block: "center"});
    };
  }
  return { home: home };
})();
