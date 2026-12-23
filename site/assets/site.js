"use strict";
{
/* Yayın sürümünde (yayin/build) her sayfada yalnızca kendi bölümleri bulunur; VA o sayfanın ayarlarıdır (sayfa, dil, bağlantılar, metinler).
   Sayfada olmayan bir öğe istenirse $ belgeye bağlı olmayan boş bir öğe verir. VA yoksa dosya tek sayfalık önizleme olarak çalışır. */
const VA=window.VA||null,NIL={};
const $=s=>document.querySelector(s)||(VA?NIL[s]||(NIL[s]=document.createElement('div')):null);
const U=x=>VA&&VA.u[x]||x;
const go=x=>{const u=new URL(U(x),location.href);if(u.pathname===location.pathname)location.hash=u.hash;else location.href=u.href};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== dil (TR / DE / EN) ===== */
const T={
tr:{"fl.h":"Çalışma dosyaları","fl.h2":"Alıştırmalar ve deneme sınavı","fl.lvl":"Seviye","fl.q":"Konu ara","fl.all":"Tümü","fl.see":"Görüntüle","fl.dl":"İndir","fl.dlS":"İndir","fl.sh":"Paylaş","fl.p1":"1 sayfa","fl.pn":"{n} sayfa","fl.key":"cevap anahtarlı","fl.none":"Bu aramaya uyan dosya yok.","fl.vwNo":"Dosya şu an açılamadı. Lütfen yeniden deneyin.","fl.pg":"Sayfa {i} / {n}","fl.dlOk":"Dosya indirildi.","fl.dlNo":"Dosya şu an indirilemedi. Lütfen yeniden deneyin.","fl.shT":"Dosyayı paylaş","fl.link":"Paylaşım bağlantısı","fl.copy":"Kopyala","fl.copied":"Kopyalandı","fl.mail":"E-posta","fl.more":"Diğer uygulamalar","fl.shN":"Bağlantıyı açan kişi, dosyayı görmek için üye girişi yapar.","fl.shTx":"Venus Akademie çalışma dosyası: {f}.","lg.ayd":"Aydınlatma Metni","lg.read":"Metni aç","ck.h":"Çerez izniniz","ck.p":"Siteyi çalıştırmak için zorunlu çerezler kullanıyoruz. İzin verirseniz ziyaretleri ölçmek ve size uygun reklam göstermek için Google ve Meta çerezleri de kullanırız. Kişisel verileriniz bu firmalara aktarılabilir.","ck.no":"Reddet","ck.pr":"Tercihler","ck.yes":"Kabul et","ck.pol":"Çerez Aydınlatma Metni","ck.pT":"Çerez tercihleri","ck.n":"Zorunlu","ck.on":"Her zaman açık","ck.nD":"Giriş, dil, sepet ve çerez tercihiniz için gerekli.","ck.a":"Analiz","ck.aD":"Hangi sayfaların kullanıldığını ölçer (Google Analytics).","ck.m":"Reklam","ck.mD":"İlginize uygun reklam gösterir ve reklamların sonucunu ölçer (Google Ads, Meta).","ck.save":"Seçimimi kaydet","ck.saved":"Çerez tercihiniz kaydedildi.",
"ab.k":"Hakkımızda","ab.h":"Venus Akademie'yi tanıyın","ab.p":"Venus Akademie, İzmir Karşıyaka'da Almanca ve İngilizce eğitimi veren bir yabancı dil eğitim kurumudur. A1–C2 programları, birebir dersler, sınav hazırlığı ve Almanya eğitim danışmanlığıyla öğrencilerin farklı hedeflerine eşlik eder.","ab.t1":"Dil eğitimi","ab.t2":"Almanya danışmanlığı","ab.t3":"Meslek odaklı öğrenme",
"vy.nav":"Venusyenler","vy.sub":"Venus'ten çıkan yollar","vy.l":"Venus Akademie'de Almanca öğrenip yoluna Almanya'da, sınavlarda ve işinde devam eden öğrencilerimiz deneyimlerini kendi cümleleriyle anlatıyor.","vy.fa":"Konu","vy.list":"Deneyimler","vy.f.all":"Tümü","vy.f.uni":"Almanya'da üniversite","vy.f.sinav":"Sınav başarısı","vy.f.meslek":"Meslek ve iş","vy.f.diger":"Diğer","vy.empty":"İlk deneyimler onaylandıkça burada yayınlanacak. Aşağıdaki kartlar, bir deneyimin bu sayfada nasıl görüneceğini gösteren örneklerdir; gerçek öğrenci yorumu değildir.","vy.none":"Bu başlıkta henüz yayınlanmış deneyim yok.","vy.sample":"Örnek","vy.sName":"Ad S.","vy.sPath":"A1 → B2 · yıl","vy.sNow":"Şimdi: şehir, okul ya da iş yeri","vy.s.uni":"Öğrencinin kendi cümleleri burada yer alır: hangi seviyeden başladığı, derslerde neyin işine yaradığı ve Almanya'daki üniversite başvurusunun nasıl sonuçlandığı.","vy.s.sinav":"Öğrencinin kendi cümleleri burada yer alır: hangi sınava hazırlandığı, deneme sınavlarının ve konuşma provalarının ona ne kattığı.","vy.s.meslek":"Öğrencinin kendi cümleleri burada yer alır: mesleki Almancanın iş görüşmesinde ve yeni işinde ona nasıl yardımcı olduğu.","vy.sh":"Siz de bir Venusyen misiniz?","vy.sl":"Venus Akademie'de eğitim aldıysanız deneyiminizi paylaşın. Ekibimiz okuyup sizinle teyit ettikten sonra bu sayfada yayınlanır.","vy.p1":"Yalnızca sizin onayladığınız metin yayınlanır.","vy.p2":"İsterseniz adınızın yalnızca baş harfleri görünür.","vy.p3":"Deneyiminizi dilediğiniz zaman kaldırtabilirsiniz.","vy.ad":"Ad soyad","vy.kurs":"Aldığınız eğitim","vy.yil":"Bitirdiğiniz yıl","vy.konu":"Deneyiminiz en çok neyle ilgili?","vy.simdi":"Şu an nerede, ne yapıyorsunuz?","vy.simdiph":"Örneğin: Münih'te hemşire olarak çalışıyorum","vy.soz":"Deneyiminiz","vy.sozph":"Venus'te ne öğrendiniz, size en çok ne yardımcı oldu?","vy.ini":"Adımın yalnızca baş harfleri görünsün","vy.ok":"Adımın ve yazdığım deneyimin Venus Akademie web sitesinde yayınlanmasına izin veriyorum.","vy.send":"Deneyimimi gönder","vy.err":"Lütfen adınızı ve deneyiminizi yazın, izin kutusunu işaretleyin.","vy.thx":"Teşekkürler {n}! Deneyiminiz ekibimizin onayına gönderildi. (Önizleme: hiçbir yere gönderilmedi.)","vy.now":"Şimdi: ",
"v.lab":"İzmir Karşıyaka Almanca kursu","v.h1":"Geleceğin Almanya’da.","v.h2":"İlk adımın Venus’te.","v.p":"Almanca dil eğitiminden sınav hazırlığına, mesleki gelişimden öğrenci vizesi danışmanlığına kadar Almanya’ya uzanan eğitim yolculuğunuzda yanınızdayız.","v.b1":"Geleceğini planla","v.b2":"Eğitimleri keşfet","v.test":"Online seviye tespit sınavı","v.st":"BERLİN · ALMANYA",
"tb.pay":"Eğitim ödemesi","tb.lang":"Dil seçimi",
"n.aria":"Ana menü","n.seviye":"Seviye yolu","n.kurslar":"Kurslar","n.test":"Mini test","n.sinav":"Sınavlar","n.calisma":"Çalışma odası","n.almanya":"Almanya","n.iletisim":"İletişim","n.kayit":"Ön kayıt","n.menu":"Menüyü aç",
"h.h1":"Karşıyaka'da Almanca, A1'den C2'ye","h.p":"Grup ve birebir dersler, online eğitim, Goethe, telc ve TestDaF hazırlığı ve Almanya'da eğitim danışmanlığı tek çatı altında.","h.c1":"Seviyeni dene","h.c2":"Kursları gör",
"g.aria":"Der die das oyunu","g.pts":"Puan","g.str":"Seri","g.skip":"Sonraki","g.ask":"Bu kelime der mi, die mi, das mı?","g.keys":"Klavyede 1, 2, 3 tuşlarıyla da seçebilirsiniz.","g.ok":"Doğru! ","g.no":"Doğrusu: ","g.tip":"İpucu: ","g.row":" doğru üst üste.",
"sv.h":"Her seviye bir durak. Siz hangisindesiniz?","sv.l":"Avrupa Ortak Dil Çerçevesi'ne göre ilerleriz. Bir durağa dokunun, o seviyede neler yapabildiğinizi ve hangi konuları işlediğimizi görün.","sv.aria":"Seviyeler","sv.gr":"Dilbilgisi durakları","sv.go":"Sertifika ve hedef",
"kr.h":"Kurslar ve hizmetler","kr.l":"Her başlık Almancasıyla ve artikelinin rengiyle yazıldı. Mavi der, kırmızı die, yeşil das. Sınıfta da aynı renklerle çalışırız.",
"qz.h":"Sekiz soruda kabaca seviyeniz","qz.l":"Sorular A1'den B2'ye zorlaşır. Bitince size uygun başlangıç seviyesini öneririz. Kesin yerleştirme için kurumdaki tam seviye testine davet ederiz.","qz.n":"Bu kısa test eğitim amaçlı bir ön değerlendirmedir, resmî belge yerine geçmez.","qz.q":"Soru","qz.res":"Sonuç","qz.ok":"doğru","qz.rec":"Önerilen başlangıç seviyesi","qz.rp":"Ayrıntılı yerleştirme için tam seviye testine gelin; konuşma becerinizi de birlikte değerlendirelim.","qz.b1":"Ön kayıt bırak","qz.b2":"Tekrar çöz",
"ex.h":"Hangi sertifika, hangi hedef için?","ex.l":"Sınavın biçimine göre çalışırız: okuma, dinleme, yazma ve konuşma bölümlerini gerçek süre ve görev tipleriyle prova ederiz.","ex.f":"Sınavda ve hazırlıkta","ex.n":"Sınav kuralları ve ücretleri sınav kurumunca belirlenir; başvurudan önce güncel koşulları birlikte kontrol ederiz.","ex.lv":"Seviyeler",
"rm.h":"Çalışma odası: dosyalar ve deneme sınavları","rm.l":"Çalışma kâğıtları, alıştırmalar ve süreli deneme sınavları üyelerimize açıktır. Ücretsiz hesap açın, bilgilerinizi tamamlayın, hepsine erişin.",
"rm.hi":"Hoş geldiniz","rm.open":"Tüm çalışma dosyaları ve deneme sınavları açık.","rm.inc":"<b>Bir adım kaldı.</b> Üyelik bilgilerinizin tamamı ({n} dolu) girilmeden içerikler açılmaz.","rm.fill":"Bilgilerimi tamamla","rm.guest":"<b>Bu içerikler üyelere özel.</b> E-posta adresiniz ya da telefon numaranızla bir dakikada ücretsiz üye olun.","rm.reg":"Ücretsiz üye ol","rm.login":"Giriş yap","rm.lock":" (üyelere özel, kilitli)","rm.aG":"Görmek için giriş yapın","rm.aI":"Bilgilerinizi tamamlayın","rm.aE":"Sınavı başlat","rm.aW":"Alıştırmayı aç",
"ac.in":"Giriş yap","ac.me":"Hesabım","ac.aG":"Giriş yap veya üye ol","ac.aI":"Hesabım, bilgiler eksik",
"de.h":"Almanya'ya giden yol beş adımda","de.l":"Dil eğitiminin yanında okul seçimi, başvuru dosyası ve öğrenci vizesi sürecinde de yanınızdayız. YKS sonucunuzla Almanya'daki seçenekleri karşılaştırabiliriz.",
"ct.h":"Ön kayıt bırakın, sizi arayalım","ct.l":"Hedefinizi ve uygun saatlerinizi yazın. Seviye testi için randevu verir, size uygun sınıfı birlikte seçeriz.","ct.tel":"Telefon","ct.mail":"E-posta","ct.loc":"Eğitim adresi","ct.edu":"Eğitim","ct.edud":"Sınıfta ve online",
"f.ad":"Ad soyad","f.tel":"Cep telefonu","f.hedef":"İlgilendiğiniz eğitim","f.not":"Notunuz","f.notph":"Örneğin: B1 sınavına mart ayında gireceğim.","f.kvkk":"Aydınlatma Metni’ni okudum.","f.send":"Ön kaydı gönder","f.err":"Lütfen adınızı, telefonunuzu yazın ve onay kutusunu işaretleyin.","f.ok":"Teşekkürler {n}. Bu bir tasarım önizlemesi olduğu için form gönderilmedi.",
"o.grup":"Grup kursu (A1–C2)","o.bire":"Birebir ders","o.onl":"Online eğitim","o.sinav":"Sınav hazırlığı","o.mes":"Mesleki Almanca","o.ing":"İngilizce kursu","o.dan":"Almanya eğitim danışmanlığı",
"ft.1":"Almanca ve İngilizce eğitimi, Almanya eğitim danışmanlığı · Karşıyaka, İzmir","ft.2":"Tasarım önizlemesidir; form gönderim yapmaz, ödeme alınmaz, üyelikler yalnızca bu tarayıcıda saklanır.","ft.2l":"Tasarım aşamasındadır; ön kayıt formu gönderim yapmaz, ödeme alınmaz.",
"p.title":"Eğitim ödemesi","p.close":"Kapat","p.s1":"Öğrenci ve tutar","p.s2":"Kart bilgileri","p.who":"Bu sayfa, kurumumuzda sınıf (fiziksel) kursa kayıtlı öğrenciler içindir. Ödemeyi öğrenci ya da velisi yapabilir.","p.name":"Öğrencinin adı soyadı","p.tel":"Cep telefonu","p.course":"Kayıtlı olduğu kurs","p.type":"Ödeme türü","p.t1":"Kurs ücreti (tamamı)","p.t2":"Taksit","p.t3":"Diğer","p.amt":"Tutar (TL)","p.amth":"Kurumumuzun size bildirdiği tutarı yazın.","p.note":"Açıklama (isteğe bağlı)","p.noteph":"Örneğin: Mart taksiti","p.next":"Kart bilgilerine geç","p.e1":"Lütfen öğrencinin adını, geçerli bir cep telefonunu ve tutarı girin.",
"p.holder":"Kart üzerindeki isim","p.num":"Kart numarası","p.exp":"Son kullanma (AA/YY)","p.cvc":"Güvenlik kodu (CVC)","p.agree":"Ön bilgilendirme formunu ve mesafeli satış sözleşmesini okudum, onaylıyorum.","p.sec":"Ödemeyi bankanızın 3D Secure ekranında onaylarsınız. Kart bilgileriniz Venus Akademie'de saklanmaz.","p.demo":"Önizleme: ödeme alınmaz, kart bilgisi hiçbir yere gönderilmez. Denemek için 4111 1111 1111 1111 kullanabilirsiniz.","p.pay":"{a} öde","p.back":"Geri",
"p.eH":"Kart üzerindeki ismi yazın.","p.eN":"Kart numarası geçersiz.","p.eX":"Son kullanma tarihi geçersiz.","p.eC":"Güvenlik kodu geçersiz.","p.eA":"Devam etmek için sözleşmeyi onaylayın.","p.wait":"Bankanızın onayı bekleniyor…","p.done":"Ödemeniz alındı","p.doneP":"Önizleme olduğu için gerçek bir tahsilat yapılmadı. Canlı sitede makbuz e-posta ve SMS ile gönderilir.","p.ref":"Referans","p.date":"Tarih","p.card":"Kart","p.stu":"Öğrenci","p.ttl":"Tutar"},
de:{"fl.h":"Arbeitsblätter","fl.h2":"Übungen und Probeprüfung","fl.lvl":"Niveau","fl.q":"Thema suchen","fl.all":"Alle","fl.see":"Ansehen","fl.dl":"Herunterladen","fl.dlS":"Laden","fl.sh":"Teilen","fl.p1":"1 Seite","fl.pn":"{n} Seiten","fl.key":"mit Lösungen","fl.none":"Kein Arbeitsblatt passt zu dieser Suche.","fl.vwNo":"Die Datei lässt sich gerade nicht öffnen. Bitte versuchen Sie es erneut.","fl.pg":"Seite {i} / {n}","fl.dlOk":"Datei heruntergeladen.","fl.dlNo":"Der Download hat nicht geklappt. Bitte versuchen Sie es erneut.","fl.shT":"Datei teilen","fl.link":"Link zum Teilen","fl.copy":"Kopieren","fl.copied":"Kopiert","fl.mail":"E-Mail","fl.more":"Weitere Apps","fl.shN":"Wer den Link öffnet, meldet sich an, um die Datei zu sehen.","fl.shTx":"Arbeitsblatt der Venus Akademie: {f}.","lg.ayd":"Datenschutzhinweise (Türkisch)","lg.read":"Text öffnen (Türkisch)","ck.h":"Ihre Cookie-Einwilligung","ck.p":"Notwendige Cookies halten die Website am Laufen. Mit Ihrer Einwilligung nutzen wir auch Cookies von Google und Meta, um Besuche zu messen und passende Werbung zu zeigen. Dabei können personenbezogene Daten an diese Firmen übermittelt werden.","ck.no":"Ablehnen","ck.pr":"Auswählen","ck.yes":"Zustimmen","ck.pol":"Cookie-Hinweise (Türkisch)","ck.pT":"Cookie-Einstellungen","ck.n":"Notwendig","ck.on":"Immer aktiv","ck.nD":"Für Anmeldung, Sprache, Warenkorb und Ihre Cookie-Auswahl.","ck.a":"Analyse","ck.aD":"Misst, welche Seiten genutzt werden (Google Analytics).","ck.m":"Werbung","ck.mD":"Zeigt passende Werbung und misst deren Wirkung (Google Ads, Meta).","ck.save":"Auswahl speichern","ck.saved":"Ihre Cookie-Auswahl ist gespeichert.",
"ab.k":"Über uns","ab.h":"Lernen Sie die Venus Akademie kennen","ab.p":"Die Venus Akademie ist eine Sprachschule in Karşıyaka, İzmir, die Deutsch und Englisch unterrichtet. Mit Kursen von A1 bis C2, Einzelunterricht, Prüfungsvorbereitung und Studienberatung für Deutschland begleitet sie Lernende bei ganz unterschiedlichen Zielen.","ab.t1":"Sprachunterricht","ab.t2":"Beratung für Deutschland","ab.t3":"Berufsorientiertes Lernen",
"vy.nav":"Venusyenler","vy.sub":"Wege, die bei Venus beginnen","vy.l":"Ehemalige Teilnehmende der Venus Akademie erzählen in eigenen Worten, wie es nach dem Deutschkurs weiterging: im Studium in Deutschland, bei Prüfungen und im Beruf.","vy.fa":"Thema","vy.list":"Erfahrungsberichte","vy.f.all":"Alle","vy.f.uni":"Studium in Deutschland","vy.f.sinav":"Prüfungserfolg","vy.f.meslek":"Beruf und Arbeit","vy.f.diger":"Sonstiges","vy.empty":"Die ersten Erfahrungsberichte erscheinen hier, sobald sie freigegeben sind. Die Karten unten zeigen als Beispiel, wie ein Bericht auf dieser Seite aussieht; es sind keine echten Stimmen.","vy.none":"In dieser Kategorie gibt es noch keine veröffentlichten Berichte.","vy.sample":"Beispiel","vy.sName":"Name N.","vy.sPath":"A1 → B2 · Jahr","vy.sNow":"Heute: Stadt, Hochschule oder Arbeitgeber","vy.s.uni":"Hier stehen die eigenen Worte der Person: mit welchem Niveau sie begonnen hat, was im Unterricht geholfen hat und wie die Bewerbung an einer Hochschule in Deutschland ausging.","vy.s.sinav":"Hier stehen die eigenen Worte der Person: auf welche Prüfung sie sich vorbereitet hat und was Probeprüfungen und Sprechtraining gebracht haben.","vy.s.meslek":"Hier stehen die eigenen Worte der Person: wie Berufsdeutsch im Vorstellungsgespräch und im neuen Job geholfen hat.","vy.sh":"Sind Sie auch Venusyen?","vy.sl":"Wenn Sie an der Venus Akademie gelernt haben, erzählen Sie von Ihrer Erfahrung. Unser Team veröffentlicht den Bericht, nachdem es ihn gelesen und mit Ihnen abgestimmt hat.","vy.p1":"Veröffentlicht wird nur der Text, dem Sie zustimmen.","vy.p2":"Auf Wunsch erscheinen nur Ihre Initialen.","vy.p3":"Sie können Ihren Bericht jederzeit entfernen lassen.","vy.ad":"Vor- und Nachname","vy.kurs":"Besuchter Kurs","vy.yil":"Abschlussjahr","vy.konu":"Worum geht es in Ihrem Bericht vor allem?","vy.simdi":"Wo sind Sie heute, was machen Sie?","vy.simdiph":"Zum Beispiel: Ich arbeite als Pflegekraft in München","vy.soz":"Ihre Erfahrung","vy.sozph":"Was haben Sie bei Venus gelernt, was hat Ihnen am meisten geholfen?","vy.ini":"Nur meine Initialen anzeigen","vy.ok":"Ich bin einverstanden, dass mein Name und mein Bericht auf der Website der Venus Akademie veröffentlicht werden.","vy.send":"Bericht senden","vy.err":"Bitte geben Sie Ihren Namen und Ihre Erfahrung ein und setzen Sie das Häkchen.","vy.thx":"Danke, {n}! Ihr Bericht wurde zur Freigabe an unser Team geschickt. (Vorschau: Es wurde nichts gesendet.)","vy.now":"Heute: ",
"v.lab":"Deutschkurse in Karşıyaka, İzmir","v.h1":"Ihre Zukunft liegt in Deutschland.","v.h2":"Starten Sie bei Venus.","v.p":"Deutschkurse, Prüfungsvorbereitung, Berufsdeutsch und Beratung zum Studentenvisum für Ihren nächsten Schritt in Deutschland.","v.b1":"Zukunft planen","v.b2":"Kurse entdecken","v.test":"Online-Einstufungstest","v.st":"BERLIN · DEUTSCHLAND",
"tb.pay":"Kursgebühr zahlen","tb.lang":"Sprache wählen",
"n.aria":"Hauptmenü","n.seviye":"Niveaustufen","n.kurslar":"Kurse","n.test":"Mini-Test","n.sinav":"Prüfungen","n.calisma":"Lernraum","n.almanya":"Deutschland","n.iletisim":"Kontakt","n.kayit":"Voranmeldung","n.menu":"Menü öffnen",
"h.h1":"Deutsch in Karşıyaka, von A1 bis C2","h.p":"Gruppen- und Einzelunterricht, Online-Kurse, Vorbereitung auf Goethe, telc und TestDaF sowie Studienberatung für Deutschland unter einem Dach.","h.c1":"Niveau testen","h.c2":"Kurse ansehen",
"g.aria":"Der-die-das-Spiel","g.pts":"Punkte","g.str":"Serie","g.skip":"Weiter","g.ask":"Der, die oder das?","g.keys":"Sie können auch die Tasten 1, 2 und 3 verwenden.","g.ok":"Richtig! ","g.no":"Richtig ist: ","g.tip":"Tipp: ","g.row":" richtig in Folge.",
"sv.h":"Jede Stufe ist eine Station. Wo stehen Sie?","sv.l":"Wir arbeiten nach dem Gemeinsamen Europäischen Referenzrahmen. Tippen Sie auf eine Station und sehen Sie, was Sie auf dieser Stufe können und welche Themen wir behandeln.","sv.aria":"Niveaustufen","sv.gr":"Grammatik-Stationen","sv.go":"Zertifikat und Ziel",
"kr.h":"Kurse und Leistungen","kr.l":"Jeder Titel steht auf Deutsch in der Farbe seines Artikels: Blau für der, Rot für die, Grün für das. Im Unterricht arbeiten wir mit denselben Farben.",
"qz.h":"Ihr ungefähres Niveau in acht Fragen","qz.l":"Die Fragen werden von A1 bis B2 schwieriger. Am Ende schlagen wir Ihnen ein passendes Einstiegsniveau vor. Für eine genaue Einstufung laden wir Sie zum vollständigen Einstufungstest ein.","qz.n":"Dieser Kurztest ist eine unverbindliche Selbsteinschätzung und ersetzt kein offizielles Zertifikat.","qz.q":"Frage","qz.res":"Ergebnis","qz.ok":"richtig","qz.rec":"Empfohlenes Einstiegsniveau","qz.rp":"Für eine genaue Einstufung kommen Sie zum vollständigen Einstufungstest; dabei bewerten wir auch Ihr Sprechen.","qz.b1":"Voranmelden","qz.b2":"Noch einmal",
"ex.h":"Welches Zertifikat für welches Ziel?","ex.l":"Wir üben im Format der jeweiligen Prüfung: Lesen, Hören, Schreiben und Sprechen mit echten Zeitvorgaben und Aufgabentypen.","ex.f":"Prüfung und Vorbereitung","ex.n":"Prüfungsregeln und Gebühren legt die jeweilige Prüfungsinstitution fest; vor der Anmeldung prüfen wir gemeinsam die aktuellen Bedingungen.","ex.lv":"Niveaustufen",
"rm.h":"Lernraum: Materialien und Probeprüfungen","rm.l":"Arbeitsblätter, Übungen und Probeprüfungen mit Zeitlimit stehen unseren Mitgliedern offen. Legen Sie ein kostenloses Konto an, vervollständigen Sie Ihre Angaben und nutzen Sie alles.",
"rm.hi":"Willkommen","rm.open":"Alle Materialien und Probeprüfungen sind freigeschaltet.","rm.inc":"<b>Noch ein Schritt.</b> Die Inhalte werden freigeschaltet, sobald alle Angaben vorliegen ({n} ausgefüllt).","rm.fill":"Angaben vervollständigen","rm.guest":"<b>Nur für Mitglieder.</b> Registrieren Sie sich in einer Minute kostenlos mit E-Mail-Adresse oder Telefonnummer.","rm.reg":"Kostenlos registrieren","rm.login":"Anmelden","rm.lock":" (nur für Mitglieder, gesperrt)","rm.aG":"Zum Ansehen anmelden","rm.aI":"Angaben vervollständigen","rm.aE":"Prüfung starten","rm.aW":"Übung öffnen",
"ac.in":"Anmelden","ac.me":"Mein Konto","ac.aG":"Anmelden oder registrieren","ac.aI":"Mein Konto, Angaben unvollständig",
"de.h":"Der Weg nach Deutschland in fünf Schritten","de.l":"Neben dem Sprachkurs begleiten wir Sie bei der Hochschulwahl, den Bewerbungsunterlagen und dem Studentenvisum. Mit Ihrem YKS-Ergebnis vergleichen wir Ihre Möglichkeiten in Deutschland.",
"ct.h":"Voranmelden, wir rufen Sie an","ct.l":"Schreiben Sie uns Ihr Ziel und passende Uhrzeiten. Wir vereinbaren einen Termin für den Einstufungstest und wählen gemeinsam die passende Klasse.","ct.tel":"Telefon","ct.mail":"E-Mail","ct.loc":"Unterrichtsort","ct.edu":"Unterricht","ct.edud":"Präsenz und online",
"f.ad":"Vor- und Nachname","f.tel":"Mobilnummer","f.hedef":"Gewünschter Kurs","f.not":"Ihre Nachricht","f.notph":"Zum Beispiel: Ich mache im März die B1-Prüfung.","f.kvkk":"Ich habe die Datenschutzhinweise gelesen.","f.send":"Voranmeldung senden","f.err":"Bitte geben Sie Name und Telefonnummer ein und setzen Sie das Häkchen.","f.ok":"Danke, {n}. Dies ist eine Designvorschau, das Formular wurde nicht gesendet.",
"o.grup":"Gruppenkurs (A1–C2)","o.bire":"Einzelunterricht","o.onl":"Online-Kurs","o.sinav":"Prüfungsvorbereitung","o.mes":"Berufsdeutsch","o.ing":"Englischkurs","o.dan":"Studienberatung Deutschland",
"ft.1":"Deutsch, Englisch und Studienberatung für Deutschland · Karşıyaka, İzmir","ft.2":"Designvorschau: Formulare senden nichts, es werden keine Zahlungen ausgeführt, Konten werden nur in diesem Browser gespeichert.","ft.2l":"Website im Aufbau: Das Voranmeldeformular sendet nichts, es werden keine Zahlungen ausgeführt.",
"p.title":"Kursgebühr zahlen","p.close":"Schließen","p.s1":"Teilnehmer und Betrag","p.s2":"Kartendaten","p.who":"Diese Seite ist für Teilnehmende, die bei uns für einen Präsenzkurs angemeldet sind. Auch ein Elternteil kann die Zahlung leisten.","p.name":"Name des Teilnehmers","p.tel":"Mobilnummer","p.course":"Gebuchter Kurs","p.type":"Zahlungsart","p.t1":"Kursgebühr (vollständig)","p.t2":"Rate","p.t3":"Sonstiges","p.amt":"Betrag (TL)","p.amth":"Geben Sie den Betrag ein, den wir Ihnen mitgeteilt haben.","p.note":"Verwendungszweck (optional)","p.noteph":"Zum Beispiel: Rate März","p.next":"Weiter zu den Kartendaten","p.e1":"Bitte Name, gültige Mobilnummer und Betrag angeben.",
"p.holder":"Name auf der Karte","p.num":"Kartennummer","p.exp":"Gültig bis (MM/JJ)","p.cvc":"Prüfnummer (CVC)","p.agree":"Ich habe die Vorabinformationen und den Fernabsatzvertrag gelesen und stimme zu.","p.sec":"Sie bestätigen die Zahlung im 3D-Secure-Fenster Ihrer Bank. Ihre Kartendaten werden bei Venus Akademie nicht gespeichert.","p.demo":"Vorschau: Es wird nichts abgebucht und keine Kartendaten werden gesendet. Zum Testen: 4111 1111 1111 1111.","p.pay":"{a} bezahlen","p.back":"Zurück",
"p.eH":"Bitte den Namen auf der Karte angeben.","p.eN":"Ungültige Kartennummer.","p.eX":"Ungültiges Ablaufdatum.","p.eC":"Ungültige Prüfnummer.","p.eA":"Bitte stimmen Sie dem Vertrag zu.","p.wait":"Warten auf die Bestätigung Ihrer Bank…","p.done":"Zahlung erhalten","p.doneP":"Da dies eine Vorschau ist, wurde nichts abgebucht. Auf der Live-Website kommt der Beleg per E-Mail und SMS.","p.ref":"Referenz","p.date":"Datum","p.card":"Karte","p.stu":"Teilnehmer","p.ttl":"Betrag"},
en:{"fl.h":"Worksheets","fl.h2":"Exercises and mock exam","fl.lvl":"Level","fl.q":"Search topics","fl.all":"All","fl.see":"View","fl.dl":"Download","fl.dlS":"Download","fl.sh":"Share","fl.p1":"1 page","fl.pn":"{n} pages","fl.key":"with answer key","fl.none":"No worksheet matches this search.","fl.vwNo":"The file could not be opened. Please try again.","fl.pg":"Page {i} / {n}","fl.dlOk":"File downloaded.","fl.dlNo":"The download did not work. Please try again.","fl.shT":"Share this file","fl.link":"Link to share","fl.copy":"Copy","fl.copied":"Copied","fl.mail":"Email","fl.more":"More apps","fl.shN":"Whoever opens the link signs in to see the file.","fl.shTx":"Venus Akademie worksheet: {f}.","lg.ayd":"Privacy notice (Turkish)","lg.read":"Open the text (Turkish)","ck.h":"Your cookie consent","ck.p":"Necessary cookies keep the site running. With your consent we also use Google and Meta cookies to measure visits and show you relevant ads. Personal data may be transferred to these companies.","ck.no":"Reject","ck.pr":"Choose","ck.yes":"Accept","ck.pol":"Cookie notice (Turkish)","ck.pT":"Cookie settings","ck.n":"Necessary","ck.on":"Always on","ck.nD":"Needed for sign-in, language, cart and your cookie choice.","ck.a":"Analytics","ck.aD":"Measures which pages are used (Google Analytics).","ck.m":"Advertising","ck.mD":"Shows relevant ads and measures their results (Google Ads, Meta).","ck.save":"Save my choice","ck.saved":"Your cookie choice is saved.",
"ab.k":"About us","ab.h":"Meet Venus Akademie","ab.p":"Venus Akademie is a language school in Karşıyaka, İzmir, teaching German and English. With A1–C2 courses, one-to-one lessons, exam preparation and study-in-Germany advice, it supports students with many different goals.","ab.t1":"Language training","ab.t2":"Germany advice","ab.t3":"Career-focused learning",
"vy.nav":"Venusyenler","vy.sub":"Where Venus took them","vy.l":"Students who learned German at Venus Akademie tell, in their own words, where it took them: university in Germany, exams and work.","vy.fa":"Topic","vy.list":"Stories","vy.f.all":"All","vy.f.uni":"University in Germany","vy.f.sinav":"Exam success","vy.f.meslek":"Career and work","vy.f.diger":"Other","vy.empty":"The first stories will appear here once they are approved. The cards below are examples of how a story will look on this page; they are not real student reviews.","vy.none":"No stories published on this topic yet.","vy.sample":"Example","vy.sName":"Name S.","vy.sPath":"A1 → B2 · year","vy.sNow":"Now: city, university or employer","vy.s.uni":"The student's own words go here: the level they started at, what helped in class and how their university application in Germany turned out.","vy.s.sinav":"The student's own words go here: which exam they prepared for and what mock exams and speaking practice gave them.","vy.s.meslek":"The student's own words go here: how German for work helped in the job interview and in their new role.","vy.sh":"Are you a Venusyen too?","vy.sl":"If you studied at Venus Akademie, share your experience. Our team publishes it after reading it and confirming it with you.","vy.p1":"Only the text you approve is published.","vy.p2":"If you wish, only your initials are shown.","vy.p3":"You can ask us to remove your story at any time.","vy.ad":"Full name","vy.kurs":"Course you took","vy.yil":"Year you finished","vy.konu":"What is your story mainly about?","vy.simdi":"Where are you now, what are you doing?","vy.simdiph":"For example: I work as a nurse in Munich","vy.soz":"Your experience","vy.sozph":"What did you learn at Venus, and what helped you most?","vy.ini":"Show only my initials","vy.ok":"I agree that my name and my story may be published on the Venus Akademie website.","vy.send":"Send my story","vy.err":"Please enter your name and your experience and tick the box.","vy.thx":"Thank you, {n}! Your story has been sent to our team for approval. (Preview: nothing was sent.)","vy.now":"Now: ",
"v.lab":"German courses in Karşıyaka, İzmir","v.h1":"Your future is in Germany.","v.h2":"Start at Venus.","v.p":"German classes, exam preparation, professional language training and student visa guidance for your next step in Germany.","v.b1":"Plan your future","v.b2":"Explore courses","v.test":"Online placement test","v.st":"BERLIN · GERMANY",
"tb.pay":"Pay tuition","tb.lang":"Choose language",
"n.aria":"Main menu","n.seviye":"Levels","n.kurslar":"Courses","n.test":"Mini test","n.sinav":"Exams","n.calisma":"Study room","n.almanya":"Germany","n.iletisim":"Contact","n.kayit":"Pre-register","n.menu":"Open menu",
"h.h1":"German in Karşıyaka, from A1 to C2","h.p":"Group and one-to-one lessons, online courses, Goethe, telc and TestDaF preparation, and study-in-Germany advice under one roof.","h.c1":"Test your level","h.c2":"See courses",
"g.aria":"Der, die, das game","g.pts":"Score","g.str":"Streak","g.skip":"Next","g.ask":"Is this word der, die or das?","g.keys":"You can also use keys 1, 2 and 3.","g.ok":"Correct! ","g.no":"The answer: ","g.tip":"Tip: ","g.row":" correct in a row.",
"sv.h":"Every level is a stop. Where are you?","sv.l":"We follow the Common European Framework of Reference. Tap a stop to see what you can do at that level and which topics we cover.","sv.aria":"Levels","sv.gr":"Grammar stops","sv.go":"Certificate and goal",
"kr.h":"Courses and services","kr.l":"Every title is written in German, in the colour of its article: blue for der, red for die, green for das. We use the same colours in class.",
"qz.h":"Your rough level in eight questions","qz.l":"Questions get harder from A1 to B2. At the end we suggest a starting level. For an exact placement we invite you to the full placement test at our school.","qz.n":"This short test is an informal self-check, not an official certificate.","qz.q":"Question","qz.res":"Result","qz.ok":"correct","qz.rec":"Suggested starting level","qz.rp":"For an exact placement, come to the full placement test, where we also assess your speaking.","qz.b1":"Pre-register","qz.b2":"Try again",
"ex.h":"Which certificate for which goal?","ex.l":"We train in each exam's format: reading, listening, writing and speaking with real timings and task types.","ex.f":"In the exam and in preparation","ex.n":"Exam rules and fees are set by the exam provider; we check the current conditions together before you register.","ex.lv":"Levels",
"rm.h":"Study room: worksheets and mock exams","rm.l":"Worksheets, exercises and timed mock exams are open to our members. Create a free account, complete your details and get access to everything.",
"rm.hi":"Welcome","rm.open":"All worksheets and mock exams are open.","rm.inc":"<b>One step left.</b> Content opens once all your details are filled in ({n} done).","rm.fill":"Complete my details","rm.guest":"<b>Members only.</b> Sign up free in a minute with your email address or phone number.","rm.reg":"Sign up free","rm.login":"Sign in","rm.lock":" (members only, locked)","rm.aG":"Sign in to view","rm.aI":"Complete your details","rm.aE":"Start the exam","rm.aW":"Open the exercise",
"ac.in":"Sign in","ac.me":"My account","ac.aG":"Sign in or sign up","ac.aI":"My account, details missing",
"de.h":"Your route to Germany in five steps","de.l":"Beyond language training, we help with choosing a university, the application file and the student visa. We can compare your options in Germany using your YKS result.",
"ct.h":"Pre-register and we'll call you","ct.l":"Tell us your goal and when suits you. We'll book a placement test and choose the right class together.","ct.tel":"Phone","ct.mail":"Email","ct.loc":"Where we teach","ct.edu":"Classes","ct.edud":"In class and online",
"f.ad":"Full name","f.tel":"Mobile phone","f.hedef":"Course you're interested in","f.not":"Your note","f.notph":"For example: I'm taking the B1 exam in March.","f.kvkk":"I have read the privacy notice.","f.send":"Send pre-registration","f.err":"Please enter your name and phone number and tick the box.","f.ok":"Thank you, {n}. This is a design preview, so the form was not sent.",
"o.grup":"Group course (A1–C2)","o.bire":"One-to-one lessons","o.onl":"Online course","o.sinav":"Exam preparation","o.mes":"German for work","o.ing":"English course","o.dan":"Study-in-Germany advice",
"ft.1":"German and English courses, study-in-Germany advice · Karşıyaka, İzmir","ft.2":"Design preview: forms send nothing, no payments are taken, accounts are stored only in this browser.","ft.2l":"Site in progress: the pre-registration form sends nothing and no payments are taken.",
"p.title":"Tuition payment","p.close":"Close","p.s1":"Student and amount","p.s2":"Card details","p.who":"This page is for students enrolled in one of our in-person classes. A parent or guardian can also pay.","p.name":"Student's full name","p.tel":"Mobile phone","p.course":"Enrolled course","p.type":"Payment type","p.t1":"Course fee (in full)","p.t2":"Instalment","p.t3":"Other","p.amt":"Amount (TRY)","p.amth":"Enter the amount we have given you.","p.note":"Reference (optional)","p.noteph":"For example: March instalment","p.next":"Continue to card details","p.e1":"Please enter the student's name, a valid mobile number and the amount.",
"p.holder":"Name on card","p.num":"Card number","p.exp":"Expiry (MM/YY)","p.cvc":"Security code (CVC)","p.agree":"I have read and accept the pre-contract information and the distance sales agreement.","p.sec":"You confirm the payment on your bank's 3D Secure screen. Your card details are not stored by Venus Akademie.","p.demo":"Preview: nothing is charged and no card data is sent. To try it, use 4111 1111 1111 1111.","p.pay":"Pay {a}","p.back":"Back",
"p.eH":"Enter the name on the card.","p.eN":"Invalid card number.","p.eX":"Invalid expiry date.","p.eC":"Invalid security code.","p.eA":"Please accept the agreement to continue.","p.wait":"Waiting for your bank's confirmation…","p.done":"Payment received","p.doneP":"As this is a preview, nothing was charged. On the live site the receipt is sent by email and SMS.","p.ref":"Reference","p.date":"Date","p.card":"Card","p.stu":"Student","p.ttl":"Amount"}
};
const LANGS=['tr','de','en'],LOC={tr:'tr-TR',de:'de-DE',en:'en-GB'},TITLE={tr:'Venus Akademie Almanca',de:'Venus Akademie Deutsch',en:'Venus Akademie German'};
if(VA&&VA.t)Object.assign(T[VA.lang],VA.t);
let lang=VA?VA.lang:(()=>{const q=new URLSearchParams(location.search).get('lang');if(LANGS.includes(q))return q;try{const s=localStorage.getItem('va_lang');if(LANGS.includes(s))return s}catch{}return 'tr'})();
const t=(k,v)=>{let s=(T[lang]&&T[lang][k])??T.tr[k]??k;if(v)for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};
const onLang=[];

/* progress bar + menu */
const prog=$('#prog');
const onScroll=()=>{const h=document.documentElement;const p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);prog.style.transform='scaleX('+p.toFixed(4)+')'};
addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});onScroll();
const menu=$('#menu'),links=$('#links');
menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}});

