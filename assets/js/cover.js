(function(){
  var S=window.SITE; renderNav();
  var KEYS=S.available.concat(S.preview||[]).filter(function(k){var p=k.split('/');return p[1]===currentMonth && isAvailable(p[0],p[1]);});
  loadAll(KEYS, render);
  function render(){
  var m=currentMonth, label=(S.months.filter(function(x){return x.slug===m;})[0]||{}).label||m;
  var first=KEYS[0];
  function card(slug,i){
    var b=S.brands.filter(function(x){return x.slug===slug;})[0]; if(!b) return "";
    var k=b.slug+"/"+m, rep=window.REPORTS&&window.REPORTS[k], big=i===0?" main":"";
    if(isAvailable(b.slug,m)&&rep){
      return '<a class="bcard reveal'+big+'" href="'+reportUrl(b.slug,m)+'"><img src="'+esc(rep.photos.card)+'" alt="'+esc(b.name)+'" loading="lazy"><div class="nm">'+esc(b.name)+'</div><div class="st">Ver informe →</div></a>';
    }
    return '<div class="bcard soon reveal'+big+'" style="background:'+esc(b.color)+'"><div class="nm">'+esc(b.name)+'</div><div class="st">Próximamente</div></div>';
  }
  var groups=S.groups||[{name:"",brands:S.brands.map(function(b){return b.slug;})}];
  var cards=groups.map(function(g){
    return '<section class="bgroup"><h2 class="gname reveal">'+esc(g.name)+'</h2><div class="bcards n'+g.brands.length+'">'+g.brands.map(card).join("")+'</div></section>';
  }).join("");
  document.getElementById("app").innerHTML=
    '<header class="cover wrap"><div class="eyebrow reveal">Stay Group · Informe mensual</div>'+
    '<h1 class="reveal">Informes de<br>Mercadeo</h1><div class="sub reveal">'+esc(label)+'</div>'+
    '<div class="row reveal"><p style="max-width:420px">Resultados del mes por marca: pauta, sitio web, redes, reputación, email e influencers. También el informe orgánico semanal de Facebook e Instagram.</p>'+
    '<div class="cover-actions">'+(first?'<a class="btn" href="'+reportUrl(first.split("/")[0],m)+'">Ver informe '+esc((S.brands.filter(function(b){return b.slug===first.split("/")[0];})[0]||{}).name)+' →</a>':'')+
    '<a class="btn ghost" href="rrss.html">RRSS orgánicas →</a></div></div></header>'+
    '<main class="wrap groups">'+cards+'</main>'+
    '<footer class="sources"><div class="wrap"><div class="bottom" style="border:0;margin:0;padding:0">Stay Group · Mercadeo</div></div></footer>';
  initMotion();
  }
})();
