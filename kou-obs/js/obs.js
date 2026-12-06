/* OBS-EK: Site mantığı: data.js'teki veriyi sayfalara basar (sunucu kodu yok) */
var D=load(),Q=new URLSearchParams(location.search),AY=['OCA','ŞUB','MAR','NİS','MAY','HAZ','TEM','AĞU','EYL','EKİ','KAS','ARA'];
/* /OBS-EK */
/* OBS-EK: 1) Menü: alt menüleri doldur, açık sayfayı işaretle */
$('#menuProducts').html(D.slides.map(function(s){return '<li><a class="dropdown-item" href="course-single.html?id='+s.id+'">'+esc(s.t)+'</a></li>'}).join(''));
$('#menuUnits').html(UNITS.map(function(u,i){return '<li><a class="dropdown-item" href="unit.html?id='+i+'">'+u.t+'</a></li>'}).join(''));
$('.navigation a.nav-link[href="'+(location.pathname.split('/').pop()||'index.html')+'"]').parent().addClass('active');
/* /OBS-EK */
/* OBS-EK: 2) Slider: her öğe ürün detay sayfasına bağlanır */
$('.hero-slider').html(D.slides.map(function(s){var u='course-single.html?id='+s.id,a='data-animation-out="fadeOutRight" data-delay-out="5" data-duration-in=".3" data-animation-in="fadeInLeft"';
return '<div class="hero-slider-item"><div class="row"><div class="col-md-8"><a href="'+u+'"><h1 class="text-white" '+a+' data-delay-in=".1">'+esc(s.t)+'</h1></a><p class="text-muted mb-4" '+a+' data-delay-in=".4">'+esc(s.d)+'</p><a href="'+u+'" class="btn btn-primary" '+a+' data-delay-in=".7">Detaylı bilgi</a></div></div></div>'}).join(''));
/* /OBS-EK */
/* OBS-EK: 3) Duyuru listesi (yeniden eskiye) ve modal */
var sorted=D.news.slice().sort(function(a,b){return b.dt.localeCompare(a.dt)}),$nl=$('#newsList');
if($nl.length)$nl.html(sorted.slice(0,$nl.data('limit')||sorted.length).map(function(n){var p=n.dt.split('-');
return '<li class="d-md-table mb-4 w-100 border-bottom hover-shadow"><div class="d-md-table-cell text-center p-4 bg-primary text-white mb-4 mb-md-0"><span class="h2 d-block">'+p[2]+'</span> '+AY[p[1]-1]+' '+p[0]+'</div><div class="d-md-table-cell px-4 vertical-align-middle mb-4 mb-md-0"><a href="#" class="h4 mb-3 d-block news-open" data-id="'+n.id+'">'+esc(n.t)+'</a><p class="mb-0">'+esc(n.b.slice(0,110))+'…</p></div><div class="d-md-table-cell text-right pr-0 pr-md-4"><a href="#" class="btn btn-primary news-open" data-id="'+n.id+'">Detay</a></div></li>'}).join(''));
$(document).on('click','.news-open',function(e){e.preventDefault();var id=$(this).data('id'),n=D.news.find(function(x){return x.id==id});
$('#nmTitle').text(n.t);$('#nmDate').text(tr(n.dt));$('#nmBody').text(n.b);
$('#nmFiles').html(n.f?n.f.split(',').map(function(f){return '<div><i class="ti-clip mr-2"></i>'+esc(f)+'</div>'}).join(''):'');$('#newsModal').modal('show')});
/* /OBS-EK */
/* OBS-EK: 4) Ürün detayı, birim sayfası, düzenlenebilir sayfa metinleri */
var $pd=$('#productDetail'),$ub=$('#unitBody');
if($pd.length){var s=D.slides.find(function(x){return x.id==Q.get('id')})||D.slides[0];$('#crumb').text(s.t);
$pd.html('<div class="row"><div class="col-12 mb-4"><img src="images/courses/course-single.jpg" class="img-fluid w-100" alt="'+esc(s.t)+'"></div></div><div class="row"><div class="col-lg-8 mb-4"><h2>'+esc(s.t)+'</h2><p>'+esc(s.d)+'</p><h4 class="mt-4">Özellikler</h4><ul class="list-styled">'+s.f.split(';').filter(Boolean).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div><div class="col-lg-4 mb-4"><div class="p-4 bg-primary text-white text-center"><span class="h3 d-block">'+esc(s.p)+'</span>Ücret</div></div></div><div class="row">'+[1,2,3].map(function(i){return '<div class="col-md-4 mb-4"><img src="images/courses/course-'+i+'.jpg" class="img-fluid" alt="'+esc(s.t)+' görseli '+i+'"></div>'}).join('')+'</div>')}
if($ub.length){var u=UNITS[Q.get('id')]||UNITS[0];$('#crumb').text(u.t);$ub.html('<p>'+u.d+'</p><ul class="list-styled">'+u.l.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>')}
$('[data-text]').each(function(){$(this).text(D.pages[$(this).data('text')])});
/* /OBS-EK */
/* OBS-EK: 5) Şikayet/öneri formu: sunucu yok; mailto ile e-posta müşteri ilişkileri adresine hazırlanır */
$('#contactForm').on('submit',function(e){e.preventDefault();
location.href='mailto:musteri.iliskileri@kocaeli.edu.tr?subject='+encodeURIComponent($('#subject').val())+'&body='+encodeURIComponent($('#message').val()+'\n\n'+$('#name').val()+' <'+$('#mail').val()+'>');$('#sent').removeClass('d-none')});
/* /OBS-EK */
/* OBS-EK: 6) Rakamlarla KOÜ grafikleri (Chart.js 2.9, SB Admin 2 paketinden alındı; veriler örnektir) */
if($('#c1').length){var G='#0b6b3a',Y='#f2b705',T=function(t){return {display:true,text:t}};
new Chart('c1',{type:'bar',data:{labels:['Teknoloji','Mühendislik','Fen-Edebiyat','İktisadi ve İdari','Meslek Y.O.'],datasets:[{label:'Öğrenci',data:[4200,5100,3600,4800,9800],backgroundColor:G}]},options:{title:T('Birimlere göre öğrenci'),legend:{display:false}}});
new Chart('c2',{type:'line',data:{labels:['2022','2023','2024','2025','2026'],datasets:[{label:'Aktif öğrenci',data:[58000,60200,62500,64100,65400],borderColor:G,backgroundColor:'rgba(11,107,58,.15)'}]},options:{title:T('Yıllara göre öğrenci')}});
new Chart('c3',{type:'doughnut',data:{labels:['Lisans','Önlisans','Yüksek lisans','Doktora'],datasets:[{data:[38000,19000,6500,1900],backgroundColor:[G,Y,'#2f9e6b','#073d22']}]},options:{title:T('Eğitim düzeyi dağılımı')}})}
/* /OBS-EK */
