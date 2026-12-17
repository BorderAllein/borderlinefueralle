// Vorrat 23.12.2026 bis 18.01.2027 (Mo/Mi/Fr 9 Uhr): Hilfesystem und Recht, jeweils mit Gesetzestext als Primärquelle.
require('./articles7.cjs');
const { S } = require('./articles.cjs');
const GI = 'https://www.gesetze-im-internet.de/';
Object.assign(S, {
  g118: { t: 'Gesetze im Internet: § 118 SGB V, Psychiatrische Institutsambulanzen', u: GI + 'sgb_5/__118.html' },
  g37a: { t: 'Gesetze im Internet: § 37a SGB V, Soziotherapie', u: GI + 'sgb_5/__37a.html' },
  gbasozio: { t: 'Gemeinsamer Bundesausschuss: Soziotherapie', u: 'https://www.g-ba.de/themen/veranlasste-leistungen/soziotherapie/' },
  g62: { t: 'Gesetze im Internet: § 62 SGB V, Belastungsgrenze', u: GI + 'sgb_5/__62.html' },
  g113: { t: 'Gesetze im Internet: § 113 SGB IX, Leistungen zur Sozialen Teilhabe', u: GI + 'sgb_9_2018/__113.html' },
  g2ix: { t: 'Gesetze im Internet: § 2 SGB IX, Begriff der Behinderung', u: GI + 'sgb_9_2018/__2.html' },
  g32ix: { t: 'Gesetze im Internet: § 32 SGB IX, Ergänzende unabhängige Teilhabeberatung', u: GI + 'sgb_9_2018/__32.html' },
  eutb: { t: 'Ergänzende unabhängige Teilhabeberatung (EUTB): Beratungsstellen finden', u: 'https://www.teilhabeberatung.de/' },
  g167: { t: 'Gesetze im Internet: § 167 SGB IX, Prävention und betriebliches Eingliederungsmanagement', u: GI + 'sgb_9_2018/__167.html' },
  gagg: { t: 'Gesetze im Internet: § 1 AGG, Ziel des Gesetzes', u: GI + 'agg/__1.html' },
  gksch1: { t: 'Gesetze im Internet: § 1 KSchG, Sozial ungerechtfertigte Kündigungen', u: GI + 'kschg/__1.html' },
  gksch4: { t: 'Gesetze im Internet: § 4 KSchG, Anrufung des Arbeitsgerichts', u: GI + 'kschg/__4.html' },
  gksch23: { t: 'Gesetze im Internet: § 23 KSchG, Geltungsbereich', u: GI + 'kschg/__23.html' },
  gvvg19: { t: 'Gesetze im Internet: § 19 VVG, Anzeigepflicht', u: GI + 'vvg_2008/__19.html' },
  gvvg21: { t: 'Gesetze im Internet: § 21 VVG, Ausübung der Rechte des Versicherers', u: GI + 'vvg_2008/__21.html' },
  g1814: { t: 'Gesetze im Internet: § 1814 BGB, Voraussetzungen der Betreuerbestellung', u: GI + 'bgb/__1814.html' },
  g1827: { t: 'Gesetze im Internet: § 1827 BGB, Patientenverfügung', u: GI + 'bgb/__1827.html' },
  g630f: { t: 'Gesetze im Internet: § 630f BGB, Dokumentation der Behandlung', u: GI + 'bgb/__630f.html' },
  g630g: { t: 'Gesetze im Internet: § 630g BGB, Einsichtnahme in die Behandlungsakte', u: GI + 'bgb/__630g.html' },
  g14xi: { t: 'Gesetze im Internet: § 14 SGB XI, Begriff der Pflegebedürftigkeit', u: GI + 'sgb_11/__14.html' },
  g15xi: { t: 'Gesetze im Internet: § 15 SGB XI, Pflegegrade', u: GI + 'sgb_11/__15.html' },
  bmgpflege: { t: 'Bundesministerium für Gesundheit: Pflegebedürftigkeit', u: 'https://www.bundesgesundheitsministerium.de/themen/pflege/pflegebeduerftigkeit' },
  gsgg84: { t: 'Gesetze im Internet: § 84 SGG, Widerspruchsfrist', u: GI + 'sgg/__84.html' },
  gsgg66: { t: 'Gesetze im Internet: § 66 SGG, Rechtsbehelfsbelehrung', u: GI + 'sgg/__66.html' },
});
const pick = (...k) => k.map((x) => S[x]);
const A8 = [];
const NOLAW = '<div class="box"><b>Keine Rechtsberatung.</b> Dieser Artikel fasst Gesetzestexte und Fachquellen zusammen. Ob und wie sie in Deinem Fall gelten, klären die zuständige Stelle oder eine unabhängige Beratung. Hilfe in der Krise findest Du im Kasten oben.</div>';