/* split-flap der/die/das game */
const W=[['das','Haus','ev'],['der','Tisch','masa'],['die','Lampe','lamba','-e ile biten isimlerin çoğu die'],['das','Mädchen','kız','-chen eki her zaman das'],['der','Zug','tren'],['die','Zeitung','gazete','-ung eki her zaman die'],['das','Brot','ekmek'],['der','Apfel','elma'],['die','Stadt','şehir'],['das','Wasser','su'],['der','Kaffee','kahve'],['die','Freiheit','özgürlük','-heit eki her zaman die'],['das','Fenster','pencere'],['der','Montag','pazartesi','günler, aylar ve mevsimler der'],['die','Brücke','köprü','-e ile biten isimlerin çoğu die'],['der','Löffel','kaşık'],['die','Sonne','güneş'],['der','Mond','ay'],['das','Büchlein','kitapçık','-lein eki her zaman das'],['die','Schule','okul'],['der','Lehrer','öğretmen (erkek)','meslek bildiren -er çoğunlukla der'],['das','Auto','araba'],['die','Zukunft','gelecek'],['der','Winter','kış','günler, aylar ve mevsimler der']];
const WEN={Haus:'house',Tisch:'table',Lampe:'lamp',Mädchen:'girl',Zug:'train',Zeitung:'newspaper',Brot:'bread',Apfel:'apple',Stadt:'city',Wasser:'water',Kaffee:'coffee',Freiheit:'freedom',Fenster:'window',Montag:'Monday',Brücke:'bridge',Löffel:'spoon',Sonne:'sun',Mond:'moon',Büchlein:'booklet',Schule:'school',Lehrer:'teacher (male)',Auto:'car',Zukunft:'future',Winter:'winter'};
const RULE={'-e ile biten isimlerin çoğu die':['Die meisten Nomen auf -e sind feminin: die','most nouns ending in -e take die'],'-chen eki her zaman das':['-chen ist immer das','-chen always takes das'],'-ung eki her zaman die':['-ung ist immer die','-ung always takes die'],'-heit eki her zaman die':['-heit ist immer die','-heit always takes die'],'günler, aylar ve mevsimler der':['Tage, Monate und Jahreszeiten: der','days, months and seasons take der'],'-lein eki her zaman das':['-lein ist immer das','-lein always takes das'],'meslek bildiren -er çoğunlukla der':['Berufe auf -er sind meist der','jobs ending in -er usually take der']};
const ruleL=r=>!r||lang==='tr'?r:(RULE[r]?RULE[r][lang==='de'?0:1]:r);
for(let i=W.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[W[i],W[j]]=[W[j],W[i]]}
const N=12,flap=$('#flap');
flap.innerHTML=Array.from({length:N},()=>'<span class="t"> </span>').join('');
const tiles=[...flap.children];
const AB='ABCDEFGHIJKLMNOPRSTUVWXYZÄÖÜ';
const timers=[];
const setBoard=(text,cls)=>{
  timers.splice(0).forEach(clearTimeout);
  const s=text.toUpperCase().padEnd(N,' ').slice(0,N);
  tiles.forEach((t,i)=>{
    const ch=s[i],c=(cls&&cls[i])||'';
    const done=()=>{t.textContent=ch;t.className='t '+c};
    if(RM||t.textContent===ch){done();return}
    let k=0;const steps=3+Math.floor(Math.random()*4);
    const tick=()=>{t.classList.remove('f');void t.offsetWidth;t.classList.add('f');
      if(k++<steps){t.textContent=AB[Math.floor(Math.random()*AB.length)];timers.push(setTimeout(tick,70))}else{done();t.classList.add('f')}};
    timers.push(setTimeout(tick,i*45));
  });
};
let cur=0,score=0,streak=0,locked=false,auto=null;
const msg=$('#msg');
const ask=()=>{
  locked=false;const [,n]=W[cur%W.length];
  setBoard('??? '+n,['q','q','q']);
  msg.innerHTML=esc(t('g.ask'))+'<small>'+esc(t('g.keys'))+'</small>';
};
const answer=a=>{
  if(locked)return;locked=true;clearTimeout(auto);
  const [art,n,tr,rule]=W[cur%W.length];const ok=a===art;
  if(ok){score++;streak++}else{streak=0;flap.classList.remove('shake');void flap.offsetWidth;flap.classList.add('shake')}
  $('#score').textContent=score;$('#streak').textContent=streak;
  const c='c-'+art;setBoard(art+' '+n,[c,c,c]);
  const mean=lang==='tr'?tr:lang==='en'?WEN[n]:'';const rl=ruleL(rule);
  msg.innerHTML=esc(t(ok?'g.ok':'g.no'))+'<b>'+esc(art+' '+n)+'</b>'+(mean?' = '+esc(mean):'')+(rl?'<small>'+esc(t('g.tip')+rl)+'</small>':(streak>2?'<small>'+streak+esc(t('g.row'))+'</small>':''));
  auto=setTimeout(next,ok?1900:2800);
};
const next=()=>{clearTimeout(auto);cur++;ask()};
document.querySelectorAll('.arts [data-a]').forEach(b=>b.addEventListener('click',()=>answer(b.dataset.a)));
$('#skip').addEventListener('click',next);
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;const m={'1':'der','2':'die','3':'das'}[e.key];if(m)answer(m)});
setBoard('VENUS',[]);setTimeout(ask,RM?0:900);
onLang.push(()=>{if(!locked&&msg.querySelector('small'))msg.innerHTML=esc(t('g.ask'))+'<small>'+esc(t('g.keys'))+'</small>'});

/* ticker */
const P=[['Guten Morgen','Günaydın'],['Wie geht\'s?','Nasılsın?'],['Ich lerne Deutsch','Almanca öğreniyorum'],['Bis morgen','Yarın görüşürüz'],['Viel Erfolg','Bol şans'],['Freut mich','Memnun oldum'],['Keine Ahnung','Hiçbir fikrim yok'],['Alles klar','Anlaşıldı'],['Na und?','Ne olmuş yani?'],['Prost','Şerefe']];
const PEN=['Good morning','How are you?',"I'm learning German",'See you tomorrow','Good luck','Nice to meet you','No idea','Got it','So what?','Cheers'];
const renderTk=()=>{const tk=P.map((p,i)=>'<span>'+esc(p[0])+'<i>'+esc(lang==='en'?PEN[i]:p[1])+'</i></span>').join('');$('#tk').innerHTML=tk;$('#tk2').innerHTML=tk};
renderTk();onLang.push(renderTk);

/* level route */
const L=[
 {k:'A1',n:'Başlangıç',can:['Kendinizi ve ailenizi tanıtırsınız.','Basit sorular sorup yanıtlarsınız.','Alışverişte, kafede, yol sorarken idare edersiniz.'],gr:['Präsens ve fiil çekimi','W-Fragen, ja/nein soruları','Akkusativ, modal fiiller','Artikel ve çoğul'],go:'Aile birleşimi vizesi için istenen düzey. Goethe Start Deutsch 1 veya ÖSD A1.'},
 {k:'A2',n:'Temel',can:['Günlük işleri kısa cümlelerle anlatırsınız.','Geçmişte olanları basitçe aktarırsınız.','Kısa mesaj ve e-posta yazarsınız.'],gr:['Perfekt','Dativ ve iki yönlü edatlar','weil, dass, wenn yan cümleleri','Sıfat çekimine giriş'],go:'Goethe A2 veya telc A2. Şartlı kabulde bazı üniversitelerin hazırlık kursu için istediği düzey.'},
 {k:'B1',n:'Orta',can:['İş, okul ve seyahatte çoğu durumu yönetirsiniz.','Deneyim, plan ve görüşlerinizi anlatırsınız.','Tanıdık konularda bağlantılı metin yazarsınız.'],gr:['Präteritum','Konjunktiv II','Relativsätze','Passiv giriş'],go:'Goethe B1 veya telc B1 (Zertifikat Deutsch). Çalışma ve meslek yolları için sık istenir.'},
 {k:'B2',n:'İleri orta',can:['Karmaşık metinlerin ana fikrini anlarsınız.','Ana dili Almanca olanlarla akıcı konuşursunuz.','Bir konuda gerekçeli görüş yazarsınız.'],gr:['Passiv ve alternatifleri','Nominalisierung','Konjunktiv I ve dolaylı anlatım','İleri bağlaçlar'],go:'Goethe B2 veya telc B2. Mesleki tanınma ve Studienkolleg başvurularında yaygın hedef.'},
 {k:'C1',n:'Üniversite',can:['Akademik metin ve dersleri takip edersiniz.','Uzun, yapılandırılmış metinler yazarsınız.','Sunum ve tartışmada esnek dil kullanırsınız.'],gr:['Akademik üslup ve bağlaçlar','Nominal ve verbal stil','Partizipialattribute','Metin yapısı ve özetleme'],go:'Almanya\'da Almanca lisans ve yüksek lisans programlarının çoğu C1 ister: TestDaF, DSH, Goethe C1 veya telc C1 Hochschule.'},
 {k:'C2',n:'Ustalık',can:['Okuduğunuz ve duyduğunuz hemen her şeyi zorlanmadan anlarsınız.','Farklı kaynaklardan gelen bilgileri özetleyip tartışırsınız.','İnce anlam farklarını doğru ifade edersiniz.'],gr:['Üslup ve anlam incelikleri','Deyimler ve sabit ifadeler','Karmaşık cümle yapıları','Metin türlerine göre yazma'],go:'Goethe C2 (Großes Deutsches Sprachdiplom) veya telc C2. Akademik kariyer, öğretmenlik ve çeviri gibi dilin çok iyi bilinmesi gereken alanlar için.'}
];
const LV={tr:L,
de:[
 {k:'A1',n:'Anfänger',can:['Sie stellen sich und Ihre Familie vor.','Sie stellen einfache Fragen und beantworten sie.','Sie kommen beim Einkaufen, im Café und beim Fragen nach dem Weg zurecht.'],gr:['Präsens und Konjugation','W-Fragen, Ja/Nein-Fragen','Akkusativ, Modalverben','Artikel und Plural'],go:'Das geforderte Niveau für das Visum zum Familiennachzug. Goethe Start Deutsch 1 oder ÖSD A1.'},
 {k:'A2',n:'Grundstufe',can:['Sie beschreiben Alltägliches in kurzen Sätzen.','Sie erzählen einfach, was passiert ist.','Sie schreiben kurze Nachrichten und E-Mails.'],gr:['Perfekt','Dativ und Wechselpräpositionen','Nebensätze mit weil, dass, wenn','Einstieg in die Adjektivdeklination'],go:'Goethe A2 oder telc A2. Einige Hochschulen verlangen es für den Vorbereitungskurs bei bedingter Zulassung.'},
 {k:'B1',n:'Mittelstufe',can:['Sie meistern die meisten Situationen in Beruf, Schule und auf Reisen.','Sie berichten über Erfahrungen, Pläne und Meinungen.','Sie schreiben zusammenhängende Texte zu vertrauten Themen.'],gr:['Präteritum','Konjunktiv II','Relativsätze','Einstieg ins Passiv'],go:'Goethe B1 oder telc B1 (Zertifikat Deutsch). Für Arbeit und Beruf häufig verlangt.'},
 {k:'B2',n:'Obere Mittelstufe',can:['Sie verstehen die Hauptaussagen komplexer Texte.','Sie unterhalten sich fließend mit Muttersprachlern.','Sie schreiben begründete Stellungnahmen.'],gr:['Passiv und Ersatzformen','Nominalisierung','Konjunktiv I und indirekte Rede','Fortgeschrittene Konnektoren'],go:'Goethe B2 oder telc B2. Häufiges Ziel für die Berufsanerkennung und Bewerbungen am Studienkolleg.'},
 {k:'C1',n:'Hochschulniveau',can:['Sie folgen akademischen Texten und Vorlesungen.','Sie schreiben lange, strukturierte Texte.','Sie drücken sich in Präsentationen und Diskussionen flexibel aus.'],gr:['Akademischer Stil und Konnektoren','Nominal- und Verbalstil','Partizipialattribute','Textaufbau und Zusammenfassung'],go:'Die meisten deutschsprachigen Bachelor- und Masterstudiengänge verlangen C1: TestDaF, DSH, Goethe C1 oder telc C1 Hochschule.'},
 {k:'C2',n:'Nahezu muttersprachlich',can:['Sie verstehen fast alles, was Sie lesen oder hören, ohne Mühe.','Sie fassen Informationen aus verschiedenen Quellen zusammen und diskutieren sie.','Sie drücken feine Bedeutungsunterschiede genau aus.'],gr:['Feinheiten in Stil und Bedeutung','Redewendungen und feste Verbindungen','Komplexe Satzstrukturen','Schreiben nach Textsorte'],go:'Goethe C2 (Großes Deutsches Sprachdiplom) oder telc C2. Für Bereiche mit sehr hohen Sprachanforderungen, etwa Wissenschaft, Lehre und Übersetzung.'}],
en:[
 {k:'A1',n:'Beginner',can:['You introduce yourself and your family.','You ask and answer simple questions.','You get by when shopping, in a café or asking the way.'],gr:['Present tense and conjugation','W-questions, yes/no questions','Accusative, modal verbs','Articles and plurals'],go:'The level required for a family reunion visa. Goethe Start Deutsch 1 or ÖSD A1.'},
 {k:'A2',n:'Elementary',can:['You describe daily routines in short sentences.','You say simply what happened in the past.','You write short messages and emails.'],gr:['Perfekt (present perfect)','Dative and two-way prepositions','weil, dass, wenn clauses','Introduction to adjective endings'],go:'Goethe A2 or telc A2. Some universities ask for it to enter the preparatory course under conditional admission.'},
 {k:'B1',n:'Intermediate',can:['You handle most situations at work, school and while travelling.','You talk about experiences, plans and opinions.','You write connected texts on familiar topics.'],gr:['Präteritum (simple past)','Konjunktiv II','Relative clauses','Introduction to the passive'],go:'Goethe B1 or telc B1 (Zertifikat Deutsch). Often required for work and professional routes.'},
 {k:'B2',n:'Upper intermediate',can:['You understand the main ideas of complex texts.','You speak fluently with native speakers.','You write a reasoned opinion on a topic.'],gr:['Passive and alternatives','Nominalisation','Konjunktiv I and reported speech','Advanced connectors'],go:'Goethe B2 or telc B2. A common target for professional recognition and Studienkolleg applications.'},
 {k:'C1',n:'University',can:['You follow academic texts and lectures.','You write long, structured texts.','You use the language flexibly in presentations and discussions.'],gr:['Academic style and connectors','Nominal and verbal style','Participle attributes','Text structure and summarising'],go:'Most German-taught bachelor\'s and master\'s programmes in Germany require C1: TestDaF, DSH, Goethe C1 or telc C1 Hochschule.'},
 {k:'C2',n:'Proficient',can:['You understand almost everything you read or hear with ease.','You summarise and discuss information from different sources.','You express fine shades of meaning precisely.'],gr:['Nuances of style and meaning','Idioms and fixed expressions','Complex sentence structures','Writing for different text types'],go:'Goethe C2 (Großes Deutsches Sprachdiplom) or telc C2. For fields that demand excellent German, such as research, teaching and translation.'}]};
const lvHead=l=>lang==='tr'?l.n+' seviyesinde':lang==='de'?l.n+': Das können Sie':l.n+': what you can do';
const track=$('.track'),fill=$('#fill'),lvl=$('#lvl');
track.querySelectorAll('.st').forEach(x=>x.remove());
track.insertAdjacentHTML('beforeend',L.map((l,i)=>'<button class="st" role="tab" id="st-'+l.k+'" aria-selected="false" data-i="'+i+'"><span>'+l.k+'</span><small>'+esc(l.n)+'</small></button>').join(''));
const sts=[...track.querySelectorAll('.st')];
const showL=i=>{
  sts.forEach((s,j)=>{s.classList.toggle('on',j===i);s.setAttribute('aria-selected',j===i)});
  const tr=track.getBoundingClientRect(),cx=el=>{const r=el.querySelector('span').getBoundingClientRect();return r.left+r.width/2-tr.left};
  const x0=cx(sts[0]);track.style.setProperty('--l',x0+'px');track.style.setProperty('--r',(tr.width-cx(sts[sts.length-1]))+'px');
  fill.style.width=Math.max(0,cx(sts[i])-x0)+'px';
  lvl.innerHTML=LV[lang].map((l,j)=>'<div class="lvp"'+(j===i?'':' hidden')+'><div><p class="big">'+l.k+'</p><h3>'+esc(lvHead(l))+'</h3><ul>'+l.can.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul></div>'+
   '<div><h3>'+esc(t('sv.gr'))+'</h3><ul>'+l.gr.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul></div>'+
   '<div><h3>'+esc(t('sv.go'))+'</h3><p>'+esc(l.go)+'</p></div></div>').join('');
};
let li=0;
sts.forEach(s=>s.addEventListener('click',()=>{li=+s.dataset.i;showL(li)}));
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){li=(li+(e.key==='ArrowRight'?1:-1)+L.length)%L.length;showL(li);sts[li].focus()}});
const roT=new ResizeObserver(()=>showL(li));roT.observe(track);
onLang.push(()=>{sts.forEach((s,i)=>s.querySelector('small').textContent=LV[lang][i].n);showL(li)});

/* programs */
const G=[
 ['der','Gruppenkurs','Grup kursları A1–C2','Seviye testine göre oluşturulan sınıflarda konuşma ağırlıklı, düzenli ilerleyen dersler.','--der'],
 ['die','Einzelstunde','Birebir ders','Programı sizin hedefinize ve takviminize göre kurulan, tempoyu sizin belirlediğiniz dersler.','--die'],
 ['der','Online-Kurs','Online eğitim','Canlı derslere ve ders materyallerine öğrenci hesabınızdan, nerede olursanız olun erişin.','--der'],
 ['die','Prüfungsvorbereitung','Goethe, telc, TestDaF hazırlık','Deneme sınavları, zamanlı alıştırmalar ve konuşma bölümü provaları.','--die'],
 ['das','Berufsdeutsch','Mesleki Almanca','Sağlık, mühendislik ve hizmet sektörü için iş hayatının dilini ve yazışmalarını çalışırız.','--das'],
 ['die','Studienberatung','Almanya eğitim danışmanlığı','Üniversite ve program seçimi, başvuru dosyası, öğrenci vizesi ve yol haritası.','--die']
];
const GT={
de:[['Gruppenkurse A1–C2','Kommunikativer, stetig aufbauender Unterricht in Klassen, die nach dem Einstufungstest gebildet werden.'],['Einzelunterricht','Ein Programm nach Ihrem Ziel und Ihrem Kalender, in Ihrem eigenen Tempo.'],['Online-Kurs','Live-Unterricht und Kursmaterialien über Ihr Teilnehmerkonto, wo immer Sie sind.'],['Vorbereitung auf Goethe, telc, TestDaF','Probeprüfungen, Übungen mit Zeitlimit und Training für die mündliche Prüfung.'],['Berufsdeutsch','Sprache und Korrespondenz des Berufsalltags für Gesundheit, Technik und Dienstleistung.'],['Studienberatung Deutschland','Hochschul- und Studiengangswahl, Bewerbungsunterlagen, Studentenvisum und Fahrplan.']],
en:[['Group courses A1–C2','Speaking-focused, steadily paced lessons in classes formed after a placement test.'],['One-to-one lessons','A programme built around your goal and schedule, at your own pace.'],['Online courses','Join live lessons and use course materials from your student account, wherever you are.'],['Goethe, telc, TestDaF preparation','Mock exams, timed practice and speaking-test rehearsals.'],['German for work','The language and correspondence of working life in healthcare, engineering and services.'],['Study-in-Germany advice','University and programme choice, application file, student visa and a roadmap.']]};
const renderProgs=()=>{$('#progs').innerHTML=G.map((g,i)=>{const x=lang==='tr'?[g[2],g[3]]:GT[lang][i];return '<article class="card" style="--c:var('+g[4]+')"><p class="de" lang="de"><b>'+g[0]+'</b> '+esc(g[1])+'</p><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>'}).join('')};
renderProgs();onLang.push(renderProgs);
$('#progs').addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});

/* quiz */
const Q=[
 ['A1','Ich ___ aus der Türkei.',['komme','kommst','kommt','kommen'],0],
 ['A1','Wie ___ du?',['heiße','heißt','heißen','heißet'],1],
 ['A2','Gestern ___ ich ins Kino gegangen.',['habe','bin','war','wurde'],1],
 ['A2','Ich gebe ___ Mann das Buch.',['den','der','dem','des'],2],
 ['B1','Wenn ich Zeit ___, würde ich mehr reisen.',['habe','hatte','hätte','haben'],2],
 ['B1','Das ist die Frau, ___ ich geholfen habe.',['die','der','den','deren'],1],
 ['B2','Trotz ___ Regens gingen wir spazieren.',['dem','den','der','des'],3],
 ['B2','Er tut so, als ___ er alles.',['weiß','wusste','wüsste','gewusst'],2]
];
const qbox=$('#qbox');let qi=0,qc=0;
const qShow=()=>{
  if(qi>=Q.length){
    const lv=qc<=2?'A1':qc<=4?'A2':qc<=6?'B1':'B2';
    qbox.innerHTML='<div class="res"><div class="qbar"><i style="width:100%"></i></div><p class="qmeta"><span>'+esc(t('qz.res'))+'</span><span>'+qc+' / '+Q.length+' '+esc(t('qz.ok'))+'</span></p><p class="big">'+lv+'</p><h3 style="margin:8px 0 10px">'+esc(t('qz.rec'))+'</h3><p>'+esc(t('qz.rp'))+'</p><div class="ctas" style="margin-top:18px"><a class="btn" href="'+U('#iletisim')+'">'+esc(t('qz.b1'))+'</a><button class="btn" id="again">'+esc(t('qz.b2'))+'</button></div></div>';
    $('#again').addEventListener('click',()=>{qi=0;qc=0;qShow()});return}
  const q=Q[qi];
  qbox.innerHTML='<div class="qbar"><i style="width:'+(qi/Q.length*100)+'%"></i></div><p class="qmeta"><span>'+esc(t('qz.q'))+' '+(qi+1)+' / '+Q.length+'</span><span>'+q[0]+'</span></p><p id="qq" lang="de">'+esc(q[1])+'</p><div class="opts">'+q[2].map((o,i)=>'<button data-i="'+i+'">'+esc(o)+'</button>').join('')+'</div>';
  qbox.querySelectorAll('.opts button').forEach(b=>b.addEventListener('click',()=>{
    const i=+b.dataset.i,bs=qbox.querySelectorAll('.opts button');bs.forEach(x=>x.disabled=true);
    bs[q[3]].classList.add('ok');if(i!==q[3])b.classList.add('no');else qc++;
    setTimeout(()=>{qi++;qShow()},RM?300:900);
  }));
};
qShow();onLang.push(()=>{if(!qbox.querySelector('.opts button:disabled'))qShow()});

/* exams */
const E=[
 {k:'Goethe',t:'Goethe-Zertifikat',lv:['A1','A2','B1','B2','C1','C2'],p:'Dünyada en yaygın tanınan Almanca sertifikalarından biri. A1 düzeyindeki Start Deutsch 1, aile birleşimi vizesinde sık istenir. B1, B2 ve C1 düzeylerinde okuma, dinleme, yazma ve konuşma modülleri ayrı ayrı alınabilir.',f:['Okuma, dinleme, yazma, konuşma','Konuşma bölümü çoğunlukla eşli yapılır','Hazırlıkta modül bazlı deneme sınavları']},
 {k:'telc',t:'telc Deutsch',lv:['A1','A2','B1','B2','C1','C2'],p:'Almanya\'da göç, iş ve eğitimde yaygın kabul görür. B1 düzeyi Zertifikat Deutsch olarak bilinir. Üniversite başvuruları için telc Deutsch C1 Hochschule, sağlık çalışanları için telc Deutsch B1·B2 Pflege gibi alana özel sürümleri vardır.',f:['Yazılı ve sözlü bölümler','Alana özel sınav türleri','Hazırlıkta resmi formatta deneme']},
 {k:'TestDaF',t:'TestDaF',lv:['B2','C1'],p:'Almanya\'da üniversitede okumak isteyenler için tasarlanmıştır. Okuma, dinleme, yazma ve konuşma bölümleri TDN 3, 4 veya 5 olarak puanlanır. Programların çoğu her bölümde TDN 4 ister. Sınav dijital olarak yapılır.',f:['Akademik konular ve metinler','Her bölüm ayrı puanlanır','Hazırlıkta bilgisayarda zamanlı pratik']}
];
const ET={
de:[{p:'Eines der weltweit am meisten anerkannten Deutschzertifikate. Start Deutsch 1 (A1) wird häufig für das Visum zum Familiennachzug verlangt. Auf B1, B2 und C1 können die Module Lesen, Hören, Schreiben und Sprechen einzeln abgelegt werden.',f:['Lesen, Hören, Schreiben, Sprechen','Die mündliche Prüfung meist zu zweit','Vorbereitung mit modularen Probeprüfungen']},
 {p:'In Deutschland für Migration, Arbeit und Studium weithin anerkannt. Die B1-Prüfung ist als Zertifikat Deutsch bekannt. Es gibt fachspezifische Varianten wie telc Deutsch C1 Hochschule für die Studienbewerbung oder telc Deutsch B1·B2 Pflege für Pflegekräfte.',f:['Schriftliche und mündliche Teile','Fachspezifische Prüfungsvarianten','Vorbereitung im offiziellen Prüfungsformat']},
 {p:'Für alle, die in Deutschland studieren möchten. Lesen, Hören, Schreiben und Sprechen werden mit TDN 3, 4 oder 5 bewertet. Die meisten Studiengänge verlangen TDN 4 in jedem Teil. Die Prüfung findet digital statt.',f:['Akademische Themen und Texte','Jeder Teil wird einzeln bewertet','Vorbereitung mit Zeitlimit am Computer']}],
en:[{p:'One of the most widely recognised German certificates worldwide. Start Deutsch 1 (A1) is often required for a family reunion visa. At B1, B2 and C1 the reading, listening, writing and speaking modules can be taken separately.',f:['Reading, listening, writing, speaking','Speaking test usually taken in pairs','Preparation with module-based mock exams']},
 {p:'Widely accepted in Germany for migration, work and study. The B1 exam is known as Zertifikat Deutsch. There are field-specific versions such as telc Deutsch C1 Hochschule for university applications and telc Deutsch B1·B2 Pflege for nursing staff.',f:['Written and oral parts','Field-specific exam versions','Preparation in the official format']},
 {p:'Designed for people who want to study at a German university. Reading, listening, writing and speaking are scored as TDN 3, 4 or 5. Most programmes require TDN 4 in every section. The exam is taken digitally.',f:['Academic topics and texts','Each section scored separately','Timed practice on a computer']}]};
