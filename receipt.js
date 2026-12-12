// Kassenzettel auswerten: Zeilen erkennen, Namen bereinigen,
// Kategorie, Einheit und Ablaufdatum schätzen.
// Läuft komplett auf dem Handy, nichts wird hochgeladen.
"use strict";

(function () {
  // Zeilen, die keine Produkte sind (Summen, Zahlung, Kopf und Fuss des Bons).
  const SKIP = /\b(total|summe|zwischensumme|subtotal|mwst|mw\.?st|ust|steuer|bar|rückgeld|rueckgeld|retour|wechselgeld|karte|kreditkarte|debit|maestro|visa|mastercard|twint|postfinance|cumulus|supercard|punkte|rabatt|gutschein|beleg|quittung|kasse|kassier|filiale|datum|uhrzeit|danke|merci|chf|eur|rundung|depot|pfand|tragtasche|tasche|sack|gebühr|gebuehr|uid|www|http|telefon|öffnungszeiten|oeffnungszeiten|anzahl\s*artikel|kassenbon|zahlung|bezahlt|saldo)\b/i;

  // Markennamen und Linien am Anfang, die beim Erkennen nur stören.
  const PREFIX = /^(m-?classic|m-?cl|m-?budget|m-?b|prix\s*garantie|qualit[eé]\s*&?\s*prix|q&p|naturaplan|nat\.?pl|betty\s*bossi|coop|migros|denner|aldi|lidl|alnatura|sélection|selection|fine\s*food|bio\s*suisse)\b[\s.\-:]*/i;

  // Häufige Abkürzungen auf Schweizer Bons. Reihenfolge: genauere zuerst.
  const ABBR = [
    [/\bwc-?rein\w*|\bwc\s*ente\b/i, "WC-Reiniger"], [/\bgeschirrsp\w*|\bgesch\.?\s*sp\w*/i, "Geschirrspülmittel"], [/\btabs\b/i, "Geschirrspültabs"],
    [/\bweichsp\w*/i, "Weichspüler"], [/\ballzweck\w*/i, "Allzweckreiniger"], [/\bfrischh\w*/i, "Frischhaltefolie"], [/\bbackp\w*/i, "Backpapier"],
    [/\bschw(a|ä)mm\w*/i, "Schwämme"], [/\bbatt\w*/i, "Batterien"], [/\babfalls\w*/i, "Kehrichtsäcke"],
    [/\bzahnb(ü|ue|u)\w*/i, "Zahnbürste"], [/\btaschent\w*/i, "Taschentücher"], [/\bwatte\w*/i, "Watte"], [/\brasier\w*/i, "Rasierer"], [/\bhandseif\w*|\bfl(ü|ue)ssigs\w*/i, "Seife"],
    [/\bkaffee\s*k(a|ä)ps\w*|\bkaps(el)?\b\w*|\bcaps\b/i, "Kaffeekapseln"], [/\bkaffeeb\w*/i, "Kaffeebohnen"],
    [/\bsauerr\w*/i, "Sauerrahm"], [/\bhalbrahm\w*|\bkaffeerahm\w*/i, "Rahm"], [/\bcr(e|è|é)me\s*fr\w*|\bcr\.?\s*fra\w*/i, "Crème fraîche"],
    [/\bmascarp\w*/i, "Mascarpone"], [/\bh(ü|ue|u)ttenk\w*/i, "Hüttenkäse"], [/\bskyr\b/i, "Skyr"], [/\bfeta\b/i, "Feta"], [/\bbrie\b/i, "Brie"],
    [/\bcamemb\w*/i, "Camembert"], [/\bappenz\w*/i, "Appenzeller"], [/\btilsit\w*/i, "Tilsiter"], [/\braclette\w*/i, "Raclettekäse"], [/\bfondue\w*/i, "Fondue"],
    [/\bsbrinz\b/i, "Sbrinz"], [/\bparmig\w*/i, "Parmesan"], [/\bmilchreis\b/i, "Milchreis"], [/\bmilchdr\w*/i, "Milchdrink"], [/\bhalbfettm\w*|\bteilentr\w*/i, "Milch"],
    [/\bpouletbr\w*|\bpoul\.?\s*br\w*|\bpouletgesch\w*/i, "Pouletbrust"], [/\btrut\w*/i, "Truthahn"], [/\bschwein\w*|\bschw\.?\s*hals|\bkotelett\w*/i, "Schweinefleisch"],
    [/\brinds\w*|\brindfl\w*|\bentrec\w*|\bsteak\w*/i, "Rindfleisch"], [/\bkalbs?\w*/i, "Kalbfleisch"], [/\bbratw\w*/i, "Bratwurst"], [/\bcerv\w*/i, "Cervelat"],
    [/\bwienerli\b|\bwienersch\w*/i, "Wienerli"], [/\bspeck\w*/i, "Speck"], [/\blyoner\b/i, "Lyoner"], [/\bfleischk\w*/i, "Fleischkäse"],
    [/\bcrev\w*/i, "Crevetten"], [/\bfischst\w*/i, "Fischstäbli"], [/\bkabeljau\b|\bdorsch\b|\bpangasius\b|\bfischfil\w*/i, "Fisch"],
    [/\bgipf\w*/i, "Gipfeli"], [/\bcroiss\w*/i, "Croissant"], [/\bb(ü|ue|u)rli\b/i, "Bürli"], [/\bparisette\b/i, "Parisette"], [/\bvollkornb\w*/i, "Vollkornbrot"],
    [/\bruchb\w*/i, "Ruchbrot"], [/\bweissb\w*/i, "Weissbrot"], [/\btortilla\w*|\bwraps?\b/i, "Tortillas"],
    [/\bcherry\w*|\bdattelt\w*|\brispent\w*/i, "Cherrytomaten"], [/\bbrocc\w*/i, "Broccoli"], [/\bblumenk\w*/i, "Blumenkohl"], [/\bzucch\w*/i, "Zucchetti"],
    [/\bauberg\w*/i, "Aubergine"], [/\bspinat\b/i, "Spinat"], [/\brucola\b/i, "Rucola"], [/\beisberg\w*/i, "Eisbergsalat"], [/\bkopfsal\w*/i, "Kopfsalat"],
    [/\blauch\b/i, "Lauch"], [/\bseller\w*/i, "Sellerie"], [/\bfenchel\b/i, "Fenchel"], [/\bavoc\w*/i, "Avocado"], [/\bmango\w*/i, "Mango"],
    [/\bananas\b/i, "Ananas"], [/\bkiwi\w*/i, "Kiwi"], [/\btraub\w*/i, "Trauben"], [/\bheidelb\w*/i, "Heidelbeeren"], [/\bhimb\w*/i, "Himbeeren"],
    [/\bmandar\w*|\bclement\w*/i, "Mandarinen"], [/\blimet\w*/i, "Limetten"], [/\bingwer\b/i, "Ingwer"], [/\bsuppengr\w*/i, "Suppengemüse"],
    [/\bhaferfl\w*/i, "Haferflocken"], [/\bm(ü|ue|u)esli\w*/i, "Müesli"], [/\bcornfl\w*/i, "Cornflakes"],
    [/\boliven(ö|oe|o)l\w*/i, "Olivenöl"], [/\braps(ö|oe|o)l\w*|\bsonnenbl\w*|\bspeise(ö|oe|o)l/i, "Öl"], [/\bessig\b|\bbalsam\w*/i, "Essig"],
    [/\bsenf\b/i, "Senf"], [/\bketch\w*/i, "Ketchup"], [/\bmayo\w*/i, "Mayonnaise"], [/\bbouill\w*/i, "Bouillon"], [/\bkonfi\w*/i, "Konfitüre"], [/\bhonig\b/i, "Honig"],
    [/\blinsen\b/i, "Linsen"], [/\bkichere\w*/i, "Kichererbsen"], [/\bbohnen\b|\bkidney\w*/i, "Bohnen"], [/\bmais\b/i, "Mais"], [/\bcousc\w*/i, "Couscous"], [/\bquinoa\b/i, "Quinoa"],
    [/\bgnocchi\b/i, "Gnocchi"], [/\blasagn\w*/i, "Lasagne"], [/\bravioli\b/i, "Ravioli"], [/\btortell\w*/i, "Tortelloni"], [/\bpizza\w*/i, "Pizza"], [/\bnudeln\b|\bnoodles\b/i, "Nudeln"],
    [/\bbisc\w*|\bguetzli\b|\bkeks\w*/i, "Guetzli"], [/\bsalzst\w*|\bbretzel\w*/i, "Salzstangen"], [/\bpopc\w*/i, "Popcorn"], [/\bschogg\w*/i, "Schokolade"], [/\bn(ü|ue|u)sse\b|\bnuss\w*/i, "Nüsse"],
    [/\brivella\b/i, "Rivella"], [/\bhenniez\b|\bvalser\b|\baproz\b|\baqui\b|\bmin\.?\s*w\w*/i, "Mineralwasser"], [/\bmultiv\w*/i, "Multivitaminsaft"],
    [/\bprosecco\b|\bsekt\b|\bchampagner\b/i, "Prosecco"], [/\btee\b|\bteebeutel\b/i, "Tee"],
    [/\bvollm(ilch)?\b/i, "Vollmilch"], [/\bmagerm(ilch)?\b/i, "Magermilch"], [/\bmilchdrink\b/i, "Milchdrink"],
    [/\bjogh(urt)?\b|\bjog\b/i, "Joghurt"], [/\bbutt(er)?\b|\bvorzugsb\w*/i, "Butter"], [/\bvollrahm|\bschlagrahm|\brahm\b/i, "Rahm"],
    [/\bquark\b/i, "Quark"], [/\bmozz\w*/i, "Mozzarella"], [/\bgruy\w*/i, "Gruyère"], [/\bemment\w*/i, "Emmentaler"],
    [/\breibk\w*/i, "Reibkäse"], [/\bparm\w*/i, "Parmesan"], [/\bk(ä|ae|a)se\b/i, "Käse"],
    [/\beier\b|\bfreilandeier\b|\bbodenhalt\w*/i, "Eier"],
    [/\bspagh\w*/i, "Spaghetti"], [/\bpenne\b/i, "Penne"], [/\bfusilli\b/i, "Fusilli"], [/\bhörnli|\bhoernli/i, "Hörnli"], [/\bteigw\w*/i, "Teigwaren"],
    [/\breis\b|\brisotto\w*/i, "Reis"], [/\bmehl\b/i, "Mehl"], [/\bzucker\b/i, "Zucker"],
    [/\bpelati\b/i, "Pelati"], [/\bpassata\b/i, "Passata"], [/\btomatenp\w*/i, "Tomatenpüree"],
    [/\btomat\w*/i, "Tomaten"], [/\bgurk\w*/i, "Gurke"], [/\bkarott\w*|\brüebli|\brueebli|\bruebli/i, "Rüebli"],
    [/\bkartof\w*|\bkart\.?\b/i, "Kartoffeln"], [/\bzwieb\w*/i, "Zwiebeln"], [/\bknobl\w*/i, "Knoblauch"],
    [/\bchampi\w*|\bpilz\w*/i, "Champignons"], [/\bsalat\w*/i, "Salat"], [/\bpaprika\b|\bpeperoni\b/i, "Peperoni"],
    [/\bbanan\w*/i, "Bananen"], [/\b(ä|ae|a)pfel\b/i, "Äpfel"], [/\bbirn\w*/i, "Birnen"], [/\berdbeer\w*/i, "Erdbeeren"],
    [/\bzitron\w*/i, "Zitronen"], [/\borangen\b/i, "Orangen"],
    [/\bhackfl\w*/i, "Hackfleisch"], [/\bpoulet\w*|\bhuhn\b|\bh(ä|ae)hnchen/i, "Poulet"], [/\bschink\w*/i, "Schinken"],
    [/\bsalami\b/i, "Salami"], [/\blachs\w*/i, "Lachs"], [/\bthon\b|\bthunfisch/i, "Thon"],
    [/\btoast\w*/i, "Toastbrot"], [/\bbrot\b|\bzopf\b|\bbaguette\b|\bbrötli|\bbroetli/i, "Brot"],
    [/\bschoko\w*|\bschokolade/i, "Schokolade"], [/\bchips\b/i, "Chips"],
    [/\bmineral\w*|\bmin\.?wasser|\bwasser\b/i, "Mineralwasser"], [/\borangensaft|\bo-saft|\borangenj\w*/i, "Orangensaft"],
    [/\bapfelsaft|\bsüssmost|\bsuessmost/i, "Apfelsaft"], [/\bcola\b/i, "Cola"], [/\beistee\b|\bice\s*tea/i, "Eistee"],
    [/\bbier\b|\blager\b/i, "Bier"], [/\bwein\b|\brotwein|\bweisswein/i, "Wein"], [/\bkaffee\w*/i, "Kaffee"],
    [/\btoilettenp\w*|\bwc-?papier|\btoil\.?pap\w*/i, "Toilettenpapier"], [/\bhaushaltp\w*|\bhaush\.?pap\w*/i, "Haushaltpapier"],
    [/\bduschg\w*|\bdusch\b/i, "Duschgel"], [/\bshampoo\b/i, "Shampoo"], [/\bzahnp\w*|\bzahnc\w*/i, "Zahnpasta"],
    [/\bdeo\w*/i, "Deo"], [/\bseife\b/i, "Seife"], [/\bsp(ü|ue)lm\w*|\babwasch\w*/i, "Spülmittel"],
    [/\bwaschm\w*/i, "Waschmittel"], [/\bkehricht\w*|\bm(ü|ue)lls(ä|ae)ck\w*/i, "Kehrichtsäcke"], [/\balufolie\b/i, "Alufolie"]
  ];

  // Haltbarkeit in Tagen ab Einkauf. null = läuft nicht ab.
  // Erste passende Regel gewinnt, also genauere Regeln zuerst.
  const RULES = [
    { re: /kaffeekapseln|kaffeebohnen/i, days: 365, cat: "Lebensmittel", unit: "Packung" },
    { re: /sauerrahm|crème|creme fr|skyr|milchreis/i, days: 10, cat: "Lebensmittel", unit: "Becher" },
    { re: /raclette|fondue/i, days: 30, cat: "Lebensmittel", unit: "Packung" },
    { re: /fleischkäse|fleischkaese|lyoner|wienerli/i, days: 5, cat: "Lebensmittel", unit: "Packung" },
    { re: /fischstäbli|fischstaebli/i, days: 180, cat: "Lebensmittel", unit: "Packung" },
    { re: /gipfeli|bürli|buerli|parisette/i, days: 2, cat: "Lebensmittel", unit: "Stk" },
    { re: /tortilla|vollkornbrot|ruchbrot/i, days: 7, cat: "Lebensmittel", unit: "Packung" },
    { re: /gnocchi|ravioli|tortell|lasagne|pizza/i, days: 14, cat: "Lebensmittel", unit: "Packung" },
    { re: /olivenöl|\böl\b|essig|senf|ketchup|mayonnaise|bouillon|honig|konfitüre/i, days: 180, cat: "Lebensmittel", unit: "Flasche" },
    { re: /rivella|prosecco/i, days: 365, cat: "Getränke", unit: "Flasche" },
    { re: /cherrytomat/i, days: 7, cat: "Lebensmittel", unit: "Packung" },
    { re: /suppengemüse|fenchel|ingwer/i, days: 14, cat: "Lebensmittel", unit: "Stk" },
    { re: /mango|ananas|kiwi|limetten/i, days: 7, cat: "Lebensmittel", unit: "Stk" },
    { re: /haferflocken|cornflakes|couscous|quinoa|kichererbsen|nüsse|popcorn|salzstangen|guetzli/i, days: 180, cat: "Lebensmittel", unit: "Packung" },
    { re: /zahnbürste|taschentücher|watte|rasierer/i, days: null, cat: "Hygiene", unit: "Packung" },
    { re: /wc-reiniger|geschirrsp|weichspüler|allzweck|backpapier|schwämme|batterien/i, days: null, cat: "Haushalt", unit: "Packung" },
    { re: /uht|h-milch|haltbar/i, days: 90, cat: "Getränke", unit: "Liter" },
    { re: /milch(?!schokolade)|milchdrink/i, days: 7, cat: "Getränke", unit: "Liter" },
    { re: /joghurt|jogurt/i, days: 14, cat: "Lebensmittel", unit: "Becher" },
    { re: /quark|rahm|mozzarella|hüttenk|huettenk|ricotta|mascarpone/i, days: 7, cat: "Lebensmittel", unit: "Becher" },
    { re: /butter/i, days: 30, cat: "Lebensmittel", unit: "Stk" },
    { re: /reibk|parmesan|gruy|sbrinz|emmental|appenzell|hartk|tilsit/i, days: 30, cat: "Lebensmittel", unit: "Packung" },
    { re: /käse|kaese|brie|camembert|feta/i, days: 14, cat: "Lebensmittel", unit: "Packung" },
    { re: /eier/i, days: 21, cat: "Lebensmittel", unit: "Stk" },
    { re: /hackfl|poulet|rind|schwein|kalb|fleisch|wurst|bratw|cervelat|fisch|lachs|crevett/i, days: 2, cat: "Lebensmittel", unit: "Packung" },
    { re: /schinken|salami|aufschnitt|speck/i, days: 7, cat: "Lebensmittel", unit: "Packung" },
    { re: /toast/i, days: 7, cat: "Lebensmittel", unit: "Packung" },
    { re: /brot|zopf|baguette|brötli|broetli|gipfel|croissant/i, days: 3, cat: "Lebensmittel", unit: "Stk" },
    { re: /beeren|erdbeer|himbeer|heidelb/i, days: 3, cat: "Lebensmittel", unit: "Packung" },
    { re: /salat|spinat|rucola|champignon|pilz/i, days: 4, cat: "Lebensmittel", unit: "Packung" },
    { re: /banan|avocado|pfirsich|trauben/i, days: 5, cat: "Lebensmittel", unit: "Stk" },
    { re: /tomat(?!enp)|gurke|peperoni|zucchetti|zucchini|broccoli|blumenkohl/i, days: 7, cat: "Lebensmittel", unit: "Stk" },
    { re: /äpfel|aepfel|apfel(?!saft)|birne|zitron|orangen(?!saft)|mandarin/i, days: 21, cat: "Lebensmittel", unit: "Stk" },
    { re: /rüebli|ruebli|karott|kartoffel|zwiebel|knoblauch|lauch|sellerie/i, days: 21, cat: "Lebensmittel", unit: "Stk" },
    { re: /tiefk|\btk\b|glace|frozen/i, days: 180, cat: "Lebensmittel", unit: "Packung" },
    { re: /orangensaft|frischsaft|smoothie/i, days: 10, cat: "Getränke", unit: "Flasche" },
    { re: /saft|süssmost|suessmost|sirup|eistee|cola|limonade|bier|wein|mineral|wasser/i, days: 365, cat: "Getränke", unit: "Flasche" },
    { re: /spaghetti|penne|fusilli|hörnli|hoernli|teigw|pasta|nudel|reis|mehl|zucker|griess|haferfl|müesli|muesli|linsen|bohnen/i, days: 365, cat: "Lebensmittel", unit: "Packung" },
    { re: /pelati|passata|tomatenp|konserve|dose|thon|mais/i, days: 365, cat: "Lebensmittel", unit: "Dose" },
    { re: /schokolade|schoko|chips|biscuit|guetzli|kekse|kaffee|tee\b|honig|konfi|marmelade/i, days: 180, cat: "Lebensmittel", unit: "Packung" },
    { re: /duschg|shampoo|zahnp|zahnc|deo|seife|creme|rasier|tampon|binden/i, days: null, cat: "Hygiene", unit: "Stk" },
    { re: /toilettenp|haushaltp|taschent|spülm|spuelm|abwasch|waschm|kehricht|alufolie|frischhalte|batter|schwamm|reiniger/i, days: null, cat: "Haushalt", unit: "Packung" }
  ];
  const DEFAULT_RULE = { days: 7, cat: "Lebensmittel", unit: "Stk" };

  const PRICE = /(-?\d{1,4}\s?[.,]\s?\d{2})(?:\s*[A-Z0-9*%]{0,3})?\s*$/;
  // Typische OCR-Fehler in Zahlen am Zeilenende: O statt 0, l/I/| statt 1, S statt 5
  const fixNums = s => s.replace(/([\dOolI|S]{1,4})\s?([.,])\s?([\dOolI|S]{2})(\s*[A-Z0-9*%]{0,3}\s*)$/, (m, a, sep, b, rest) => {
    const f = x => x.replace(/[Oo]/g, "0").replace(/[lI|]/g, "1").replace(/S/g, "5");
    return /\d/.test(a + b) ? f(a) + "." + f(b) + rest : m;
  });

  class ExpiryEstimator {
    // Gibt Kategorie, Einheit und Tage bis zum Ablauf für einen Produktnamen zurück.
    estimate(name) {
      const rule = RULES.find(r => r.re.test(name)) || DEFAULT_RULE;
      return { category: rule.cat, unit: rule.unit, days: rule.days, known: rule !== DEFAULT_RULE };
    }
    // Datum als JJJJ-MM-TT (lokale Zeit), oder null.
    dateFrom(days, from = new Date()) {
      if (days === null) return null;
      const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
  }

  class ReceiptParser {
    constructor(estimator = new ExpiryEstimator()) { this.estimator = estimator; }

    // Text eines ganzen Bons in eine Liste von Produkten umwandeln.
    parse(text) {
      const out = [];
      const lines = String(text || "").split(/\r?\n/).map(raw => fixNums(raw.replace(/[_~^`´"»«]/g, " ").replace(/\s+/g, " ").trim()).replace(/\|/g, " ").trim()).filter(Boolean);
      for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        // Name ohne Preis, Preis auf der nächsten Zeile (z. B. Gewicht oder lange Namen)
        if (!PRICE.test(line) && i + 1 < lines.length && PRICE.test(lines[i + 1]) && !/\p{L}{3,}/u.test(lines[i + 1])) { line = line + " " + lines[i + 1]; i++; }
        const item = this.parseLine(line);
        if (!item) continue;
        const same = out.find(o => o.name.toLowerCase() === item.name.toLowerCase() && o.unit === item.unit && o.days === item.days);
        if (same) same.qty = Math.round((same.qty + item.qty) * 1000) / 1000;
        else out.push(item);
      }
      return out;
    }

    parseLine(line) {
      if (line.length < 4 || line.length > 120) return null;
      const price = line.match(PRICE);
      if (price) price[1] = price[1].replace(/\s/g, "");
      if (!price || price[1].startsWith("-")) return null;
      let rest = line.slice(0, price.index).trim();
      if (SKIP.test(rest)) return null;

      let qty = 1, weightKg = null;
      // «2 x 1.95» oder «2x» irgendwo
      const times = rest.match(/(?:^|\s)(\d{1,2})\s*[x×*]\s*(\d{1,4}[.,]\d{2})?/i) || rest.match(/\b[x×*]\s*(\d{1,2})\b/i);
      if (times) { qty = parseInt(times[1], 10); rest = rest.replace(times[0], " "); }
      // Gewicht «0.856 kg» oder «0,856»
      const kg = rest.match(/(\d{1,2}[.,]\d{3})\s*(kg)?/i);
      if (kg) { weightKg = parseFloat(kg[1].replace(",", ".")); rest = rest.replace(kg[0], " "); }
      // Spalten mit Stückpreis und Menge am Ende: «1.95 2»
      const cols = rest.match(/\s(\d{1,4}[.,]\d{2})\s+(\d{1,2})\s*$/) || rest.match(/\s(\d{1,2})\s+(\d{1,4}[.,]\d{2})\s*$/);
      if (cols) {
        const n = /[.,]/.test(cols[1]) ? cols[2] : cols[1];
        qty = parseInt(n, 10) || qty; rest = rest.slice(0, cols.index);
      }
      rest = rest.replace(/\s\d{1,4}[.,]\d{2}\s*$/, "").trim();

      const name = this.cleanName(rest);
      if (!name) return null;
      // Zusätze wie UHT oder Tiefkühl stehen nur im Originaltext, sonst zählt der erkannte Name
      const est = /uht|h-milch|haltbar|tiefk|\btk\b/i.test(rest) ? this.estimator.estimate(rest) : (this.estimator.estimate(name).known ? this.estimator.estimate(name) : this.estimator.estimate(rest));
      let unit = est.unit;
      // «6er», «10 Stk», «6 Eier» als Stückzahl
      const pack = rest.match(/\b(\d{1,2})\s*(er|stk|stück|stueck)\b/i);
      if (pack && est.unit === "Stk") qty *= parseInt(pack[1], 10);
      if (weightKg !== null) { qty = weightKg; unit = "kg"; }
      return { name, qty: Math.max(0.001, qty), unit, category: est.category, days: est.days, known: est.known };
    }

    cleanName(s) {
      let t = s.replace(PREFIX, "").replace(/\b\d+\s*(g|kg|ml|cl|dl|l|lt|stk|er|x)\b/gi, " ")
        .replace(/[^\p{L}\d&\-' ]/gu, " ").replace(/\s+/g, " ").trim();
      // Reine Zahlen, Codes und zu kurze Reste weg
      if (!/\p{L}{3,}/u.test(t)) return null;
      // Bei mehreren Treffern zählt das erste Wort im Namen («Zopf Butter» ist ein Zopf)
      let best = null;
      for (const [re, full] of ABBR) { const m = re.exec(t); if (m && (!best || m.index < best.i)) best = { i: m.index, full }; }
      if (best) return best.full;
      t = t.replace(/\b\d+\b/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
      // Grossbuchstaben vom Bon in normale Schreibweise
      return t.toLowerCase().replace(/(^|[\s\-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
    }
  }

  window.RestokrReceipt = { ReceiptParser, ExpiryEstimator };
})();