A8.push({
  slug: 'psychiatrische-institutsambulanz-borderline', cat: 'hilfe', publishedAt: '2026-12-23', title: 'Psychiatrische Institutsambulanz (PIA) bei Borderline', readMin: 5,
  desc: 'Psychiatrische Institutsambulanz bei Borderline: Wer dort behandelt wird, was § 118 SGB V regelt und wie Du Dich auf den Erstkontakt vorbereitest.',
  short: 'Wer lange auf einen Therapieplatz wartet oder mit einem Praxisangebot nicht auskommt, hat manchmal eine weitere Möglichkeit: die psychiatrische Institutsambulanz an einer Klinik. Was das Gesetz dazu sagt und wie Du den Kontakt vorbereitest, steht hier.',
  sections: [
    ['was', 'Was eine Institutsambulanz ist', `<p>Psychiatrische Institutsambulanzen, kurz PIA, sind ambulante Behandlungsangebote an psychiatrischen Kliniken und an Allgemeinkrankenhäusern mit psychiatrischer Abteilung. Rechtsgrundlage ist <a href="https://www.gesetze-im-internet.de/sgb_5/__118.html" rel="noopener">§ 118 SGB V</a>. Dort steht, dass psychiatrische Krankenhäuser zur ambulanten psychiatrischen und psychotherapeutischen Versorgung ermächtigt werden.</p><p>Die Klinik muss laut Gesetz sicherstellen, dass die dafür nötigen Ärztinnen, Ärzte und nichtärztlichen Fachkräfte sowie die Einrichtungen bei Bedarf zur Verfügung stehen. Eine PIA ist also keine Praxis im üblichen Sinn, sondern ein Teil der Klinik.</p>`],
    ['wer', 'Für wen sie gedacht ist', `<p>Das Gesetz richtet die Behandlung auf Versicherte aus, die wegen Art, Schwere oder Dauer ihrer Erkrankung oder wegen zu großer Entfernung zu geeigneten Ärzten auf die Behandlung durch diese Krankenhäuser angewiesen sind. Eine Borderline-Persönlichkeitsstörung kann diese Kriterien erfüllen, etwa bei schwerem oder lang anhaltendem Verlauf. Ob das bei Dir zutrifft, entscheidet die Einrichtung im Einzelfall.</p><div class="box"><b>Wichtig.</b> Die PIA ersetzt nicht den Notruf. In einer akuten Krise gelten die Hinweise im Kasten oben.</div>`],
    ['erstkontakt', 'So bereitest Du den Erstkontakt vor', `<ul><li>Ruf in der Ambulanz Deiner Region an und frage, wie die Aufnahme abläuft und ob eine Überweisung nötig ist. Das ist von Einrichtung zu Einrichtung verschieden.</li><li>Halte Befunde, Entlassbriefe und eine Liste Deiner Medikamente bereit.</li><li>Schreib Dir vorher auf, was Du ändern möchtest. Das hilft im ersten Gespräch.</li><li>Frag, ob die Einrichtung strukturierte Programme für Borderline anbietet und wie lange die Wartezeit ist. Weitere Optionen findest Du im Artikel <a href="/artikel/wartezeit-therapieplatz-ueberbruecken/">Wartezeit auf den Therapieplatz überbrücken</a>.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Brauche ich für die PIA eine Überweisung?', 'Das regeln die Einrichtungen unterschiedlich. Frag bei der Ambulanz telefonisch nach, bevor Du hingehst.'],
    ['Übernimmt die Krankenkasse die Kosten?', 'Die PIA ist Teil der gesetzlichen Krankenversicherung, die Rechtsgrundlage steht in § 118 SGB V. Ob im Einzelfall etwas anfällt, klärt die Einrichtung.'],
    ['Ist eine PIA dasselbe wie eine Tagesklinik?', 'Nein. Die Institutsambulanz behandelt ambulant, in der Tagesklinik bist Du tagsüber auf Station. Mehr dazu im Artikel zu Klinik und Tagesklinik.'],
  ],
  sources: pick('g118', 'awmf'),
  related: ['klinik-tagesklinik-borderline', 'wartezeit-therapieplatz-ueberbruecken', 'therapieplatz-finden'],
});

A8.push({
  slug: 'soziotherapie-borderline', cat: 'behandlung', publishedAt: '2026-12-25', title: 'Soziotherapie bei Borderline: Anspruch und Antrag', readMin: 5,
  desc: 'Soziotherapie bei Borderline: Wann § 37a SGB V Anspruch auf bis zu 120 Stunden gibt, was sie leistet und wie Du sie ärztlich verordnen lässt.',
  short: 'Soziotherapie hilft Menschen, die wegen einer schweren psychischen Erkrankung ihre Behandlung nicht allein organisieren können. Das Gesetz begrenzt sie auf höchstens 120 Stunden in drei Jahren. Hier steht, wofür sie gedacht ist und worauf es ankommt.',
  sections: [
    ['anspruch', 'Wer Anspruch auf Soziotherapie hat', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_5/__37a.html" rel="noopener">§ 37a SGB V</a> haben Versicherte Anspruch auf Soziotherapie, wenn sie wegen schwerer psychischer Erkrankung nicht in der Lage sind, ärztliche oder ärztlich verordnete Leistungen selbständig in Anspruch zu nehmen. Hinzu kommt eine zweite Bedingung: Die Soziotherapie muss Krankenhausbehandlung vermeiden oder verkürzen, oder eine Krankenhausbehandlung ist geboten, aber nicht ausführbar.</p><p>Der Anspruch besteht für höchstens 120 Stunden innerhalb von drei Jahren je Krankheitsfall.</p>`],
    ['leistung', 'Was Soziotherapie leistet', `<p>Laut Gesetz umfasst sie die im Einzelfall erforderliche Koordinierung der verordneten Leistungen sowie Anleitung und Motivation zu deren Inanspruchnahme. Praktisch kann das heißen: Termine bei Ärztinnen und Therapeuten wahrnehmen, Anträge stellen, den Alltag so strukturieren, dass Behandlung möglich bleibt. Sie ersetzt keine Psychotherapie, sondern hilft, dass Behandlung ankommt.</p>`],
    ['antrag', 'Wie Du sie bekommst', `<p>Soziotherapie wird ärztlich verordnet. Welche Fachrichtungen verordnen dürfen und welche Voraussetzungen gelten, legt der <a href="https://www.g-ba.de/themen/veranlasste-leistungen/soziotherapie/" rel="noopener">Gemeinsame Bundesausschuss</a> in seiner Richtlinie fest. Sprich Deine Ärztin oder Deinen Psychiater darauf an und frag, ob die Praxis verordnen darf. Ob bei Dir eine Borderline-Erkrankung für den Anspruch ausreicht, hängt von der Schwere der Beeinträchtigung ab und wird im Einzelfall geprüft.</p>${NOLAW}`],
  ],
  faq: [
    ['Wie viele Stunden Soziotherapie gibt es?', 'Höchstens 120 Stunden innerhalb von drei Jahren je Krankheitsfall (§ 37a SGB V).'],
    ['Ist Soziotherapie dasselbe wie Psychotherapie?', 'Nein. Sie koordiniert die Behandlung und motiviert zur Teilnahme, sie ist keine Psychotherapie.'],
    ['Wer darf Soziotherapie verordnen?', 'Das regelt die Richtlinie des Gemeinsamen Bundesausschusses. Frag in der Praxis nach, ob sie zur Verordnung berechtigt ist.'],
  ],
  sources: pick('g37a', 'gbasozio', 'awmf'),
  related: ['borderline-therapie-ueberblick', 'klinik-tagesklinik-borderline', 'therapieformen-dbt-schematherapie-mbt-tfp'],
});