let ei=0;
const tabs=$('#tabs'),exam=$('#exam');
tabs.innerHTML=E.map((e,i)=>'<button role="tab" id="tab-'+e.k+'" aria-selected="'+(i===0)+'" data-i="'+i+'">'+esc(e.k)+'</button>').join('');
const showE=i=>{ei=i;tabs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
  const all=['A1','A2','B1','B2','C1','C2'];
  exam.innerHTML=E.map((x,j)=>{const e=lang==='tr'?x:{...x,...ET[lang][j]};return '<div class="exam" role="tabpanel"'+(j===i?'':' hidden')+'><div><h3 style="font-size:32px">'+esc(e.t)+'</h3><p style="margin-top:10px">'+esc(e.p)+'</p><div class="lv" aria-label="'+esc(t('ex.lv'))+'">'+all.map(a=>'<span class="'+(e.lv.includes(a)?'on':'')+'">'+a+'</span>').join('')+'</div></div><div><h3>'+esc(t('ex.f'))+'</h3><ul style="margin:10px 0 0;padding-left:18px">'+e.f.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p class="note">'+esc(t('ex.n'))+'</p></div></div>'}).join('')};
tabs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>showE(+b.dataset.i)));
showE(0);onLang.push(()=>showE(ei));

/* road */
const ic={
 a:'<circle cx="24" cy="24" r="20" fill="var(--y)"/><path d="M15 26l6 6 12-14" stroke="#1f3d2b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 b:'<rect x="6" y="10" width="36" height="28" rx="4" fill="var(--der)"/><path d="M24 12v26" stroke="#fff" stroke-width="3"/><path d="M11 18h9M11 24h9M28 18h9M28 24h9" stroke="#fff" stroke-width="2.5"/>',
 c:'<path d="M24 4l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="var(--die)"/>',
 d:'<rect x="8" y="14" width="32" height="26" rx="3" fill="var(--das)"/><path d="M18 14v-4h12v4" stroke="var(--das)" stroke-width="4" fill="none"/><path d="M8 24h32" stroke="#fff" stroke-width="2.5"/>',
 e:'<rect x="10" y="6" width="28" height="36" rx="4" fill="var(--ink)"/><circle cx="24" cy="20" r="6" fill="var(--y)"/><path d="M16 34h16" stroke="var(--y)" stroke-width="3"/>'
};
const R=[['a','Seviye tespiti','Kısa test ve görüşmeyle başlangıç noktanızı belirleriz.'],['b','Dil eğitimi','A1\'den başlar, hedefinizin istediği seviyeye, gerekirse C2\'ye kadar ilerlersiniz.'],['c','Sertifika','Goethe, telc veya TestDaF sınavına formatına göre hazırlanırsınız.'],['d','Okul ve başvuru','Program seçimi, belgeler ve başvuru takvimini birlikte planlarız.'],['e','Öğrenci vizesi','Vize dosyası ve randevu sürecinde adım adım rehberlik ederiz.']];
const RT={
de:[['Einstufung','Mit Kurztest und Gespräch bestimmen wir Ihren Startpunkt.'],['Sprachkurs','Sie beginnen mit A1 und lernen bis zum Niveau Ihres Ziels, bei Bedarf bis C2.'],['Zertifikat','Sie bereiten sich im Format von Goethe, telc oder TestDaF vor.'],['Hochschule und Bewerbung','Studiengangswahl, Unterlagen und Bewerbungsfristen planen wir gemeinsam.'],['Studentenvisum','Wir begleiten Sie Schritt für Schritt bei Visumsantrag und Termin.']],
en:[['Placement','A short test and a conversation set your starting point.'],['Language course','You start at A1 and progress to the level your goal needs, up to C2.'],['Certificate','You prepare for Goethe, telc or TestDaF in the exam\'s own format.'],['University and application','We plan programme choice, documents and the application timeline together.'],['Student visa','We guide you step by step through the visa file and appointment.']]};
const renderRoad=()=>{$('#road').innerHTML=R.map((r,i)=>{const x=lang==='tr'?[r[1],r[2]]:RT[lang][i];return '<div class="step"><svg viewBox="0 0 48 48" aria-hidden="true">'+ic[r[0]]+'</svg><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div>'}).join('')};
renderRoad();onLang.push(renderRoad);

/* form */
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,ok=$('#fok');
  if(!f.ad.value.trim()||!f.tel.value.trim()||!$('#f-kvkk').checked){ok.textContent=t('f.err');return}
  ok.textContent=t('f.ok',{n:f.ad.value.trim().split(' ')[0]});});
/* ===== üyelik =====
   Önizleme: hesaplar bu tarayıcıda (localStorage) tutulur. Canlı sitede aynı arayüz
   sunucudaki üyelik API'sine bağlanır; içerik sunucuda oturum + profil kontrolüyle verilir. */
const Store={
  users(){try{return JSON.parse(localStorage.getItem('va_users')||'[]')}catch{return[]}},
  save(u){localStorage.setItem('va_users',JSON.stringify(u))},
  sid(){return localStorage.getItem('va_session')},
  setSid(id){id?localStorage.setItem('va_session',id):localStorage.removeItem('va_session')}
};
/* ===== gerçek üyelik (Supabase) =====
   Site kendi adresinde açıldığında üyelik ve dosyalar Supabase'den gelir. Bir çerçeve içindeki tasarım önizlemesinde
   dış bağlantı kapalı olduğu için hesaplar yalnızca bu tarayıcıda tutulur.
   Dosyalar "calisma" adlı özel depodadır; kimin açabileceğine sunucudaki private.tam_uye() karar verir.
   Yayına yalnızca bu index.html yüklenir; dosyalar/ ve sayfalar/ klasörleri herkese açık sunucuya konmaz. */
const SB={url:'https://ttuzbxltlddxlwftxqva.supabase.co',key:'sb_publishable_hWJQ1_LnslsHCmWnCBhAcg_wVIVvYcK',phone:false};
const LIVE=window.self===window.top;
const Live={u:null,sb:null,ready:null};
if(LIVE)Live.ready=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';s.integrity='sha384-52qrr4g2otI6DO3GY9aVkrMvpcIQmZsUFXzMF3SqV/x7cWDxfdXmNBaNj1lio1MV';s.crossOrigin='anonymous';
  s.onload=()=>{Live.sb=window.supabase.createClient(SB.url,SB.key,{auth:{flowType:'pkce'}});res(Live.sb)};s.onerror=()=>rej(new Error('baglanti'));document.head.append(s)});
const liveLoad=async()=>{const sb=await Live.ready,{data:{session}}=await sb.auth.getSession();
  if(!session){Live.u=null;return}
  const id=session.user.id,[p,z]=await Promise.all([sb.from('uyeler').select('ad,tel,dogum,ulke,sehir').eq('id',id).single(),sb.from('izinler').select('tur,verildi,metin_surumu,zaman').eq('uye_id',id).order('id')]);
  if(p.error||z.error)throw p.error||z.error;
  const c={},K={aydinlatma:'ayd',acik_riza:'riza',eposta:'eposta',sms:'sms'};z.data.forEach(x=>c[K[x.tur]]={ok:x.verildi,at:x.zaman,v:x.metin_surumu});
  Live.u={id,email:session.user.email||'',phone:p.data.tel||'',consents:c,profile:{...p.data,mail:session.user.email||''}}};
const livePerm=async(tur,v)=>{const {error}=await Live.sb.from('izinler').insert({uye_id:Live.u.id,tur,verildi:v,metin_surumu:LEGAL_V});if(error)throw error;await liveLoad()};
const liveErr=e=>{const c=(e&&(e.code||e.error_code))||'';return({invalid_credentials:'E-posta ya da şifre eşleşmedi. Kontrol edip yeniden deneyin.',email_not_confirmed:'E-posta adresiniz henüz doğrulanmadı. Gelen kutunuzdaki bağlantıya dokunun.',weak_password:'Bu şifre kolay tahmin edilir. Daha uzun ya da farklı bir şifre seçin.',same_password:'Yeni şifreniz eskisinden farklı olmalı.',email_address_invalid:'Bu e-posta adresi kabul edilmedi. Yazımını kontrol edin.',email_address_not_authorized:'Doğrulama e-postası şu an gönderilemiyor. Lütfen bizi arayın.',over_email_send_rate_limit:'Çok sayıda e-posta istendi. Bir süre sonra yeniden deneyin.',over_request_rate_limit:'Çok fazla deneme yapıldı. Birkaç dakika sonra yeniden deneyin.','23505':'Bu telefon numarası başka bir hesapta kayıtlı.','23514':'Bilgilerden biri geçerli değil. Ad soyad, telefon ve doğum tarihini kontrol edin.'})[c]||'Bağlantı kurulamadı. Lütfen yeniden deneyin.'};
const liveHome=()=>location.origin+location.pathname;
const busy=async(btn,fn)=>{btn.disabled=true;try{return await fn()}finally{btn.disabled=false}};
const hashPw=async(pw,salt)=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const normMail=v=>v.trim().toLowerCase();
const okMail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const normTel=v=>{const s=v.trim();const d=s.replace(/\D/g,'');
  if(s.startsWith('+'))return (d.length>=8&&d.length<=15)?(d.startsWith('90')?(/^905\d{9}$/.test(d)?'+'+d:''):'+'+d):'';
  if(/^5\d{9}$/.test(d))return '+9'+'0'+d; if(/^05\d{9}$/.test(d))return '+9'+d; if(/^905\d{9}$/.test(d))return '+'+d; return ''};
const fmtTel=t=>t.startsWith('+90')&&t.length===13?'+90 '+t.slice(3,6)+' '+t.slice(6,9)+' '+t.slice(9,11)+' '+t.slice(11):t;
const IL='Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkari,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kilis,Kırıkkale,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Şanlıurfa,Siirt,Sinop,Sivas,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak'.split(',');
const CC='AD AE AF AL AM AO AR AT AU AZ BA BD BE BG BH BR BY CA CH CL CN CO CY CZ DE DK DZ EE EG ES FI FR GB GE GR HR HU ID IE IL IN IQ IR IS IT JO JP KG KR KW KZ LB LI LT LU LV LY MA MD ME MK MT MX MY NG NL NO NZ OM PK PL PS PT QA RO RS RU SA SE SG SI SK SY TJ TM TN UA US UZ XK ZA'.split(' ');
const DN=(()=>{try{return new Intl.DisplayNames(['tr'],{type:'region'})}catch{return null}})();
const cName=c=>c==='CY_N'?'Kuzey Kıbrıs Türk Cumhuriyeti':(DN?DN.of(c):c);
const FIELDS=[['ad','Ad soyad'],['tel','Telefon'],['mail','E-posta'],['dogum','Doğum tarihi'],['ulke','Ülke'],['sehir','Şehir']];
const me=()=>{if(LIVE)return Live.u;const id=Store.sid();return id?Store.users().find(u=>u.id===id)||null:null};
const ageOk=d=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return false;const t=new Date(d+'T00:00:00'),n=new Date();if(isNaN(t))return false;const y=(n-t)/31557600000;return y>=5&&y<=110};
const filled=u=>{const p=(u&&u.profile)||{};return FIELDS.filter(([k])=>{const v=p[k];if(!v)return false;if(k==='mail')return okMail(v);if(k==='tel')return !!normTel(v);if(k==='dogum')return ageOk(v);return String(v).trim().length>1}).length};
/* aydınlatma metnini okuma beyanı ve isteğe bağlı izinler tarih ve metin sürümüyle saklanır */
const stamp=v=>({ok:!!v,at:new Date().toISOString(),v:LEGAL_V});
const informed=u=>!!(u&&u.consents&&u.consents.ayd&&u.consents.ayd.ok);
const complete=u=>filled(u)===FIELDS.length&&informed(u);
const state=()=>{const u=me();return !u?'guest':complete(u)?'member':'incomplete'};

/* dialogs */
let after=null;
const openD=d=>{if(!d.open)d.showModal()};
document.querySelectorAll('dialog.dlg').forEach(d=>{
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
});
document.querySelectorAll('[data-eye]').forEach(b=>b.addEventListener('click',()=>{const i=document.getElementById(b.dataset.eye);const s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Gizle':'Göster'}));

/* giriş / kayıt */
const dAuth=$('#dAuth'),aForm=$('#authForm'),aId=$('#a-id'),aPw=$('#a-pw'),aErr=$('#authErr');
let aMode='login',aMeth='mail';
const setAuth=(mode,meth)=>{aMode=mode||aMode;aMeth=meth||aMeth;const reg=aMode==='reg';
  $('#dAuthT').textContent=reg?'Ücretsiz üye ol':'Giriş yap';$('#authGo').textContent=reg?'Hesap oluştur':'Giriş yap';
  dAuth.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===aMeth));
  const tel=aMeth==='tel';dAuth.querySelector('.seg').hidden=!reg||(LIVE&&!SB.phone);$('#authDone').hidden=true;aForm.hidden=false;$('#aForgot').hidden=reg||!LIVE;
  if(reg){$('#a-idL').textContent=tel?'Cep telefonu':'E-posta adresi';aId.type=tel?'tel':'email';aId.inputMode=tel?'tel':'email';aId.autocomplete=tel?'tel':'email';aId.placeholder=tel?'5xx xxx xx xx':'ornek@mail.com'}
  else{$('#a-idL').textContent='E-posta veya cep telefonu';aId.type='text';aId.inputMode='email';aId.autocomplete='username';aId.placeholder='ornek@mail.com ya da 5xx xxx xx xx';if(LIVE&&!SB.phone){$('#a-idL').textContent='E-posta adresi';aId.type='email';aId.placeholder='ornek@mail.com'}}
  aPw.autocomplete=reg?'new-password':'current-password';$('#a-pwH').hidden=!reg;{const p=$('#a-perm');p.hidden=!reg;p.style.display=reg?'grid':'none'}
  $('#authSwap').innerHTML=reg?'Zaten üye misiniz? <button type="button" data-sw="login">Giriş yapın</button>':'Hesabınız yok mu? <button type="button" data-sw="reg">Ücretsiz üye olun</button>';
  aErr.textContent='';aId.removeAttribute('aria-invalid');aPw.removeAttribute('aria-invalid');
};
dAuth.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{setAuth(null,b.dataset.m);aId.value='';aId.focus()}));
$('#authSwap').addEventListener('click',e=>{const b=e.target.closest('[data-sw]');if(b){setAuth(b.dataset.sw);aId.focus()}});
const openAuth=(mode,why)=>{setAuth(mode||'login');const w=$('#authWhy');w.hidden=!why;w.textContent=why||'';aForm.reset();openD(dAuth);aId.focus()};
const bad=(el,m,box)=>{el.setAttribute('aria-invalid','true');box.textContent=m;el.focus();return false};
const authMsg=(b,m)=>{aForm.hidden=true;$('#aForgot').hidden=true;dAuth.querySelector('.seg').hidden=true;const d=$('#authDone');d.hidden=false;d.firstElementChild.innerHTML='<b>'+esc(b)+'</b>'+esc(m)};
$('#aForgotB').addEventListener('click',()=>{const k=normMail(aId.value);if(!okMail(k))return bad(aId,'Önce e-posta adresinizi yazın, sonra yeniden dokunun.',aErr);
  busy($('#aForgotB'),async()=>{try{const sb=await Live.ready,{error}=await sb.auth.resetPasswordForEmail(k,{redirectTo:liveHome()});if(error)throw error;authMsg('E-postanızı kontrol edin','Bu adresle bir üyelik varsa şifre yenileme bağlantısı gönderdik.')}catch(x){aErr.textContent=liveErr(x)}})});
aForm.addEventListener('submit',async e=>{e.preventDefault();aErr.textContent='';aId.removeAttribute('aria-invalid');aPw.removeAttribute('aria-invalid');
  const raw=aId.value,tel=aMode==='reg'?aMeth==='tel':!raw.includes('@'),key=tel?normTel(raw):normMail(raw),pw=aPw.value;
  if(!key||(!tel&&!okMail(key)))return bad(aId,aMode!=='reg'&&!raw.trim()?'E-posta adresinizi ya da cep telefonunuzu yazın.':tel?'Geçerli bir cep telefonu yazın: 5xx xxx xx xx ya da +49… gibi.':'Geçerli bir e-posta adresi yazın.',aErr);
  if(LIVE){
    if(tel)return bad(aId,'E-posta adresinizle giriş yapın.',aErr);
    if(aMode==='reg'){
      if(pw.length<8)return bad(aPw,'Şifre en az 8 karakter olmalı.',aErr);
      if(!$('#a-kvkk').checked){aErr.textContent='Üye olmak için Aydınlatma Metni’ni okuyup kutuyu işaretleyin.';$('#a-kvkk').focus();return}
    }else if(!pw)return bad(aPw,'Şifrenizi yazın.',aErr);
    return busy($('#authGo'),async()=>{try{const sb=await Live.ready;
      if(aMode==='reg'){
        const {data,error}=await sb.auth.signUp({email:key,password:pw,options:{emailRedirectTo:liveHome(),data:{izinler:{surum:LEGAL_V,aydinlatma:true,acik_riza:$('#a-riza').checked,eposta:$('#a-ie').checked,sms:$('#a-is').checked}}}});
        if(error)throw error;
        if(!data.session){authMsg('E-postanızı doğrulayın',key+' adresine bir bağlantı gönderdik. Bağlantıya dokununca üyelik bilgilerinizi tamamlarsınız. Bu adresle zaten üyeyseniz giriş yapın.');return}
      }else{const {error}=await sb.auth.signInWithPassword({email:key,password:pw});if(error)throw error}
      await liveLoad();dAuth.close();render();
      if(!complete(me()))openProf(true);else if(after){const f=after;after=null;f()}
    }catch(x){aErr.textContent=liveErr(x)}});
  }
  const users=Store.users(),field=tel?'phone':'email';const found=users.find(u=>u[field]===key);
  if(aMode==='reg'){
    if(pw.length<8)return bad(aPw,'Şifre en az 8 karakter olmalı.',aErr);
    if(!$('#a-kvkk').checked){aErr.textContent='Üye olmak için Aydınlatma Metni’ni okuyup kutuyu işaretleyin.';$('#a-kvkk').focus();return}
    if(found)return bad(aId,'Bu '+(tel?'telefon numarası':'e-posta adresi')+' ile zaten bir hesap var. Giriş yapmayı deneyin.',aErr);
    const salt=crypto.getRandomValues(new Uint32Array(4)).join('-');
    const u={id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),email:tel?'':key,phone:tel?key:'',salt,hash:await hashPw(pw,salt),created:new Date().toISOString(),consents:{ayd:stamp(true),riza:stamp($('#a-riza').checked),eposta:stamp($('#a-ie').checked),sms:stamp($('#a-is').checked)},profile:{mail:tel?'':key,tel:tel?key:'',ulke:'TR'}};
    users.push(u);Store.save(users);Store.setSid(u.id);dAuth.close();render();openProf(true);
  }else{
    if(!found||found.hash!==await hashPw(pw,found.salt)){aErr.textContent='Bilgiler eşleşmedi. '+(tel?'Telefonunuzu':'E-postanızı')+' ve şifrenizi kontrol edin.';aPw.value='';aPw.focus();return}
    Store.setSid(found.id);dAuth.close();render();
    if(!complete(found))openProf(true);else if(after){const f=after;after=null;f()}
  }
});

/* şifre yenileme (e-postadaki bağlantıdan dönünce açılır) */
$('#pwForm').addEventListener('submit',e=>{e.preventDefault();const i=$('#n-pw'),er=$('#pwErr');er.textContent='';if(i.value.length<8)return bad(i,'Şifre en az 8 karakter olmalı.',er);
  busy(e.target.querySelector('[type=submit]'),async()=>{try{const {error}=await Live.sb.auth.updateUser({password:i.value});if(error)throw error;i.value='';await liveLoad();$('#dPw').close();render();ok('Yeni şifreniz kaydedildi.')}catch(x){er.textContent=liveErr(x)}})});

/* profil */
const dProf=$('#dProf'),pForm=$('#profForm'),pErr=$('#profErr'),pUlke=$('#p-ulke'),pSS=$('#p-sehirS'),pST=$('#p-sehirT');
const cs=CC.concat('CY_N').filter(c=>c!=='TR').map(c=>[c,cName(c)]).sort((a,b)=>a[1].localeCompare(b[1],'tr'));
pUlke.innerHTML='<option value="TR">'+esc(cName('TR'))+'</option>'+cs.map(([c,n])=>'<option value="'+c+'">'+esc(n)+'</option>').join('');
pSS.innerHTML='<option value="">Şehir seçin</option>'+IL.map(i=>'<option>'+esc(i)+'</option>').join('');
const syncCity=()=>{const tr=pUlke.value==='TR';$('#p-sehirSL').hidden=!tr;$('#p-sehirTL').hidden=tr;pSS.required=tr;pST.required=!tr};
pUlke.addEventListener('change',syncCity);
const dg=$('#p-dogum'),nd=new Date();dg.max=new Date(nd.getFullYear()-5,nd.getMonth(),nd.getDate()).toISOString().slice(0,10);dg.min='1916-01-01';
const openProf=gate=>{const u=me();if(!u)return openAuth('login');const p=u.profile||{};
  $('#profWhy').hidden=!gate&&complete(u);$('#p-aydL').hidden=informed(u);$('#p-ayd').checked=false;
  $('#p-ad').value=p.ad||'';$('#p-tel').value=p.tel?fmtTel(p.tel):'';$('#p-mail').value=p.mail||'';$('#p-mail').readOnly=LIVE;dg.value=p.dogum||'';
  pUlke.value=p.ulke||'TR';syncCity();if(pUlke.value==='TR'){pSS.value=IL.includes(p.sehir)?p.sehir:'';pST.value=''}else{pST.value=p.sehir||'';pSS.value=''}
  pErr.textContent='';pForm.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
  openD(dProf);(pForm.querySelector('input:placeholder-shown:not([type=date]),input:invalid,select:invalid')||$('#p-ad')).focus();
};
pForm.addEventListener('submit',e=>{e.preventDefault();pErr.textContent='';pForm.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
  const u=me();if(!u){dProf.close();return openAuth('login')}
  const ad=$('#p-ad').value.trim().replace(/\s+/g,' '),tel=normTel($('#p-tel').value),mail=normMail($('#p-mail').value),dogum=dg.value,ulke=pUlke.value,sehir=(ulke==='TR'?pSS.value:pST.value).trim();
  if(ad.length<3||!ad.includes(' '))return bad($('#p-ad'),'Adınızı ve soyadınızı birlikte yazın.',pErr);
  if(!tel)return bad($('#p-tel'),'Geçerli bir cep telefonu yazın: 5xx xxx xx xx ya da +49… gibi.',pErr);
  if(!okMail(mail))return bad($('#p-mail'),'Geçerli bir e-posta adresi yazın.',pErr);
  if(!ageOk(dogum))return bad(dg,'Geçerli bir doğum tarihi seçin.',pErr);
  if(!ulke)return bad(pUlke,'Yaşadığınız ülkeyi seçin.',pErr);
  if(sehir.length<2)return bad(ulke==='TR'?pSS:pST,'Yaşadığınız şehri '+(ulke==='TR'?'seçin.':'yazın.'),pErr);
  if(!informed(u)&&!$('#p-ayd').checked)return bad($('#p-ayd'),'Devam etmek için Aydınlatma Metni’ni okuyup kutuyu işaretleyin.',pErr);
  if(LIVE)return busy(pForm.querySelector('[type=submit]'),async()=>{try{
    const {error}=await Live.sb.from('uyeler').update({ad,tel,dogum,ulke,sehir}).eq('id',u.id);if(error)throw error;
    if(!informed(u))await livePerm('aydinlatma',true);else await liveLoad();
    dProf.close();render();if(after){const f=after;after=null;f()}else ok('Bilgileriniz kaydedildi. Çalışma odası açık.')}catch(x){pErr.textContent=liveErr(x)}});
  const users=Store.users();
  if(users.some(x=>x.id!==u.id&&x.phone===tel))return bad($('#p-tel'),'Bu telefon numarası başka bir hesapta kayıtlı.',pErr);
  if(users.some(x=>x.id!==u.id&&x.email===mail))return bad($('#p-mail'),'Bu e-posta adresi başka bir hesapta kayıtlı.',pErr);
  const i=users.findIndex(x=>x.id===u.id);users[i]={...users[i],phone:tel,email:mail,consents:{...(users[i].consents||{}),ayd:informed(u)?u.consents.ayd:stamp(true)},profile:{ad,tel,mail,dogum,ulke,sehir}};Store.save(users);
  dProf.close();render();if(after){const f=after;after=null;f()}else ok('Bilgileriniz kaydedildi. Çalışma odası açık.');
});

/* hesabım */
const dAcc=$('#dAcc');
const openAcc=()=>{const u=me();if(!u)return openAuth('login');const p=u.profile||{},n=filled(u);
  const v=k=>{const x=p[k];if(!x)return '';if(k==='tel')return fmtTel(x);if(k==='ulke')return cName(x);if(k==='dogum'){const [y,m,d]=x.split('-');return d+'.'+m+'.'+y}return x};
  $('#accBody').innerHTML=(complete(u)?'':'<div class="banner"><span><b>'+(n<FIELDS.length?'Bilgileriniz eksik ('+n+'/'+FIELDS.length+')':'Aydınlatma Metni’ni okuma beyanınız eksik')+'</b>Eksikleri tamamlayınca dosyalar ve deneme sınavları açılır.</span></div>')+
   '<div class="meter" aria-hidden="true"><i style="width:'+(n/FIELDS.length*100)+'%"></i></div>'+
   '<dl class="kv">'+FIELDS.map(([k,l])=>{const x=v(k);return '<dt>'+l+'</dt><dd class="'+(x?'':'miss')+'">'+(x?esc(x):'Eksik')+'</dd>'}).join('')+'</dl>'+
   '<fieldset class="perm"><legend>İzinlerim</legend>'+[['riza','Bana uygun reklam gösterilmesi (açık rıza)'],['eposta','E-posta ile duyuru'],['sms','SMS ve arama ile duyuru']].map(([k,l])=>'<label class="chk"><input type="checkbox" data-perm="'+k+'"'+(((u.consents||{})[k]||{}).ok?' checked':'')+'><span>'+l+'</span></label>').join('')+'<p class="hint">İşareti kaldırdığınızda izniniz hemen geri alınır.</p></fieldset>'+
   '<button class="btn go" id="accEdit">'+(complete(u)?'Bilgilerimi düzenle':'Bilgilerimi tamamla')+'</button><button class="btn ghost" id="accOut">Çıkış yap</button>';
  $('#accBody').querySelectorAll('[data-perm]').forEach(c=>c.addEventListener('change',async()=>{if(LIVE){try{await livePerm({riza:'acik_riza',eposta:'eposta',sms:'sms'}[c.dataset.perm],c.checked);ok(c.checked?'İzniniz kaydedildi.':'İzniniz geri alındı.')}catch(x){c.checked=!c.checked;ok(liveErr(x))}return}
    const U=Store.users(),i=U.findIndex(x=>x.id===u.id);if(i<0)return;U[i].consents={...(U[i].consents||{}),[c.dataset.perm]:stamp(c.checked)};Store.save(U);ok(c.checked?'İzniniz kaydedildi.':'İzniniz geri alındı.')}));
  $('#accEdit').addEventListener('click',()=>{dAcc.close();openProf(!complete(u))});
  $('#accOut').addEventListener('click',async()=>{if(LIVE){try{await Live.sb.auth.signOut({scope:'local'})}catch{}Live.u=null}else Store.setSid(null);dAcc.close();render();ok('Çıkış yaptınız.')});
  openD(dAcc);$('#accEdit').focus();
};

/* header düğmesi */
const nav=$('.nav'),acct=document.getElementById('acct')||document.createElement('button');acct.className='acct';acct.id='acct';
nav.insertBefore(acct,$('#menu'));
acct.addEventListener('click',()=>{const s=state();if(s==='guest')openAuth('login');else openAcc()});

/* durum mesajı */
const toast=document.createElement('p');toast.setAttribute('role','status');toast.popover='manual';toast.style.cssText='position:fixed;inset:auto auto 20px 50%;width:max-content;border:0;transform:translateX(-50%);z-index:40;margin:0;padding:12px 18px;border-radius:999px;background:var(--board);color:#fff;font-weight:600;box-shadow:0 10px 30px #0004;max-width:calc(100vw - 32px);opacity:0;transition:opacity .25s;pointer-events:none';document.body.append(toast);
let tT;const ok=m=>{toast.textContent=m;try{if(toast.matches(':popover-open'))toast.hidePopover();toast.showPopover()}catch{}toast.style.opacity=1;clearTimeout(tT);tT=setTimeout(()=>toast.style.opacity=0,3200)};

/* çalışma odası içerikleri */
const lockI='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>';
const openI='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="var(--das)"/><path d="M8 11V8a4 4 0 0 1 7.5-2" stroke="var(--das)" stroke-width="2.4" fill="none"/></svg>';
const MATS=[
 {id:'artikel',tag:'Çalışma kâğıdı · A1',t:'Artikel alıştırması',d:'12 kelime: der, die, das. Her cevapta kuralı da görürsünüz.',tease:'das Fenster · die Schule · der Stuhl'},
 {id:'perfekt',tag:'Çalışma kâğıdı · A2',t:'Perfekt: haben mi sein mi?',d:'Yardımcı fiili seçin, geçmiş zaman cümlesini tamamlayın.',tease:'Wir ___ nach Berlin gefahren.'},
 {id:'lesen',tag:'Deneme sınavı · A2',t:'Lesen: kısa mektup',d:'10 dakikalık süreli okuma bölümü. Richtig mi falsch mı?',tease:'Liebe Anna, seit zwei Wochen …',ex:true}
];
const MT={
de:{artikel:['Arbeitsblatt · A1','Artikel-Übung','12 Wörter: der, die, das. Zu jeder Antwort sehen Sie auch die Regel.'],perfekt:['Arbeitsblatt · A2','Perfekt: haben oder sein?','Wählen Sie das Hilfsverb und vervollständigen Sie den Satz in der Vergangenheit.'],lesen:['Probeprüfung · A2','Lesen: kurzer Brief','Zehnminütiger Leseteil mit Zeitlimit. Richtig oder falsch?']},
en:{artikel:['Worksheet · A1','Article practice','12 words: der, die, das. Each answer shows the rule too.'],perfekt:['Worksheet · A2','Perfekt: haben or sein?','Choose the auxiliary verb and complete the past-tense sentence.'],lesen:['Mock exam · A2','Lesen: a short letter','A timed 10-minute reading section. Richtig or falsch?']}};
const mL=m=>lang==='tr'?m:{...m,tag:MT[lang][m.id][0],t:MT[lang][m.id][1],d:MT[lang][m.id][2]};
const mats=$('#mats'),roomState=$('#roomState');
const renderRoom=()=>{const s=state(),u=me();
  roomState.innerHTML=s==='member'?'<p><b>'+esc(t('rm.hi'))+(u.profile.ad?', '+esc(u.profile.ad.split(' ')[0]):'')+'.</b> '+esc(t('rm.open'))+'</p>':
   s==='incomplete'?'<p>'+t('rm.inc',{n:filled(u)+'/'+FIELDS.length})+'</p><button class="btn" data-go="prof">'+esc(t('rm.fill'))+'</button>':
   '<p>'+t('rm.guest')+'</p><div class="ctas"><button class="btn" data-go="reg">'+esc(t('rm.reg'))+'</button><button class="btn" data-go="login" style="background:none;color:var(--ink);border-color:var(--ink)">'+esc(t('rm.login'))+'</button></div>';
  const L=s!=='member';
  mats.innerHTML=MATS.map(mL).map(m=>'<button class="mat'+(L?' is-locked':'')+'" data-mat="'+m.id+'" aria-label="'+esc(m.t)+(L?t('rm.lock'):'')+'"><span class="lock">'+(L?lockI:openI)+'</span><span class="tag'+(m.ex?' ex':'')+'">'+esc(m.tag)+'</span><h3>'+esc(m.t)+'</h3><p>'+esc(m.d)+'</p><p class="tease" aria-hidden="true" lang="de">'+esc(m.tease)+'</p><span class="act">'+esc(L?(s==='guest'?t('rm.aG'):t('rm.aI')):(m.ex?t('rm.aE'):t('rm.aW')))+' →</span></button>').join('');
};
roomState.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const g=b.dataset.go;g==='prof'?openProf(true):openAuth(g)});
mats.addEventListener('click',e=>{const b=e.target.closest('[data-mat]');if(!b)return;const id=b.dataset.mat,s=state();
  if(s==='guest'){after=()=>openMat(id);return openAuth('login','Çalışma odasındaki dosyalar ve deneme sınavları üyelere özel. Giriş yapın ya da ücretsiz üye olun.')}
  if(s==='incomplete'){after=()=>openMat(id);return openProf(true)}
  openMat(id)});

/* içerik (yalnızca tam üyeyken oluşturulur) */
const dMat=$('#dMat'),matBody=$('#matBody');let examT=null;
dMat.addEventListener('close',()=>{clearInterval(examT);matBody.innerHTML=''});
const choice=(rows,opts,expl)=>'<div class="ws">'+rows.map((r,i)=>'<div class="row" data-r="'+i+'"><span><b>'+esc(r.q)+'</b>'+(r.tr?'<br><span class="hint">'+esc(r.tr)+'</span>':'')+'</span><span class="ch">'+(r.o||opts).map(o=>'<button type="button" data-o="'+esc(o)+'">'+esc(o)+'</button>').join('')+'</span></div>').join('')+'</div><p class="hint" id="wsMsg" aria-live="polite"></p>';
const wire=(rows,fin)=>{let right=0,done=0;matBody.querySelectorAll('.row').forEach(row=>row.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b||row.classList.contains('done'))return;
  const r=rows[+row.dataset.r];row.classList.add('done');row.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(x.dataset.o===r.a)x.classList.add('ok')});
  if(b.dataset.o===r.a)right++;else b.classList.add('no');done++;
  $('#wsMsg').textContent=(r.why?r.why+' · ':'')+right+' / '+done+' doğru';
  if(done===rows.length&&fin)fin(right)}))};
