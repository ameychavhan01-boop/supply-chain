/* ================= THE INTELLIGENT INVESTOR — "Living Book" levels (Learn > Books) =================
   Everything in this file is ORIGINAL writing (scenes, games, idea cards) that explains the book in simple words.
   The book's own text lives only in the LOCKED file book-intelligent-investor (made by scripts/data/mkgraham.py).
   "proof" points at paragraphs of that locked file by index: g = Graham (1973 text), z = Zweig (2003 commentary).
   Game numbers are simple made-up practice numbers, clearly labelled in the app. */
window.SC_II = {
  // short names for the Knowledge Sky (chapter 1..20)
  short: ["Investor vs speculator", "Inflation", "100 years of markets", "The defensive mix", "Stocks for the defensive", "What to avoid",
    "The enterprising side", "Mr. Market", "Investment funds", "Advisers", "Analysis basics", "Per-share earnings", "Four companies",
    "Defensive stock picking", "Enterprising stock picking", "Convertibles & warrants", "Four case stories", "Eight pairs",
    "Dividend policy", "Margin of safety"],
  // star positions on the sky (0..1000 x 0..560)
  pos: [[110, 250], [215, 160], [330, 85], [360, 330], [420, 410], [575, 470], [640, 420], [500, 230], [620, 120], [735, 70],
    [760, 215], [860, 150], [905, 290], [610, 315], [790, 365], [880, 470], [720, 520], [960, 395], [840, 40], [395, 520]],
  // constellation lines (chapters whose ideas lean on each other)
  links: [[1, 4], [4, 5], [5, 14], [1, 8], [8, 20], [1, 20], [5, 20], [2, 4], [2, 3], [3, 8], [6, 7], [7, 15], [14, 15], [11, 12],
    [12, 13], [13, 18], [17, 18], [9, 10], [11, 19], [16, 7], [10, 12], [6, 20], [8, 9], [19, 12]],
  order: [1, 4, 5, 8, 20],
  lv: {
    1: {
      title: "Investor or speculator?", tag: "Know which game you are playing",
      scene: [
        { k: "New York, 1929", t: "A young money manager named Benjamin Graham is doing well. Then the crash comes. Over the next few years he loses most of the money he manages. He does not quit. He asks a better question: what is the difference between owning a business and betting on a price?" },
        { k: "His answer", t: "An investment, he decides, must pass three checks: you study it properly first, your money is reasonably safe, and you expect a fair (not dreamy) return. If a plan fails any of the three, it is speculation — even if a bank or a TV channel calls it 'investing'." },
        { k: "Speculation is not a crime", t: "Graham does not say 'never speculate'. He says: know when you are doing it, keep it small, and keep it in a separate box from your real savings. The danger is speculating while believing you are investing." },
        { k: "The promise", t: "Graham's offer to a normal person is not 'get rich fast'. It is: you can get good results with little effort by being careful — and better results only if you put in real work and judgement. Most people lose because they try to be clever without doing the work." }
      ],
      game: "swipe",
      cards: [
        { t: "Ravi buys a stock because a Telegram group says it will double this week.", a: "spec", w: "No study, no safety — just a tip and a hope. Pure speculation." },
        { t: "Meera reads 5 years of a company's reports, checks its debt is low, and buys at a price below what she thinks the business is worth.", a: "inv", w: "Study + safety + a sensible return. All three checks pass." },
        { t: "Arjun borrows money from his broker (margin) to buy more of a hot stock.", a: "spec", w: "Borrowed money removes safety: a small fall can force him to sell." },
        { t: "Priya puts money every month into a Nifty 50 index fund and plans to hold for 15 years.", a: "inv", w: "Spread out, low cost, long time — a simple defensive investment." },
        { t: "Karan buys an IPO only because the grey market premium is high.", a: "spec", w: "He is betting on the listing-day price, not on the business." },
        { t: "Sana keeps 10% of her money aside to 'play' with small trades, and never adds more when she loses.", a: "spec", w: "Still speculation — but done the way Graham allows: small, separate and controlled." },
        { t: "Dev buys a strong company only because the price went up 8 days in a row.", a: "spec", w: "A price trend is not an analysis of the business." },
        { t: "Neha buys a high-quality bond fund for the part of her money she may need in 3 years.", a: "inv", w: "Safety of the money comes first, and she expects a fair return." },
        { t: "Rahul buys a 'cheap' ₹2 penny stock because 'it can't fall much more'.", a: "spec", w: "A low price is not the same as a low value. No study, no safety." },
        { t: "Isha buys 15 different solid companies over a year, at sensible P/E levels, and holds them.", a: "inv", w: "Diversified, studied, and bought at reasonable prices." }
      ],
      proof: [
        { g: 2, z: 4, why: "Graham's three-part test for 'investment' — and Zweig on why the words still matter." },
        { g: 12, z: 12, why: "Buying on borrowed money — and why mixing up investing and speculating is always a mistake." },
        { g: 11, z: 146, why: "How to speculate safely: a small, separate 'mad money' account." }
      ],
      ideas: [
        { id: "1a", t: "Three checks", d: "Investment = study first + safety of money + a fair return. Miss one and it is speculation.", terms: ["Value investing", "Intrinsic value"], mw: "speculat" },
        { id: "1b", t: "Name the game", d: "Speculating is allowed. Speculating while telling yourself you are investing is the real danger.", terms: ["Herd mentality", "Bubble"], mw: "gambl" },
        { id: "1c", t: "The mad-money box", d: "If you must speculate, keep it small (Zweig suggests about 10%) and never refill it from your real savings.", terms: ["Margin", "Margin call"], mw: "risk" }
      ]
    },
    4: {
      title: "The defensive mix", tag: "Stocks and bonds, in a band you never leave",
      scene: [
        { k: "Two kinds of investor", t: "Graham splits people not by how much money they have, but by how much time and effort they want to give. The defensive investor wants safety and freedom from worry. The enterprising investor is ready to work hard for a bit more." },
        { k: "The band", t: "His simple rule for the defensive investor: never less than 25% and never more than 75% of your money in stocks. The rest goes into high-quality bonds. A normal, calm split is 50–50." },
        { k: "Why a band?", t: "When stocks look very expensive, you move toward 25%. When they look cheap, toward 75%. You never go to 0% or 100%, because nobody can predict the market — not even the experts." },
        { k: "The boring super-power", t: "When one side grows too big, you sell a little of it and buy the other side to get back to your plan. This forces you to sell some of what went up and buy some of what went down — automatically, without guessing." }
      ],
      game: "dial",
      proof: [
        { g: 4, z: 13, why: "The 25%–75% rule in Graham's words, and Zweig on why the rule is 'striking' today." },
        { g: 2, z: 8, why: "Defensive vs enterprising: it is about effort, not about risk-taking." },
        { g: 8, z: 35, why: "Rebalancing back to your split — and how often Zweig suggests doing it." }
      ],
      ideas: [
        { id: "4a", t: "Effort decides your type", d: "Defensive or enterprising depends on the time and work you will give, not on how brave you feel.", terms: ["Passive investing", "Active investing"], mw: "discipline" },
        { id: "4b", t: "Stay inside 25–75", d: "Never below 25% or above 75% in stocks. 50–50 is the calm middle.", terms: ["Asset allocation", "Bond"], mw: "diversif" },
        { id: "4c", t: "Rebalance, don't predict", d: "Bring the mix back to plan on a fixed schedule. It sells high and buys low for you.", terms: ["Rebalancing", "Diversification"], mw: "patience" }
      ]
    },
    5: {
      title: "Stocks for the defensive investor", tag: "Four rules before you buy",
      scene: [
        { k: "Why own stocks at all?", t: "Bonds pay a fixed amount. Over long periods, good companies grow their profits and dividends, and they give some protection when prices in the shop keep rising. That is why even a careful investor should own some stocks." },
        { k: "Rule 1 and 2", t: "Own enough companies (Graham says roughly 10 to 30), so one disaster cannot sink you. Pick companies that are large, well known and carry little debt." },
        { k: "Rule 3 and 4", t: "Prefer companies with a long, unbroken record of paying dividends. And put a ceiling on the price: do not pay more than about 25 times the average profit of the last 7 years, or 20 times last year's profit." },
        { k: "The hot-stock trap", t: "Graham warns that 'growth stocks' everyone loves are often priced so high that even good news cannot save the buyer. Famous does not mean safe." }
      ],
      game: "rules",
      firms: [
        { n: "Sagar Cement", sz: "Large, well known", de: 0.3, div: 26, pe7: 18, pe1: 15, ok: true, why: "Passes all four rules." },
        { n: "Zoom Rockets", sz: "Small, new", de: 1.8, div: 0, pe7: 0, pe1: 140, ok: false, why: "Small, heavy debt, no dividend history, and a sky-high P/E." },
        { n: "Bharat Soaps", sz: "Large, well known", de: 0.1, div: 31, pe7: 38, pe1: 29, ok: false, why: "A great company — but too expensive: 38× its 7-year average profit (limit 25)." },
        { n: "Desh Power", sz: "Large, well known", de: 2.6, div: 22, pe7: 14, pe1: 12, ok: false, why: "Cheap and steady, but debt is far too high to call it conservatively financed." },
        { n: "Kaveri Foods", sz: "Large, well known", de: 0.4, div: 8, pe7: 16, pe1: 14, ok: false, why: "Only 8 years of dividends — Graham wanted a much longer record (about 20 years)." },
        { n: "Indus Machines", sz: "Large, well known", de: 0.5, div: 22, pe7: 21, pe1: 18, ok: true, why: "Passes: low debt, 22 years of dividends, P/E under both limits." }
      ],
      proof: [
        { g: 9, z: 6, why: "Rule 2 in Graham's words, and Zweig on how defensive you should be." },
        { g: 11, z: 11, why: "The price ceiling — and the trap of buying only what you already know." },
        { g: 13, z: 9, why: "Why Graham was wary of popular 'growth stocks'." }
      ],
      ideas: [
        { id: "5a", t: "10 to 30 names", d: "Enough companies that one failure can't hurt you badly, not so many that you can't follow them.", terms: ["Diversification", "Index fund"], mw: "diversif" },
        { id: "5b", t: "Big, steady, low debt", d: "For a defensive investor: large, well-known companies with little debt and a long dividend record.", terms: ["Debt to equity (D/E)", "Dividend"], mw: "debt" },
        { id: "5c", t: "A price ceiling", d: "Even the best company is a bad buy at a crazy price. Graham's limit: 25× the 7-year average profit.", terms: ["P/E ratio", "Earnings yield"], mw: "valuation" }
      ]
    },
    8: {
      title: "Mr. Market", tag: "Your moody business partner",
      scene: [
        { k: "Meet your partner", t: "Imagine you own a small share of a business with a partner called Mr. Market. Every single day he shouts a price: he offers to buy your share, or to sell you his — at that price." },
        { k: "His moods", t: "Some days he is overjoyed and his price is silly-high. Some days he is gloomy and his price is silly-low. The business itself has barely changed. Only his mood has." },
        { k: "Your choice", t: "You never have to trade with him. You can sell to him when he is euphoric, buy from him when he is miserable, and ignore him the rest of the time. He is there to serve you, not to guide you." },
        { k: "The real enemy", t: "The danger is not Mr. Market's madness. It is catching it — panicking when he panics and getting greedy when he is greedy. The price is information you may use, never an order you must obey." }
      ],
      game: "market",
      proof: [
        { g: 51, z: 13, why: "The original parable — and Zweig's modern version of the moody partner." },
        { g: 52, z: 16, why: "Use his prices when they help you; otherwise ignore him." },
        { g: 47, z: 15, why: "A true investor is rarely forced to sell, so he can ignore the daily price." }
      ],
      ideas: [
        { id: "8a", t: "Price ≠ value", d: "Mr. Market tells you the price every day. Only your own study tells you the value.", terms: ["Intrinsic value", "Market sentiment"], mw: "fundamental" },
        { id: "8b", t: "He serves you", d: "You may sell to him when he's euphoric and buy from him when he's gloomy. You never have to trade.", terms: ["Contrarian investing", "Volatility"], mw: "fear" },
        { id: "8c", t: "Don't catch his mood", d: "The biggest risk is copying his panic and greed. A plan written in calm times protects you.", terms: ["Herd mentality", "Bear market"], mw: "emotion" }
      ]
    },
    20: {
      title: "Margin of safety", tag: "The three most important words",
      scene: [
        { k: "The bridge", t: "An engineer builds a bridge to carry 30 tonnes, then lets only 10-tonne trucks drive on it. Not because she expects 30-tonne trucks — because she knows her own sums could be wrong." },
        { k: "In investing", t: "You estimate a business is worth about ₹100 a share. Your estimate could be wrong by a lot. If you buy at ₹60, you can be wrong by 40% and still not lose. That gap is the margin of safety." },
        { k: "For bonds and stocks", t: "For a bond, safety means the company earns many times the interest it owes. For a stock, it means the price is well below what the business earns and owns — a cushion against bad luck." },
        { k: "Graham's last word", t: "Graham ends the whole book here. Asked to put sound investing into three words, he chose: margin of safety. A low enough price can turn an average company into a sound investment — and a high price can turn a great one into a bad one." }
      ],
      game: "bridge",
      proof: [
        { g: 2, z: 7, why: "Why the margin of safety is the central idea — and Zweig on what 'risk' really means." },
        { g: 25, z: 6, why: "Paying too much for good companies is the real risk for most investors." },
        { g: 42, z: 93, why: "A low enough price can make an average company a sound buy." }
      ],
      ideas: [
        { id: "20a", t: "Room for being wrong", d: "Buy far enough below your value estimate that a big mistake still doesn't hurt you.", terms: ["Margin of safety", "Intrinsic value"], mw: "risk" },
        { id: "20b", t: "Price decides safety", d: "A great company at a crazy price is risky; an ordinary company at a low price can be safe.", terms: ["P/E ratio", "Value investing"], mw: "value" },
        { id: "20c", t: "Safety in numbers", d: "Margin of safety works on average, not every time. Owning many such buys lets the odds work.", terms: ["Diversification", "Earnings yield"], mw: "diversif" }
      ]
    }
  }
};