A8.push({
  slug: 'eingliederungshilfe-soziale-teilhabe-borderline', cat: 'hilfe', publishedAt: '2026-12-28', title: 'Eingliederungshilfe und soziale Teilhabe bei Borderline', readMin: 6,
  desc: 'Eingliederungshilfe bei Borderline: Was § 2 und § 113 SGB IX unter Behinderung und Sozialer Teilhabe verstehen und wo Du Beratung zum Antrag bekommst.',
  short: 'Auch eine psychische Erkrankung kann im Sinne des Gesetzes eine Behinderung sein. Dann können Leistungen zur Sozialen Teilhabe infrage kommen, etwa Unterstützung beim Wohnen oder im Alltag. Wir erklären die Grundlagen und den Weg zur Beratung.',
  sections: [
    ['begriff', 'Was das Gesetz unter Behinderung versteht', `<p><a href="https://www.gesetze-im-internet.de/sgb_9_2018/__2.html" rel="noopener">§ 2 SGB IX</a> nennt als Menschen mit Behinderungen auch Menschen mit seelischen Beeinträchtigungen, die sie in Wechselwirkung mit Barrieren an der gleichberechtigten Teilhabe an der Gesellschaft mit hoher Wahrscheinlichkeit länger als sechs Monate hindern können. Entscheidend ist also nicht die Diagnose allein, sondern die Auswirkung auf Deinen Alltag.</p>`],
    ['leistungen', 'Leistungen zur Sozialen Teilhabe', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__113.html" rel="noopener">§ 113 SGB IX</a> sollen Leistungen zur Sozialen Teilhabe eine gleichberechtigte Teilhabe am Leben in der Gemeinschaft ermöglichen oder erleichtern. Dazu gehört, Leistungsberechtigte zu einer möglichst selbstbestimmten Lebensführung im eigenen Wohnraum und im Sozialraum zu befähigen oder dabei zu unterstützen. Genannt werden unter anderem Leistungen für Wohnraum und Assistenzleistungen.</p><p>Welche Leistung zu Dir passt und welcher Träger zuständig ist, hängt von Deinem Wohnort und Deinem Bedarf ab. Das wird im Verfahren ermittelt.</p>`],
    ['beratung', 'Wo Du vor dem Antrag Beratung bekommst', `<p>Vor jedem Antrag lohnt sich ein Gespräch mit einer unabhängigen Stelle. Die ergänzende unabhängige Teilhabeberatung (EUTB) ist laut <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__32.html" rel="noopener">§ 32 SGB IX</a> ein niedrigschwelliges Angebot, das schon im Vorfeld konkreter Anträge zur Verfügung steht und unabhängig von Leistungsträgern und Leistungserbringern ist. Beratungsstellen findest Du über <a href="https://www.teilhabeberatung.de/" rel="noopener">teilhabeberatung.de</a>. Wie Du bei einem Ablehnungsbescheid vorgehst, steht im Artikel zum Widerspruch.</p>${NOLAW}`],
  ],
  faq: [
    ['Gilt Borderline automatisch als Behinderung?', 'Nein. Maßgeblich ist, ob eine Beeinträchtigung Dich in Wechselwirkung mit Barrieren mit hoher Wahrscheinlichkeit länger als sechs Monate an der Teilhabe hindern kann (§ 2 SGB IX).'],
    ['Was bedeutet Soziale Teilhabe?', 'Leistungen, die eine gleichberechtigte Teilhabe am Leben in der Gemeinschaft ermöglichen oder erleichtern, zum Beispiel Wohnraum und Assistenz (§ 113 SGB IX).'],
    ['Kostet die Teilhabeberatung etwas?', 'Die EUTB ist ein vom Bund gefördertes, unabhängiges Beratungsangebot (§ 32 SGB IX). Frag bei der Beratungsstelle nach.'],
  ],
  sources: pick('g2ix', 'g113', 'g32ix', 'eutb'),
  related: ['gdb-schwerbehindertenausweis-borderline', 'reha-borderline-antrag', 'unabhaengige-teilhabeberatung-eutb'],
});

A8.push({
  slug: 'borderline-diagnose-arbeitgeber-offenlegen', cat: 'arbeit-recht', publishedAt: '2026-12-30', title: 'Borderline-Diagnose beim Arbeitgeber offenlegen?', readMin: 5,
  desc: 'Muss ich meine Borderline-Diagnose dem Arbeitgeber sagen? Was Du wissen solltest, was § 1 AGG schützt und wo Du vor der Entscheidung Rat bekommst.',
  short: 'Die Frage, ob Du Deinem Arbeitgeber von Deiner Diagnose erzählst, ist persönlich und folgenreich. Es gibt keine einfache Antwort für alle. Hier stehen die Punkte, die Du abwägen kannst, und die Stellen, die Dich unabhängig beraten.',
  sections: [
    ['abwaegen', 'Was dafür und was dagegen sprechen kann', `<p>Offenheit kann entlasten und Anpassungen am Arbeitsplatz möglich machen. Sie kann aber auch Vorurteile auslösen. Welche Seite überwiegt, hängt von Arbeitsklima, Position und Deinem Bedürfnis ab. Du musst Deine Diagnose nicht erklären, um Hilfe zu bekommen. Oft genügt es, den Bedarf zu benennen, etwa feste Pausen, planbare Arbeitszeiten oder ein ruhiger Arbeitsplatz.</p>`],
    ['recht', 'Was das Gesetz dazu sagt', `<p>Das Allgemeine Gleichbehandlungsgesetz will laut <a href="https://www.gesetze-im-internet.de/agg/__1.html" rel="noopener">§ 1 AGG</a> Benachteiligungen unter anderem wegen einer Behinderung verhindern oder beseitigen. Ob eine psychische Erkrankung im Einzelfall als Behinderung zählt, richtet sich nach <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__2.html" rel="noopener">§ 2 SGB IX</a> und ist eine Frage des Einzelfalls. Wie weit Arbeitgeber im Bewerbungsverfahren nach Krankheiten fragen dürfen, hängt vom Einzelfall ab. Lass Dich dazu beraten, bevor Du antwortest.</p>`],
    ['rat', 'Wo Du vor der Entscheidung Rat bekommst', `<ul><li>Die unabhängige Teilhabeberatung (EUTB) berät kostenfrei und vor jedem Antrag, siehe <a href="/artikel/unabhaengige-teilhabeberatung-eutb/">unser Artikel dazu</a>.</li><li>Betriebs- oder Personalrat und Schwerbehindertenvertretung kennen die Regeln im Betrieb.</li><li>Ist Deine Behinderung anerkannt, findest Du Hinweise im Artikel zum Schwerbehindertenausweis.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Muss ich meinem Arbeitgeber meine Diagnose sagen?', 'Eine pauschale Pflicht lässt sich aus den hier genannten Quellen nicht ableiten. Wie das in Deinem Fall aussieht, klärt eine Beratung, zum Beispiel die EUTB oder eine Arbeitsrechtsberatung.'],
    ['Schützt mich das AGG?', 'Das AGG will Benachteiligungen unter anderem wegen einer Behinderung verhindern (§ 1 AGG). Ob Deine Erkrankung darunter fällt, hängt vom Einzelfall ab (§ 2 SGB IX).'],
    ['Kann ich Anpassungen am Arbeitsplatz bekommen?', 'Möglich ist das, zum Beispiel über das betriebliche Eingliederungsmanagement nach § 167 SGB IX, wenn Du länger arbeitsunfähig warst.'],
  ],
  sources: pick('gagg', 'g2ix', 'g167', 'eutb'),
  related: ['wiedereingliederung-arbeit-borderline', 'gdb-schwerbehindertenausweis-borderline', 'kuendigung-krankheit-borderline'],
});

A8.push({
  slug: 'kuendigung-krankheit-borderline', cat: 'arbeit-recht', publishedAt: '2027-01-01', title: 'Kündigung wegen Krankheit bei Borderline: Rechte', readMin: 6,
  desc: 'Kündigung wegen Krankheit bei Borderline: Was § 1 KSchG schützt, welche Frist von drei Wochen gilt und was das betriebliche Eingliederungsmanagement leistet.',
  short: 'Eine Kündigung nach langer Krankheit trifft viele hart. Das Kündigungsschutzgesetz schützt unter bestimmten Voraussetzungen, und für eine Klage gilt eine kurze Frist von drei Wochen. Hier stehen die wichtigsten Regeln und der Weg zur Beratung.',
  sections: [
    ['kschg', 'Wann das Kündigungsschutzgesetz gilt', `<p>Nach <a href="https://www.gesetze-im-internet.de/kschg/__1.html" rel="noopener">§ 1 KSchG</a> ist die Kündigung eines Arbeitsverhältnisses, das in demselben Betrieb ohne Unterbrechung länger als sechs Monate bestanden hat, rechtsunwirksam, wenn sie sozial ungerechtfertigt ist. Sie ist es unter anderem, wenn sie nicht durch Gründe in der Person oder im Verhalten des Arbeitnehmers oder durch dringende betriebliche Erfordernisse bedingt ist. Krankheit kann ein Grund in der Person sein, doch die Anforderungen daran sind hoch und werden im Einzelfall geprüft.</p><p>Wichtig: Nach <a href="https://www.gesetze-im-internet.de/kschg/__23.html" rel="noopener">§ 23 KSchG</a> gilt der allgemeine Kündigungsschutz in kleinen Betrieben nur eingeschränkt. Frag nach, wie viele Beschäftigte Dein Betrieb hat.</p>`],
    ['frist', 'Die Frist von drei Wochen', `<p>Wer eine Kündigung für sozial ungerechtfertigt oder aus anderen Gründen unwirksam hält, muss nach <a href="https://www.gesetze-im-internet.de/kschg/__4.html" rel="noopener">§ 4 KSchG</a> innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung Klage beim Arbeitsgericht erheben. Lass Dich deshalb sofort beraten, bei Gewerkschaft, Betriebsrat oder Fachanwaltschaft. Warte nicht ab.</p>`],
    ['bem', 'Betriebliches Eingliederungsmanagement', `<p>Waren Beschäftigte innerhalb eines Jahres länger als sechs Wochen ununterbrochen oder wiederholt arbeitsunfähig, klärt der Arbeitgeber nach <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__167.html" rel="noopener">§ 167 Abs. 2 SGB IX</a> mit der zuständigen Interessenvertretung und mit Zustimmung und Beteiligung der betroffenen Person, wie die Arbeitsunfähigkeit überwunden und der Arbeitsplatz erhalten werden kann. Das Verfahren ist freiwillig für Dich, Du kannst eine Vertrauensperson hinzuziehen.</p>${NOLAW}`],
  ],
  faq: [
    ['Darf mir wegen einer psychischen Erkrankung gekündigt werden?', 'Eine Kündigung kann unter den Voraussetzungen des § 1 KSchG wirksam oder unwirksam sein. Das hängt vom Einzelfall ab und sollte rechtlich geprüft werden.'],
    ['Wie lange habe ich Zeit für die Klage?', 'Drei Wochen nach Zugang der schriftlichen Kündigung (§ 4 KSchG).'],
    ['Muss ich am BEM teilnehmen?', 'Das Verfahren braucht Deine Zustimmung (§ 167 Abs. 2 SGB IX). Eine Beratung vor der Entscheidung ist sinnvoll.'],
  ],
  sources: pick('gksch1', 'gksch4', 'gksch23', 'g167'),
  related: ['wiedereingliederung-arbeit-borderline', 'krankengeld-borderline-aussteuerung', 'borderline-diagnose-arbeitgeber-offenlegen'],
});

A8.push({
  slug: 'berufsunfaehigkeitsversicherung-borderline', cat: 'arbeit-recht', publishedAt: '2027-01-04', title: 'Berufsunfähigkeitsversicherung trotz Borderline', readMin: 6,
  desc: 'Berufsunfähigkeitsversicherung mit Borderline-Diagnose: Was die Anzeigepflicht nach § 19 VVG verlangt, welche Folgen falsche Angaben haben und wie Du Dich berätst.',
  short: 'Wer eine Berufsunfähigkeitsversicherung abschließen will, wird nach Vorerkrankungen gefragt. Falsche Angaben können später den Schutz kosten. Hier steht, was das Versicherungsvertragsgesetz verlangt und wie Du Dich vorab beraten lässt.',
  sections: [
    ['pflicht', 'Die Anzeigepflicht', `<p>Nach <a href="https://www.gesetze-im-internet.de/vvg_2008/__19.html" rel="noopener">§ 19 VVG</a> muss der Versicherungsnehmer bis zur Abgabe seiner Vertragserklärung die ihm bekannten Gefahrumstände anzeigen, die für den Entschluss des Versicherers erheblich sind und nach denen der Versicherer in Textform gefragt hat. Es kommt also auf die gestellten Fragen an. Beantworte sie vollständig und wahrheitsgemäß.</p>`],
    ['folgen', 'Folgen falscher Angaben', `<p>Wer die Anzeigepflicht verletzt, riskiert Rechte des Versicherers wie den Rücktritt. Nach <a href="https://www.gesetze-im-internet.de/vvg_2008/__21.html" rel="noopener">§ 21 VVG</a> muss er diese Rechte innerhalb eines Monats geltend machen, nachdem er von der Verletzung Kenntnis erlangt hat. Nach Ablauf von fünf Jahren nach Vertragsschluss erlöschen sie grundsätzlich, bei vorsätzlicher oder arglistiger Verletzung nach zehn Jahren. Im Leistungsfall kann ein Rücktritt bedeuten, dass der Versicherer nicht leisten muss. Das ist keine Aufforderung, Angaben zu beschönigen. Es zeigt, warum Ehrlichkeit Deinen Schutz sichert.</p>`],
    ['beratung', 'So gehst Du vor', `<ul><li>Lass Dich vor dem Antrag unabhängig beraten, etwa bei einer Verbraucherzentrale oder einem unabhängigen Versicherungsberater. Frag dort, ob und wie Voranfragen bei Versicherern möglich sind.</li><li>Bring Arztberichte und Diagnosen mit, die Du angeben musst. Wie Du Einsicht in Deine Unterlagen bekommst, steht im Artikel zur Behandlungsakte.</li><li>Prüfe auch staatliche Absicherung wie die Erwerbsminderungsrente. Sie ersetzt keine private Absicherung, ist aber ein Baustein.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Muss ich meine Borderline-Diagnose angeben?', 'Du musst die Fragen des Versicherers in Textform wahrheitsgemäß beantworten (§ 19 VVG). Was gefragt wird, steht im Antrag. Lass Dich vor dem Antrag beraten.'],
    ['Was passiert bei falschen Angaben?', 'Der Versicherer kann unter den Voraussetzungen der §§ 19 und 21 VVG zurücktreten oder die Leistung verweigern.'],
    ['Wie lange kann der Versicherer zurücktreten?', 'Er muss das innerhalb eines Monats nach Kenntnis geltend machen. Nach fünf Jahren erlöschen die Rechte grundsätzlich, bei Vorsatz oder Arglist nach zehn Jahren (§ 21 VVG).'],
  ],
  sources: pick('gvvg19', 'gvvg21'),
  related: ['erwerbsminderungsrente-borderline', 'krankengeld-borderline-aussteuerung', 'behandlungsakte-einsicht-psychotherapie'],
});

A8.push({
  slug: 'vorsorgevollmacht-patientenverfuegung-borderline', cat: 'hilfe', publishedAt: '2027-01-06', title: 'Vorsorgevollmacht und Patientenverfügung bei Borderline', readMin: 6,
  desc: 'Vorsorgevollmacht und Patientenverfügung bei Borderline: Wie § 1814 und § 1827 BGB die Selbstbestimmung stärken und wann gesetzliche Betreuung nötig wird.',
  short: 'Eine Krise kann Entscheidungen erschweren. Wer rechtzeitig festlegt, wer für ihn handeln darf und was er will, behält Selbstbestimmung. Hier steht, was das Betreuungsrecht dazu sagt und wie Du Dich vorbereitest.',
  sections: [
    ['betreuung', 'Wann eine Betreuung überhaupt nötig ist', `<p>Nach <a href="https://www.gesetze-im-internet.de/bgb/__1814.html" rel="noopener">§ 1814 BGB</a> bestellt das Betreuungsgericht einen rechtlichen Betreuer, wenn ein Volljähriger seine Angelegenheiten ganz oder teilweise rechtlich nicht besorgen kann und dies auf einer Krankheit oder Behinderung beruht. Gegen den freien Willen darf kein Betreuer bestellt werden, und die Bestellung muss erforderlich sein. Sie ist insbesondere nicht erforderlich, soweit die Angelegenheiten durch einen Bevollmächtigten oder durch andere Hilfen ebenso gut besorgt werden können.</p>`],
    ['vollmacht', 'Vorsorgevollmacht: Vertrauensperson bestimmen', `<p>Mit einer Vorsorgevollmacht bestimmst Du im Voraus, wer für Dich handeln darf, wenn Du es vorübergehend nicht kannst. Das stärkt Deine Selbstbestimmung, weil eine Betreuung dann oft nicht mehr erforderlich ist. Wähle eine Person, der Du wirklich vertraust, und sprich vorher mit ihr. Lass Dich zu Form und Umfang beraten, etwa bei Betreuungsbehörde, Betreuungsverein oder Notariat.</p>`],
    ['verfuegung', 'Patientenverfügung und Behandlungswünsche', `<p>Laut <a href="https://www.gesetze-im-internet.de/bgb/__1827.html" rel="noopener">§ 1827 BGB</a> kann ein einwilligungsfähiger Volljähriger für den Fall seiner Einwilligungsunfähigkeit schriftlich festlegen, ob er in bestimmte Untersuchungen, Heilbehandlungen oder ärztliche Eingriffe einwilligt oder sie untersagt. Eine Patientenverfügung kann jederzeit formlos widerrufen werden. Frag Deine Behandelnden, wie Wünsche für psychiatrische Krisen schriftlich festgehalten werden können.</p>${NOLAW}`],
  ],
  faq: [
    ['Kann ich gegen meinen Willen unter Betreuung gestellt werden?', 'Nein. Gegen den freien Willen des Volljährigen darf ein Betreuer nicht bestellt werden (§ 1814 Abs. 2 BGB).'],
    ['Ersetzt eine Vorsorgevollmacht die Betreuung?', 'Die Bestellung eines Betreuers ist nicht erforderlich, soweit die Angelegenheiten durch einen Bevollmächtigten ebenso gut besorgt werden können (§ 1814 Abs. 3 BGB).'],
    ['Kann ich eine Patientenverfügung ändern?', 'Ja, sie kann jederzeit formlos widerrufen werden (§ 1827 BGB).'],
  ],
  sources: pick('g1814', 'g1827'),
  related: ['krisenplan-borderline', 'klinik-tagesklinik-borderline', 'behandlungsakte-einsicht-psychotherapie'],
});

A8.push({
  slug: 'behandlungsakte-einsicht-psychotherapie', cat: 'hilfe', publishedAt: '2027-01-08', title: 'Behandlungsakte einsehen: Deine Rechte in der Therapie', readMin: 5,
  desc: 'Behandlungsakte einsehen bei Psychotherapie und Psychiatrie: Was § 630g und § 630f BGB regeln, wann Einsicht verweigert werden darf und wie Du sie anforderst.',
  short: 'Du hast das Recht zu wissen, was über Dich dokumentiert ist. Das Bürgerliche Gesetzbuch regelt Einsicht, Abschriften und Aufbewahrung. Hier steht, wie Du Deine Akte anforderst und wann die Einsicht eingeschränkt sein kann.',
  sections: [
    ['recht', 'Dein Recht auf Einsicht', `<p>Nach <a href="https://www.gesetze-im-internet.de/bgb/__630g.html" rel="noopener">§ 630g BGB</a> ist dem Patienten auf Verlangen unverzüglich Einsicht in die vollständige, ihn betreffende Behandlungsakte zu gewähren. Du kannst auch Abschriften verlangen, einschließlich elektronischer Abschriften. Die erste Abschrift wird unentgeltlich zur Verfügung gestellt.</p>`],
    ['grenzen', 'Wann die Einsicht eingeschränkt sein kann', `<p>Das Recht besteht nicht, soweit erhebliche therapeutische Gründe oder sonstige erhebliche Rechte Dritter entgegenstehen. Die Ablehnung der Einsichtnahme ist zu begründen. Verlange also eine schriftliche Begründung, wenn Dir Einsicht verweigert wird.</p>`],
    ['akte', 'Was in die Akte gehört und wie lange sie aufbewahrt wird', `<p><a href="https://www.gesetze-im-internet.de/bgb/__630f.html" rel="noopener">§ 630f BGB</a> verpflichtet Behandelnde, sämtliche aus fachlicher Sicht für die derzeitige und künftige Behandlung wesentlichen Maßnahmen und deren Ergebnisse aufzuzeichnen, insbesondere Anamnese, Diagnosen, Befunde, Therapien und Einwilligungen. Arztbriefe gehören dazu. Die Akte ist für die Dauer von zehn Jahren nach Abschluss der Behandlung aufzubewahren, soweit nicht andere Vorschriften etwas anderes bestimmen.</p><p>So gehst Du vor: Schreib eine kurze Anfrage an die Praxis oder Klinik, nenne Dein Geburtsdatum und bitte um Einsicht und eine Kopie. Das hilft zum Beispiel bei Anträgen auf Reha oder Rente.</p>${NOLAW}`],
  ],
  faq: [
    ['Kostet die erste Kopie etwas?', 'Nein. Die erste Abschrift wird unentgeltlich zur Verfügung gestellt (§ 630g Abs. 1 BGB).'],
    ['Darf mir die Einsicht verweigert werden?', 'Nur soweit erhebliche therapeutische Gründe oder erhebliche Rechte Dritter entgegenstehen, und die Ablehnung muss begründet werden (§ 630g Abs. 2 BGB).'],
    ['Wie lange wird die Akte aufbewahrt?', 'Zehn Jahre nach Abschluss der Behandlung, soweit keine andere Frist gilt (§ 630f Abs. 3 BGB).'],
  ],
  sources: pick('g630g', 'g630f'),
  related: ['reha-borderline-antrag', 'erwerbsminderungsrente-borderline', 'therapieplatz-finden'],
});

A8.push({
  slug: 'zuzahlungen-belastungsgrenze-borderline', cat: 'hilfe', publishedAt: '2027-01-11', title: 'Zuzahlungen und Belastungsgrenze bei chronischer Krankheit', readMin: 5,
  desc: 'Zuzahlungen und Belastungsgrenze nach § 62 SGB V: Wie 2 Prozent oder 1 Prozent der Bruttoeinnahmen gelten und wie Du Dich von Zuzahlungen befreien lässt.',
  short: 'Wer lange in Behandlung ist, zahlt über das Jahr viel dazu. Das Gesetz deckelt die Zuzahlungen bei zwei Prozent der Bruttoeinnahmen, für chronisch Kranke bei einem Prozent. Hier steht, wie das funktioniert.',
  sections: [
    ['grenze', 'Die Belastungsgrenze', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_5/__62.html" rel="noopener">§ 62 SGB V</a> müssen Versicherte während jedes Kalenderjahres nur Zuzahlungen bis zur Belastungsgrenze leisten. Sie beträgt 2 Prozent der jährlichen Bruttoeinnahmen zum Lebensunterhalt. Für chronisch Kranke, die wegen derselben schwerwiegenden Krankheit in Dauerbehandlung sind, beträgt sie 1 Prozent.</p>`],
    ['bescheinigung', 'Was passiert, wenn die Grenze erreicht ist', `<p>Wird die Belastungsgrenze innerhalb eines Kalenderjahres erreicht, muss die Krankenkasse eine Bescheinigung darüber ausstellen, dass für den Rest des Kalenderjahres keine Zuzahlungen mehr zu leisten sind. Sammle deshalb Quittungen für Medikamente, Heilmittel, Fahrten und Krankenhausaufenthalte, die als Zuzahlung zählen, und reiche sie bei Deiner Krankenkasse ein.</p>`],
    ['chronisch', 'Wer als chronisch krank gilt', `<p>Wer als chronisch krank mit Dauerbehandlung gilt, legt der Gemeinsame Bundesausschuss in seinen Richtlinien fest. Frag Deine Krankenkasse, ob Deine Behandlung darunterfällt, und lass Dir die Anforderungen für die Bescheinigung nennen. Ob Du die niedrigere Grenze nutzen kannst, hängt von Deiner Situation ab.</p>${NOLAW}`],
  ],
  faq: [
    ['Wie hoch ist die Belastungsgrenze?', 'Zwei Prozent der jährlichen Bruttoeinnahmen zum Lebensunterhalt, für chronisch Kranke in Dauerbehandlung ein Prozent (§ 62 SGB V).'],
    ['Wie bekomme ich die Befreiung?', 'Wird die Grenze erreicht, stellt die Krankenkasse eine Bescheinigung aus, dass für den Rest des Jahres keine Zuzahlungen mehr anfallen.'],
    ['Zählen alle Zuzahlungen mit?', 'Welche Zuzahlungen angerechnet werden, erklärt Deine Krankenkasse. Sammle vorsorglich alle Belege.'],
  ],
  sources: pick('g62'),
  related: ['borderline-medikamente', 'reha-borderline-antrag', 'krankengeld-borderline-aussteuerung'],
});

A8.push({
  slug: 'pflegegrad-psychische-erkrankung-borderline', cat: 'hilfe', publishedAt: '2027-01-13', title: 'Pflegegrad bei psychischer Erkrankung: Was gilt?', readMin: 5,
  desc: 'Pflegegrad bei psychischer Erkrankung wie Borderline: Wie § 14 SGB XI Pflegebedürftigkeit definiert, welche sechs Bereiche zählen und wie Du den Antrag stellst.',
  short: 'Auch psychische Beeinträchtigungen können zu Pflegebedürftigkeit führen. Das Gesetz bewertet die Selbständigkeit in sechs Bereichen. Hier steht, was zählt und worauf Du beim Antrag achten kannst.',
  sections: [
    ['begriff', 'Was Pflegebedürftigkeit bedeutet', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_11/__14.html" rel="noopener">§ 14 SGB XI</a> sind Personen pflegebedürftig, die gesundheitlich bedingte Beeinträchtigungen der Selbständigkeit oder der Fähigkeiten aufweisen und deshalb der Hilfe durch andere bedürfen. Das Gesetz nennt ausdrücklich körperliche, kognitive oder psychische Beeinträchtigungen. Die Pflegebedürftigkeit muss auf Dauer, voraussichtlich für mindestens sechs Monate, und mit mindestens der in § 15 festgelegten Schwere bestehen.</p>`],
    ['bereiche', 'Die sechs Bereiche und die Pflegegrade', `<p>Bewertet werden Mobilität, kognitive und kommunikative Fähigkeiten, Verhaltensweisen und psychische Problemlagen, Selbstversorgung, der Umgang mit krankheitsbedingten Anforderungen sowie die Gestaltung des Alltagslebens und sozialer Kontakte. Nach <a href="https://www.gesetze-im-internet.de/sgb_11/__15.html" rel="noopener">§ 15 SGB XI</a> ergibt sich aus der Punktzahl einer von fünf Pflegegraden. Ob eine Borderline-Erkrankung zu einem Pflegegrad führt, hängt davon ab, wie sehr sie Deine Selbständigkeit im Alltag einschränkt. Das prüft die Begutachtung im Einzelfall.</p>`],
    ['antrag', 'So gehst Du vor', `<p>Der Antrag wird bei der Pflegekasse gestellt, die bei Deiner Krankenkasse angesiedelt ist. Informationen findest Du beim <a href="https://www.bundesgesundheitsministerium.de/themen/pflege/pflegebeduerftigkeit" rel="noopener">Bundesministerium für Gesundheit</a>. Führe vorher ein Tagebuch, in dem Du festhältst, wobei Du Unterstützung brauchst. Wie Du bei einem ablehnenden Bescheid vorgehst, steht im Artikel zum Widerspruch.</p>${NOLAW}`],
  ],
  faq: [
    ['Kann ich bei Borderline einen Pflegegrad bekommen?', 'Das Gesetz schließt psychische Beeinträchtigungen nicht aus (§ 14 SGB XI). Entscheidend ist die Beeinträchtigung der Selbständigkeit, die die Begutachtung prüft.'],
    ['Wie viele Pflegegrade gibt es?', 'Fünf (§ 15 SGB XI).'],
    ['Wo stelle ich den Antrag?', 'Bei der Pflegekasse Deiner Krankenkasse.'],
  ],
  sources: pick('g14xi', 'g15xi', 'bmgpflege'),
  related: ['eingliederungshilfe-soziale-teilhabe-borderline', 'gdb-schwerbehindertenausweis-borderline', 'widerspruch-bescheid-sozialrecht-borderline'],
});

A8.push({
  slug: 'unabhaengige-teilhabeberatung-eutb', cat: 'hilfe', publishedAt: '2027-01-15', title: 'EUTB: Unabhängige Teilhabeberatung für Betroffene', readMin: 4,
  desc: 'Die ergänzende unabhängige Teilhabeberatung (EUTB) berät kostenfrei und unabhängig. Was § 32 SGB IX regelt und wie Du eine Beratungsstelle in Deiner Nähe findest.',
  short: 'Anträge auf Reha, Teilhabe oder Schwerbehinderung sind kompliziert. Die EUTB berät unabhängig von Leistungsträgern, auch von Betroffenen für Betroffene. Hier steht, was sie leistet und wie Du sie findest.',
  sections: [
    ['was', 'Was die EUTB ist', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__32.html" rel="noopener">§ 32 SGB IX</a> fördert der Bund eine von Leistungsträgern und Leistungserbringern unabhängige ergänzende Beratung als niedrigschwelliges Angebot, das bereits im Vorfeld der Beantragung konkreter Leistungen zur Verfügung steht. Es besteht neben dem Anspruch auf Beratung durch die Rehabilitationsträger.</p>`],
    ['inhalt', 'Wofür Du sie nutzen kannst', `<p>Die Beratung erstreckt sich auf Information und Beratung über Rehabilitations- und Teilhabeleistungen. Bei der Förderung ist die Beratung von Betroffenen für Betroffene besonders zu berücksichtigen. Das kann hilfreich sein, wenn Du jemanden suchst, der Deine Situation aus eigener Erfahrung kennt.</p>`],
    ['finden', 'So findest Du eine Beratungsstelle', `<p>Auf <a href="https://www.teilhabeberatung.de/" rel="noopener">teilhabeberatung.de</a> kannst Du Beratungsstellen in Deiner Region suchen. Bereite vor, was Du wissen möchtest: Reha, Teilhabeleistungen, Schwerbehindertenausweis oder Arbeit. Ob die Stelle auch zu psychischen Erkrankungen berät, erfährst Du dort.</p>${NOLAW}`],
  ],
  faq: [
    ['Ist die EUTB kostenpflichtig?', 'Sie ist ein vom Bund gefördertes Angebot (§ 32 SGB IX). Frag bei der Beratungsstelle nach Einzelheiten.'],
    ['Ersetzt sie die Beratung der Reha-Träger?', 'Nein, sie besteht neben dem Anspruch auf Beratung durch die Rehabilitationsträger.'],
    ['Berät sie vor dem Antrag?', 'Ja. Das Angebot steht schon im Vorfeld konkreter Anträge zur Verfügung.'],
  ],
  sources: pick('g32ix', 'eutb'),
  related: ['eingliederungshilfe-soziale-teilhabe-borderline', 'reha-borderline-antrag', 'gdb-schwerbehindertenausweis-borderline'],
});

A8.push({
  slug: 'widerspruch-bescheid-sozialrecht-borderline', cat: 'arbeit-recht', publishedAt: '2027-01-18', title: 'Widerspruch gegen einen Bescheid: Frist und Form', readMin: 5,
  desc: 'Widerspruch gegen Ablehnungsbescheide bei Reha, Rente, Pflegegrad oder Schwerbehinderung: Fristen nach § 84 und § 66 SGG und Form des Widerspruchs im Überblick.',
  short: 'Ein Ablehnungsbescheid muss nicht das Ende sein. Wer rechtzeitig Widerspruch einlegt, bekommt die Entscheidung noch einmal geprüft. Hier stehen Frist und Form, die für viele Sozialleistungen gelten.',
  sections: [
    ['frist', 'Die Frist von einem Monat', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgg/__84.html" rel="noopener">§ 84 SGG</a> ist der Widerspruch binnen eines Monats, nachdem der Verwaltungsakt dem Beschwerten bekanntgegeben worden ist, schriftlich, in elektronischer Form oder zur Niederschrift bei der Stelle einzureichen, die den Verwaltungsakt erlassen hat. Notiere Dir das Datum, an dem der Bescheid bei Dir ankam, und reiche den Widerspruch rechtzeitig ein.</p>`],
    ['belehrung', 'Wenn die Rechtsbehelfsbelehrung fehlt', `<p>Ist die Belehrung über den Rechtsbehelf unterblieben oder unrichtig erteilt, ist die Einlegung nach <a href="https://www.gesetze-im-internet.de/sgg/__66.html" rel="noopener">§ 66 SGG</a> nur innerhalb eines Jahres seit Zustellung zulässig, außer in Fällen höherer Gewalt. Verlass Dich trotzdem nicht darauf. Lege den Widerspruch möglichst früh ein.</p>`],
    ['vorgehen', 'So gehst Du praktisch vor', `<ul><li>Schreib kurz, dass Du Widerspruch gegen den Bescheid mit Datum und Aktenzeichen einlegst. Eine Begründung kannst Du, wenn Du das ankündigst, nachreichen.</li><li>Hol Dir die Unterlagen, die Deinen Fall belegen, zum Beispiel Befunde aus der Behandlungsakte und eine Stellungnahme Deiner Behandelnden.</li><li>Lass Dich beraten, etwa durch die EUTB, einen Sozialverband oder eine Fachanwältin.</li><li>Bewahre den Nachweis der Absendung auf.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Wie lange habe ich für den Widerspruch Zeit?', 'Einen Monat ab Bekanntgabe des Bescheids (§ 84 SGG).'],
    ['Was gilt, wenn keine Rechtsbehelfsbelehrung dabei war?', 'Dann gilt eine Frist von einem Jahr seit Zustellung (§ 66 SGG).'],
    ['Muss ich den Widerspruch sofort begründen?', 'Nein, aber kündige die Begründung an und reiche sie zügig nach.'],
  ],
  sources: pick('gsgg84', 'gsgg66', 'eutb'),
  related: ['reha-borderline-antrag', 'erwerbsminderungsrente-borderline', 'unabhaengige-teilhabeberatung-eutb'],
});

module.exports = { A8 };