const openMat=id=>{if(state()!=='member')return;const m=MATS.find(x=>x.id===id);$('#dMatT').textContent=m.t;clearInterval(examT);
  if(id==='artikel'){const rows=[['das','Fenster','pencere'],['die','Schule','okul'],['der','Stuhl','sandalye'],['die','Zeitung','gazete','-ung eki her zaman die'],['das','Kind','çocuk'],['der','Löffel','kaşık'],['die','Universität','üniversite','-tät eki her zaman die'],['das','Auto','araba'],['der','Hund','köpek'],['die','Freiheit','özgürlük','-heit eki her zaman die'],['das','Brötchen','küçük ekmek','-chen eki her zaman das'],['der','Monat','ay','Aylar ve mevsimler der']].map(([a,q,tr,why])=>({q,tr,a,why}));
    matBody.innerHTML='<p class="lead">Her kelimenin artikelini seçin.</p>'+choice(rows,['der','die','das']);wire(rows,n=>ok('Bitti: '+n+' / 12 doğru'))}
  if(id==='perfekt'){const rows=[['Ich ___ gestern lange geschlafen.',['habe','bin'],'habe'],['Wir ___ nach Berlin gefahren.',['haben','sind'],'sind','Hareket fiilleri sein alır'],['Sie ___ einen Brief geschrieben.',['hat','ist'],'hat'],['Du ___ früh aufgestanden.',['hast','bist'],'bist','Durum değişimi sein alır'],['Ihr ___ Pizza gegessen.',['habt','seid'],'habt'],['Er ___ zu Hause geblieben.',['hat','ist'],'ist','bleiben istisnadır, sein alır']].map(([q,o,a,why])=>({q,o,a,why}));
    matBody.innerHTML='<p class="lead">Boşluğa doğru yardımcı fiili seçin.</p>'+choice(rows);wire(rows,n=>ok('Bitti: '+n+' / 6 doğru'))}
  if(id==='lesen'){const rows=[['Mehmet wohnt seit zwei Monaten in Leipzig.','falsch'],['Die Wohnung liegt im Zentrum.','richtig'],['Mehmet fährt mit dem Bus zur Sprachschule.','falsch'],['Der Kurs dauert dreieinhalb Stunden.','richtig'],['Mehmet arbeitet jeden Nachmittag.','falsch'],['Mehmet fragt Anna, ob sie mit nach Dresden kommt.','richtig']].map(([q,a])=>({q,a}));
    matBody.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><p class="lead">Metni okuyun, ifadeler doğru mu yanlış mı?</p><span class="timer" id="tmr" aria-label="Kalan süre">10:00</span></div>'+
     '<div class="read" lang="de">Liebe Anna,<br>seit zwei Wochen wohne ich jetzt in Leipzig. Meine Wohnung ist klein, aber sie liegt sehr zentral. Zur Sprachschule gehe ich zu Fuß, das dauert nur zehn Minuten. Der Kurs beginnt jeden Tag um neun Uhr und endet um halb eins. Nachmittags arbeite ich drei Tage pro Woche in einem Café. Am Wochenende möchte ich mit meiner Kursgruppe nach Dresden fahren. Kommst du mit?<br>Viele Grüße<br>Mehmet</div>'+choice(rows,['richtig','falsch'])+'<div id="exRes"></div>';
    const end=n=>{clearInterval(examT);matBody.querySelectorAll('.row:not(.done) [data-o]').forEach(x=>x.disabled=true);$('#exRes').innerHTML='<div class="banner"><span><span class="score">'+n+' / 6</span><b>'+(n>=5?'Çok iyi, A2 okuma bölümüne hazırsınız.':n>=3?'Fena değil. Ayrıntılara dikkat ederek bir daha deneyin.':'Metni yavaşça tekrar okuyun, saat ve sıklık ifadelerine bakın.')+'</b></span></div>'};
    let left=600;wire(rows,end);
    examT=setInterval(()=>{left--;const t=$('#tmr');if(t)t.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(left<=0)end([...matBody.querySelectorAll('.row.done')].filter(r=>!r.querySelector('.no')).length)},1000)}
  openD(dMat);matBody.querySelector('button')?.focus();
};

/* çizim */
const render=()=>{const s=state(),u=me();
  const ini=u&&u.profile&&u.profile.ad?u.profile.ad.split(' ').map(w=>w[0]).slice(0,2).join('').toLocaleUpperCase('tr'):'';
  acct.innerHTML=s==='guest'?'<span class="av"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5" r="3" fill="currentColor"/><path d="M2 15a6 6 0 0 1 12 0z" fill="currentColor"/></svg></span><span class="tx">'+esc(t('ac.in'))+'</span>':
   '<span class="av">'+(ini?esc(ini):'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5" r="3" fill="currentColor"/><path d="M2 15a6 6 0 0 1 12 0z" fill="currentColor"/></svg>')+'</span><span class="tx">'+esc(t('ac.me'))+'</span>'+(s==='incomplete'?'<span class="dot" aria-hidden="true"></span>':'');
  acct.setAttribute('aria-label',s==='guest'?t('ac.aG'):s==='incomplete'?t('ac.aI'):t('ac.me'));
  renderRoom();
  if(s!=='member')[dMat,$('#dFile'),$('#dShare')].forEach(d=>d.open&&d.close());
};
addEventListener('storage',e=>{if(e.key&&e.key.startsWith('va_'))render()});
render();
onLang.push(render);

/* ===== yasal metinler =====
   TASLAK: yayından önce kurum bilgileri tamamlanmalı ve bir hukukçuya onaylatılmalı.
   Aydınlatma metni yalnızca "okudum" beyanı alır; açık rıza ve ticari ileti onayı ayrı metin ve ayrı kutudur
   (KVK Kurulu 18.02.2026 tarihli, 2026/347 sayılı ilke kararı). */
const LEGAL_V='2026-12-22-taslak-6';
const KURUM={unvan:'Ezgi Beril Toker',adres:'Bahriye Üçok Mah. 1762 Sk. No: 9 İç Kapı No: 1, Karşıyaka / İzmir',eposta:'venusakademieonline@gmail.com',tel:'+90 542 419 84 91',barindirma:'Supabase (üyelik veri tabanı ve çalışma dosyaları, sunucu: Frankfurt, Almanya)',hosting:'Veridyen (site ve e-posta gönderimi, İstanbul)'};
const todo=(v,l)=>v?esc(v):'<span class="todo">['+esc(l)+']</span>';
const LEGAL={
ayd:['Aydınlatma Metni',()=>'<p class="hint">Üyelik, ön kayıt formu ve çalışma dosyaları için. Sürüm: '+LEGAL_V+'</p>'+
 '<h4>Veri sorumlusu</h4><p>'+todo(KURUM.unvan,'ticari unvan eklenecek')+' (Venus Akademie), '+esc(KURUM.adres)+'. Kişisel verileriniz 6698 sayılı Kişisel Verilerin Korunması Kanunu’na (KVKK) göre işlenir.</p>'+
 '<h4>İşlenen veriler</h4><ul><li><b>Kimlik:</b> ad soyad, doğum tarihi</li><li><b>İletişim:</b> telefon, e-posta, yaşadığınız ülke ve şehir</li><li><b>Hesap ve güvenlik:</b> şifrenizin geri döndürülemeyen özeti, oturum ve giriş kayıtları</li><li><b>Talep:</b> ön kayıt formunda ilgilendiğiniz eğitim ve notunuz</li></ul>'+
 '<h4>Amaç ve hukuki sebep</h4><ul><li>Üyeliğinizi açmak, girişinizi doğrulamak, çalışma dosyalarını ve deneme sınavlarını sunmak: sözleşmenin kurulması ve ifası (KVKK m. 5/2-c)</li><li>Ön kayıt talebinize dönmek: sözleşmenin kurulması (m. 5/2-c)</li><li>Hesap ve site güvenliğini sağlamak: meşru menfaat (m. 5/2-f)</li><li>Yetkili kurumların taleplerini karşılamak: hukuki yükümlülük (m. 5/2-ç)</li></ul>'+
 '<p>Kişiselleştirilmiş reklam bu metnin kapsamında değildir. Ayrı Açık Rıza Metni ile sorulur ve üyelik için şart değildir.</p>'+
 '<h4>Toplama yöntemi</h4><p>Verileriniz, sitedeki üyelik ve ön kayıt formlarıyla ve giriş yaptığınızda oluşan sistem kayıtlarıyla elektronik ortamda toplanır.</p>'+
 '<h4>Aktarım</h4><p>Verileriniz, sitenin barındırılması ve bildirimlerin gönderilmesi için hizmet aldığımız firmalarla ('+esc(KURUM.hosting)+', '+esc(KURUM.barindirma)+') ve kanunen yetkili kurumlarla, gerektiği kadar paylaşılır. Üyelik bilgileriniz Supabase’in Almanya’daki sunucusunda tutulur. Üyelik kayıtlarının şifreli yedeği Türkiye’deki hosting hesabımızda haftalık alınır, yalnızca son üç kopya saklanır. <span class="todo">[yurt dışı aktarımın KVKK m. 9 dayanağı, hukukçu ekleyecek]</span> Google ve Meta’ya aktarım yalnızca ayrıca izin verdiğinizde yapılır.</p>'+
 '<h4>Saklama süresi</h4><p>Üyelik bilgileriniz üyeliğiniz sürdüğü sürece saklanır. Üyelik sona erince, kanunların zorunlu tuttuğu kayıtlar dışında silinir, yok edilir ya da anonim hale getirilir.</p>'+
 '<h4>Haklarınız (KVKK m. 11)</h4><p>Verinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, amacını ve aktarıldığı kişileri öğrenebilir, düzeltilmesini, silinmesini veya yok edilmesini ve bunun aktarılan kişilere bildirilmesini isteyebilir, otomatik analizle aleyhinize çıkan sonuca itiraz edebilir, zarara uğradıysanız giderilmesini talep edebilirsiniz.</p>'+
 '<p>Başvuru: '+esc(KURUM.eposta)+' ya da yukarıdaki adres. Başvurunuz en geç 30 gün içinde sonuçlandırılır.</p>'],
riza:['Açık Rıza Metni',()=>'<p class="hint">İsteğe bağlıdır. Sürüm: '+LEGAL_V+'</p>'+
 '<p>Onay verirseniz Venus Akademie; e-posta adresinizi, telefon numaranızı, yaşadığınız şehri ve sitede ilgilendiğiniz eğitim ve seviye bilgisini, size uygun eğitim reklamları göstermek ve reklamların sonucunu ölçmek için işler ve bu amaçla Google ve Meta reklam hizmetleriyle paylaşır. Bu hizmetlerin sunucuları yurt dışında olabilir.</p>'+
 '<h4>Rızanız size kalmış</h4><p>Bu izni vermeseniz de üye olabilir, bütün çalışma dosyalarını kullanabilirsiniz. İzninizi istediğiniz zaman “Hesabım” ekranından geri alabilirsiniz. Geri alma, o ana kadar yapılan işlemleri etkilemez.</p>'],
ileti:['Ticari İleti Onayı',()=>'<p class="hint">İsteğe bağlıdır. Sürüm: '+LEGAL_V+'</p>'+
 '<p>Onay verdiğiniz kanaldan (e-posta, SMS ya da arama) Venus Akademie’nin kurs, kampanya, etkinlik ve yeni çalışma dosyası duyurularını almayı kabul edersiniz. Onay, 6563 sayılı Kanun kapsamında alınır ve kanal kanal ayrı verilir.</p>'+
 '<p>Dilediğiniz zaman “Hesabım” ekranından, iletideki ret bağlantısından ya da İleti Yönetim Sistemi (İYS) üzerinden vazgeçebilirsiniz.</p>'],
cerez:['Çerez Aydınlatma Metni',()=>{const row=r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>',tb=R=>'<div class="lg-x"><table><thead><tr><th>Ad</th><th>Amaç</th><th>Süre</th><th>Taraf</th></tr></thead><tbody>'+R.map(row).join('')+'</tbody></table></div>';
 return '<p class="hint">Sürüm: '+LEGAL_V+'</p><p>Veri sorumlusu '+todo(KURUM.unvan,'ticari unvan eklenecek')+' (Venus Akademie), '+esc(KURUM.adres)+'. Zorunlu kayıtlar siteyi çalıştırmak için kullanılır. Analiz ve reklam çerezleri yalnızca siz izin verirseniz çalışır; reddetmeniz siteyi kullanmanızı etkilemez.</p>'+
 '<h4>Zorunlu (izin gerekmez, KVKK m. 5/2-c ve f)</h4>'+tb([['sb-…-auth-token','Üye girişi','Çıkış yapana kadar','Venus Akademie'],['va_cookie','Çerez tercihiniz','12 ay','Venus Akademie'],['va_lang, va_uc','Dil ve hesaplama bilgileriniz','Siz silene kadar','Venus Akademie']])+
 '<h4>Analiz (açık rıza, m. 5/1)</h4>'+tb([['_ga, _ga_*','Google Analytics: ziyaret sayısı ve sayfa kullanımı','2 yıl','Google']])+
 '<h4>Reklam (açık rıza, m. 5/1)</h4>'+tb([['_gcl_au','Google Ads: reklamdan gelen kayıtları ölçme','90 gün','Google'],['IDE','Google: ilgi alanına göre reklam','13 ay','Google (doubleclick.net)'],['_fbp','Meta Pixel: Instagram ve Facebook reklamlarını ölçme ve hedefleme','90 gün','Meta']])+
 '<p style="margin-top:12px">Bu çerezlerle toplanan veriler Google ve Meta’ya, yurt dışındaki sunucularına aktarılabilir. Tercihinizi sayfanın altındaki “Çerez tercihleri” bağlantısından değiştirebilirsiniz. Haklarınız ve başvuru yolu Aydınlatma Metni’nde yer alır.</p>'}]};
const dLegal=$('#dLegal');
const openLegal=k=>{const L=LEGAL[k];$('#dLegalT').textContent=L[0];
  $('#legalBody').innerHTML='<p class="demo">Taslak metin. Yayından önce kurum bilgileri tamamlanıp hukukçu onayı alınmalı.</p><div>'+L[1]()+'</div>';
  openD(dLegal);dLegal.scrollTop=0};
document.addEventListener('click',e=>{const b=e.target.closest('[data-legal]');if(b){e.preventDefault();openLegal(b.dataset.legal)}});

/* ===== çerez izni =====
   İzin gelmeden hiçbir ölçüm/reklam kodu yüklenmez. Canlıda TRACK kimliklerini doldurun.
   Google Consent Mode v2 sinyalleri de aynı seçime bağlıdır. */
const TRACK={ga4:'',ads:'',meta:''};
const dCk=$('#dCk'),ck=$('#ck'),YEAR=365*864e5;
const ckGet=()=>{try{const c=JSON.parse(localStorage.getItem('va_cookie'));return c&&c.v===LEGAL_V&&Date.now()-Date.parse(c.at)<YEAR?c:null}catch{return null}};
window.dataLayer=window.dataLayer||[];
const gtag=function(){window.dataLayer.push(arguments)};window.gtag=window.gtag||gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
const loaded={};
const addJs=(k,src)=>{if(loaded[k])return false;loaded[k]=1;const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s);return true};
const dropCk=re=>document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>re.test(n)).forEach(n=>{const h=location.hostname.split('.');
  ['',...h.map((_,i)=>'.'+h.slice(i).join('.'))].forEach(d=>document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+(d?';domain='+d:''))});
const ckApply=c=>{const an=!!(c&&c.an),ad=!!(c&&c.ad),g=x=>x?'granted':'denied';
  gtag('consent','update',{analytics_storage:g(an),ad_storage:g(ad),ad_user_data:g(ad),ad_personalization:g(ad)});
  const ids=[an&&TRACK.ga4,ad&&TRACK.ads].filter(Boolean);
  if(ids.length&&addJs('g','https://www.googletagmanager.com/gtag/js?id='+ids[0]))gtag('js',new Date());
  ids.forEach(i=>{if(!loaded[i]){loaded[i]=1;gtag('config',i)}});
  if(TRACK.meta&&ad){if(!window.fbq){const n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
      addJs('fb','https://connect.facebook.net/en_US/fbevents.js');window.fbq('init',TRACK.meta);window.fbq('track','PageView')}else window.fbq('consent','grant')}
  if(!ad){if(window.fbq)window.fbq('consent','revoke');dropCk(/^(_gcl|_fbp|_fbc)/)}
  if(!an)dropCk(/^_ga/)};
const ckSet=(an,ad)=>{const c={v:LEGAL_V,at:new Date().toISOString(),an,ad};try{localStorage.setItem('va_cookie',JSON.stringify(c))}catch{}ckApply(c);ck.hidden=true;if(dCk.open)dCk.close();ok(t('ck.saved'))};
const ckOpen=()=>{const c=ckGet();$('#ckAn').checked=!!(c&&c.an);$('#ckAd').checked=!!(c&&c.ad);openD(dCk)};
$('#ckNo').addEventListener('click',()=>ckSet(false,false));
$('#ckYes').addEventListener('click',()=>ckSet(true,true));
$('#ckPr').addEventListener('click',ckOpen);
$('#ckSave').addEventListener('click',()=>ckSet($('#ckAn').checked,$('#ckAd').checked));
$('#ckFoot').addEventListener('click',ckOpen);
{const c=ckGet();ckApply(c);ck.hidden=!!c}

/* ===== çalışma dosyaları =====
   PDF: dosyalar/<id>.pdf · görüntüleme: sayfalar/<id>-<n>.webp
   Canlıda bu iki yol herkese açık olmamalı: sunucu her istekte oturum + tamamlanmış profil kontrolü yapmalı. */
const FILES=[ // [id, grup, seviye, başlık, tr, en, sayfa, cevap anahtarı]
["a1-sich-vorstellen", "A1", "A1", "Sich vorstellen", "Kendini tanıtma: diyaloglar, hal hatır, meslekler", "Introducing yourself: dialogues, greetings, jobs", 2, 0],
["a1-verbkonjugation", "A1", "A1", "Verbkonjugation im Präsens", "Şimdiki zamanda düzenli ve düzensiz fiil çekimi", "Present tense: regular and irregular verbs", 2, 0],
["a1-sein-und-haben", "A1", "A1", "Sein und haben", "“Olmak” ve “sahip olmak” fiilleri, hata bulma", "The verbs “to be” and “to have”, error hunt", 3, 0],
["a1-w-fragen", "A1", "A1", "Die Fragesätze: W-Fragen", "Soru kelimeleri: wer, was, wo, wann", "Question words: wer, was, wo, wann", 1, 0],
["a1-satzbau", "A1", "A1", "Satzbau: Position 1 und 2", "Cümle kurma: fiil her zaman ikinci sırada", "Word order: the verb in second position", 2, 0],
["a1-zahlen", "A1", "A1", "Zahlen ausschreiben", "Sayıları yazıyla yazma, iki basamaktan dört basamağa", "Writing out numbers, two to four digits", 4, 0],
["a1-uhrzeiten", "A1", "A1", "Die Uhrzeiten", "Saatleri günlük dilde söyleme, analog saatlerle", "Telling the time with analogue clocks", 2, 0],
["a1-singularform", "A1", "A1", "Was ist die Singularform?", "Çoğul isimlerin tekili ve doğru artikeli", "Singular forms with the right article", 1, 0],
["a1-negation", "A1", "A1", "Negation: nicht oder kein?", "Olumsuz cümle: nicht mi, kein mi?", "Negation: nicht or kein?", 2, 0],
["a1-akkusativ", "A1", "A1", "Der Akkusativ", "Belirli, belirsiz ve olumsuz artikelle Akkusativ", "Accusative with all three article types", 4, 0],
["a1-dativ", "A1", "A1", "Der Dativ", "Belirli, belirsiz ve olumsuz artikelle Dativ", "Dative with all three article types", 2, 0],
["a1-personalpronomen", "A1", "A1", "Personalpronomen: Akkusativ & Dativ", "Şahıs zamirleri: mich, mir, ihn, ihm", "Personal pronouns: mich, mir, ihn, ihm", 2, 0],
["a1-possessivartikel-nominativ", "A1", "A1", "Possessivartikel im Nominativ", "İyelik: mein, dein, sein, ihr, unser, euer", "Possessives: mein, dein, sein, ihr, unser, euer", 5, 0],
["a1-possessivartikel-akkusativ-dativ", "A1", "A1", "Possessivartikel: Akkusativ & Dativ", "İyelik artikellerinin Akkusativ ve Dativ hali", "Possessives in the accusative and dative", 4, 0],
["a1-modalverben", "A1", "A1", "Modalverben", "können, mögen, wollen, müssen, dürfen, sollen", "können, mögen, wollen, müssen, dürfen, sollen", 7, 1],
["a1-imperativ", "A1", "A1", "Der Imperativ", "Emir ve rica: du, ihr ve Sie ile", "Commands and requests with du, ihr and Sie", 3, 0],
["a1-trennbare-verben", "A1", "A1", "Trennbare und untrennbare Verben", "Ayrılabilen ve ayrılamayan fiiller", "Separable and inseparable verbs", 2, 0],
["a1-wechselpraepositionen", "A1", "A1", "Wechselpräpositionen", "İki halli edatlar: wo mu, wohin mi?", "Two-way prepositions: wo or wohin?", 2, 0],
["a1-perfekt", "A1", "A1", "Das Perfekt", "Geçmiş zaman: haben mi, sein mi?", "Past tense: haben or sein?", 3, 0],
["a1-komparativ-superlativ", "A1", "A1", "Komparativ und Superlativ", "Karşılaştırma: daha, en, als mı wie mi?", "Comparing: more, most, als or wie?", 2, 0],
["a2-temporalpraepositionen", "A1–A2", "A1–A2", "Temporalpräpositionen", "Zaman edatları: am, im, seit, vor, bis", "Prepositions of time: am, im, seit, vor, bis", 2, 1],
["a2-praepositionen-akkusativ-dativ", "A1–A2", "A1–A2", "Präpositionen mit Akkusativ und Dativ", "Akkusativ ve Dativ alan edatlar", "Prepositions with accusative and dative", 3, 0],
["a2-reflexive-verben", "A1–A2", "A1–A2", "Reflexive Verben", "Dönüşlü fiiller ve dönüşlülük zamirleri", "Reflexive verbs and their pronouns", 4, 0],
["a2-adjektivdeklination", "A1–A2", "A1–A2", "Adjektivdeklination", "Sıfat çekimi: her artikel türüyle", "Adjective endings with every article type", 4, 1],
["a2-konjunktionen-nebensaetze", "A1–A2", "A1–A2", "Konjunktionen & Nebensätze", "Bağlaçlar ve yan cümleler: weil, dass, wenn, als, ob", "Conjunctions and clauses: weil, dass, wenn, als, ob", 4, 0],
["a2-verben-mit-praepositionen", "A1–A2", "A1–A2", "Verben mit Präpositionen", "Edatlı fiiller ve worauf, darauf: 140 soruluk çalışma", "Verbs with prepositions, worauf and darauf: 140 questions", 24, 1],
["b1-reflexive-verben", "B1–B2", "B1", "Reflexive Verben", "Dönüşlü fiillerle uzun cümle kurma", "Building longer sentences with reflexive verbs", 3, 0],
["b2-tekamolo", "B1–B2", "B1–B2", "Satzbau: TEKAMOLO", "Zaman, sebep, tarz ve yer bilgisinin sırası", "Order of time, cause, manner and place", 3, 0]
];
const PREVIEW_URL='https://claude.ai/artifact/82zb3a1KLvU3fUqZjXkPye';
const FI={
 see:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 dl:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10.5l5 5 5-5M4 20h16"/></svg>',
 sh:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v8h14v-8"/></svg>'};
const fl=$('#fl'),flF=$('#flF'),flQ=$('#flQ'),dFile=$('#dFile'),dShare=$('#dShare'),vw=$('#vw');
let flG='all',curF=null;
const fById=id=>FILES.find(f=>f[0]===id);
const fDesc=f=>lang==='tr'?f[4]:lang==='en'?f[5]:'';
const fName=f=>'Venus-Akademie-'+f[2].replace('–','-')+'-'+f[0].replace(/^[ab]\d-/,'')+'.pdf';
const fold=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ß/g,'ss');
const renderFiles=()=>{const G=['all','A1','A1–A2','B1–B2'];
  flF.innerHTML=G.map(g=>'<button type="button" data-g="'+g+'" aria-pressed="'+(g===flG)+'">'+esc(g==='all'?t('fl.all'):g)+' ('+FILES.filter(f=>g==='all'||f[1]===g).length+')</button>').join('');
  const q=fold((flQ.value||'').trim()),L=FILES.filter(f=>(flG==='all'||f[1]===flG)&&(!q||fold(f.slice(2,6).join(' ')).includes(q)));
  const b=(a,f,c)=>'<button type="button" class="ib'+(c||'')+'" data-a="'+a+'" data-f="'+f[0]+'" aria-label="'+esc(t('fl.'+a)+': '+f[3])+'" title="'+esc(t('fl.'+a))+'">'+FI[a]+'<span>'+esc(t('fl.'+(a==='dl'?'dlS':a)))+'</span></button>';
  fl.innerHTML=L.map(f=>'<li><span class="lv">'+esc(f[2])+'</span><div><h4 lang="de">'+esc(f[3])+'</h4>'+(fDesc(f)?'<p>'+esc(fDesc(f))+'</p>':'')+'<p class="mt">PDF · '+esc(t(f[6]===1?'fl.p1':'fl.pn',{n:f[6]}))+(f[7]?' · '+esc(t('fl.key')):'')+'</p></div><div class="ac">'+b('see',f,' pr')+b('dl',f)+b('sh',f)+'</div></li>').join('')||'<li class="fl-none" style="display:block">'+esc(t('fl.none'))+'</li>';
  $('#vwDl').innerHTML=FI.dl+esc(t('fl.dl'));$('#vwSh').innerHTML=FI.sh+esc(t('fl.sh'));
};
flF.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){flG=b.dataset.g;renderFiles();flF.querySelector('[aria-pressed=true]').focus()}});
flQ.addEventListener('input',renderFiles);
/* tek kapı: görüntüleme, indirme ve paylaşma aynı üyelik kontrolünden geçer */
const gate=fn=>{const s=state();if(s==='member')return fn();after=fn;if(s==='guest')openAuth('login','Çalışma dosyalarını görüntülemek, indirmek ve paylaşmak üyelere özel. Giriş yapın ya da ücretsiz üye olun.');else openProf(true)};
const setHash=h=>{try{history.replaceState(null,'',h)}catch{}};
const openFile=id=>{const f=fById(id);if(!f||state()!=='member')return;curF=f;$('#dFileT').textContent=f[3];
  const pages=S=>{vw.innerHTML=Array.from({length:f[6]},(_,i)=>'<img src="'+esc(S[i])+'" width="910" height="1287" loading="'+(i<2?'eager':'lazy')+'" alt="'+esc(f[3]+', '+t('fl.pg',{i:i+1,n:f[6]}))+'">').join('')};
  const P=Array.from({length:f[6]},(_,i)=>'sayfalar/'+f[0]+'-'+(i+1)+'.webp');
  if(!LIVE)pages(P);else{vw.innerHTML='<div class="spin"></div>';
    Live.sb.storage.from('calisma').createSignedUrls(P,3600).then(({data,error})=>{if(curF!==f)return;if(error||data.some(x=>!x.signedUrl))throw 0;pages(data.map(x=>x.signedUrl))}).catch(()=>{if(curF===f)vw.innerHTML='<p>'+esc(t('fl.vwNo'))+'</p>'})}
  $('#vwPg').textContent=t('fl.pg',{i:1,n:f[6]});openD(dFile);vw.scrollTop=0;vw.focus();setHash('#dosya-'+f[0])};
vw.addEventListener('scroll',()=>{if(!curF)return;const m=vw.scrollTop+vw.clientHeight/2,k=[...vw.children];let n=0;k.forEach((x,i)=>{if(x.offsetTop-vw.offsetTop<=m)n=i});if(vw.scrollTop+vw.clientHeight>=vw.scrollHeight-2)n=k.length-1;
  const s=t('fl.pg',{i:n+1,n:curF[6]});if($('#vwPg').textContent!==s)$('#vwPg').textContent=s},{passive:true});
dFile.addEventListener('close',()=>{vw.innerHTML='';curF=null;if(location.hash.startsWith('#dosya-'))setHash('#dosyalar')});
const inFrame=window.self!==window.top;
const saver=window.claude&&window.claude.use?window.claude.use('downloads').catch(()=>null):null;
const dlFile=async id=>{const f=fById(id);if(!f||state()!=='member')return;
  try{let data;const pth='dosyalar/'+f[0]+'.pdf';if(LIVE){const x=await Live.sb.storage.from('calisma').download(pth);if(x.error)throw x.error;data=x.data}else{const r=await fetch(pth);if(!r.ok)throw 0;data=await r.blob()}
    if(saver){const d=await Promise.race([saver,new Promise(r=>setTimeout(r,5000,null))]);if(!d)throw 0;
      try{await d.save({filename:fName(f),data})}catch(x){if(x&&x.code==='declined')return;throw x}}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=fName(f);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
    ok(t('fl.dlOk'))}
  catch{ok(t('fl.dlNo'))}};
const shareFile=id=>{const f=fById(id);if(!f||state()!=='member')return;
  const u=(inFrame?PREVIEW_URL:location.origin+location.pathname)+'#dosya-'+f[0],tx=t('fl.shTx',{f:f[3]+' ('+f[2]+')'});
  $('#shName').textContent=f[3]+' · '+f[2];$('#shUrl').value=u;
  $('#shWa').href='https://wa.me/?text='+encodeURIComponent(tx+' '+u);
  $('#shMl').href='mailto:?subject='+encodeURIComponent('Venus Akademie: '+f[3])+'&body='+encodeURIComponent(tx+'\n'+u);
  const nat=$('#shNat');nat.hidden=inFrame||!navigator.share;nat.onclick=()=>navigator.share({title:f[3],text:tx,url:u}).catch(()=>{});
  openD(dShare);$('#shCopy').focus()};
