/* OBS-EK: Yönetim paneli mantığı: giriş kontrolü, duyuru/ürün/metin yönetimi. Veri localStorage'a yazılır, sunucu yoktur. */
var D=load();
if(!sessionStorage.adm&&location.pathname.indexOf('login')<0)location.href='login.html';
$('#loginForm').on('submit',function(e){e.preventDefault();
if($('#u').val()==='admin'&&$('#p').val()==='1234'){sessionStorage.adm=1;location.href='index.html'}else $('#err').removeClass('d-none')});
$(document).on('click','a[href="login.html"]',function(){sessionStorage.clear()});
$('#cNews').text(D.news.length);$('#cProd').text(D.slides.length);
/* /OBS-EK */
/* OBS-EK: Duyuru yönetimi: ekleme (başlık, içerik, tarih, PDF/Word/resim ek adı), listeleme, silme */
function rn(){$('#newsRows').html(D.news.slice().sort(function(a,b){return b.dt.localeCompare(a.dt)}).map(function(n){return '<tr><td>'+esc(n.t)+'</td><td>'+tr(n.dt)+'</td><td>'+esc(n.f||'-')+'</td><td><button class="btn btn-sm btn-danger del" data-id="'+n.id+'">Sil</button></td></tr>'}).join(''))}
rn();
$('#newsForm').on('submit',function(e){e.preventDefault();
D.news.push({id:Date.now(),t:$('#nT').val(),b:$('#nB').val(),dt:$('#nD').val(),f:Array.from($('#nF')[0].files).map(function(f){return f.name}).join(',')});
save(D);this.reset();rn()});
$(document).on('click','.del',function(){var id=$(this).data('id');D.news=D.news.filter(function(n){return n.id!=id});save(D);rn()});
/* /OBS-EK */
/* OBS-EK: Ürün (slider) yönetimi: düzenleme ve yeni ürün ekleme */
function rp(){$('#prodList').html(D.slides.map(function(s,i){var a=' data-i="'+i+'" ';
return '<div class="card shadow mb-3"><div class="card-body"><div class="form-row"><div class="col-md-6 mb-2"><label>Başlık</label><input class="form-control"'+a+'data-k="t" value="'+esc(s.t)+'"></div><div class="col-md-6 mb-2"><label>Ücret</label><input class="form-control"'+a+'data-k="p" value="'+esc(s.p)+'"></div><div class="col-12 mb-2"><label>Açıklama</label><textarea class="form-control"'+a+'data-k="d">'+esc(s.d)+'</textarea></div><div class="col-12"><label>Özellikler (; ile ayırın)</label><input class="form-control"'+a+'data-k="f" value="'+esc(s.f)+'"></div></div></div></div>'}).join(''))}
function collect(){$('[data-k]').each(function(){D.slides[$(this).data('i')][$(this).data('k')]=this.value});save(D)}
rp();
$('#saveProd').on('click',function(){collect();alert('Kaydedildi')});
$('#addProd').on('click',function(){collect();D.slides.push({id:Date.now(),t:'Yeni hizmet',d:'',p:'',f:''});save(D);rp()});
/* /OBS-EK */
/* OBS-EK: Sayfa metinleri yönetimi (Hakkımızda, Misyon, Vizyon) */
$('[data-pk]').each(function(){this.value=D.pages[$(this).data('pk')]});
$('#saveText').on('click',function(){$('[data-pk]').each(function(){D.pages[$(this).data('pk')]=this.value});save(D);alert('Kaydedildi')});
/* /OBS-EK */
