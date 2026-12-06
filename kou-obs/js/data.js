/* OBS-EK: Veri katmanı: varsayılan içerik + localStorage okuma/yazma (admin paneliyle ortak) */
var DEF={
slides:[
{id:1,t:"Ders Kayıt Sistemi",d:"Dönem derslerinizi seçin, çakışmaları görün ve danışman onayına gönderin.",p:"Ücretsiz",f:"Danışman onay akışı;Ders çakışma uyarısı;Kontenjan takibi;Ekle-sil bildirimleri"},
{id:2,t:"Not ve Transkript",d:"Vize, final ve bütünleme notlarınıza ulaşın, transkriptinizi PDF olarak indirin.",p:"Ücretsiz",f:"Anlık not bildirimi;GNO hesabı;Resmî transkript PDF;Harf notu dağılımı"},
{id:3,t:"Devamsızlık Takibi",d:"Derslere göre devamsızlık durumunuzu ve kalan hakkınızı görüntüleyin.",p:"Ücretsiz",f:"Ders bazlı yoklama;Sınır uyarısı;Haftalık özet;Mobil uyumlu"}],
news:[
{id:1,t:"Güz dönemi ders ekle-sil tarihleri",b:"Ders ekle-sil işlemleri ilk iki hafta boyunca OBS üzerinden yapılabilir. Danışman onayı olmayan işlemler geçersiz sayılır.",dt:"2026-11-24",f:"akademik-takvim.pdf"},
{id:2,t:"Ara sınav programı yayınlandı",b:"Ara sınav tarih ve salon bilgileri Ders Programı sayfasında yer almaktadır. Sınava girmeden önce salon bilginizi kontrol edin.",dt:"2026-11-20",f:"sinav-programi.pdf,salon-plani.jpg"},
{id:3,t:"Yatay geçiş başvuruları",b:"Yatay geçiş başvuruları dilekçe şablonu ile öğrenci işlerine yapılır. Başvuru formunu doldurup belgeleri ekleyin.",dt:"2026-11-15",f:"basvuru-formu.docx"},
{id:4,t:"OBS bakım çalışması",b:"Cumartesi 02.00 ile 06.00 arasında OBS bakım nedeniyle kullanılamayacaktır.",dt:"2026-11-10",f:""},
{id:5,t:"Burs başvuruları başladı",b:"Kurum bursu başvuruları 30 Aralık tarihine kadar OBS üzerinden alınacaktır.",dt:"2026-11-05",f:"burs-kilavuzu.pdf"},
{id:6,t:"Staj bildirim formu güncellendi",b:"Yeni staj bildirim formu OBS belgeler bölümünden indirilebilir.",dt:"2026-10-28",f:"staj-formu.docx"}],
pages:{
hk:"Kocaeli Üniversitesi Öğrenci Bilgi Sistemi (OBS), öğrencilerin ders kaydı, not, devamsızlık ve akademik takvim işlemlerini tek noktadan yürütebildiği web tabanlı bir platformdur. Bu site, TBL303 Web Tasarımı dersi kapsamında hazırlanmış örnek bir çalışmadır.",
ms:"Öğrencilerin akademik süreçlerini hızlı, güvenli ve şeffaf biçimde yönetmelerini sağlayan, her cihazdan erişilebilen bir bilgi sistemi sunmak.",
vz:"Üniversite bilgi sistemleri alanında kullanım kolaylığı ve erişilebilirliği ile örnek gösterilen bir platform olmak."}};
var UNITS=[
{t:"Fakülteler",d:"Lisans eğitimi veren akademik birimlerimiz.",l:["Teknoloji Fakültesi","Mühendislik Fakültesi","Fen-Edebiyat Fakültesi","İktisadi ve İdari Bilimler Fakültesi"]},
{t:"Enstitüler",d:"Lisansüstü eğitim ve araştırma birimlerimiz.",l:["Fen Bilimleri Enstitüsü","Sosyal Bilimler Enstitüsü","Sağlık Bilimleri Enstitüsü"]},
{t:"Meslek Yüksekokulları",d:"Önlisans programları sunan okullarımız.",l:["Kocaeli Meslek Yüksekokulu","Gölcük Meslek Yüksekokulu","Karamürsel Meslek Yüksekokulu"]}];
function load(){try{return JSON.parse(localStorage.kou)||DEF}catch(e){return DEF}}
function save(d){try{localStorage.kou=JSON.stringify(d)}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tr(d){return new Date(d).toLocaleDateString('tr-TR')}
/* /OBS-EK */