$('#shCopy').addEventListener('click',async()=>{const i=$('#shUrl');try{await navigator.clipboard.writeText(i.value);$('#shCopy').textContent=t('fl.copied');setTimeout(()=>$('#shCopy').textContent=t('fl.copy'),2000)}catch{i.focus();i.select()}});
const FA={see:openFile,dl:dlFile,sh:shareFile};
fl.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)gate(()=>FA[b.dataset.a](b.dataset.f))});
$('#vwDl').addEventListener('click',()=>curF&&dlFile(curF[0]));
$('#vwSh').addEventListener('click',()=>curF&&shareFile(curF[0]));
renderFiles();onLang.push(renderFiles);
/* paylaşılan bağlantı (#dosya-<id>) */
const fromHash=()=>{const m=/^#dosya-([a-z0-9-]+)$/.exec(location.hash),f=m&&fById(m[1]);if(f&&!(dFile.open&&curF===f)){$('#dosyalar').scrollIntoView();gate(()=>openFile(f[0]))}};

/* ===== SEO kısa açıklaması =====
   Üst barda görünür ve <meta name="description"> / og:description olarak yazılır.
   Önizlemede localStorage'da tutulur; canlı sitede yönetici paneli/CMS alanı olur. */
const SEO_DEF={
 tr:"İzmir Karşıyaka'da ve online Almanca kursu, A1'den C2'ye. Aile birleşimi için A1, şartlı kabul için A1–A2, Goethe ve telc hazırlığı. Ayrıca İngilizce.",
 de:"Deutschkurse von A1 bis C2 in Karşıyaka (İzmir) und online: A1 für den Familiennachzug, A1–A2 für die bedingte Zulassung, Goethe und telc. Auch Englisch.",
 en:"German courses from A1 to C2 in Karşıyaka, İzmir and online: A1 for family reunion, A1–A2 for conditional admission, Goethe and telc. English too."};
const seoGet=()=>{try{return {...SEO_DEF,...JSON.parse(localStorage.getItem('va_seo')||'{}')}}catch{return {...SEO_DEF}}};
const seoApply=()=>{if(VA)return;const d=seoGet()[lang]||SEO_DEF[lang],x=$('#seoTx');x.textContent=d;x.title=d;$('#metaDesc').content=d;$('#ogDesc').content=d};
const dSeo=$('#dSeo'),seoIn=$('#seoIn');let seoDraft={},seoL='tr';
const seoUpd=()=>{seoDraft[seoL]=seoIn.value;const v=seoIn.value.trim(),n=[...v].length,m=$('#seoMsg');
  $('#seoCnt').textContent=n+' / 160 karakter';
  if(n<70){m.textContent='Kısa: 120–160 karakter önerilir';m.className='warn'}
  else if(n<=160){m.textContent='Uygun uzunluk';m.className='good'}
  else{m.textContent='Google bu kısmı kesebilir';m.className='warn'}
  $('#serpH').textContent=TITLE[seoL];$('#serpD').textContent=v||'—'};
const seoTab=l=>{seoL=l;dSeo.querySelectorAll('[data-sl]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sl===l));seoIn.value=seoDraft[l]??'';seoIn.lang=l;seoUpd()};
seoIn.addEventListener('input',seoUpd);
dSeo.querySelectorAll('[data-sl]').forEach(b=>b.addEventListener('click',()=>seoTab(b.dataset.sl)));
$('#seoEd').addEventListener('click',()=>{seoDraft=seoGet();seoTab(lang);openD(dSeo);seoIn.focus()});
$('#seoReset').addEventListener('click',()=>{seoIn.value=SEO_DEF[seoL];seoUpd()});
$('#seoSave').addEventListener('click',()=>{const o={};LANGS.forEach(l=>{o[l]=(seoDraft[l]||'').trim()||SEO_DEF[l]});localStorage.setItem('va_seo',JSON.stringify(o));seoApply();dSeo.close();ok('SEO açıklaması kaydedildi.')});

/* ===== eğitim ödemesi =====
   Önizleme: tahsilat yapılmaz; kart verisi hiçbir yere gönderilmez, saklanmaz ve onaydan hemen sonra formdan silinir.
   Canlı sitede bu form bir sanal POS / ödeme kuruluşunun (ör. iyzico, PayTR, banka sanal POS'u) 3D Secure ödeme
   sayfasına bağlanır; kart verisi kurumun sunucusuna hiç gelmez. Tutar ve öğrenci eşleşmesi sunucuda doğrulanır. */
const dPay=$('#dPay'),payA=$('#payA'),payB=$('#payB'),payC=$('#payC'),cNum=$('#c-num'),cExp=$('#c-exp'),cCvc=$('#c-cvc');
let pay=null,payT=null;
const KURS={grup:'o.grup',bire:'o.bire',sinav:'o.sinav',mes:'o.mes'},TUR={full:'p.t1',inst:'p.t2',other:'p.t3'};
const money=n=>new Intl.NumberFormat(LOC[lang],{style:'currency',currency:'TRY'}).format(n);
const parseAmt=v=>{let s=String(v).replace(/\s|₺|TL|TRY/gi,'');if(!/^\d[\d.,]*$/.test(s))return NaN;
  const c=s.lastIndexOf(','),d=s.lastIndexOf('.');
  if(c>-1&&d>-1){const dec=c>d?',':'.';s=s.split(dec===','?'.':',').join('').replace(dec,'.')}
  else if(c>-1){s=(lang==='en'&&/^\d{1,3}(,\d{3})+$/.test(s))?s.replace(/,/g,''):s.replace(',','.')}
  else if(d>-1&&lang!=='en'&&/^\d{1,3}(\.\d{3})+$/.test(s)){s=s.replace(/\./g,'')}
  const n=Number(s);return isFinite(n)&&n>0?Math.round(n*100)/100:NaN};
const inv=(el,b)=>b?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid');
const paySteps=n=>{$('#st1').className=n===1?'on':'ok';$('#st2').className=n===2?'on':n>2?'ok':'';dPay.querySelector('.steps').hidden=n>2};
const payReset=()=>{clearTimeout(payT);pay=null;payA.reset();payB.reset();$('#cBrand').textContent='';payA.hidden=false;payB.hidden=true;payC.hidden=true;payC.innerHTML='';$('#payAErr').textContent='';$('#payBErr').textContent='';paySteps(1);dPay.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'))};
dPay.addEventListener('close',payReset);
$('#payBtn').addEventListener('click',()=>{payReset();const u=me();if(u&&u.profile){$('#y-ad').value=u.profile.ad||'';$('#y-tel').value=u.profile.tel?fmtTel(u.profile.tel):''}openD(dPay);$('#y-ad').focus()});
payA.addEventListener('submit',e=>{e.preventDefault();const ad=$('#y-ad'),tel=$('#y-tel'),amt=$('#y-amt');
  const a=parseAmt(amt.value),tn=normTel(tel.value);
  const bad=[[ad,ad.value.trim().length<3],[tel,!tn],[amt,!(a>0&&a<=1000000)]];bad.forEach(([el,b])=>inv(el,b));
  const f=bad.find(x=>x[1]);if(f){$('#payAErr').textContent=t('p.e1');f[0].focus();return}
  $('#payAErr').textContent='';
  pay={ad:ad.value.trim(),tel:tn,kurs:$('#y-kurs').value,tur:$('#y-tur').value,not:$('#y-not').value.trim(),amt:a};
  $('#sumWho').textContent=pay.ad;$('#sumAmt').textContent=money(pay.amt);
  $('#sumWhat').textContent=t(KURS[pay.kurs])+' · '+t(TUR[pay.tur])+(pay.not?' · '+pay.not:'');
  $('#payGo').textContent=t('p.pay',{a:money(pay.amt)});
  payA.hidden=true;payB.hidden=false;paySteps(2);$('#c-name').focus()});
$('#payBack').addEventListener('click',()=>{payB.hidden=true;payA.hidden=false;paySteps(1);$('#y-amt').focus()});
const brandOf=d=>/^4/.test(d)?'VISA':/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(d)?'Mastercard':/^3[47]/.test(d)?'AMEX':/^(9792|65)/.test(d)?'TROY':'';
const luhn=d=>{let s=0,alt=false;for(let i=d.length-1;i>=0;i--){let n=+d[i];if(alt){n*=2;if(n>9)n-=9}s+=n;alt=!alt}return s%10===0};
cNum.addEventListener('input',()=>{const d=cNum.value.replace(/\D/g,'').slice(0,19),b=brandOf(d);
  cNum.value=b==='AMEX'?[d.slice(0,4),d.slice(4,10),d.slice(10,15)].filter(Boolean).join(' '):d.replace(/(\d{4})(?=\d)/g,'$1 ');
  $('#cBrand').textContent=b;cCvc.maxLength=b==='AMEX'?4:3});
cExp.addEventListener('input',()=>{let d=cExp.value.replace(/\D/g,'').slice(0,4);if(d.length===1&&+d>1)d='0'+d;cExp.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d});
cCvc.addEventListener('input',()=>{cCvc.value=cCvc.value.replace(/\D/g,'')});
const expOk=v=>{const m=/^(\d{2})\/(\d{2})$/.exec(v);if(!m)return false;const mo=+m[1],y=2000+ +m[2];if(mo<1||mo>12)return false;const n=new Date();return new Date(y,mo,1)>n&&y<=n.getFullYear()+20};
const renderPayC=()=>{const r=pay.res;
  payC.innerHTML='<div class="center"><div class="okmark" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h3 style="margin-top:12px;font-size:30px">'+esc(t('p.done'))+'</h3><p class="hint" style="margin-top:6px">'+esc(t('p.doneP'))+'</p></div>'+
   '<dl class="kv"><dt>'+esc(t('p.ref'))+'</dt><dd>'+esc(r.ref)+'</dd><dt>'+esc(t('p.ttl'))+'</dt><dd>'+esc(money(pay.amt))+'</dd><dt>'+esc(t('p.stu'))+'</dt><dd>'+esc(pay.ad)+'</dd><dt>'+esc(t('p.course'))+'</dt><dd>'+esc(t(KURS[pay.kurs])+' · '+t(TUR[pay.tur]))+'</dd><dt>'+esc(t('p.card'))+'</dt><dd>'+esc((r.br?r.br+' ':'')+'•••• '+r.last4)+'</dd><dt>'+esc(t('p.date'))+'</dt><dd>'+esc(new Date(r.at).toLocaleString(LOC[lang],{dateStyle:'medium',timeStyle:'short'}))+'</dd></dl>'+
   '<button class="btn go" type="button" data-close>'+esc(t('p.close'))+'</button>'};
payB.addEventListener('submit',e=>{e.preventDefault();const d=cNum.value.replace(/\D/g,''),b=brandOf(d),nm=$('#c-name'),agree=$('#c-ok');
  const checks=[[nm,nm.value.trim().length<3,'p.eH'],[cNum,!(d.length>=13&&d.length<=19&&luhn(d)),'p.eN'],[cExp,!expOk(cExp.value),'p.eX'],[cCvc,!(b==='AMEX'?/^\d{4}$/:/^\d{3}$/).test(cCvc.value),'p.eC'],[agree,!agree.checked,'p.eA']];
  checks.forEach(([el,x])=>inv(el,x));const f=checks.find(x=>x[1]);
  if(f){$('#payBErr').textContent=t(f[2]);f[0].focus();return}
  $('#payBErr').textContent='';
  const last4=d.slice(-4);payB.reset();$('#cBrand').textContent='';
  payB.hidden=true;payC.hidden=false;paySteps(3);
  payC.innerHTML='<div class="center"><div class="spin" aria-hidden="true"></div><p>'+esc(t('p.wait'))+'</p></div>';
  payT=setTimeout(()=>{const now=new Date();
    pay.res={ref:'VA-'+now.toISOString().slice(0,10).replace(/-/g,'')+'-'+(Math.floor(Math.random()*9000)+1000),last4,br:b,at:now.toISOString()};
    renderPayC();payC.querySelector('button').focus()},RM?300:1600)});

/* menü sığma kontrolü */
const fitNav=()=>{nav.classList.remove('tight');if(links.scrollWidth>links.clientWidth+1)nav.classList.add('tight')};
addEventListener('resize',fitNav);onLang.push(fitNav);document.fonts&&document.fonts.ready.then(fitNav);


/* ===== Online eğitim mağazası =====
   Fiyatlar kullanıcıdan (2026-12-21): A1 10.000, A2 10.000, B1 10.000, B2 12.000 TL + KDV.
   KDV_ORAN %20 (kullanıcı 2026-12-22 onayladı). Sanal POS adayları: Tami, PayTR Direkt API (karar bekliyor). img: Shopier ürün görselleri (kullanıcı yükledi, 640px webp; kaynak /mnt/project-files/brand/online-egitim/).
   Satın alma akışı: Satın al → Bilgiler → Sözleşmeler → Kart; ödeme onaylanınca materyaller ve detaylar e-postayla gider (canlıda sunucu gönderir).
   Önizlemede sipariş oluşmaz; kart bilgisi gönderilmez. Gerçek satış için sanal POS + sunucu gerekir. */
Object.assign(T.tr,{"n.online":"Online eğitim","sh.h":"Online Almanca eğitimleri","sh.l":"A1'den B2'ye canlı derslerle online eğitim. Seviyenizi seçin, sepete ekleyin, kartla güvenle ödeyin.","sh.note":"Fiyatlara KDV dahil değildir; KDV ödeme adımında eklenir.","sh.notsure":"Seviyenizden emin değil misiniz?","sh.test":"Mini testi çözün","sh.name":"{l} Online Almanca","sh.d.A1":"Almancaya sıfırdan başlayanlar için. Kendinizi tanıtır, günlük ihtiyaçlarınızı basit cümlelerle karşılarsınız.","sh.d.A2":"Gündelik konuşmalar, geçmiş zaman ve kısa yazışmalar. Tanıdık konularda rahatça iletişim kurarsınız.","sh.d.B1":"İş, okul ve seyahatte çoğu durumu yönetirsiniz. Deneyimlerinizi anlatır, görüşlerinizi gerekçelendirirsiniz.","sh.d.B2":"Karmaşık metinleri anlar, akıcı ve ayrıntılı konuşursunuz. Almanya'da eğitim ve iş için güçlü bir temel.","sh.lv.A1":"Başlangıç","sh.lv.A2":"Temel","sh.lv.B1":"Orta","sh.lv.B2":"İleri orta","sh.vat":"+ KDV","sh.add":"Sepete ekle","sh.in":"Sepette","sh.cart":"Sepet","sh.cartA":"Sepeti aç, {n} ürün","sh.cT":"Sepetiniz","sh.empty":"Sepetiniz boş. Online eğitimlerden birini ekleyin.","sh.rm":"Kaldır","sh.rmA":"{x} ürününü sepetten kaldır","sh.sub":"Ara toplam","sh.kdv":"KDV (%{r})","sh.tot":"Toplam","sh.s1":"Sepet","sh.s2":"Bilgiler","sh.s3":"Ödeme","sh.go":"Bilgilere geç","sh.buyer":"Eğitime katılacak kişi","sh.ad":"Ad soyad","sh.mail":"E-posta","sh.mailh":"Ders bağlantıları bu adrese gönderilir.","sh.tel":"Cep telefonu","sh.inv":"Fatura türü","sh.inv1":"Bireysel","sh.inv2":"Kurumsal","sh.tc":"T.C. kimlik no (bireysel fatura için)","sh.vkn":"Vergi no ve vergi dairesi","sh.next":"Ödemeye geç","sh.back":"Geri","sh.pay":"{x} öde","sh.e1":"Ad soyad en az iki kelime olmalı.","sh.e2":"Geçerli bir e-posta adresi yazın.","sh.e3":"Telefon numarası 10 haneli olmalı (5xx xxx xx xx).","sh.e4":"T.C. kimlik no 11 haneli olmalı.","sh.e5":"Vergi no ve vergi dairesini yazın.","sh.ok":"Siparişiniz alındı","sh.okP":"{n}, ödemeniz onaylandı. Ders bağlantıları ve fatura {m} adresine gönderilecek.","sh.ref":"Sipariş no","sh.close":"Tamam","sh.demo":"Önizleme: sipariş oluşmaz, ödeme alınmaz, kart bilgisi hiçbir yere gönderilmez."});Object.assign(T.de,{"n.online":"Online-Kurse","sh.h":"Online-Deutschkurse","sh.l":"Online-Unterricht mit Live-Stunden von A1 bis B2. Niveau wählen, in den Warenkorb legen, sicher mit Karte bezahlen.","sh.note":"Preise zzgl. MwSt.; die MwSt. wird beim Bezahlen hinzugerechnet.","sh.notsure":"Unsicher beim Niveau?","sh.test":"Mini-Test machen","sh.name":"{l} Online-Deutsch","sh.d.A1":"Für den Einstieg ohne Vorkenntnisse. Sie stellen sich vor und meistern Alltagssituationen mit einfachen Sätzen.","sh.d.A2":"Alltagsgespräche, Vergangenheit und kurze Nachrichten. Sie kommunizieren sicher über vertraute Themen.","sh.d.B1":"Sie meistern die meisten Situationen in Beruf, Studium und auf Reisen, erzählen von Erfahrungen und begründen Meinungen.","sh.d.B2":"Sie verstehen komplexe Texte und sprechen flüssig und detailliert. Eine starke Basis für Studium und Beruf in Deutschland.","sh.lv.A1":"Anfänger","sh.lv.A2":"Grundstufe","sh.lv.B1":"Mittelstufe","sh.lv.B2":"Obere Mittelstufe","sh.vat":"zzgl. MwSt.","sh.add":"In den Warenkorb","sh.in":"Im Warenkorb","sh.cart":"Warenkorb","sh.cartA":"Warenkorb öffnen, {n} Artikel","sh.cT":"Ihr Warenkorb","sh.empty":"Ihr Warenkorb ist leer. Fügen Sie einen Online-Kurs hinzu.","sh.rm":"Entfernen","sh.rmA":"{x} aus dem Warenkorb entfernen","sh.sub":"Zwischensumme","sh.kdv":"MwSt. ({r} %)","sh.tot":"Gesamt","sh.s1":"Warenkorb","sh.s2":"Angaben","sh.s3":"Zahlung","sh.go":"Weiter zu den Angaben","sh.buyer":"Teilnehmende Person","sh.ad":"Vor- und Nachname","sh.mail":"E-Mail","sh.mailh":"Die Zugangslinks werden an diese Adresse gesendet.","sh.tel":"Mobilnummer","sh.inv":"Rechnungsart","sh.inv1":"Privat","sh.inv2":"Firma","sh.tc":"T.C.-Identitätsnummer (für Privatrechnung)","sh.vkn":"Steuernummer und Finanzamt","sh.next":"Weiter zur Zahlung","sh.back":"Zurück","sh.pay":"{x} bezahlen","sh.e1":"Bitte Vor- und Nachnamen angeben.","sh.e2":"Bitte eine gültige E-Mail-Adresse angeben.","sh.e3":"Die Mobilnummer muss 10 Ziffern haben (5xx xxx xx xx).","sh.e4":"Die T.C.-Nummer muss 11 Ziffern haben.","sh.e5":"Bitte Steuernummer und Finanzamt angeben.","sh.ok":"Bestellung eingegangen","sh.okP":"{n}, Ihre Zahlung wurde bestätigt. Zugangslinks und Rechnung gehen an {m}.","sh.ref":"Bestellnummer","sh.close":"Fertig","sh.demo":"Vorschau: Es wird keine Bestellung angelegt, nichts abgebucht und keine Kartendaten gesendet."});Object.assign(T.en,{"n.online":"Online courses","sh.h":"Online German courses","sh.l":"Live online lessons from A1 to B2. Choose your level, add it to the cart and pay securely by card.","sh.note":"Prices exclude VAT; VAT is added at checkout.","sh.notsure":"Not sure about your level?","sh.test":"Take the mini test","sh.name":"{l} Online German","sh.d.A1":"For complete beginners. Introduce yourself and handle everyday needs in simple sentences.","sh.d.A2":"Everyday conversations, the past tense and short messages. Communicate with ease on familiar topics.","sh.d.B1":"Handle most situations at work, school and while travelling, describe experiences and give reasons for opinions.","sh.d.B2":"Understand complex texts and speak fluently and in detail. A strong base for study and work in Germany.","sh.lv.A1":"Beginner","sh.lv.A2":"Elementary","sh.lv.B1":"Intermediate","sh.lv.B2":"Upper intermediate","sh.vat":"+ VAT","sh.add":"Add to cart","sh.in":"In cart","sh.cart":"Cart","sh.cartA":"Open cart, {n} items","sh.cT":"Your cart","sh.empty":"Your cart is empty. Add one of the online courses.","sh.rm":"Remove","sh.rmA":"Remove {x} from the cart","sh.sub":"Subtotal","sh.kdv":"VAT ({r}%)","sh.tot":"Total","sh.s1":"Cart","sh.s2":"Details","sh.s3":"Payment","sh.go":"Continue to details","sh.buyer":"Participant","sh.ad":"Full name","sh.mail":"Email","sh.mailh":"Lesson links are sent to this address.","sh.tel":"Mobile number","sh.inv":"Invoice type","sh.inv1":"Individual","sh.inv2":"Company","sh.tc":"Turkish ID number (individual invoice)","sh.vkn":"Tax number and tax office","sh.next":"Continue to payment","sh.back":"Back","sh.pay":"Pay {x}","sh.e1":"Enter at least a first and last name.","sh.e2":"Enter a valid email address.","sh.e3":"The mobile number must have 10 digits (5xx xxx xx xx).","sh.e4":"The ID number must have 11 digits.","sh.e5":"Enter the tax number and tax office.","sh.ok":"Order received","sh.okP":"{n}, your payment is confirmed. Lesson links and the invoice will be sent to {m}.","sh.ref":"Order number","sh.close":"Done","sh.demo":"Preview: no order is created, nothing is charged and no card data is sent."});

/* ===== Satış sözleşmeleri (sepet adım 3) =====
   Kullanıcı kuralı (2026-12-23): ödeme öncesi her yasal metin tek tek açılır, sonuna kadar kaydırılmadan onay kutusu açılmaz;
   dört metin onaylanmadan kart alanı gelmez. Metinler sipariş ve alıcı bilgisiyle dolar, yalnız Türkçedir.
   TASLAK: 6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği (RG 27.11.2014, 29188) esas alındı; yayından önce
   eksikler (todo) tamamlanmalı ve hukukçuya onaylatılmalı. Kurs süresi, ders sayısı, başlangıç tarihi, platform,
   başladıktan sonraki iade koşulu işletmeden gelmedi: uydurulmadı. */
Object.assign(T.tr,{"sh.s3": "Sözleşmeler", "sh.s4": "Ödeme", "sh.lLead": "Ödemeden önce aşağıdaki dört metni sırayla açın, sonuna kadar okuyun ve onaylayın. Kart bilgileri dört metin onaylandıktan sonra istenir.", "sh.lLang": "", "sh.lNext": "Kart bilgilerine geç", "sh.lSt0": "Okunmadı", "sh.lSt1": "Açık", "sh.lSt2": "Onaylandı", "sh.lRead": "Onay için sonuna kadar kaydırın · %{p}", "sh.lEnd": "Sonuna geldiniz, onaylayabilirsiniz", "sh.lOk": "{x} metnini sonuna kadar okudum, onaylıyorum.", "sh.lErr": "Devam etmek için “{x}” metnini açıp sonuna kadar okuyun ve onaylayın.", "sh.lDone": "Dört satış metni onaylandı.", "sh.lRec": "Onaylanan metinler"});Object.assign(T.de,{"sh.s3": "Verträge", "sh.s4": "Zahlung", "sh.lLead": "Öffnen Sie vor der Zahlung die vier Texte nacheinander, lesen Sie sie bis zum Ende und stimmen Sie zu. Die Kartendaten werden erst danach abgefragt.", "sh.lLang": "Die Vertragstexte liegen nur auf Türkisch vor.", "sh.lNext": "Weiter zu den Kartendaten", "sh.lSt0": "Nicht gelesen", "sh.lSt1": "Geöffnet", "sh.lSt2": "Zugestimmt", "sh.lRead": "Zum Zustimmen bis zum Ende scrollen · {p} %", "sh.lEnd": "Ende erreicht, Sie können zustimmen", "sh.lOk": "Ich habe „{x}“ bis zum Ende gelesen und stimme zu.", "sh.lErr": "Bitte öffnen Sie „{x}“, lesen Sie bis zum Ende und stimmen Sie zu.", "sh.lDone": "Alle vier Vertragstexte bestätigt.", "sh.lRec": "Bestätigte Texte"});Object.assign(T.en,{"sh.s3": "Agreements", "sh.s4": "Payment", "sh.lLead": "Before paying, open the four documents one by one, read each to the end and accept it. Card details are requested only after that.", "sh.lLang": "The agreements are available in Turkish only.", "sh.lNext": "Continue to card details", "sh.lSt0": "Not read", "sh.lSt1": "Open", "sh.lSt2": "Accepted", "sh.lRead": "Scroll to the end to accept · {p}%", "sh.lEnd": "You reached the end and can accept", "sh.lOk": "I have read “{x}” to the end and accept it.", "sh.lErr": "To continue, open “{x}”, read it to the end and accept it.", "sh.lDone": "All four sales documents accepted.", "sh.lRec": "Accepted documents"});
Object.assign(T.tr,{"sh.buy": "Satın al", "sh.buyA": "{x} satın al", "sh.cT": "Eğitimi satın al", "sh.cancel": "Vazgeç", "sh.price": "Eğitim bedeli", "sh.next": "Devam et", "sh.cart": "Eğitim", "sh.l": "A1'den B2'ye canlı derslerle online eğitim. Seviyenizi seçin, Satın al'a basın ve kartla güvenle ödeyin. Eğitim materyalleri ve ders detayları ödemeden hemen sonra e-postanıza gelir.", "sh.mailh": "Ödeme tamamlanınca eğitim materyalleri ve ders detayları bu adrese gönderilir.", "sh.okP": "{n}, ödemeniz onaylandı. Eğitim materyalleri, ders bağlantıları, eğitim detayları ve faturanız {m} adresine e-postayla gönderildi.", "sh.okH": ""});Object.assign(T.de,{"sh.buy": "Jetzt kaufen", "sh.buyA": "{x} kaufen", "sh.cT": "Kurs kaufen", "sh.cancel": "Abbrechen", "sh.price": "Kurspreis", "sh.next": "Weiter", "sh.cart": "Kurs", "sh.l": "Online-Unterricht mit Live-Stunden von A1 bis B2. Niveau wählen, auf „Jetzt kaufen“ klicken und sicher mit Karte bezahlen. Kursmaterialien und Details kommen direkt nach der Zahlung per E-Mail.", "sh.mailh": "Nach der Zahlung senden wir Kursmaterialien und Details an diese Adresse.", "sh.okP": "{n}, Ihre Zahlung wurde bestätigt. Kursmaterialien, Zugangslinks, Kursdetails und Rechnung wurden an {m} gesendet.", "sh.okH": ""});Object.assign(T.en,{"sh.buy": "Buy now", "sh.buyA": "Buy {x}", "sh.cT": "Buy course", "sh.cancel": "Cancel", "sh.price": "Course fee", "sh.next": "Continue", "sh.cart": "Course", "sh.l": "Live online German classes from A1 to B2. Pick your level, press Buy now and pay securely by card. Course materials and details arrive by email right after payment.", "sh.mailh": "Course materials and details are sent to this address once payment is complete.", "sh.okP": "{n}, your payment is confirmed. Course materials, lesson links, course details and the invoice have been sent to {m}.", "sh.okH": ""});
const LG_V='satis-2026-12-23-taslak-1';
const LG_KEYS=['on','mss','cayma','kvs'];
const lgO=()=>{const T2=shTotals(),k=dCart.querySelector('[name=sinv]:checked').value==='k',tc=$('#s-tc').value.trim();
  return{ad:$('#s-ad').value.trim(),mail:$('#s-mail').value.trim(),tel:$('#s-tel').value.trim(),
    kim:k?'Vergi no: '+$('#s-vkn').value.trim():'T.C. kimlik no: '+(tc.length===11?tc.slice(0,3)+'******'+tc.slice(9):tc),
    items:CART.map(id=>({nm:'Online Almanca '+id+' grup eğitimi',f:prodBy(id).fiyat})),sub:T2.sub,k:T2.k,tot:T2.tot,
    tarih:new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'long',year:'numeric'})}};
const trTL=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(n);
const lgSat=()=>'<p><b>Satıcı:</b> '+todo(KURUM.unvan,'ticari unvan')+' (Venus Akademie)<br><b>Adres:</b> '+esc(KURUM.adres)+'<br><b>Telefon:</b> '+esc(KURUM.tel)+'<br><b>E-posta:</b> '+esc(KURUM.eposta)+'<br><b>Vergi dairesi / no, MERSİS no:</b> <span class="todo">[eklenecek]</span></p>';
const lgAl=O=>'<p><b>Alıcı:</b> '+esc(O.ad)+'<br><b>E-posta:</b> '+esc(O.mail)+'<br><b>Telefon:</b> '+esc(O.tel)+'<br><b>Fatura:</b> '+esc(O.kim)+'</p>';
const lgTab=O=>'<div class="lg-x"><table><thead><tr><th>Hizmet</th><th class="num">Bedel (KDV hariç)</th></tr></thead><tbody>'+O.items.map(i=>'<tr><td>'+esc(i.nm)+'</td><td class="num">'+trTL(i.f)+'</td></tr>').join('')+
  '<tr><td>KDV (%'+Math.round(KDV_ORAN*100)+')</td><td class="num">'+trTL(O.k)+'</td></tr><tr><td><b>Toplam (KDV dahil)</b></td><td class="num"><b>'+trTL(O.tot)+'</b></td></tr></tbody></table></div>';
const lgHiz='<p>Seviye başına canlı (eş zamanlı) online grup dersleri. Ders sayısı ve süresi: <span class="todo">[eklenecek]</span>. Başlangıç tarihi ve ders saatleri: <span class="todo">[eklenecek]</span>. Ders platformu: <span class="todo">[eklenecek]</span>. Ödeme onaylandıktan hemen sonra eğitim materyalleri, ders bağlantıları ve eğitimle ilgili diğer bilgiler alıcının e-posta adresine gönderilir.</p>';
const lgCay='<p>Alıcı, sözleşmenin kurulduğu günden başlayarak 14 gün içinde gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilir. Cayma bildirimi bu süre içinde '+esc(KURUM.eposta)+' adresine e-postayla ya da satıcının adresine yazılı olarak yapılır.</p>'+
  '<p>Cayma süresi dolmadan, alıcının onayıyla ifasına başlanan hizmetlerde cayma hakkı kullanılamaz (Mesafeli Sözleşmeler Yönetmeliği m. 15/1-h). Bu nedenle alıcı ilk canlı derse katıldığında, katılımın cayma süresi içinde hizmetin ifasına başlanmasına onay anlamına geldiği kabul edilir.</p>';
const LG_DOCS={
on:['Ön Bilgilendirme Formu',O=>'<p class="hint">Sürüm '+LG_V+' · '+esc(O.tarih)+'</p><p>Bu form, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği’nin 5. maddesi uyarınca, sözleşme kurulmadan önce alıcıyı bilgilendirmek için hazırlanmıştır.</p>'+
 '<h4>1. Satıcı</h4>'+lgSat()+'<h4>2. Alıcı</h4>'+lgAl(O)+'<h4>3. Hizmetin temel nitelikleri</h4>'+lgHiz+'<h4>4. Fiyat</h4>'+lgTab(O)+'<p>Fiyatlara tüm vergiler dahildir. Kargo ya da başka ek ücret yoktur.</p>'+
 '<h4>5. Ödeme</h4><p>Ödeme, sitedeki ödeme adımında kredi kartı ya da banka kartıyla, 3D Secure doğrulamasıyla tek seferde alınır. Kart bilgileri satıcı tarafından saklanmaz; ödemeyi lisanslı ödeme kuruluşu <span class="todo">[sanal POS sağlayıcısı: Tami ya da PayTR]</span> işler.</p>'+
 '<h4>6. İfa</h4>'+'<p>Hizmet, 3. maddede belirtilen başlangıç tarihinden itibaren canlı derslerle sunulur. Dersler satıcının sebep olduğu bir nedenle yapılamazsa, telafi dersi planlanır ya da ilgili bedel iade edilir.</p>'+
 '<h4>7. Cayma hakkı</h4>'+lgCay+'<p>Ayrıntılar “Cayma Hakkı ve İade Koşulları” metnindedir.</p>'+
 '<h4>8. Şikâyet ve uyuşmazlık</h4><p>Şikâyetler için önce satıcıya yukarıdaki iletişim bilgilerinden başvurulabilir. Uyuşmazlıklarda, Ticaret Bakanlığı’nca her yıl ilan edilen parasal sınırlar içinde alıcının ya da satıcının yerleşim yerindeki Tüketici Hakem Heyeti, bu sınırların üzerinde Tüketici Mahkemesi yetkilidir.</p>'+
 '<p>Alıcı, bu formu okuduğunu ve sözleşme kurulmadan önce bilgilendirildiğini elektronik ortamda onaylar.</p>'],
mss:['Mesafeli Satış Sözleşmesi',O=>'<p class="hint">Sürüm '+LG_V+' · '+esc(O.tarih)+'</p>'+
 '<h4>Madde 1. Taraflar</h4>'+lgSat()+lgAl(O)+
 '<h4>Madde 2. Konu</h4><p>Bu sözleşme, alıcının satıcıya ait internet sitesinden elektronik ortamda satın aldığı, aşağıda belirtilen online eğitim hizmetinin sunulmasına ve bedelinin ödenmesine ilişkin olarak tarafların 6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca hak ve yükümlülüklerini düzenler.</p>'+
 '<h4>Madde 3. Hizmet ve bedel</h4>'+lgTab(O)+lgHiz+
 '<h4>Madde 4. Ödeme</h4><p>Toplam bedel, sipariş sırasında kredi kartı ya da banka kartıyla tek seferde ödenir. Ödeme onaylanmadan sözleşme kurulmuş sayılmaz.</p>'+
 '<h4>Madde 5. Satıcının yükümlülükleri</h4><ul><li>Hizmeti ön bilgilendirme formunda ve bu sözleşmede belirtilen niteliklerle sunmak.</li><li>Ödeme onaylandıktan hemen sonra eğitim materyallerini, ders bağlantılarını, eğitim detaylarını ve faturayı alıcının e-posta adresine göndermek.</li><li>Sözleşmeyi ve ön bilgilendirme formunu alıcıya kalıcı veri saklayıcısıyla (e-posta) iletmek.</li></ul>'+
 '<h4>Madde 6. Alıcının yükümlülükleri</h4><ul><li>Siparişte doğru ve güncel bilgi vermek.</li><li>Ders bağlantılarını ve ders materyallerini üçüncü kişilerle paylaşmamak; dersleri izinsiz kaydetmemek ve yaymamak.</li><li>Derslerde diğer katılımcılara saygılı davranmak.</li></ul>'+
 '<h4>Madde 7. Cayma hakkı</h4>'+lgCay+
 '<h4>Madde 8. Fikri haklar</h4><p>Ders içerikleri ve materyaller satıcıya aittir ve yalnızca alıcının kişisel öğrenimi için kullanılabilir.</p>'+
 '<h4>Madde 9. Uyuşmazlık</h4><p>Bu sözleşmeden doğan uyuşmazlıklarda, Ticaret Bakanlığı’nca ilan edilen parasal sınırlar içinde Tüketici Hakem Heyetleri, bu sınırların üzerinde Tüketici Mahkemeleri yetkilidir.</p>'+
 '<h4>Madde 10. Yürürlük</h4><p>Alıcı, bu sözleşmenin tüm maddelerini okuduğunu ve kabul ettiğini elektronik ortamda onaylar. Sözleşme, ödemenin onaylanmasıyla kurulur; bir kopyası alıcının e-posta adresine gönderilir ve satıcı tarafından saklanır.</p>'],
cayma:['Cayma Hakkı ve İade Koşulları',O=>'<p class="hint">Sürüm '+LG_V+'</p>'+
 '<h4>Cayma süresi</h4>'+lgCay+
 '<h4>Cayma bildirimi</h4><p>Bildirimde ad soyad, sipariş numarası, satın alınan eğitim ve sipariş tarihi yer almalıdır. Örnek metin: “'+esc(O.ad||'…')+' olarak, … numaralı siparişle satın aldığım online eğitim hizmetine ilişkin sözleşmeden cayıyorum.”</p>'+
 '<h4>İade</h4><p>Cayma bildirimi satıcıya ulaştığı tarihten itibaren en geç 14 gün içinde, ödenen bedel ödemede kullanılan karta, alıcıya herhangi bir masraf yüklenmeden iade edilir. Kartlı iadelerin hesaba yansıma süresi bankaya göre değişebilir.</p>'+
 '<h4>Derse başladıktan sonra</h4><p><span class="todo">[derslere başlandıktan sonra iade, dondurma ya da başka gruba geçiş koşulları işletme tarafından belirlenecek]</span></p>'+
 '<h4>Satıcı kaynaklı iptal</h4><p>Grup açılmazsa ya da satıcı hizmeti sunamazsa, alıcının ödediği bedelin tamamı 14 gün içinde iade edilir ya da alıcının onayıyla başka bir gruba geçiş sağlanır.</p>'],
kvs:['Satış İçin Aydınlatma Metni',O=>'<p class="hint">Sipariş ve fatura işlemleri için. Sürüm '+LG_V+'</p>'+
 '<h4>Veri sorumlusu</h4><p>'+todo(KURUM.unvan,'ticari unvan')+' (Venus Akademie), '+esc(KURUM.adres)+'.</p>'+
 '<h4>İşlenen veriler</h4><ul><li><b>Kimlik ve iletişim:</b> ad soyad, e-posta, telefon</li><li><b>Fatura:</b> T.C. kimlik numarası ya da vergi numarası</li><li><b>İşlem:</b> sipariş, tutar, ödeme sonucu, sözleşme onay kayıtları (tarih, saat, metin sürümü)</li></ul><p>Kart numarası, son kullanma tarihi ve güvenlik kodu satıcının sistemlerinde tutulmaz; doğrudan ödeme kuruluşuna iletilir.</p>'+
 '<h4>Amaç ve hukuki sebep</h4><ul><li>Siparişi almak, ödemeyi gerçekleştirmek ve eğitimi sunmak: sözleşmenin kurulması ve ifası (KVKK m. 5/2-c)</li><li>Fatura düzenlemek, vergi ve tüketici mevzuatına göre kayıt tutmak: hukuki yükümlülük (m. 5/2-ç)</li><li>Olası uyuşmazlıklarda hakların korunması: hakkın tesisi ve korunması (m. 5/2-e)</li></ul>'+
 '<h4>Aktarım</h4><p>Ödeme için ödeme kuruluşuna <span class="todo">[Tami ya da PayTR]</span>, fatura için e-fatura / muhasebe hizmet sağlayıcısına <span class="todo">[eklenecek]</span>, sitenin barındırılması için '+esc(KURUM.hosting)+' firmasına ve kanunen yetkili kurumlara, gerektiği kadar aktarılır.</p>'+
 '<h4>Saklama süresi</h4><p>Fatura ve muhasebe kayıtları 213 sayılı Vergi Usul Kanunu gereği 5 yıl, diğer sipariş kayıtları ilgili mevzuatın öngördüğü süre boyunca saklanır, sonra silinir, yok edilir ya da anonim hale getirilir.</p>'+
 '<h4>Haklarınız</h4><p>KVKK m. 11’deki haklarınızı '+esc(KURUM.eposta)+' adresine başvurarak kullanabilirsiniz. Ayrıntılar sitedeki Aydınlatma Metni’ndedir.</p>']};
let LG_ACC={},LG_SIG='',LG_CUR=null;
const lgAll=()=>LG_KEYS.every(k=>LG_ACC[k]);
const lgSigNow=()=>JSON.stringify([CART,$('#s-ad').value,$('#s-mail').value,$('#s-tel').value,$('#s-tc').value,$('#s-vkn').value,dCart.querySelector('[name=sinv]:checked').value]);
const lgList=()=>{$('#lgList').innerHTML=LG_KEYS.map((k,i)=>{const ok=LG_ACC[k],st=ok?'sh.lSt2':LG_CUR===k?'sh.lSt1':'sh.lSt0';
  return '<li class="'+(ok?'ok':'')+'"><button type="button" data-lg="'+k+'" aria-current="'+(LG_CUR===k)+'"><i aria-hidden="true">'+(ok?'✓':i+1)+'</i><span>'+esc(LG_DOCS[k][0])+'</span><small>'+esc(t(st))+'</small></button></li>'}).join('');
  $('#shLNext').setAttribute('aria-disabled',String(!lgAll()))};
const lgProg=()=>{const d=$('#lgDoc'),max=d.scrollHeight-d.clientHeight,p=max<=4?1:Math.min(1,d.scrollTop/max),end=p>=.985;
  $('#lgBar').style.setProperty('--p',Math.round(p*100)+'%');const ok=$('#lgOk');
  if(end&&ok.disabled){ok.disabled=false;LG_READ[LG_CUR]=1}
  $('#lgVP').textContent=ok.disabled?t('sh.lRead',{p:Math.round(p*100)}):LG_ACC[LG_CUR]?t('sh.lSt2'):t('sh.lEnd')};
let LG_READ={};
const lgOpen=k=>{LG_CUR=k;const d=$('#lgDoc');$('#lgView').hidden=false;$('#lgVT').textContent=LG_DOCS[k][0];
  d.innerHTML=LG_DOCS[k][1](lgO())+'<p class="lg-end">Metnin sonu. '+esc(LG_DOCS[k][0])+'</p>';d.scrollTop=0;
  const ok=$('#lgOk');ok.checked=!!LG_ACC[k];ok.disabled=!LG_READ[k];$('#lgOkT').textContent=t('sh.lOk',{x:LG_DOCS[k][0]});$('#shLErr').textContent='';
  lgList();requestAnimationFrame(lgProg)};
const lgEnter=()=>{const sig=lgSigNow();if(sig!==LG_SIG){LG_ACC={};LG_READ={};LG_SIG=sig;LG_CUR=null}
  $('#lgLangN').hidden=lang==='tr';if(LG_CUR){lgOpen(LG_CUR)}else{$('#lgView').hidden=true;lgList()}};
$('#lgDoc').addEventListener('scroll',lgProg,{passive:true});addEventListener('resize',()=>{if(shStep===3&&LG_CUR)lgProg()});
$('#lgList').addEventListener('click',e=>{const b=e.target.closest('[data-lg]');if(b){lgOpen(b.dataset.lg);$('#lgDoc').focus({preventScroll:true});$('#lgView').scrollIntoView({block:'nearest'})}});
$('#lgOk').addEventListener('change',e=>{const k=LG_CUR;if(e.target.checked){LG_ACC[k]=new Date().toISOString()}else delete LG_ACC[k];lgList();lgProg();
  if(e.target.checked){const nx=LG_KEYS.find(x=>!LG_ACC[x]);if(nx)setTimeout(()=>{if(shStep===3&&LG_CUR===k){lgOpen(nx);$('#lgList [data-lg="'+nx+'"]').focus()}},RM?0:450);else{$('#lgView').hidden=true;LG_CUR=null;lgList();$('#shLNext').focus()}}});
$('#shLNext').addEventListener('click',()=>{if(!lgAll()){const nx=LG_KEYS.find(x=>!LG_ACC[x]);if(LG_CUR!==nx)lgOpen(nx);$('#shLErr').textContent=t('sh.lErr',{x:LG_DOCS[nx][0]});return}
  shShow(4);$('#k-name').focus()});
const KDV_ORAN=0.20;
const PRODUCTS=[{id:'A1',fiyat:10000,c:'--der',img:'/assets/img/venus-a1.webp'},{id:'A2',fiyat:10000,c:'--das',img:'/assets/img/venus-a2.webp'},{id:'B1',fiyat:10000,c:'--die',img:'/assets/img/venus-b1.webp'},{id:'B2',fiyat:12000,c:'--y',img:'/assets/img/venus-b2.webp'}];
/* Sepet yok (kullanıcı 2026-12-23): her eğitimde "Satın al" düğmesi doğrudan ödeme penceresini açar. CART yalnızca seçilen tek eğitimi tutar, saklanmaz. */
let CART=[];try{localStorage.removeItem('va_cart')}catch{}
const cartSave=()=>{};
const prodBy=id=>PRODUCTS.find(p=>p.id===id);
const fmtTL=n=>n.toLocaleString(LOC[lang],{maximumFractionDigits:0})+' TL';
const renderShop=()=>{
  $('#shop').innerHTML=PRODUCTS.map(p=>{const nm=t('sh.name',{l:p.id});
    return '<article class="prod" style="--c:var('+p.c+')"><div class="prod-v">'+(p.img?'<img src="'+esc(p.img)+'" alt="'+esc(nm)+'" width="640" height="640" loading="'+(VA&&VA.page==='online'?'eager':'lazy')+'">':'<i></i><div class="prod-flap" aria-hidden="true"><span>'+p.id[0]+'</span><span>'+p.id[1]+'</span></div><small>'+esc(t('sh.lv.'+p.id))+'</small>')+'</div>'+
      '<div class="prod-b"><h3>'+esc(nm)+'</h3><p>'+esc(t('sh.d.'+p.id))+'</p><p class="prod-p"><b>'+fmtTL(p.fiyat)+'</b><span>'+esc(t('sh.vat'))+'</span></p>'+
      '<button type="button" class="add" data-add="'+p.id+'" aria-label="'+esc(t('sh.buyA',{x:nm}))+'">'+esc(t('sh.buy'))+'</button></div></article>'}).join('');
  fitNav()};
const shTotals=()=>{const sub=CART.reduce((a,id)=>a+prodBy(id).fiyat,0),k=Math.round(sub*KDV_ORAN*100)/100;return{sub,k,tot:sub+k}};
const dCart=$('#dCart');let shStep=1,shT=null;
const shShow=n=>{shStep=n;$('#shA').hidden=n!==1;$('#shB').hidden=n!==2;$('#shL').hidden=n!==3;$('#shC').hidden=n!==4;$('#shD').hidden=n!==5;$('#shSteps').hidden=n===5;dCart.classList.toggle('wide',n===3);
  $('#shSteps').querySelectorAll('[data-k]').forEach(x=>x.className=+x.dataset.k===n?'on':+x.dataset.k<n?'ok':'');
  if(n===1)shRenderA();if(n===2)shRenderSel();if(n===3)lgEnter();if(n===4){$('#shAcc').textContent=t('sh.lDone',{n:LG_KEYS.length});const T2=shTotals();$('#shWho').textContent=$('#s-ad').value.trim();$('#shAmt').textContent=money(T2.tot);$('#shWhat').textContent=CART.map(id=>t('sh.name',{l:id})).join(', ');$('#shPay').textContent=t('sh.pay',{x:money(T2.tot)})}};
const shRenderA=()=>{const A=$('#shA');if(!CART.length){A.innerHTML='<p class="hint">'+esc(t('sh.empty'))+'</p><button type="button" class="btn go" data-close>'+esc(t('sh.close'))+'</button>';return}
  const T2=shTotals();
  A.innerHTML='<ul class="sh-lines">'+CART.map(id=>{const p=prodBy(id),nm=t('sh.name',{l:id});return '<li style="--c:var('+p.c+')"><span class="lv-t" aria-hidden="true">'+id+'</span><span><b>'+esc(nm)+'</b><small>'+fmtTL(p.fiyat)+' '+esc(t('sh.vat'))+'</small></span><button type="button" data-rm="'+id+'" aria-label="'+esc(t('sh.rmA',{x:nm}))+'">'+esc(t('sh.rm'))+'</button></li>'}).join('')+'</ul>'+
   '<dl class="sh-tot"><dt>'+esc(t('sh.sub'))+'</dt><dd>'+money(T2.sub)+'</dd><dt>'+esc(t('sh.kdv',{r:Math.round(KDV_ORAN*100)}))+'</dt><dd>'+money(T2.k)+'</dd><dt class="sh-t">'+esc(t('sh.tot'))+'</dt><dd class="sh-t">'+money(T2.tot)+'</dd></dl>'+
   '<button type="button" class="btn go" data-shgo="2">'+esc(t('sh.go'))+'</button>'};
const shRenderSel=()=>{const id=CART[0];if(!id)return;const p=prodBy(id),nm=t('sh.name',{l:id}),T2=shTotals();
  $('#dCartT').textContent=t('sh.cT');
  $('#shSel').innerHTML='<ul class="sh-lines"><li style="--c:var('+p.c+')"><span class="lv-t" aria-hidden="true">'+id+'</span><span><b>'+esc(nm)+'</b><small>'+esc(t('sh.d.'+id))+'</small></span></li></ul>'+
   '<dl class="sh-tot"><dt>'+esc(t('sh.price'))+'</dt><dd>'+money(T2.sub)+'</dd><dt>'+esc(t('sh.kdv',{r:Math.round(KDV_ORAN*100)}))+'</dt><dd>'+money(T2.k)+'</dd><dt class="sh-t">'+esc(t('sh.tot'))+'</dt><dd class="sh-t">'+money(T2.tot)+'</dd></dl>'};
const shOpen=()=>{clearTimeout(shT);if(!CART.length)return;shShow(shStep<2||shStep===5?2:shStep);openD(dCart)};
$('#shop').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=b.dataset.add;
  CART=[id];shStep=2;shOpen();$('#s-ad').focus()});
dCart.addEventListener('click',e=>{const r=e.target.closest('[data-rm]');if(r){CART=CART.filter(x=>x!==r.dataset.rm);cartSave();renderShop();shRenderA();return}
  const g=e.target.closest('[data-shgo]');if(g){if(g.dataset.shgo==='2'&&!CART.length)return;shShow(+g.dataset.shgo);const f=dCart.querySelector('form:not([hidden]) input');f&&f.focus()}});
dCart.querySelectorAll('[name=sinv]').forEach(r=>r.addEventListener('change',()=>{const k=dCart.querySelector('[name=sinv]:checked').value==='k';$('#sTcL').hidden=k;$('#sVknL').hidden=!k}));
$('#shB').addEventListener('submit',e=>{e.preventDefault();const ad=$('#s-ad'),ml=$('#s-mail'),tl=$('#s-tel'),tc=$('#s-tc'),vk=$('#s-vkn'),k=dCart.querySelector('[name=sinv]:checked').value==='k';
  const tel=tl.value.replace(/\D/g,'').replace(/^0/,'').replace(/^90(?=\d{10}$)/,'');
  const chk=[[ad,ad.value.trim().split(/\s+/).filter(Boolean).length<2,'sh.e1'],[ml,!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ml.value.trim()),'sh.e2'],[tl,!/^5\d{9}$/.test(tel),'sh.e3'],
    k?[vk,vk.value.trim().length<4,'sh.e5']:[tc,!/^\d{11}$/.test(tc.value.trim()),'sh.e4']];
  chk.forEach(([el,b])=>inv(el,b));const f=chk.find(x=>x[1]);$('#shBErr').textContent=f?t(f[2]):'';if(f){f[0].focus();return}
  shShow(3);const l=$('#lgList button');l&&l.focus()});
const kNum=$('#k-num'),kExp=$('#k-exp'),kCvc=$('#k-cvc');
kNum.addEventListener('input',()=>{const d=kNum.value.replace(/\D/g,'').slice(0,19);kNum.value=d.replace(/(.{4})/g,'$1 ').trim();$('#kBrand').textContent=brandOf(d)});
kExp.addEventListener('input',()=>{const d=kExp.value.replace(/\D/g,'').slice(0,4);kExp.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d});
kCvc.addEventListener('input',()=>{kCvc.value=kCvc.value.replace(/\D/g,'').slice(0,4)});
$('#shC').addEventListener('submit',e=>{e.preventDefault();if(!lgAll()){shShow(3);return}const nm=$('#k-name'),d=kNum.value.replace(/\D/g,''),ex=kExp.value.match(/^(\d{2})\/(\d{2})$/);
  const now=new Date(),expBad=!ex||+ex[1]<1||+ex[1]>12||new Date(2000+ +ex[2],+ex[1],1)<=new Date(now.getFullYear(),now.getMonth(),1);
  const chk=[[nm,nm.value.trim().length<3,'p.eH'],[kNum,d.length<13||!luhn(d),'p.eN'],[kExp,expBad,'p.eX'],[kCvc,!/^\d{3,4}$/.test(kCvc.value),'p.eC']];
  chk.forEach(([el,b])=>inv(el,b));const f=chk.find(x=>x[1]);$('#shCErr').textContent=f?t(f[2]):'';if(f){f[0].focus();return}
  const T2=shTotals(),who=$('#s-ad').value.trim().split(/\s+/)[0],mail=$('#s-mail').value.trim(),items=CART.slice();
  e.target.reset();$('#kBrand').textContent='';
  const acc=LG_KEYS.map(k=>({belge:k,surum:LG_V,onay:LG_ACC[k]}));/* canlıda: acc + sipariş + alıcı bilgisi sunucuya kaydedilir, sözleşme PDF'i alıcıya e-postalanır */
  $('#shD').innerHTML='<div class="center"><div class="spin" aria-hidden="true"></div><p>'+esc(t('p.wait'))+'</p></div>';shShow(5);
  shT=setTimeout(()=>{const ref='VAO-'+now.toISOString().slice(0,10).replace(/-/g,'')+'-'+(Math.floor(Math.random()*9000)+1000);
    CART=[];cartSave();renderShop();
    $('#shD').innerHTML='<div class="center"><div class="okmark" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h4 class="sh-h4">'+esc(t('sh.ok'))+'</h4><p>'+esc(t('sh.okP',{n:who,m:mail}))+'</p></div>'+
      '<dl class="kv"><dt>'+esc(t('sh.ref'))+'</dt><dd>'+ref+'</dd><dt>'+esc(t('sh.tot'))+'</dt><dd>'+money(T2.tot)+'</dd><dt>'+esc(t('sh.cart'))+'</dt><dd>'+esc(items.map(id=>t('sh.name',{l:id})).join(', '))+'</dd><dt>'+esc(t('sh.lRec'))+'</dt><dd>'+esc(acc.map(a=>LG_DOCS[a.belge][0]).join(', '))+' ('+esc(LG_V)+')</dd></dl>'+
      '<p class="demo">'+esc(t('sh.demo'))+'</p><button type="button" class="btn go" data-close>'+esc(t('sh.close'))+'</button>';
    LG_ACC={};LG_SIG='';shStep=2;const b=$('#shD button');b&&b.focus()},RM?300:1600)});
dCart.addEventListener('close',()=>{clearTimeout(shT);if(shStep===5)shStep=2});
renderShop();onLang.push(()=>{renderShop();if(dCart.open&&shStep<5)shShow(shStep)});

/* ===== YKS → Almanya hesaplayıcı (ana sayfa #yks-hesap + ayrı sayfa #universite) =====
   Not çevirme: modifiye Bavyera formülü N = 1 + 3·(Nmax − Nd)/(Nmax − Nmin); Türk lise diploması Nmax=100, Nmin=50.
   Erişim yolu: Almanya'nın Türkiye temsilcilikleri bilgi notu (18.08.2025): YKS'de 180 üzeri puan + bir lisans programına yerleşme
   → aynı/benzer alanda doğrudan başvuru; aksi halde genellikle Studienkolleg. Belgeler: uni-assist Türkiye sayfası.
   UNIS: yalnızca olgusal alanlar (kısa ad, ad, şehir, eyalet, U=üniversite / H=FH-HAW, resmî alan adı, fakülte alanları).
   NC, kontenjan ve kabul garantisi bilerek yok; eklenecekse resmî kaynaktan ve yıl belirtilerek eklenmeli. */
Object.assign(T.tr,{"n.sc":"Sınavlar","n.uni":"Üniversite","sc.line":"Sertifika sınavlarına hazırlık ve üyelere açık çalışma dosyaları ayrı sayfalarda.","sc.go":"Sınav hazırlığı","sc.h":"Sınavlar ve çalışma","sc.sub":"Sertifika, dosya, deneme sınavı","sc.l":"Hangi sertifikanın hangi hedefe uyduğunu inceleyin. Üye girişi yaptıktan sonra çalışma kâğıtlarına ve süreli deneme sınavlarına buradan ulaşırsınız.","uc.k":"YKS → Almanya","uc.hh":"Diploma notunuz Almanya'da kaç eder?","uc.hl":"Lise diploma notunuzu Alman not sistemine çevirin, YKS sonucunuza göre başvuru yolunuzu görün. Sonra alanınıza uygun üniversiteleri ve başvuru adımlarını inceleyin.","uc.disc1":"Bilgilendirme amaçlıdır. Kesin değerlendirmeyi başvurduğunuz üniversite veya uni-assist yapar.","uc.dip":"Lise diploma notu (50–100)","uc.dipph":"örn. 84,5","uc.tur":"YKS puan türü","uc.yks":"YKS puanı","uc.yksph":"örn. 312,40","uc.say":"Sayısal (SAY)","uc.ea":"Eşit ağırlık (EA)","uc.soz":"Sözel (SÖZ)","uc.dl":"Yabancı dil (DİL)","uc.yer":"YKS ile Türkiye'de bir lisans programına yerleştim","uc.alan":"İlgilendiğiniz alan","uc.a.muh":"Mühendislik","uc.a.bil":"Bilgisayar / bilişim","uc.a.fen":"Fen ve matematik","uc.a.tip":"Tıp ve sağlık","uc.a.iib":"İktisat ve işletme","uc.a.hukuk":"Hukuk","uc.a.sos":"Sosyal ve beşeri bilimler","uc.a.dil":"Dil ve edebiyat","uc.see":"Uygun üniversiteleri gör","uc.empty":"Diploma notunuzu girin; Alman not karşılığı burada görünür.","uc.low":"Diploma notu 50'nin altında görünüyor. Türk lise diplomasında geçme notu 50'dir.","uc.gLab":"Alman notu","uc.rDir":"Doğrudan başvuru olası","uc.rDirM":"Yerleştiğiniz bölüme ve benzer alanlara doğrudan başvurabilirsiniz.","uc.rSk":"Studienkolleg yolu","uc.rSkM":"Genellikle önce Studienkolleg ve Feststellungsprüfung gerekir. Alanınıza uygun kurs: {k}-Kurs.","uc.rNone":"YKS puanınızı girin; başvuru yolunuzu gösterelim.","uc.b1":"Çok güçlü bir not. Kontenjanı sınırlı (NC) programlarda da rekabet edebilirsiniz.","uc.b2":"İyi bir not. Birçok programa başvurabilirsiniz; NC'li programlarda o yılın sınır notu belirleyicidir.","uc.b3":"Kontenjan sınırı olmayan (zulassungsfrei) programlara ağırlık vermenizi öneririz.","uc.obp":"OBP girdiniz, 5'e bölündü","up.h":"YKS'den Almanya'ya","up.sub":"Notunuz, yolunuz, üniversiteniz","up.l":"Üç adımda ilerleyin: diploma notunuzu çevirin, alanınıza uygun devlet üniversitelerini görün, başvuru planınızı çıkarın.","up.s1":"Hesapla","up.s2":"Üniversiteler","up.s3":"Başvuru","up.h1":"1. Notunuzu hesaplayın","up.p1":"Almanya'daki üniversiteler yabancı notları çoğunlukla modifiye Bavyera formülüyle çevirir: N = 1 + 3 × (en yüksek not − sizin notunuz) / (en yüksek not − geçme notu). Türk lise diplomasında en yüksek not 100, geçme notu 50'dir. Alman sisteminde 1,0 en iyi, 4,0 geçer nottur.","up.p1b":"YKS puanı Alman notuna eklenmez; doğrudan başvurabileceğinizi ya da önce Studienkolleg gerekip gerekmediğini belirler. Almanya'nın Türkiye temsilciliklerinin bilgi notuna göre doğrudan başvuru için YKS'de 180'in üzerinde puan ve bir lisans programına yerleşmiş olmak gerekir.","up.h2":"2. Alanınıza uygun üniversiteler","uc.tip":"Tür","uc.tAll":"Hepsi","uc.tU":"Üniversite","uc.tH":"Uygulamalı bilimler (FH/HAW)","uc.ey":"Eyalet","uc.eyAll":"Tüm eyaletler","uc.lPre":"Önce 1. adımda diploma notunuzu girin; liste notunuza ve alanınıza göre açılır.","uc.lInfo":"{a}: {n} devlet yükseköğretim kurumu · Alman notunuz {g}","uc.lNote":"Liste, seçtiğiniz alanda fakültesi olan devlet üniversitelerinden bir seçkidir. Kontenjan ve sınır notları (NC) her yıl ve bölüme göre değiştiği için burada gösterilmez; bölümün güncel şartlarını üniversitenin sitesinden kontrol edin.","uc.lNone":"Bu filtrelerle sonuç yok. Türü veya eyaleti değiştirin.","uc.cDir":"Doğrudan başvuru olası","uc.cSk":"Önce Studienkolleg ({k})","uc.site":"Resmî site","uc.add":"Listeme ekle","uc.added":"Listemde ✓","up.h3":"3. Başvuru adımları","uc.selH":"Seçtiğiniz üniversiteler","uc.selNone":"Henüz seçim yok. 2. adımdaki listeden “Listeme ekle” ile ekleyin.","st1h":"Almanca seviyenizi belgeleyin","st1p":"Almanca lisans programları çoğunlukla C1 düzeyinde belge ister (örneğin DSH-2, TestDaF'ta her bölümden 4 veya Goethe C1). Studienkolleg için genellikle daha düşük bir seviye yeterlidir; kurumun istediği düzeyi kontrol edin.","st2h":"Belgelerinizi hazırlayın","st2p":"Belgeler noter onaylı olmalı ve yeminli tercüman tarafından tercüme edilmelidir. Yandaki listeyi işaretleyerek ilerleyin.","st3h":"Başvuru kanalını öğrenin","st3p":"Birçok üniversite başvuruları uni-assist üzerinden alır, bazıları kendi portalını kullanır. Seçtiğiniz bölümün sayfasında hangisinin geçerli olduğunu kontrol edin.","st4h":"Son tarihleri kaçırmayın","st4p":"Bilgi notuna göre kış dönemi için genellikle 15 Temmuz, yaz dönemi için 15 Ocak. Bazı bölümler yalnızca kışın başlar ya da farklı tarihler uygular.","st5h":"Kabulden sonra vize","st5p":"Kabul mektubuyla öğrenci vizesine başvurursunuz. Bloke hesap tutarı ve diğer şartlar için Almanya'nın Türkiye temsilciliklerinin güncel bilgisine bakın.","docH":"Belge listesi","docN":"{n} / 6 hazır","d1":"Lise diploması (noter onaylı suret ve yeminli tercüme)","d2":"ÖSYM YKS yerleştirme sonuç belgesi (üniversite, fakülte ve puan türü görünür)","d3":"Transkript, Türkiye'de bir üniversiteye kayıtlıysanız (tercihen e-Devlet'ten)","d4":"Almanca dil belgesi","d5":"Almanca veya İngilizce özgeçmiş (CV)","d6":"Anadolu teknik veya imam hatip lisesi mezunuysanız son 4 yılın not dökümü","uc.ctaH":"Planınızı birlikte netleştirelim","uc.ctaP":"Hesaplamanız ve seçtiğiniz üniversiteler ön kayıt formuna aktarılır; Almanya eğitim danışmanlığı için sizi arayalım.","uc.send":"Planımı ön kayıt formuna aktar","uc.msg":"YKS → Almanya planım: diploma notu {d} (Alman notu {g}), YKS {tur} {y}, yerleşme: {yer}. Alan: {a}. Seçtiğim üniversiteler: {l}.","uc.yes":"var","uc.no":"yok","uc.none":"henüz yok","uc.srcH":"Kaynaklar","src1":"Almanya'nın Türkiye temsilcilikleri: Türk öğrenci adayları için bilgi notu (güncelleme 18.08.2025)","src2":"uni-assist: Türkiye'den başvuranlar için istenen belgeler","src3":"TUM: Bavyera formülüyle not çevirme","src4":"DAAD kabul veritabanı (Zulassungsdatenbank)","src5":"KMK anabin veritabanı","uc.disc":"Bu modül bilgilendirme amaçlıdır ve kabul garantisi vermez. Not çevirme ve erişim kuralları üniversiteye ve yıla göre değişebilir; kesin kararı başvurduğunuz üniversite veya uni-assist verir."});Object.assign(T.de,{"n.sc":"Prüfungen","n.uni":"Studium","sc.line":"Prüfungsvorbereitung und die Lernmaterialien für Mitglieder finden Sie auf einer eigenen Seite.","sc.go":"Prüfungsvorbereitung","sc.h":"Prüfungen und Lernen","sc.sub":"Zertifikate, Materialien, Probeprüfungen","sc.l":"Sehen Sie, welches Zertifikat zu welchem Ziel passt. Nach der Anmeldung finden Sie hier Arbeitsblätter und Probeprüfungen mit Zeitlimit.","uc.k":"YKS → Deutschland","uc.hh":"Was ist Ihr Abschlusszeugnis in Deutschland wert?","uc.hl":"Rechnen Sie Ihre Lise-Diplom-Note in das deutsche Notensystem um und sehen Sie anhand Ihres YKS-Ergebnisses Ihren Zugangsweg. Danach finden Sie passende Hochschulen und die Bewerbungsschritte.","uc.disc1":"Nur zur Information. Verbindlich entscheidet die Hochschule oder uni-assist.","uc.dip":"Lise-Diplom-Note (50–100)","uc.dipph":"z. B. 84,5","uc.tur":"YKS-Punkttyp","uc.yks":"YKS-Punktzahl","uc.yksph":"z. B. 312,40","uc.say":"Naturwissenschaftlich (SAY)","uc.ea":"Gleichgewichtet (EA)","uc.soz":"Sprachlich-sozial (SÖZ)","uc.dl":"Fremdsprache (DİL)","uc.yer":"Ich habe über die YKS einen Bachelorstudienplatz in der Türkei erhalten","uc.alan":"Fachrichtung","uc.a.muh":"Ingenieurwesen","uc.a.bil":"Informatik","uc.a.fen":"Naturwissenschaften und Mathematik","uc.a.tip":"Medizin und Gesundheit","uc.a.iib":"Wirtschaft","uc.a.hukuk":"Rechtswissenschaft","uc.a.sos":"Sozial- und Geisteswissenschaften","uc.a.dil":"Sprach- und Literaturwissenschaft","uc.see":"Passende Hochschulen ansehen","uc.empty":"Geben Sie Ihre Diplom-Note ein; hier erscheint die deutsche Note.","uc.low":"Die Note liegt unter 50. Beim türkischen Lise Diploması ist 50 die Bestehensgrenze.","uc.gLab":"Deutsche Note","uc.rDir":"Direkter Zugang möglich","uc.rDirM":"Sie können sich direkt für Ihr zugewiesenes Fach und verwandte Fächer bewerben.","uc.rSk":"Weg über das Studienkolleg","uc.rSkM":"In der Regel sind zuerst Studienkolleg und Feststellungsprüfung nötig. Passender Kurs: {k}-Kurs.","uc.rNone":"Geben Sie Ihre YKS-Punktzahl ein, dann zeigen wir Ihren Zugangsweg.","uc.b1":"Sehr starke Note. Auch in zulassungsbeschränkten (NC) Studiengängen sind Sie konkurrenzfähig.","uc.b2":"Gute Note. Viele Studiengänge stehen offen; bei NC-Fächern entscheidet der Grenzwert des jeweiligen Jahres.","uc.b3":"Konzentrieren Sie sich am besten auf zulassungsfreie Studiengänge.","uc.obp":"OBP eingegeben, durch 5 geteilt","up.h":"Von der YKS nach Deutschland","up.sub":"Ihre Note, Ihr Weg, Ihre Hochschule","up.l":"In drei Schritten: Note umrechnen, passende staatliche Hochschulen finden, Bewerbung planen.","up.s1":"Berechnen","up.s2":"Hochschulen","up.s3":"Bewerbung","up.h1":"1. Note berechnen","up.p1":"Deutsche Hochschulen rechnen ausländische Noten meist mit der modifizierten bayerischen Formel um: N = 1 + 3 × (beste Note − Ihre Note) / (beste Note − Bestehensgrenze). Beim türkischen Lise Diploması ist 100 die beste Note und 50 die Bestehensgrenze. In Deutschland ist 1,0 die beste und 4,0 die schlechteste bestandene Note.","up.p1b":"Die YKS-Punktzahl fließt nicht in die deutsche Note ein; sie entscheidet, ob Sie direkt Zugang haben oder zuerst ein Studienkolleg brauchen. Laut Merkblatt der deutschen Auslandsvertretungen in der Türkei setzt der direkte Zugang mehr als 180 YKS-Punkte und einen zugewiesenen Bachelorstudienplatz voraus.","up.h2":"2. Passende Hochschulen","uc.tip":"Art","uc.tAll":"Alle","uc.tU":"Universität","uc.tH":"Hochschule für angewandte Wissenschaften (FH/HAW)","uc.ey":"Bundesland","uc.eyAll":"Alle Bundesländer","uc.lPre":"Geben Sie zuerst in Schritt 1 Ihre Diplom-Note ein; die Liste richtet sich nach Note und Fachrichtung.","uc.lInfo":"{a}: {n} staatliche Hochschulen · Ihre deutsche Note {g}","uc.lNote":"Die Liste ist eine Auswahl staatlicher Hochschulen mit einer Fakultät in der gewählten Fachrichtung. Zulassungszahlen und NC-Werte ändern sich jedes Jahr und je Studiengang und werden hier nicht angezeigt; prüfen Sie die aktuellen Voraussetzungen auf der Website der Hochschule.","uc.lNone":"Keine Treffer mit diesen Filtern. Ändern Sie Art oder Bundesland.","uc.cDir":"Direkter Zugang möglich","uc.cSk":"Zuerst Studienkolleg ({k})","uc.site":"Offizielle Website","uc.add":"Merken","uc.added":"Gemerkt ✓","up.h3":"3. Bewerbungsschritte","uc.selH":"Ihre gemerkten Hochschulen","uc.selNone":"Noch keine Auswahl. Fügen Sie Hochschulen in Schritt 2 mit „Merken“ hinzu.","st1h":"Deutschkenntnisse nachweisen","st1p":"Deutschsprachige Bachelorstudiengänge verlangen meist einen Nachweis auf C1-Niveau (z. B. DSH-2, TestDaF mit 4 in allen Teilen oder Goethe C1). Für das Studienkolleg genügt meist ein niedrigeres Niveau; prüfen Sie die Anforderungen.","st2h":"Unterlagen vorbereiten","st2p":"Unterlagen müssen notariell beglaubigt und von einem vereidigten Übersetzer übersetzt sein. Haken Sie die Liste nebenan ab.","st3h":"Bewerbungsweg klären","st3p":"Viele Hochschulen nehmen Bewerbungen über uni-assist an, andere über ein eigenes Portal. Prüfen Sie auf der Seite des Studiengangs, was gilt.","st4h":"Fristen beachten","st4p":"Laut Merkblatt meist 15. Juli für das Wintersemester und 15. Januar für das Sommersemester. Manche Studiengänge beginnen nur im Winter oder haben andere Fristen.","st5h":"Visum nach der Zulassung","st5p":"Mit dem Zulassungsbescheid beantragen Sie das Studentenvisum. Den Betrag für das Sperrkonto und weitere Voraussetzungen nennen die deutschen Auslandsvertretungen in der Türkei.","docH":"Checkliste Unterlagen","docN":"{n} / 6 bereit","d1":"Lise Diploması (beglaubigte Kopie und vereidigte Übersetzung)","d2":"ÖSYM-Bescheid über die YKS-Platzierung (mit Hochschule, Fakultät und Punkttyp)","d3":"Transcript, falls Sie in der Türkei immatrikuliert sind (möglichst aus e-Devlet)","d4":"Deutsch-Sprachnachweis","d5":"Lebenslauf auf Deutsch oder Englisch","d6":"Bei Anadolu-Teknik- oder İmam-Hatip-Lisesi: Notenübersicht der letzten 4 Jahre","uc.ctaH":"Planen wir gemeinsam","uc.ctaP":"Ihre Berechnung und Ihre gemerkten Hochschulen werden in das Voranmeldeformular übernommen; wir rufen Sie zur Studienberatung an.","uc.send":"Plan ins Voranmeldeformular übernehmen","uc.msg":"Mein YKS → Deutschland-Plan: Diplom-Note {d} (deutsche Note {g}), YKS {tur} {y}, Studienplatz: {yer}. Fachrichtung: {a}. Gemerkte Hochschulen: {l}.","uc.yes":"ja","uc.no":"nein","uc.none":"noch keine","uc.srcH":"Quellen","src1":"Deutsche Auslandsvertretungen in der Türkei: Merkblatt für türkische Studienbewerber (Stand 18.08.2025)","src2":"uni-assist: Unterlagen für Bewerber aus der Türkei","src3":"TUM: Notenumrechnung mit der bayerischen Formel","src4":"DAAD-Zulassungsdatenbank","src5":"KMK-Datenbank anabin","uc.disc":"Dieses Modul dient nur der Information und ist keine Zulassungsgarantie. Umrechnung und Zugangsregeln können je nach Hochschule und Jahr abweichen; verbindlich entscheidet die Hochschule oder uni-assist."});Object.assign(T.en,{"n.sc":"Exams","n.uni":"University","sc.line":"Exam preparation and the members-only study materials now have their own page.","sc.go":"Exam preparation","sc.h":"Exams and study","sc.sub":"Certificates, materials, mock exams","sc.l":"See which certificate fits which goal. Once signed in, you will find worksheets and timed mock exams here.","uc.k":"YKS → Germany","uc.hh":"What is your diploma grade worth in Germany?","uc.hl":"Convert your Lise diploma grade to the German scale and see your access route based on your YKS result. Then explore matching universities and the application steps.","uc.disc1":"For information only. The final decision lies with the university or uni-assist.","uc.dip":"Lise diploma grade (50–100)","uc.dipph":"e.g. 84.5","uc.tur":"YKS score type","uc.yks":"YKS score","uc.yksph":"e.g. 312.40","uc.say":"Science (SAY)","uc.ea":"Equal weight (EA)","uc.soz":"Verbal (SÖZ)","uc.dl":"Foreign language (DİL)","uc.yer":"I was placed in a bachelor's programme in Türkiye through the YKS","uc.alan":"Field of study","uc.a.muh":"Engineering","uc.a.bil":"Computer science","uc.a.fen":"Science and mathematics","uc.a.tip":"Medicine and health","uc.a.iib":"Economics and business","uc.a.hukuk":"Law","uc.a.sos":"Social sciences and humanities","uc.a.dil":"Languages and literature","uc.see":"See matching universities","uc.empty":"Enter your diploma grade; the German equivalent appears here.","uc.low":"The grade is below 50. On the Turkish Lise diploma, 50 is the pass mark.","uc.gLab":"German grade","uc.rDir":"Direct access possible","uc.rDirM":"You can apply directly for the subject you were placed in and related fields.","uc.rSk":"Studienkolleg route","uc.rSkM":"Usually a Studienkolleg and the Feststellungsprüfung come first. Matching course: {k}-Kurs.","uc.rNone":"Enter your YKS score to see your access route.","uc.b1":"A very strong grade. You can compete for restricted-admission (NC) programmes too.","uc.b2":"A good grade. Many programmes are open to you; for NC programmes, that year's cut-off decides.","uc.b3":"We suggest focusing on programmes without admission restrictions (zulassungsfrei).","uc.obp":"OBP entered, divided by 5","up.h":"From the YKS to Germany","up.sub":"Your grade, your route, your university","up.l":"Three steps: convert your grade, see matching public universities, plan your application.","up.s1":"Calculate","up.s2":"Universities","up.s3":"Apply","up.h1":"1. Calculate your grade","up.p1":"German universities usually convert foreign grades with the modified Bavarian formula: N = 1 + 3 × (best grade − your grade) / (best grade − pass mark). On the Turkish Lise diploma the best grade is 100 and the pass mark is 50. In Germany 1.0 is the best grade and 4.0 the lowest pass.","up.p1b":"Your YKS score is not added to the German grade; it decides whether you have direct access or need a Studienkolleg first. According to the information sheet of the German missions in Türkiye, direct access requires more than 180 YKS points and a placement in a bachelor's programme.","up.h2":"2. Universities for your field","uc.tip":"Type","uc.tAll":"All","uc.tU":"University","uc.tH":"University of applied sciences (FH/HAW)","uc.ey":"State","uc.eyAll":"All states","uc.lPre":"First enter your diploma grade in step 1; the list follows your grade and field.","uc.lInfo":"{a}: {n} public institutions · your German grade {g}","uc.lNote":"This is a selection of public universities with a faculty in your chosen field. Places and NC cut-offs change every year and by programme, so they are not shown here; check current requirements on the university's website.","uc.lNone":"No results with these filters. Change the type or state.","uc.cDir":"Direct access possible","uc.cSk":"Studienkolleg first ({k})","uc.site":"Official website","uc.add":"Add to my list","uc.added":"On my list ✓","up.h3":"3. Application steps","uc.selH":"Your selected universities","uc.selNone":"Nothing selected yet. Use “Add to my list” in step 2.","st1h":"Prove your German level","st1p":"German-taught bachelor's programmes usually ask for C1 (e.g. DSH-2, TestDaF with 4 in every part or Goethe C1). A Studienkolleg usually accepts a lower level; check what the institution requires.","st2h":"Prepare your documents","st2p":"Documents must be notarised and translated by a sworn translator. Tick off the list alongside.","st3h":"Find the application channel","st3p":"Many universities take applications through uni-assist, others through their own portal. Check the programme page to see which applies.","st4h":"Mind the deadlines","st4p":"According to the information sheet, usually 15 July for the winter semester and 15 January for the summer semester. Some programmes start only in winter or use other dates.","st5h":"Visa after admission","st5p":"With your admission letter you apply for a student visa. For the blocked-account amount and other requirements, see the German missions in Türkiye.","docH":"Document checklist","docN":"{n} / 6 ready","d1":"Lise diploma (notarised copy and sworn translation)","d2":"ÖSYM YKS placement result (showing university, faculty and score type)","d3":"Transcript, if you are enrolled at a university in Türkiye (ideally from e-Devlet)","d4":"German language certificate","d5":"CV in German or English","d6":"For Anadolu technical or imam hatip schools: grades of the last 4 years","uc.ctaH":"Let's refine your plan together","uc.ctaP":"Your calculation and selected universities are copied into the pre-registration form, and we will call you for study-in-Germany advice.","uc.send":"Copy my plan to the form","uc.msg":"My YKS → Germany plan: diploma grade {d} (German grade {g}), YKS {tur} {y}, placement: {yer}. Field: {a}. Selected universities: {l}.","uc.yes":"yes","uc.no":"no","uc.none":"none yet","uc.srcH":"Sources","src1":"German missions in Türkiye: information sheet for Turkish applicants (updated 18.08.2025)","src2":"uni-assist: documents for applicants from Türkiye","src3":"TUM: grade conversion with the Bavarian formula","src4":"DAAD admission database","src5":"KMK anabin database","uc.disc":"This module is for information only and is not a guarantee of admission. Conversion and access rules can differ by university and year; the final decision lies with the university or uni-assist."});
Object.assign(T.tr,{"uc.ncH":"Taban not","uc.ncAll":"NC'siz: tüm başvuranlar kabul edildi","uc.ncNone":"Bu alanda yayımlanmış taban not bulunamadı.","uc.ncAllL":"Tüm NC değerleri","uc.ncSrc":"kaynak","uc.fitY":"Notunuz bu sınırın içinde","uc.fitN":"Notunuz bu sınırın dışında","uc.fit":"Yalnızca notumun yettiği ya da NC'siz olanları göster","uc.lInfo":"{a}: {n} kurum · taban notu olan {d} · notunuzun yettiği {f} · Alman notunuz {g}","uc.lNote":"Taban notlar, üniversitelerin ya da studis-online.de'nin yayımladığı son sınır notlarıdır; yıl ve kaynak her kartta yazar. Bu notlar Almanya'da lise bitirenlerin not kontenjanı içindir. Türkiye'den başvurular çoğunlukla ayrı yabancı öğrenci kontenjanında değerlendirilir; değerler her yıl değişir ve fikir vermek içindir.","src6":"studis-online.de: üniversitelere göre NC değerleri","src7":"Universität Münster: Auswahlgrenzen WiSe 2026/27","src8":"Universität Duisburg-Essen: NC sonuçları WiSe 2026/27","uc.lNone":"Bu filtrelerle sonuç yok. Türü, eyaleti ya da “yalnızca notumun yettiği” seçeneğini değiştirin."});Object.assign(T.de,{"uc.ncH":"NC","uc.ncAll":"Zulassungsfrei: alle Bewerbungen zugelassen","uc.ncNone":"Für diese Fachrichtung wurde kein veröffentlichter NC gefunden.","uc.ncAllL":"Alle NC-Werte","uc.ncSrc":"Quelle","uc.fitY":"Ihre Note liegt innerhalb","uc.fitN":"Ihre Note liegt außerhalb","uc.fit":"Nur Hochschulen zeigen, für die meine Note reicht oder die zulassungsfrei sind","uc.lInfo":"{a}: {n} Hochschulen · mit NC-Wert {d} · Note reicht bei {f} · Ihre deutsche Note {g}","uc.lNote":"Die NC-Werte sind die zuletzt veröffentlichten Grenzwerte der Hochschulen bzw. von studis-online.de; Jahr und Quelle stehen auf jeder Karte. Sie gelten für die Abiturbestenquote deutscher Bewerbender. Bewerbungen aus der Türkei werden meist in einer eigenen Quote für internationale Studierende bewertet; die Werte ändern sich jährlich und dienen nur zur Orientierung.","src6":"studis-online.de: NC-Werte nach Hochschule","src7":"Universität Münster: Auswahlgrenzen WiSe 2026/27","src8":"Universität Duisburg-Essen: Verfahrensergebnisse WiSe 2026/27","uc.lNone":"Keine Treffer. Ändern Sie Art, Bundesland oder die Option „Nur wenn meine Note reicht“."});Object.assign(T.en,{"uc.ncH":"NC cut-off","uc.ncAll":"No cut-off: all applicants admitted","uc.ncNone":"No published cut-off found for this field.","uc.ncAllL":"All NC values","uc.ncSrc":"source","uc.fitY":"Your grade is within this cut-off","uc.fitN":"Your grade is outside this cut-off","uc.fit":"Only show universities where my grade is enough or there is no cut-off","uc.lInfo":"{a}: {n} institutions · {d} with a cut-off · your grade is enough at {f} · your German grade {g}","uc.lNote":"Cut-offs are the latest values published by the universities or by studis-online.de; the year and source are on each card. They apply to the grade quota for applicants with a German school-leaving certificate. Applications from Türkiye are usually assessed in a separate quota for international students; values change every year and are for orientation only.","src6":"studis-online.de: NC values by university","src7":"University of Münster: cut-offs WiSe 2026/27","src8":"University of Duisburg-Essen: admission results WiSe 2026/27","uc.lNone":"No results. Change the type, state or the “only where my grade is enough” option."});
/* Taban notlar (NC): [program, değer ("2,4" | "alle"), dönem, kaynak URL]. Kaynak: üniversitenin resmî tablosu ya da studis-online.de (2026-12-21 derlendi).
   Değerler Almanya lise mezunlarının not kontenjanı içindir; eksik alan = yayımlanmış değer bulunamadı (uydurulmaz). Her dönem güncellenmeli. */
const UNC={"lmu":{"bil":["Informatik mit integriertem Anwendungsfach (B.Sc.)","4,0","WiSe 2025/26","https://www.studis-online.de/studium/informatik/lmu-muenchen-35273/"],"fen":["Biologie (B.Sc.)","3,8","WiSe 2024/25 · 1. NRV","https://www.studis-online.de/studium/biologie/lmu-muenchen-966/"],"iib":["Betriebswirtschaftslehre (B.Sc.)","1,9","WiSe 2025/26","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/lmu-muenchen-962/"],"hukuk":["Rechtswissenschaft (Staatsexamen)","2,7","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/lmu-muenchen-16786/"],"sos":["Psychologie (polyvalent) (B.Sc.)","1,0","WiSe 2025/26","https://www.studis-online.de/studium/psychologie/lmu-muenchen-16785/"]},"fau":{"sos":["Psychologie (polyvalent) (B.Sc.)","1,6","WiSe 2024/25","https://www.studis-online.de/studium/psychologie/fau-4053/"]},"rwth":{"fen":["Biologie (B.Sc.)","3,7","WiSe 2025/26 · 1. NRV","https://www.studis-online.de/studium/biologie/rwth-aachen-7522/"],"iib":["Betriebswirtschaftslehre / Business Administration (B.Sc.)","2,2","WiSe 2025/26 · 1. NRV","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/rwth-aachen-7519/"],"sos":["Psychologie (polyvalent) (B.Sc.)","1,2","WiSe 2024/25 · 1. NRV","https://www.studis-online.de/studium/psychologie/rwth-aachen-7611/"]},"koeln":{"bil":["Informatik (B.Sc.)","1,4","WiSe 2025/26","https://www.studis-online.de/studium/informatik/uni-koeln-38441/"],"fen":["Biologie (B.Sc.)","1,6","WiSe 2025/26","https://www.studis-online.de/studium/biologie/uni-koeln-3686/"],"iib":["Betriebswirtschaftslehre (B.Sc.)","1,2","WiSe 2025/26","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/uni-koeln-3685/"],"hukuk":["Rechtswissenschaft (Jura) (Staatsexamen)","1,2","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/uni-koeln-7223/"],"sos":["Sozialwissenschaften (B.Sc.)","1,4","WiSe 2025/26","https://www.studis-online.de/studium/sozialwissenschaften-sozialkunde/uni-koeln-2156/"]},"bonn":{"bil":["Informatik (B.Sc.)","2,0","WiSe 2025/26","https://www.studis-online.de/studium/informatik/uni-bonn-5028/"],"iib":["Wirtschaftswissenschaften (B.A.)","1,8","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftswissenschaften-oekonomie/uni-bonn-29803/"],"hukuk":["Rechtswissenschaft (Staatsexamen)","1,5","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/uni-bonn-5006/"],"sos":["Psychologie (polyvalent) (B.Sc.)","1,0","WiSe 2025/26","https://www.studis-online.de/studium/psychologie/uni-bonn-5009/"]},"muenster":{"iib":["Betriebswirtschaftslehre (B.Sc.)","2,4","WiSe 2026/27","https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html"],"bil":["Informatik (B.Sc.)","alle","WiSe 2026/27","https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html"],"hukuk":["Rechtswissenschaft (Staatsexamen)","1,8","WiSe 2026/27","https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html"],"fen":["Biowissenschaften (B.Sc.)","alle","WiSe 2026/27","https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html"],"sos":["Soziologie (B.A.)","alle","WiSe 2026/27","https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html"],"dil":["Anglistik/Amerikanistik (Zwei-Fach-B.A.)","alle","WiSe 2026/27","https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html"]},"rub":{"bil":["Angewandte Informatik (B.Sc.)","2,9","WiSe 2024/25","https://www.studis-online.de/studium/angewandte-informatik/uni-bochum-2247/"],"hukuk":["Rechtswissenschaft (Staatsexamen)","2,6","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/uni-bochum-5182/"],"sos":["Psychologie (polyvalent) (B.Sc.)","1,0","WiSe 2024/25","https://www.studis-online.de/studium/psychologie/uni-bochum-5180/"]},"tub":{"muh":["Bauingenieurwesen (B.Sc.)","2,3","WiSe 2025/26","https://www.studis-online.de/studium/bauingenieurwesen/tu-berlin-215/"],"bil":["Informatik (B.Sc.)","2,1","WiSe 2025/26","https://www.studis-online.de/studium/informatik/tu-berlin-13080/"]},"hu":{"bil":["Informatik (B.Sc.)","3,8","WiSe 2025/26 · 1. NRV","https://www.studis-online.de/studium/informatik/hu-berlin-3201/"],"iib":["Betriebswirtschaftslehre (B.Sc.)","2,0","WiSe 2025/26 · 1. NRV","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/hu-berlin-7587/"],"hukuk":["Rechtswissenschaft (Diplom)","1,7","WiSe 2025/26 · 1. NRV","https://www.studis-online.de/studium/rechtswissenschaft/hu-berlin-7556/"],"sos":["Sozialwissenschaften (B.A.)","1,9","WiSe 2025/26 · 1. NRV","https://www.studis-online.de/studium/sozialwissenschaften-sozialkunde/hu-berlin-7549/"]},"fu":{"bil":["Informatik (B.Sc.)","2,6","WiSe 2025/26","https://www.studis-online.de/studium/informatik/fu-berlin-18333/"],"fen":["Biologie (B.Sc.)","1,2","WiSe 2025/26","https://www.studis-online.de/studium/biologie/fu-berlin-2810/"],"iib":["Betriebswirtschaftslehre (B.Sc.)","1,6","WiSe 2025/26","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/fu-berlin-2807/"],"hukuk":["Rechtswissenschaft (Staatsexamen)","1,6","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/fu-berlin-3152/"],"sos":["Politikwissenschaft (B.A.)","1,1","WiSe 2025/26","https://www.studis-online.de/studium/politikwissenschaft/fu-berlin-31386/"]},"uhh":{"muh":["Wirtschaftsingenieurwesen (B.Sc.)","2,0","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftsingenieurwesen/uni-hamburg-11082/"],"bil":["Informatik (B.Sc.)","2,3","WiSe 2025/26","https://www.studis-online.de/studium/informatik/uni-hamburg-4615/"],"fen":["Biologie (B.Sc.)","2,3","WiSe 2025/26","https://www.studis-online.de/studium/biologie/uni-hamburg-4568/"],"iib":["Betriebswirtschaftslehre (B.Sc.)","2,0","WiSe 2025/26","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/uni-hamburg-21674/"],"hukuk":["Rechtswissenschaft (Staatsexamen)","1,7","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/uni-hamburg-15334/"],"sos":["Soziologie (B.A.)","2,2","WiSe 2025/26","https://www.studis-online.de/studium/soziologie/uni-hamburg-4679/"],"dil":["Deutsche Sprache und Literatur (B.A.)","2,6","WiSe 2025/26","https://www.studis-online.de/studium/germanistik/uni-hamburg-21676/"]},"tud":{"iib":["Wirtschaftswissenschaften (B.Sc.)","2,4","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftswissenschaften-oekonomie/tu-dresden-4102/"],"sos":["Psychologie (polyvalent) (B.Sc.)","1,0","WiSe 2025/26","https://www.studis-online.de/studium/psychologie/tu-dresden-4674/"]},"lei":{"bil":["Informatik (B.Sc.)","2,6","WiSe 2025/26","https://www.studis-online.de/studium/informatik/uni-leipzig-7117/"],"fen":["Biologie (B.Sc.)","1,6","WiSe 2025/26","https://www.studis-online.de/studium/biologie/uni-leipzig-7144/"],"iib":["Wirtschaftswissenschaften (B.Sc.)","2,0","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftswissenschaften-oekonomie/uni-leipzig-7142/"],"sos":["Soziologie (B.A.)","1,5","WiSe 2025/26","https://www.studis-online.de/studium/soziologie/uni-leipzig-16577/"],"dil":["Germanistik (B.A.)","2,3","WiSe 2025/26","https://www.studis-online.de/studium/germanistik/uni-leipzig-7123/"]},"gu":{"fen":["Biochemie (B.Sc.)","2,1","WiSe 2025/26","https://www.studis-online.de/studium/biochemie/uni-frankfurt-3922/"],"iib":["Wirtschaftswissenschaften (B.Sc.)","2,0","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftswissenschaften-oekonomie/uni-frankfurt-3921/"],"hukuk":["Rechtswissenschaft (Staatsexamen)","2,4","WiSe 2025/26","https://www.studis-online.de/studium/rechtswissenschaft/uni-frankfurt-3883/"],"sos":["Soziologie (B.A.)","3,2","WiSe 2025/26","https://www.studis-online.de/studium/soziologie/uni-frankfurt-11937/"]},"tuda":{"bil":["Wirtschaftsinformatik (B.Sc.)","2,5","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftsinformatik/tu-darmstadt-4524/"],"sos":["Psychologie (B.Sc.)","1,5","WiSe 2025/26","https://www.studis-online.de/studium/psychologie/tu-darmstadt-12889/"]},"luh":{"fen":["Biologie (B.Sc.)","2,2","WiSe 2025/26","https://www.studis-online.de/studium/biologie/uni-hannover-7500/"]},"goe":{"fen":["Biochemie (B.Sc.)","1,6","WiSe 2025/26","https://www.studis-online.de/studium/biochemie/uni-goettingen-13420/"],"sos":["Psychologie (polyvalent) (B.Sc.)","2,3","WiSe 2025/26","https://www.studis-online.de/studium/psychologie/uni-goettingen-3075/"]},"hm":{"muh":["Maschinenbau (B.Sc.)","3,8","WiSe 2025/26","https://www.studis-online.de/studium/maschinenbau/hs-muenchen-6716/"],"bil":["Informatik (B.Sc.)","2,2","WiSe 2025/26","https://www.studis-online.de/studium/informatik/hs-muenchen-6724/"],"iib":["Betriebswirtschaft (B.A.)","2,3","WiSe 2025/26","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/hs-muenchen-6736/"]},"thk":{"muh":["Bauingenieurwesen (B.Eng.)","1,6","WiSe 2025/26","https://www.studis-online.de/studium/bauingenieurwesen/th-koeln-7219/"],"bil":["Wirtschaftsinformatik (B.Sc.)","2,6","WiSe 2025/26","https://www.studis-online.de/studium/wirtschaftsinformatik/th-koeln-12256/"],"iib":["Betriebswirtschaftslehre (B.Sc.)","1,7","WiSe 2025/26","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/th-koeln-7215/"]},"hbrs":{"bil":["Wirtschaftsinformatik (B.Sc.)","3,4","WiSe 2024/25","https://www.studis-online.de/studium/wirtschaftsinformatik/hbrs-9814/"],"iib":["Betriebswirtschaft (B.Sc.)","2,7","WiSe 2024/25","https://www.studis-online.de/studium/betriebswirtschaftslehre-bwl/hbrs-1411/"]},"haw":{"bil":["Angewandte Informatik (B.Sc.)","2,5","WiSe 2025/26","https://www.studis-online.de/studium/angewandte-informatik/haw-hamburg-5721/"],"iib":["Logistik / Technische Betriebswirtschaftslehre (B.Sc.)","2,5","WiSe 2025/26","https://www.studis-online.de/studium/technische-betriebswirtschaftslehre/haw-hamburg-137/"]},"due":{"fen":["Biologie (B.Sc.)","alle","WiSe 2026/27","https://www.uni-due.de/imperia/md/content/studierendensekretariat/nc_262_ba.pdf"],"sos":["Globale und Transnationale Soziologie (B.A.)","alle","WiSe 2026/27","https://www.uni-due.de/imperia/md/content/studierendensekretariat/nc_262_ba.pdf"]}},UNC_ALL={"tum":"https://www.studis-online.de/hochschulen/tum/nc/","lmu":"https://www.studis-online.de/hochschulen/lmu-muenchen/nc/","fau":"https://www.studis-online.de/hochschulen/fau/nc/","rwth":"https://www.studis-online.de/hochschulen/rwth-aachen/nc/","koeln":"https://www.studis-online.de/hochschulen/uni-koeln/nc/","bonn":"https://www.studis-online.de/hochschulen/uni-bonn/nc/","rub":"https://www.studis-online.de/hochschulen/uni-bochum/nc/","tudo":"https://www.studis-online.de/hochschulen/tu-dortmund/nc/","kit":"https://www.studis-online.de/hochschulen/kit/nc/","hd":"https://www.studis-online.de/hochschulen/uni-heidelberg/nc/","stgt":"https://www.studis-online.de/hochschulen/uni-stuttgart/nc/","ma":"https://www.studis-online.de/hochschulen/uni-mannheim/nc/","tub":"https://www.studis-online.de/hochschulen/tu-berlin/nc/","hu":"https://www.studis-online.de/hochschulen/hu-berlin/nc/","fu":"https://www.studis-online.de/hochschulen/fu-berlin/nc/","uhh":"https://www.studis-online.de/hochschulen/uni-hamburg/nc/","tud":"https://www.studis-online.de/hochschulen/tu-dresden/nc/","lei":"https://www.studis-online.de/hochschulen/uni-leipzig/nc/","gu":"https://www.studis-online.de/hochschulen/uni-frankfurt/nc/","tuda":"https://www.studis-online.de/hochschulen/tu-darmstadt/nc/","luh":"https://www.studis-online.de/hochschulen/uni-hannover/nc/","goe":"https://www.studis-online.de/hochschulen/uni-goettingen/nc/","hm":"https://www.studis-online.de/hochschulen/hs-muenchen/nc/","fhac":"https://www.studis-online.de/hochschulen/fh-aachen/nc/","thk":"https://www.studis-online.de/hochschulen/th-koeln/nc/","fhdo":"https://www.studis-online.de/hochschulen/fh-dortmund/nc/","hbrs":"https://www.studis-online.de/hochschulen/hbrs/nc/","htw":"https://www.studis-online.de/hochschulen/htw-berlin/nc/","haw":"https://www.studis-online.de/hochschulen/haw-hamburg/nc/","fra":"https://www.studis-online.de/hochschulen/fra-uas/nc/","muenster":"https://www.uni-muenster.de/studieninteressierte/zulassung/auswahlgrenzen/bew_oertlich_auswahl_ws_2026-27.html","due":"https://www.uni-due.de/imperia/md/content/studierendensekretariat/nc_262_ba.pdf"};
const UNIS=[["tum","Technische Universität München","München","BY","U","tum.de","muh bil fen tip iib sos"],["lmu","Ludwig-Maximilians-Universität München","München","BY","U","lmu.de","bil fen tip iib hukuk sos dil"],["fau","Friedrich-Alexander-Universität Erlangen-Nürnberg","Erlangen","BY","U","fau.de","muh bil fen tip iib hukuk sos dil"],["rwth","RWTH Aachen","Aachen","NW","U","rwth-aachen.de","muh bil fen tip iib sos dil"],["koeln","Universität zu Köln","Köln","NW","U","uni-koeln.de","bil fen tip iib hukuk sos dil"],["bonn","Universität Bonn","Bonn","NW","U","uni-bonn.de","bil fen tip iib hukuk sos dil"],["muenster","Universität Münster","Münster","NW","U","uni-muenster.de","bil fen tip iib hukuk sos dil"],["due","Universität Duisburg-Essen","Duisburg / Essen","NW","U","uni-due.de","muh bil fen tip iib sos dil"],["rub","Ruhr-Universität Bochum","Bochum","NW","U","ruhr-uni-bochum.de","muh bil fen tip iib hukuk sos dil"],["tudo","Technische Universität Dortmund","Dortmund","NW","U","tu-dortmund.de","muh bil fen iib sos dil"],["kit","Karlsruher Institut für Technologie (KIT)","Karlsruhe","BW","U","kit.edu","muh bil fen iib sos dil"],["hd","Universität Heidelberg","Heidelberg","BW","U","uni-heidelberg.de","bil fen tip iib hukuk sos dil"],["stgt","Universität Stuttgart","Stuttgart","BW","U","uni-stuttgart.de","muh bil fen iib sos dil"],["ma","Universität Mannheim","Mannheim","BW","U","uni-mannheim.de","bil fen iib hukuk sos dil"],["tub","Technische Universität Berlin","Berlin","BE","U","tu.berlin","muh bil fen iib sos dil"],["hu","Humboldt-Universität zu Berlin","Berlin","BE","U","hu-berlin.de","bil fen tip iib hukuk sos dil"],["fu","Freie Universität Berlin","Berlin","BE","U","fu-berlin.de","bil fen tip iib hukuk sos dil"],["uhh","Universität Hamburg","Hamburg","HH","U","uni-hamburg.de","bil fen tip iib hukuk sos dil"],["tud","Technische Universität Dresden","Dresden","SN","U","tu-dresden.de","muh bil fen tip iib sos dil"],["lei","Universität Leipzig","Leipzig","SN","U","uni-leipzig.de","bil fen tip iib hukuk sos dil"],["gu","Goethe-Universität Frankfurt","Frankfurt am Main","HE","U","uni-frankfurt.de","bil fen tip iib hukuk sos dil"],["tuda","Technische Universität Darmstadt","Darmstadt","HE","U","tu-darmstadt.de","muh bil fen iib sos dil"],["luh","Leibniz Universität Hannover","Hannover","NI","U","uni-hannover.de","muh bil fen iib hukuk sos dil"],["goe","Georg-August-Universität Göttingen","Göttingen","NI","U","uni-goettingen.de","bil fen tip iib hukuk sos dil"],["hm","Hochschule München","München","BY","H","hm.edu","muh bil iib sos"],["fhac","FH Aachen","Aachen","NW","H","fh-aachen.de","muh bil iib"],["thk","TH Köln","Köln","NW","H","th-koeln.de","muh bil iib sos"],["fhdo","Fachhochschule Dortmund","Dortmund","NW","H","fh-dortmund.de","muh bil iib sos"],["hbrs","Hochschule Bonn-Rhein-Sieg","Sankt Augustin","NW","H","h-brs.de","muh bil iib"],["htw","HTW Berlin","Berlin","BE","H","htw-berlin.de","muh bil iib"],["haw","HAW Hamburg","Hamburg","HH","H","haw-hamburg.de","muh bil iib sos"],["fra","Frankfurt University of Applied Sciences","Frankfurt am Main","HE","H","frankfurt-university.de","muh bil iib sos"]];
const EYA={BW:'Baden-Württemberg',BY:'Bayern',BE:'Berlin',HH:'Hamburg',HE:'Hessen',NI:'Niedersachsen',NW:'Nordrhein-Westfalen',SN:'Sachsen'};
const DEF_ALAN={SAY:'muh',EA:'iib','SÖZ':'sos','DİL':'dil'},SKURS={muh:'T',bil:'T',fen:'T',tip:'M',iib:'W',hukuk:'G/W',sos:'G/W',dil:'G/S'};
let UC={dip:'',tur:'SAY',yks:'',yer:false,alan:'',tip:'all',ey:'all',fit:false,sec:[],docs:[]};
try{const o=JSON.parse(localStorage.getItem('va_uc')||'{}');if(o&&typeof o==='object')Object.assign(UC,o)}catch{}
const ucSave=()=>{try{localStorage.setItem('va_uc',JSON.stringify(UC))}catch{}};
const ucNum=v=>{v=String(v||'').trim().replace(/\s/g,'');if(!v)return NaN;if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'');return Number(v.replace(',','.'))};
const ucF=(n,d)=>n.toLocaleString(LOC[lang],{minimumFractionDigits:d,maximumFractionDigits:d});
const ucCalc=()=>{let d=ucNum(UC.dip),obp=false;if(d>100&&d<=500){d=d/5;obp=true}
  const ok=d>=50&&d<=100,g=ok?1+3*(100-d)/50:NaN,y=ucNum(UC.yks),yOk=y>=0&&y<=600,alan=UC.alan||DEF_ALAN[UC.tur]||'muh';
  return{d,obp,ok,low:d>=0&&d<50,g,gs:ok?ucF(Math.round(g*10)/10,1):'',y,yOk,alan,route:yOk?(UC.yer&&y>180?'dir':'sk'):null}};
const ucOut=(c,big)=>{
  if(!c.ok)return '<p class="uc-empty">'+esc(t(c.low?'uc.low':'uc.empty'))+'</p>';
  const band=c.g<=1.5?'b1':c.g<=2.5?'b2':'b3';
  const r=c.route==='dir'?'<span class="uc-badge">'+esc(t('uc.rDir'))+'</span><span class="uc-m">'+esc(t('uc.rDirM'))+'</span>':
    c.route==='sk'?'<span class="uc-badge sk">'+esc(t('uc.rSk'))+'</span><span class="uc-m">'+esc(t('uc.rSkM',{k:SKURS[c.alan]}))+'</span>':'<span class="uc-m">'+esc(t('uc.rNone'))+'</span>';
  return '<div class="uc-g">'+c.gs+'<small>'+esc(t('uc.gLab'))+'</small></div><div class="uc-rw">'+r+'</div><p class="uc-m">'+esc(t('uc.'+band))+'</p>'+
    (big?'<p class="uc-calc">N = 1 + 3 × (100 − '+c.d.toLocaleString(LOC[lang],{maximumFractionDigits:2})+') / (100 − 50) = '+ucF(c.g,2)+(c.obp?' · '+esc(t('uc.obp')):'')+'</p>':'')};
const ucEls=[...document.querySelectorAll('[data-uc]')];
const ucSync=()=>ucEls.forEach(el=>{const k=el.dataset.uc;if(el.type==='checkbox')el.checked=!!UC[k];else if(document.activeElement!==el)el.value=k==='alan'?(UC.alan||DEF_ALAN[UC.tur]||'muh'):UC[k]});
Object.assign(T.tr,{"uc.lPre2":"{a}: {n} kurum. Notunuza göre sıralamak için 1. adımda diploma notunuzu girin."});
Object.assign(T.de,{"uc.lPre2":"{a}: {n} Hochschulen. Geben Sie in Schritt 1 Ihre Diplomnote ein, um nach Ihrer Note zu sortieren."});
Object.assign(T.en,{"uc.lPre2":"{a}: {n} universities. Enter your diploma grade in step 1 to sort by your grade."});
const ucNc=(id,alan)=>(UNC[id]||{})[alan]||null;
const ucFits=(c,n)=>!!n&&(n[1]==='alle'||Math.round(c.g*10)/10<=Number(n[1].replace(',','.')));
const ucList=()=>{const c=ucCalc(),box=$('#ucList'),info=$('#ucInfo');
  let L=UNIS.filter(u=>u[6].split(' ').includes(c.alan)&&(UC.tip==='all'||u[4]===UC.tip)&&(UC.ey==='all'||u[3]===UC.ey));
  const nD=L.filter(u=>ucNc(u[0],c.alan)).length,nF=L.filter(u=>ucFits(c,ucNc(u[0],c.alan))).length;
  info.textContent=!c.ok?t('uc.lPre2',{n:L.length,a:t('uc.a.'+c.alan)}):t('uc.lInfo',{n:L.length,d:nD,f:nF,a:t('uc.a.'+c.alan),g:c.gs});
  if(UC.fit&&c.ok)L=L.filter(u=>ucFits(c,ucNc(u[0],c.alan)));
  const rank=u=>{const n=ucNc(u[0],c.alan);return n?(ucFits(c,n)?0:1):2};
  L=L.map((u,i)=>[u,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]);
  const chip=c.route==='dir'?t('uc.cDir'):c.route==='sk'?t('uc.cSk',{k:SKURS[c.alan]+'-Kurs'}):'';
  box.innerHTML=L.length?L.map(u=>{const on=UC.sec.includes(u[0]),n=ucNc(u[0],c.alan),f=ucFits(c,n);
    const nc=n?'<div class="uc-nc'+(f?' ok':'')+'"><span class="uc-ncv">'+(n[1]==='alle'?'✓':esc(n[1]))+'</span><span class="uc-nct"><b>'+esc(t('uc.ncH'))+': '+esc(n[0])+'</b>'+
        (n[1]==='alle'?esc(t('uc.ncAll')):c.ok?esc(t(f?'uc.fitY':'uc.fitN')):'')+'<small>'+esc(n[2])+', <a href="'+esc(n[3])+'" target="_blank" rel="noopener">'+esc(t('uc.ncSrc'))+'</a></small></span></div>':
      '<p class="uc-ncx">'+esc(t('uc.ncNone'))+' <a href="'+esc(UNC_ALL[u[0]]||('https://www.'+u[5]+'/'))+'" target="_blank" rel="noopener">'+esc(t('uc.ncAllL'))+'</a></p>';
    return '<article class="uc-u"><h3>'+esc(u[1])+'</h3><p class="meta">'+esc(u[2]+', '+EYA[u[3]])+'</p><div class="uc-chips"><span>'+esc(t(u[4]==='U'?'uc.tU':'uc.tH'))+'</span>'+(chip?'<span>'+esc(chip)+'</span>':'')+'</div>'+nc+
      '<div class="row"><a href="https://www.'+u[5]+'/" target="_blank" rel="noopener">'+esc(t('uc.site'))+'</a><button type="button" class="uc-add" data-u="'+u[0]+'" aria-pressed="'+on+'">'+esc(t(on?'uc.added':'uc.add'))+'</button></div></article>'}).join(''):
    '<p class="uc-empty">'+esc(t('uc.lNone'))+'</p>'};
const ucPlan=()=>{const S=UNIS.filter(u=>UC.sec.includes(u[0]));
  $('#ucSel').innerHTML=S.length?'<ul>'+S.map(u=>'<li>'+esc(u[1])+' <span class="uc-m">('+esc(u[2])+')</span></li>').join('')+'</ul>':'<p class="uc-m">'+esc(t('uc.selNone'))+'</p>';
  document.querySelectorAll('[data-doc]').forEach(el=>el.checked=UC.docs.includes(el.dataset.doc));
  $('#ucDocN').textContent=t('docN',{n:UC.docs.length})};
const ucRender=()=>{ucSync();const c=ucCalc();document.querySelectorAll('[data-uc-out]').forEach(el=>el.innerHTML=ucOut(c,el.hasAttribute('data-big')));ucList();ucPlan()};
ucEls.forEach(el=>el.addEventListener(el.tagName==='INPUT'&&el.type!=='checkbox'?'input':'change',()=>{const k=el.dataset.uc;
  UC[k]=el.type==='checkbox'?el.checked:el.value;if(k==='tur')UC.alan='';ucSave();ucRender()}));
$('#ucList').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const id=b.dataset.u;
  UC.sec=UC.sec.includes(id)?UC.sec.filter(x=>x!==id):[...UC.sec,id];ucSave();ucRender();
  const nb=$('#ucList [data-u="'+id+'"]');nb&&nb.focus()});
document.querySelectorAll('[data-doc]').forEach(el=>el.addEventListener('change',()=>{const k=el.dataset.doc;
  UC.docs=el.checked?[...new Set([...UC.docs,k])]:UC.docs.filter(x=>x!==k);ucSave();ucPlan()}));
$('#ucSend').addEventListener('click',()=>{const c=ucCalc(),S=UNIS.filter(u=>UC.sec.includes(u[0])).map(u=>u[1]);
  const not=t('uc.msg',{d:c.ok?c.d.toLocaleString(LOC[lang],{maximumFractionDigits:2}):'—',g:c.ok?c.gs:'—',tur:UC.tur,y:c.yOk?c.y.toLocaleString(LOC[lang],{maximumFractionDigits:2}):'—',yer:t(UC.yer?'uc.yes':'uc.no'),a:t('uc.a.'+c.alan),l:S.length?S.join(', '):t('uc.none')});
  if(VA&&!document.getElementById('form')){try{sessionStorage.setItem('va_plan',not)}catch{}go('#iletisim');return}
  planToForm(not);location.hash='#iletisim';setTimeout(()=>$('#f-ad').focus({preventScroll:true}),RM?0:400)});
const planToForm=x=>{$('#f-not').value=x;const sel=$('#f-hedef'),o=[...sel.options].findIndex(y=>y.dataset.t==='o.dan');if(o>-1)sel.selectedIndex=o};
if(VA&&document.getElementById('form')){try{const x=sessionStorage.getItem('va_plan');if(x){planToForm(x);sessionStorage.removeItem('va_plan')}}catch{}}
ucRender();onLang.push(ucRender);

/* ===== Venusyenler sayfası =====
   Gerçek deneyimler yalnızca öğrencinin yazılı izniyle ve ekip onayından sonra STORIES dizisine eklenir.
   Örnek: {ad:'Ayşe Y.',konu:'uni',yol:'A1 → C1',yil:'2024',simdi:'Münih, TU München',soz:'…',dil:'tr'}
   konu: uni | sinav | meslek | diger. STORIES boşken açıkça "Örnek" yazan şablon kartlar gösterilir. */
const STORIES=[];
const VYK=['uni','sinav','meslek','diger'];
let vyF='all';
const vyIni=n=>n.split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toLocaleUpperCase(LOC[lang]);
const vyCard=(x,smp)=>'<article class="vy-card'+(smp?' sample':'')+'">'+(smp?'<span class="vy-badge">'+esc(t('vy.sample'))+'</span>':'')+
  '<span class="vy-tag">'+esc(t('vy.f.'+x.konu))+'</span>'+
  '<p class="vy-q"'+(x.dil?' lang="'+esc(x.dil)+'"':'')+'>'+esc(x.soz)+'</p>'+
  '<div class="vy-who"><span class="vy-av" aria-hidden="true">'+esc(vyIni(x.ad))+'</span><span><b>'+esc(x.ad)+'</b><small>'+esc(x.yol+(x.yil?' · '+x.yil:''))+'</small>'+(x.simdi?'<small>'+esc(smp?x.simdi:t('vy.now')+x.simdi)+'</small>':'')+'</span></div></article>';
const renderVy=()=>{
  $('#vyF').innerHTML=['all',...VYK].map(k=>'<button type="button" data-k="'+k+'" aria-pressed="'+(k===vyF)+'">'+esc(t('vy.f.'+k))+'</button>').join('');
  const note=$('#vyNote'),grid=$('#vyGrid');
  if(!STORIES.length){
    const smp=['uni','sinav','meslek'].filter(k=>vyF==='all'||vyF===k).map(k=>({konu:k,ad:t('vy.sName'),yol:t('vy.sPath'),simdi:t('vy.sNow'),soz:t('vy.s.'+k)}));
    note.textContent=smp.length?t('vy.empty'):t('vy.none');
    grid.innerHTML=smp.map(x=>vyCard(x,true)).join('');return}
  const list=STORIES.filter(x=>vyF==='all'||x.konu===vyF);
  note.textContent=list.length?'':t('vy.none');
  grid.innerHTML=list.map(x=>vyCard(x,false)).join('')};
$('#vyF').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;vyF=b.dataset.k;renderVy()});
renderVy();onLang.push(renderVy);
if(VA)VA.data={LV,PRODUCTS,FILES,E,ET,t};
const vySoz=$('#vy-soz');vySoz.addEventListener('input',()=>{$('#vyCnt').textContent=[...vySoz.value].length+' / 600'});
$('#vyForm').addEventListener('submit',e=>{e.preventDefault();const ad=$('#vy-ad'),ok=$('#vy-ok'),msg=$('#vyOk');
  const bad=[[ad,ad.value.trim().length<3],[vySoz,vySoz.value.trim().length<20],[ok,!ok.checked]];bad.forEach(([el,b])=>inv(el,b));
  const f=bad.find(x=>x[1]);if(f){msg.textContent=t('vy.err');f[0].focus();return}
  const n=ad.value.trim();
  try{const q=JSON.parse(localStorage.getItem('va_vy_pending')||'[]');q.push({ad:n,ini:$('#vy-ini').checked,kurs:$('#vy-kurs').value,konu:$('#vy-konu').value,yil:$('#vy-yil').value.trim(),simdi:$('#vy-simdi').value.trim(),soz:vySoz.value.trim(),dil:lang,at:new Date().toISOString()});localStorage.setItem('va_vy_pending',JSON.stringify(q))}catch{}
  e.target.reset();$('#vyCnt').textContent='0 / 600';msg.textContent=t('vy.thx',{n:n.split(' ')[0]})});

/* ===== hedef sayfaları: aile birleşimi, şartlı kabul, İngilizce =====
   Vize ve üniversite bilgileri 22.12.2026'da kaynaklardan okundu (HDSRC). Her dönem yeniden kontrol edin. */
const HDSRC={
 kons:'https://tuerkei.diplo.de/tr-de/service/05-visaeinreise/2728584-2728584',
 bamf:'https://www.bamf.de/SharedDocs/Anlagen/DE/MigrationAufenthalt/Ehegattennachzug/ehegattennachzug.pdf?__blob=publicationFile&v=9',
 mar:'https://www.uni-marburg.de/en/studying/during-studying/formalities-fees/language-requirements/germanskills',
 fau:'https://www.fau.de/studium/international-studierende/bewerbung-und-einschreibung-fuer-internationale/deutschkurse-deutschkenntnisse-sprachzertifikate/',
 old:'https://uol.de/en/study-in-oldenburg/language-requirements',
 stu:'https://www.uni-stuttgart.de/en/study/international/german-courses/study-preparation/',
 kas:'https://www.uni-kassel.de/einrichtung/en/isz-language-centre/dsh/dates-and-application-only-with-conditional-admission-from-the-university-of-kassel/application-process/requirements-for-application.html'};
const HD={
tr:{
 aile:{h:'Aile birleşimi için Almanca A1',em:'Sıfırdan sınava hazırlık',l:'Almanya’daki eşinizin yanına taşınmak için vize başvurusunda çoğu kişiden A1 Almanca belgesi istenir. Derslere sıfırdan başlayıp A1 sınavına hazırlanırsınız.',
  s:[['Vize için hangi belge gerekir?',{ul:['En az <b>A1</b> düzeyinde bir Almanca belgesi.','Almanya’nın Türkiye’deki temsilcilikleri iki sınavı sayıyor: Goethe-Institut <b>Start Deutsch 1</b> ve ÖSD <b>Grundstufe Deutsch 1</b>.','Belgenin aslını verirsiniz. Belge, başvuru günü <b>12 aydan eski</b> olamaz.','Almanya’nın göç dairesi BAMF telc ve TestDaF’ı da sayıyor. Kabul kararı ise başvurduğunuz temsilciliğindir. telc’e girecekseniz önce temsilciliğe sorun.']}],
   ['Kimlerden belge istenmeyebilir?',{p:'BAMF’ın saydığı istisnalardan bazıları:',ul:['Eşi AB vatandaşı olanlar','Eşi Mavi Kart sahibi olanlar','Eşi nitelikli çalışan (Fachkraft) oturumuyla Almanya’da olanlar','Hastalık ya da engel nedeniyle belge alamayanlar'],p2:'Liste bundan uzundur ve bazı durumların ek koşulu vardır. Sizin durumunuza temsilcilik karar verir.'}],
   ['A1 ve A2’de neler öğrenirsiniz?',{lv:[0,1]}],
   ['Nasıl ilerlersiniz?',{st:[['Başlangıç noktanızı bulun','Daha önce Almanca gördüyseniz mini testi çözün. Hiç görmediyseniz A1’den başlarsınız.'],['A1 derslerini tamamlayın','Kendinizi tanıtma, soru sorma, alışveriş ve form doldurma gibi günlük konuları çalışırsınız.'],['Sınavın biçimine alışın','Dinleme, okuma, yazma ve konuşma bölümlerini prova edersiniz.'],['Sınav tarihini planlayın','Belge 12 aydan eski olamayacağı için sınavı vize randevunuza göre seçin.']]}]],
  c:[['#iletisim','A1 için ön kayıt',1],['#online','Online A1 kursu ve fiyatı'],['#calisma','A1 çalışma dosyaları']],src:[['Almanya’nın Türkiye temsilcilikleri: eşe katılım bilgi notu (Almanca)','kons'],['BAMF: basit Almanca bilgisi belgesi (Almanca, PDF)','bamf']],n:'Bilgiler 22 Aralık 2026’da kontrol edildi. Başvurudan önce temsilciliğin güncel sayfasına bakın.'},
 sartli:{h:'Şartlı kabul için Almanca',em:'A1 ve A2 ile yola çıkın',l:'Bazı Alman üniversiteleri, Almancası henüz yeterli olmayan adaya şartlı kabul (bedingte Zulassung) verir. Bölüme başlamadan önce dil eğitiminizi tamamlarsınız. A1 ve A2 bu yolun ilk adımıdır.',
  s:[['Şartlı kabul ne sağlar?',{ul:['Yeriniz, dil sınavını geçene kadar ayrılır. Örneğin Marburg Üniversitesi bunun için iki ila dört dönem tanıyor.','Kontenjan sınırı (NC) olan bölümlerde geçerli olmayabilir. Marburg bu bölümlerde şartlı kabul vermiyor.','Her üniversite şartlı kabul vermez. Bazısında hazırlık kursuna ayrıca başvurulur.']}],
   ['Hangi üniversite hangi seviyeyi istiyor?',{p:'Beş örnek. Seviye, üniversitenin hazırlık kursuna ya da şartlı kabule giriş içindir.',tb:[['Üniversite','Giriş için Almanca','Bilmeniz gereken'],['Marburg','Belge istemiyor','Temel Almanca öneriyor. Yalnız kontenjan sınırı olmayan bölümler.','mar'],['Stuttgart','A1 ya da en az 250 ders saati','Şartlı kabul vermiyor, kursa ayrıca başvuruluyor.','stu'],['Erlangen-Nürnberg (FAU)','A2','Goethe, telc, ÖSD ya da onSET. Sınavın her bölümünde A2 gerekiyor.','fau'],['Oldenburg','A2','Goethe A2, ÖSD A2 ya da telc A2 gibi belgeler.','old'],['Kassel','B1','Hazırlık kursu için ayrıca şartlı kabul gerekiyor.','kas']]}],
   ['A1 ve A2’de neler öğrenirsiniz?',{lv:[0,1]}],
   ['Bölüme başlayana kadar yol',{st:[['A1 ve A2','Türkiye’de temeli kurar, başvurunuz için belgenizi alırsınız.'],['Başvuru ve şartlı kabul','Üniversiteyi, belgeleri ve tarihleri birlikte planlarız.'],['B1 ve B2','Burada ya da üniversitenin hazırlık kursunda sürer.'],['C1','Almanca bölümlerin çoğu DSH-2 ya da TestDaF’ta her bölümden 4 gibi C1 düzeyinde bir belge ister.']]}]],
  c:[['#iletisim','Danışmanlık için ön kayıt',1],['#universite','Diploma notunu hesapla'],['#online','Online kurslar ve fiyatlar']],src:[],n:'Üniversite sayfaları 22 Aralık 2026’da kontrol edildi. Kabul kararını üniversite, vize kararını temsilcilik verir. Başvurmadan önce iki kurumun güncel şartlarına bakın.'},
 ing:{h:'İngilizce kursu',em:'Başlangıçtan C2’ye',l:'Venus Akademie’de Almancanın yanında İngilizce de öğrenebilirsiniz. Başlangıç düzeyinden C2’ye kadar her seviyede eğitim veriyoruz.',
  s:[['Hangi seviyede neler yaparsınız?',{cf:[['A1 · Başlangıç','Kendinizi tanıtır, basit sorular sorup yanıtlarsınız.'],['A2 · Temel','Alışveriş, aile ve iş gibi günlük konuları kısa cümlelerle konuşursunuz.'],['B1 · Orta','Seyahatte ve işte çoğu durumu yönetir, deneyimlerinizi anlatırsınız.'],['B2 · İleri orta','Akıcı konuşur, bir konuda görüşünüzü gerekçesiyle yazarsınız.'],['C1 · İleri','Uzun ve zor metinleri anlar, dili iş ve okulda esnek kullanırsınız.'],['C2 · Ustalık','Okuduğunuz ve duyduğunuz hemen her şeyi zorlanmadan anlarsınız.']]}],
   ['Nasıl başlarsınız?',{st:[['Ön kayıt bırakın','Formda “İngilizce kursu” seçeneğini işaretleyin.'],['Hedefinizi konuşalım','İş, okul, sınav ya da seyahat: neye ihtiyacınız olduğunu dinleriz.'],['Seviyenizi belirleyelim','Size uygun başlangıç noktasını birlikte seçeriz.'],['Derse başlayın','Gün, saat ve ders biçimini size bildiririz.']]}]],
  c:[['#iletisim','İngilizce için ön kayıt',1],['#kurslar','Almanca kurslarını gör']],src:[],n:''}},
de:{
 aile:{h:'Deutsch A1 für den Familiennachzug',em:'Von null bis zur Prüfung',l:'Wer zum Ehepartner nach Deutschland zieht, braucht für den Visumsantrag meist ein Deutschzertifikat auf A1-Niveau. Sie beginnen ohne Vorkenntnisse und bereiten sich auf die A1-Prüfung vor.',
  s:[['Welches Zertifikat brauchen Sie?',{ul:['Ein Deutschzertifikat, mindestens auf Niveau <b>A1</b>.','Die deutschen Vertretungen in der Türkei nennen zwei Prüfungen: <b>Start Deutsch 1</b> des Goethe-Instituts und <b>Grundstufe Deutsch 1</b> des ÖSD.','Sie legen das Original vor. Es darf bei Antragstellung <b>höchstens 12 Monate alt</b> sein.','Das BAMF nennt auch telc und TestDaF. Über die Anerkennung entscheidet aber die Auslandsvertretung. Fragen Sie dort nach, bevor Sie sich für telc anmelden.']}],
   ['Wer braucht oft keinen Nachweis?',{p:'Einige der Ausnahmen, die das BAMF nennt:',ul:['Der Ehepartner ist EU-Bürger','Der Ehepartner hat eine Blaue Karte EU','Der Ehepartner lebt als Fachkraft in Deutschland','Krankheit oder Behinderung macht den Nachweis unmöglich'],p2:'Die Liste ist länger, und für manche Fälle gelten weitere Bedingungen. Über Ihren Fall entscheidet die Auslandsvertretung.'}],
   ['Was lernen Sie in A1 und A2?',{lv:[0,1]}],
   ['So gehen Sie vor',{st:[['Startpunkt finden','Mit Vorkenntnissen machen Sie den Mini-Test. Ohne Vorkenntnisse beginnen Sie mit A1.'],['A1-Kurs abschließen','Sie üben Alltagsthemen: sich vorstellen, Fragen stellen, einkaufen, Formulare ausfüllen.'],['Prüfungsformat üben','Sie trainieren Hören, Lesen, Schreiben und Sprechen.'],['Prüfungstermin planen','Das Zertifikat darf höchstens 12 Monate alt sein. Richten Sie den Termin nach Ihrem Visumstermin.']]}]],
  c:[['#iletisim','Für A1 voranmelden',1],['#online','Online-Kurs A1 mit Preis'],['#calisma','Arbeitsblätter A1']],src:[['Deutsche Vertretungen in der Türkei: Merkblatt Ehegattennachzug','kons'],['BAMF: Nachweis einfacher Deutschkenntnisse (PDF)','bamf']],n:'Stand der Prüfung: 22. Dezember 2026. Lesen Sie vor dem Antrag die aktuelle Seite der Auslandsvertretung.'},
 sartli:{h:'Deutsch für die bedingte Zulassung',em:'Der Einstieg mit A1 und A2',l:'Manche deutschen Hochschulen lassen Sie bedingt zu, auch wenn Ihr Deutsch noch nicht reicht. Vor dem Fachstudium schließen Sie dann die Sprachausbildung ab. A1 und A2 sind der erste Schritt.',
  s:[['Was bringt die bedingte Zulassung?',{ul:['Ihr Studienplatz bleibt reserviert, bis Sie die Sprachprüfung bestehen. Die Universität Marburg gibt dafür zwei bis vier Semester Zeit.','Für Studiengänge mit NC gilt sie unter Umständen nicht. Marburg schließt sie dort aus.','Nicht jede Hochschule bietet sie an. Manchmal bewerben Sie sich getrennt für den Vorbereitungskurs.']}],
   ['Welche Hochschule verlangt welches Niveau?',{p:'Fünf Beispiele. Das Niveau gilt für den Einstieg in den Vorbereitungskurs oder für die bedingte Zulassung.',tb:[['Hochschule','Deutsch zum Einstieg','Gut zu wissen'],['Marburg','Kein Nachweis','Grundkenntnisse werden empfohlen. Nur für zulassungsfreie Studiengänge.','mar'],['Stuttgart','A1 oder mindestens 250 Unterrichtsstunden','Keine bedingte Zulassung, eigene Bewerbung für den Kurs.','stu'],['Erlangen-Nürnberg (FAU)','A2','Goethe, telc, ÖSD oder onSET. A2 in allen Prüfungsteilen.','fau'],['Oldenburg','A2','Zum Beispiel Goethe A2, ÖSD A2 oder telc A2.','old'],['Kassel','B1','Für den Vorbereitungskurs ist zusätzlich die bedingte Zulassung nötig.','kas']]}],
   ['Was lernen Sie in A1 und A2?',{lv:[0,1]}],
   ['Der Weg bis zum Fachstudium',{st:[['A1 und A2','Sie legen in der Türkei die Grundlage und machen das Zertifikat für die Bewerbung.'],['Bewerbung und bedingte Zulassung','Hochschule, Unterlagen und Fristen planen wir gemeinsam.'],['B1 und B2','Bei uns oder im Vorbereitungskurs der Hochschule.'],['C1','Die meisten deutschsprachigen Studiengänge verlangen C1, etwa DSH-2 oder TestDaF mit 4 in allen Teilen.']]}]],
  c:[['#iletisim','Für die Beratung voranmelden',1],['#universite','Diplomnote umrechnen'],['#online','Online-Kurse und Preise']],src:[],n:'Die Seiten der Hochschulen wurden am 22. Dezember 2026 geprüft. Über die Zulassung entscheidet die Hochschule, über das Visum die Auslandsvertretung. Prüfen Sie vor der Bewerbung die aktuellen Bedingungen.'},
 ing:{h:'Englischkurs',em:'Vom Einstieg bis C2',l:'Bei der Venus Akademie lernen Sie neben Deutsch auch Englisch. Wir unterrichten alle Niveaustufen, vom Einstieg bis C2.',
  s:[['Was können Sie auf welchem Niveau?',{cf:[['A1 · Einstieg','Sie stellen sich vor und beantworten einfache Fragen.'],['A2 · Grundlagen','Sie sprechen in kurzen Sätzen über Einkauf, Familie und Arbeit.'],['B1 · Mittelstufe','Sie meistern die meisten Situationen auf Reisen und im Beruf.'],['B2 · Obere Mittelstufe','Sie sprechen fließend und begründen Ihre Meinung schriftlich.'],['C1 · Fortgeschritten','Sie verstehen lange, schwierige Texte und nutzen die Sprache flexibel.'],['C2 · Annähernd muttersprachlich','Sie verstehen fast alles, was Sie lesen oder hören, ohne Mühe.']]}],
   ['So fangen Sie an',{st:[['Voranmelden','Wählen Sie im Formular „Englischkurs“.'],['Ziel besprechen','Beruf, Studium, Prüfung oder Reise: Wir hören zu, was Sie brauchen.'],['Niveau bestimmen','Wir wählen gemeinsam den passenden Einstieg.'],['Loslegen','Tage, Uhrzeiten und Unterrichtsform teilen wir Ihnen mit.']]}]],
  c:[['#iletisim','Für Englisch voranmelden',1],['#kurslar','Deutschkurse ansehen']],src:[],n:''}},
en:{
 aile:{h:'German A1 for family reunion',em:'From zero to the exam',l:'If you are joining your spouse in Germany, your visa application usually needs a German certificate at A1 level. You start from zero and prepare for the A1 exam.',
  s:[['Which certificate do you need?',{ul:['A German certificate at level <b>A1</b> or higher.','The German missions in Türkiye name two exams: <b>Start Deutsch 1</b> from the Goethe-Institut and <b>Grundstufe Deutsch 1</b> from ÖSD.','You hand in the original. It can be <b>no more than 12 months old</b> when you apply.','Germany’s migration office BAMF also lists telc and TestDaF, but the mission handling your visa decides. Ask them before you register for telc.']}],
   ['Who may not need a certificate?',{p:'Some of the exceptions BAMF lists:',ul:['Your spouse is an EU citizen','Your spouse holds an EU Blue Card','Your spouse lives in Germany as a skilled worker (Fachkraft)','Illness or disability makes the certificate impossible'],p2:'The full list is longer and some cases have extra conditions. The mission decides on your case.'}],
   ['What do you learn in A1 and A2?',{lv:[0,1]}],
   ['How to get there',{st:[['Find your starting point','If you have learned some German, take the mini test. If not, you begin with A1.'],['Complete A1','You practise everyday topics: introducing yourself, asking questions, shopping, filling in forms.'],['Get used to the exam','You rehearse listening, reading, writing and speaking.'],['Plan the exam date','The certificate cannot be older than 12 months, so choose a date that fits your visa appointment.']]}]],
  c:[['#iletisim','Pre-register for A1',1],['#online','Online A1 course and price'],['#calisma','A1 worksheets']],src:[['German missions in Türkiye: spouse visa information (German)','kons'],['BAMF: proof of basic German (German, PDF)','bamf']],n:'Checked on 22 December 2026. Read the mission’s current page before you apply.'},
 sartli:{h:'German for conditional admission',em:'Start with A1 and A2',l:'Some German universities offer conditional admission (bedingte Zulassung) while your German is still below the required level. You finish your language training before the degree begins. A1 and A2 are the first step.',
  s:[['What does conditional admission give you?',{ul:['Your place is reserved until you pass the language exam. The University of Marburg allows two to four semesters for this.','It may not apply to programmes with restricted admission (NC). Marburg rules it out for these.','Not every university offers it. At some you apply separately for the preparatory course.']}],
   ['Which university asks for which level?',{p:'Five examples. The level is for entry to the preparatory course or for conditional admission.',tb:[['University','German needed to start','Good to know'],['Marburg','No certificate','Basic German is recommended. Unrestricted programmes only.','mar'],['Stuttgart','A1 or at least 250 lesson hours','No conditional admission. You apply for the course separately.','stu'],['Erlangen-Nürnberg (FAU)','A2','Goethe, telc, ÖSD or onSET, with A2 in every part.','fau'],['Oldenburg','A2','For example Goethe A2, ÖSD A2 or telc A2.','old'],['Kassel','B1','The preparatory course also requires conditional admission.','kas']]}],
   ['What do you learn in A1 and A2?',{lv:[0,1]}],
   ['The road to your degree',{st:[['A1 and A2','You build the basics in Türkiye and earn the certificate for your application.'],['Application and conditional admission','We plan the university, documents and deadlines together.'],['B1 and B2','With us or in the university’s preparatory course.'],['C1','Most German-taught programmes ask for C1, such as DSH-2 or TestDaF with 4 in every part.']]}]],
  c:[['#iletisim','Pre-register for advice',1],['#universite','Convert your diploma grade'],['#online','Online courses and prices']],src:[],n:'University pages checked on 22 December 2026. The university decides on admission and the German mission on the visa. Check both sets of current requirements before you apply.'},
 ing:{h:'English courses',em:'From beginner to C2',l:'At Venus Akademie you can learn English as well as German. We teach every level from beginner to C2.',
  s:[['What can you do at each level?',{cf:[['A1 · Beginner','You introduce yourself and answer simple questions.'],['A2 · Elementary','You talk about shopping, family and work in short sentences.'],['B1 · Intermediate','You handle most situations at work and when travelling.'],['B2 · Upper intermediate','You speak fluently and give reasons for your opinion in writing.'],['C1 · Advanced','You understand long, demanding texts and use the language flexibly.'],['C2 · Proficient','You understand almost everything you read or hear with ease.']]}],
   ['How to start',{st:[['Pre-register','Choose “English course” in the form.'],['Tell us your goal','Work, study, an exam or travel: we listen to what you need.'],['Find your level','We choose the right starting point together.'],['Start learning','We let you know the days, times and lesson format.']]}]],
  c:[['#iletisim','Pre-register for English',1],['#kurslar','See German courses']],src:[],n:''}}};
Object.assign(T.tr,{"hd.h":"Hedefiniz hangisi?","hd.l":"Öğrencilerimiz Almancaya en çok aile birleşimi ve şartlı kabul için başlıyor. İngilizce de öğretiyoruz.","hd.t1":"Aile birleşimi için A1","hd.p1":"Eşinizin yanına taşınmak için gereken Almanca belgesine sıfırdan hazırlanın.","hd.t2":"Şartlı kabul için A1–A2","hd.p2":"Almanya’da üniversiteye giden yolun ilk adımı. Hangi üniversite hangi seviyeyi istiyor, görün.","hd.t3":"İngilizce kursu","hd.p3":"Başlangıç düzeyinden C2’ye kadar her seviyede İngilizce.","hd.src":"Kaynaklar","hd.uni":"Almancanız henüz başlangıçtaysa şartlı kabulü inceleyin"});
Object.assign(T.de,{"hd.h":"Was ist Ihr Ziel?","hd.l":"Am häufigsten lernen unsere Teilnehmenden Deutsch für den Familiennachzug und die bedingte Zulassung. Englisch unterrichten wir auch.","hd.t1":"A1 für den Familiennachzug","hd.p1":"Ohne Vorkenntnisse zum Deutschzertifikat, das Sie für den Umzug zum Ehepartner brauchen.","hd.t2":"A1–A2 für die bedingte Zulassung","hd.p2":"Der erste Schritt zum Studium in Deutschland. Sehen Sie, welche Hochschule welches Niveau verlangt.","hd.t3":"Englischkurs","hd.p3":"Englisch auf jedem Niveau, vom Einstieg bis C2.","hd.src":"Quellen","hd.uni":"Noch am Anfang mit Deutsch? Lesen Sie, was bedingte Zulassung bedeutet"});
Object.assign(T.en,{"hd.h":"What is your goal?","hd.l":"Our students most often start German for family reunion or conditional admission. We teach English too.","hd.t1":"A1 for family reunion","hd.p1":"Start from zero and prepare for the German certificate you need to join your spouse.","hd.t2":"A1–A2 for conditional admission","hd.p2":"The first step towards university in Germany. See which university asks for which level.","hd.t3":"English courses","hd.p3":"English at every level, from beginner to C2.","hd.src":"Sources","hd.uni":"Just starting German? Read about conditional admission"});
const renderHD=()=>{const li=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>',C=['--der','--das','--die','--y'];
 ['aile','sartli','ing'].forEach(k=>{const e=document.getElementById(k);if(!e)return;const d=HD[lang][k];
  e.innerHTML='<section class="band vy-top" aria-labelledby="'+k+'T"><div class="in"><h2 id="'+k+'T">'+d.h+'<em>'+d.em+'</em></h2><p class="lead">'+d.l+'</p></div></section>'+
   d.s.map(([h,b],i)=>'<section class="band'+(i%2?' alt':'')+'"><div class="in hd-s'+(b.ul?' hd-2':'')+'"><h2>'+h+'</h2><div>'+
    (b.p?'<p class="hd-p">'+b.p+'</p>':'')+(b.ul?li(b.ul):'')+(b.p2?'<p class="hd-p">'+b.p2+'</p>':'')+
    (b.tb?'<div class="hd-tb"><table><thead><tr>'+b.tb[0].map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+b.tb.slice(1).map(r=>'<tr><th scope="row"><a href="'+HDSRC[r[3]]+'" target="_blank" rel="noopener">'+r[0]+'</a></th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</tbody></table></div>':'')+
    (b.lv?'<div class="hd-g g2">'+b.lv.map(j=>{const l=LV[lang][j];return '<article style="--c:var('+C[j]+')"><h3>'+l.k+' · '+esc(l.n)+'</h3>'+li(l.can.map(esc))+'<h4>'+esc(t('sv.gr'))+'</h4>'+li(l.gr.map(esc))+'</article>'}).join('')+'</div>':'')+
    (b.cf?'<div class="hd-g">'+b.cf.map((x,j)=>'<article style="--c:var('+C[j%4]+')"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>').join('')+'</div>':'')+
    (b.st?'<ol class="hd-st">'+b.st.map(x=>'<li><h3>'+x[0]+'</h3><p>'+x[1]+'</p></li>').join('')+'</ol>':'')+
    (i===d.s.length-1?'<div class="hd-c">'+d.c.map(x=>'<a class="btn'+(x[2]?' solid':'')+'" href="'+x[0]+'">'+x[1]+'</a>').join('')+'</div>'+
     (d.src.length?'<h3 class="hd-sh">'+esc(t('hd.src'))+'</h3><ul>'+d.src.map(x=>'<li><a href="'+HDSRC[x[1]]+'" target="_blank" rel="noopener">'+x[0]+'</a></li>').join('')+'</ul>':'')+(d.n?'<p class="note">'+d.n+'</p>':''):'')+
    '</div></div></section>').join('')})};
renderHD();onLang.push(renderHD);

/* basit sayfa yönlendirme: her ayrı sayfa [öğe, [ana hash, alt bölüm hash'leri]]; diğer bağlantılar ana sayfaya döner */
const PAGES=[[$('#venusyenler'),['#venusyenler','#paylas']],[$('#sinav-calisma'),['#sinav-calisma','#sinavlar','#calisma','#dosyalar']],[$('#universite'),['#universite','#uc-hesap','#uc-liste','#basvuru']],...['aile','sartli','ing'].map(k=>[$('#'+k),['#'+k]])];
const pageEls=PAGES.map(p=>p[0]),homeKids=[...document.querySelector('main').children].filter(x=>!pageEls.includes(x));
let curPage=null;
const route=()=>{const h=location.hash,p=PAGES.find(x=>x[1].includes(h.startsWith('#dosya-')?'#dosyalar':h))||null,was=curPage;curPage=p;
  pageEls.forEach(el=>el.hidden=!p||el!==p[0]);homeKids.forEach(x=>x.hidden=!!p);
  links.querySelectorAll('a').forEach(a=>p&&a.getAttribute('href')===p[1][0]?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(p&&h===p[1][0]){scrollTo(0,0);requestAnimationFrame(()=>scrollTo(0,0))}
  else if(h.length>1){const el=document.getElementById(h.slice(1));if(el&&was!==p)requestAnimationFrame(()=>el.scrollIntoView())}
  else if(was&&!p)scrollTo(0,0);
  fitNav()};
if(VA){/* yayın: her sayfanın kendi adresi var; ana sayfaya gelen eski # bağlantıları yeni adrese gider */
  if(VA.page==='home'&&location.hash.length>1){const x=location.hash,u=x.startsWith('#dosya-')?U('#calisma').split('#')[0]+x:U(x);if(new URL(u,location.href).pathname!==location.pathname)location.replace(u)}
  addEventListener('hashchange',fromHash)}
else{addEventListener('hashchange',()=>{route();fromHash()});route()}
/* ===== dil değiştirme ===== */
const applyLang=l=>{lang=l;if(!VA){try{localStorage.setItem('va_lang',l)}catch{}document.title=TITLE[l]}
  document.documentElement.lang=l;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  document.querySelectorAll('[data-i-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.iAria)));
  document.querySelectorAll('[data-i-ph]').forEach(el=>el.placeholder=t(el.dataset.iPh));
  if(!VA)document.querySelectorAll('.lang [data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  seoApply();onLang.forEach(f=>f())};
if(!VA)document.querySelectorAll('.lang [data-l]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.l!==lang)applyLang(b.dataset.l)}));
if(VA&&VA.t)Object.assign(T[lang],VA.t);
applyLang(lang);
if(LIVE){document.querySelector('.ft-note').dataset.t='ft.2l';document.querySelector('.ft-note').textContent=t('ft.2l');
  const back=/[?&](code|error_code)=/.exec(location.search);
  Live.ready.then(async sb=>{
    sb.auth.onAuthStateChange(e=>{if(e==='PASSWORD_RECOVERY')setTimeout(()=>openD($('#dPw')),0);
      if(e==='SIGNED_OUT'&&Live.u){Live.u=null;render()}});
    await liveLoad();render();
    if(back&&back[1]==='error_code'||back&&!Live.u){openAuth('login');authMsg('Bağlantı kullanılamadı','Bağlantının süresi dolmuş ya da başka bir cihazda açılmış olabilir. Giriş yapmayı deneyin.')}
    else if(back&&!$('#dPw').open&&state()==='incomplete'){openProf(true)}
  }).catch(()=>ok('Üyelik sistemine bağlanılamadı. Sayfayı yenileyin.')).finally(fromHash)}
else fromHash();

}