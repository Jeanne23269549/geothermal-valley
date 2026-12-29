/* @ds-bundle: {"format":4,"namespace":"GeothermalValley","components":[{"name":"Website"},{"name":"SiteHeader"},{"name":"Button"},{"name":"BaseDiamond"},{"name":"StatStrip"},{"name":"StatTable"},{"name":"LeaderBoard"},{"name":"PlayerCard"},{"name":"TrendChart"},{"name":"GameLog"},{"name":"MatchRow"},{"name":"RecordForm"},{"name":"SeasonPicker"},{"name":"AbilityHex"},{"name":"AbilityPanel"}]} */
(function(){
'use strict';
var React=window.React,h=React.createElement,useState=React.useState;
var SEASON={"year":"2026","source":"社子島、大漢、雙和三個聯盟合計，加上社子島盃賽對 RYAN 一場。","pitchNote":"部分早期場次的自責分和球數是暫定，累計非正式。","players":[{"id":"李涌瑞","no":0,"name":"李涌瑞","pos":"投手、一壘手","log":[{"league":"三聯盟合計","games":2,"pa":["O","O","O"],"r":1,"rbi":0,"sb":1,"err":0},{"title":"社子島盃賽","opp":"RYAN","pa":["K","K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[{"date":"2026-09-21","outs":4,"h":2,"r":8,"er":5,"bb":1,"hbp":2,"k":2,"np":53,"st":32},{"date":"2026-10-04","outs":4,"h":4,"r":7,"er":7,"bb":1,"hbp":2,"k":2,"np":53,"st":28},{"date":"2026-10-09","outs":7,"h":4,"r":4,"er":4,"bb":4,"hbp":1,"k":3,"np":69,"st":29},{"date":"2026-10-26","outs":3,"h":4,"r":4,"er":4,"bb":2,"hbp":0,"k":1,"np":30,"st":18},{"date":"2026-11-01","outs":3,"h":4,"r":5,"er":5,"bb":2,"hbp":0,"k":1,"np":38,"st":20},{"date":"2026-11-07","outs":9,"h":4,"r":5,"er":5,"bb":5,"hbp":1,"k":3,"np":67,"st":32},{"date":"2026-11-15","outs":6,"h":4,"r":4,"er":3,"bb":2,"hbp":1,"k":2,"np":48,"st":27},{"date":"2026-11-22","outs":3,"h":2,"r":3,"er":0,"bb":0,"hbp":0,"k":1,"np":27,"st":16},{"date":"2026-11-27","outs":4,"h":4,"r":8,"er":3,"bb":2,"hbp":2,"k":1,"np":37,"st":17},{"date":"2026-12-04","outs":6,"h":5,"r":11,"er":0,"bb":3,"hbp":1,"k":2,"np":81,"st":48},{"date":"2026-12-06","outs":5,"h":8,"r":11,"er":9,"bb":4,"hbp":0,"k":0,"np":51,"st":26},{"date":"2026-12-13","outs":8,"h":11,"r":12,"er":9,"bb":1,"hbp":0,"k":0,"np":80,"st":49},{"date":"2026-12-19","outs":6,"h":4,"r":1,"er":1,"bb":0,"hbp":0,"k":4,"np":34,"st":22}]},{"id":"朱良國","no":8,"name":"朱良國","pos":"二壘手","log":[{"league":"三聯盟合計","games":4,"pa":["1B","K","K","K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"賴威儒","no":12,"name":"賴威儒","pos":"中外野手、左外野手","log":[{"league":"三聯盟合計","games":7,"pa":["1B","BB","HBP","K","K","K","K","K","K","O","O","O","O","O"],"r":2,"rbi":1,"sb":0,"err":2},{"title":"社子島盃賽","opp":"RYAN","pa":["K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"林彥良","no":18,"name":"林彥良","pos":"二壘手","log":[{"league":"三聯盟合計","games":2,"pa":["BB","K"],"r":0,"rbi":0,"sb":0,"err":0},{"title":"社子島盃賽","opp":"RYAN","pa":["K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"許益豪","no":23,"name":"許益豪","pos":"左外野手","log":[{"league":"三聯盟合計","games":5,"pa":["1B","1B","1B","K","K","O","O","O","O"],"r":1,"rbi":0,"sb":5,"err":1},{"title":"社子島盃賽","opp":"RYAN","pa":["BB","K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"王暐尚","no":28,"name":"王暐尚","pos":"捕手","log":[{"league":"三聯盟合計","games":2,"pa":["1B","1B","1B","1B"],"r":0,"rbi":3,"sb":0,"err":0}],"pitching":[]},{"id":"林家弘","no":33,"name":"林家弘","pos":"二壘手","log":[{"league":"三聯盟合計","games":4,"pa":["2B","1B","1B","K","O","O","O","O","O"],"r":1,"rbi":4,"sb":0,"err":4}],"pitching":[]},{"id":"李泓諭","no":34,"name":"李泓諭","pos":"右外野手","log":[{"league":"三聯盟合計","games":8,"pa":["2B","1B","1B","BB","BB","K","K","K","O","O"],"r":1,"rbi":0,"sb":2,"err":0},{"title":"社子島盃賽","opp":"RYAN","pa":["K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"蔡宗鳴","no":43,"name":"蔡宗鳴","pos":"右外野手、中外野手","log":[{"league":"三聯盟合計","games":6,"pa":["BB","HBP","K","O","O","O"],"r":0,"rbi":1,"sb":1,"err":0}],"pitching":[]},{"id":"盧振凱","no":46,"name":"盧振凱","pos":"左外野手、一壘手","log":[{"league":"三聯盟合計","games":4,"pa":["2B","HBP","K","O","O"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"呂政修","no":52,"name":"呂政修","pos":"游擊手、三壘手","log":[{"league":"三聯盟合計","games":5,"pa":["1B","1B","1B","K","K","O","O","O"],"r":2,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"郭泰均","no":67,"name":"郭泰均","pos":"一壘手","log":[{"league":"三聯盟合計","games":1,"pa":["BB"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"高嘉澤","no":68,"name":"高嘉澤","pos":"投手、一壘手","log":[{"league":"三聯盟合計","games":3,"pa":["2B","2B","2B","1B","1B","K"],"r":3,"rbi":6,"sb":0,"err":0}],"pitching":[]},{"id":"鄧萬華","no":72,"name":"鄧萬華","pos":"中外野手、指定打擊","log":[{"league":"三聯盟合計","games":4,"pa":["1B","HBP","K","K","O"],"r":0,"rbi":1,"sb":0,"err":0},{"title":"社子島盃賽","opp":"RYAN","pa":["O","O"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"賴威澄","no":77,"name":"賴威澄","pos":"三壘手、指定打擊","log":[{"league":"三聯盟合計","games":8,"pa":["1B","1B","1B","BB","HBP","K","K","K","K","K","O","O","O","O"],"r":0,"rbi":1,"sb":1,"err":2},{"title":"社子島盃賽","opp":"RYAN","pa":["K","O"],"r":0,"rbi":0,"sb":0,"err":6}],"pitching":[]},{"id":"許景嵐","no":95,"name":"許景嵐","pos":"指定打擊、右外野手","log":[{"league":"三聯盟合計","games":7,"pa":["1B","BB","BB","BB","HBP","K","K","K","K","K","O"],"r":1,"rbi":0,"sb":2,"err":0}],"pitching":[]},{"id":"黃浩城","no":99,"name":"黃浩城","pos":"三壘手、游擊手","log":[{"league":"三聯盟合計","games":3,"pa":["1B","1B","1B","BB","K","K","O","O","O"],"r":2,"rbi":2,"sb":3,"err":0},{"title":"社子島盃賽","opp":"RYAN","pa":["K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"李臻德","no":999,"name":"李臻德","pos":"捕手","log":[{"league":"三聯盟合計","games":8,"pa":["HR","3B","2B","2B","2B","2B","1B","1B","1B","1B","1B","1B","1B","BB","K","K","O","O","O","O","O","O"],"r":5,"rbi":11,"sb":5,"err":4},{"title":"社子島盃賽","opp":"RYAN","pa":["BB"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"陳冠文","no":null,"name":"陳冠文","pos":"","log":[{"league":"三聯盟合計","games":3,"pa":["2B","1B","1B","O","O","O"],"r":2,"rbi":0,"sb":2,"err":1},{"title":"社子島盃賽","opp":"RYAN","pa":["1B","O"],"r":0,"rbi":0,"sb":0,"err":3}],"pitching":[]},{"id":"王京威盛","no":null,"name":"王京威盛","pos":"","log":[{"league":"三聯盟合計","games":5,"pa":["1B","BB","BB","HBP","K","K","K","O","O"],"r":2,"rbi":1,"sb":0,"err":0}],"pitching":[]},{"id":"范育豪","no":null,"name":"范育豪","pos":"","log":[{"league":"三聯盟合計","games":5,"pa":["1B","BB","K","K","O","O","O"],"r":0,"rbi":0,"sb":2,"err":1}],"pitching":[]},{"id":"陳泓元","no":null,"name":"陳泓元","pos":"","log":[{"league":"三聯盟合計","games":5,"pa":["1B","BB","K","K","K","O","O"],"r":0,"rbi":1,"sb":2,"err":0}],"pitching":[]},{"id":"林哲毅","no":null,"name":"林哲毅","pos":"","log":[{"league":"三聯盟合計","games":2,"pa":["1B","BB","K","O","O","O"],"r":0,"rbi":1,"sb":0,"err":2}],"pitching":[]},{"id":"Erik","no":null,"name":"Erik","pos":"","log":[{"league":"三聯盟合計","games":2,"pa":["BB","HBP","K","O"],"r":0,"rbi":0,"sb":2,"err":0}],"pitching":[]},{"id":"Eason","no":null,"name":"Eason","pos":"","log":[{"league":"三聯盟合計","games":1,"pa":["1B"],"r":1,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"林世元","no":null,"name":"林世元","pos":"","log":[{"league":"三聯盟合計","games":1,"pa":["K"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"陳俊伸","no":null,"name":"陳俊伸","pos":"","log":[{"league":"三聯盟合計","games":1,"pa":["O"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]},{"id":"張閎濂","no":null,"name":"張閎濂","pos":"","log":[{"title":"社子島盃賽","opp":"RYAN","pa":["BB"],"r":0,"rbi":0,"sb":0,"err":0}],"pitching":[]}],"matches":[{"game":1,"us":7},{"game":2,"us":7},{"title":"社子島盃賽","opp":"RYAN","scoreNote":"比分待確認"}],"next":[]};

/* ---------- 成績計算 ---------- */
var CODES={'1B':['一壘安打','一安',1],'2B':['二壘安打','二安',2],'3B':['三壘安打','三安',3],HR:['全壘打','全壘打',4],BB:['四壞球保送','四壞',0],HBP:['觸身球','觸身',0],K:['三振','三振',0],GO:['滾地出局','滾地',0],FO:['飛球出局','飛球',0],GIDP:['雙殺打','雙殺',0],FC:['野手選擇','野選',0],E:['對方失誤上壘','失誤',0],SF:['高飛犧牲打','高飛犧牲',0],O:['其他打數，表上沒有寫明','其他',0]};
var PICKS=['1B','2B','3B','HR','BB','HBP','K','GO','FO','GIDP','FC','E','SF'];
var FULL_PA=8;
function batting(log){
  var t={g:0,err:null,pa:0,ab:0,h:0,d:0,t:0,hr:0,tb:0,bb:0,hbp:0,k:0,sf:0,r:0,rbi:0,sb:0};
  log.forEach(function(l){t.g+=l.games||1;if(l.err!=null)t.err=(t.err||0)+l.err;t.r+=l.r;t.rbi+=l.rbi;t.sb+=l.sb;l.pa.forEach(function(c){
    var b=CODES[c][2];t.pa++;if(c==='BB')t.bb++;else if(c==='HBP')t.hbp++;else if(c==='SF')t.sf++;else t.ab++;
    if(c==='K')t.k++;if(b){t.h++;t.tb+=b;if(b===2)t.d++;if(b===3)t.t++;if(b===4)t.hr++}})});
  var ob=t.ab+t.bb+t.hbp+t.sf;
  t.avg=t.ab?t.h/t.ab:null;t.obp=ob?(t.h+t.bb+t.hbp)/ob:0;t.slg=t.ab?t.tb/t.ab:null;t.ops=t.ab?t.obp+t.slg:null;
  /* 校正 OPS：未滿 8 打席的，用無安打的打數補到 8 打席再算 */
  var pad=Math.max(0,FULL_PA-t.pa);t.adj=t.pa?(t.h+t.bb+t.hbp)/(ob+pad)+t.tb/((t.ab+pad)||1):null;return t}
function pitching(log){
  var t={g:log.length,outs:0,h:0,r:0,er:0,k:0,bb:0,hbp:0,np:0,st:0};
  log.forEach(function(l){['outs','h','r','er','k','bb','hbp','np','st'].forEach(function(f){t[f]+=l[f]||0})});t.pct=t.np?t.st/t.np:null;
  t.era=t.outs?t.er*27/t.outs:null;t.whip=t.outs?(t.h+t.bb)*3/t.outs:null;return t}
function rate(n){return n==null?'—':n.toFixed(3).replace(/^0/,'')}
/* 排名門檻：出賽滿全隊場次的三分之二（進位）。全隊場次取出賽最多的球員。 */
function minGames(players){return Math.ceil(Math.max.apply(0,players.map(function(q){return batting(q.log).g}).concat(0))*2/3)}
var RATES={avg:1,obp:1,slg:1,ops:1};
function innings(o){return Math.floor(o/3)+(o%3?'.'+o%3:'')}
function md(d){return d.slice(5).replace('-','.')}
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function label(q){return (q.no!=null?q.no+'號':'')+q.name}
function big(q){return q.no!=null?q.no:q.name.charAt(0)}
function when(l){return l.league?l.league:l.title?l.title:l.date?md(l.date):'第'+l.game+'場'}
function versus(l){return l.league?l.games+' 場合計':l.opp?'對 '+l.opp:'對手待補'}
function sizeOf(q){return q.no==null?'gv-no-text':q.no>99?'gv-no-long':''}
function week(d){return '週'+'日一二三四五六'[new Date(d+'T12:00:00').getDay()]}
function cx(){return Array.prototype.filter.call(arguments,Boolean).join(' ')}

/* ---------- 元件 ---------- */
function Button(p){
  return h('button',{type:p.type||'button',className:cx('gv-btn text-ui','gv-btn-'+(p.variant||'primary'),p.className),onClick:p.onClick,disabled:p.disabled},p.children)}

var PTS=[[36,20],[20,4],[4,20],[20,36]];
function BaseDiamond(p){
  var c=CODES[p.result],n=c[2],size=p.size||44;
  var path='M20 36'+PTS.slice(0,n).map(function(q){return 'L'+q[0]+' '+q[1]}).join('');
  var walk=/^(BB|HBP|FC|E)$/.test(p.result);
  return h('span',{className:cx('gv-pa',p.onDark&&'gv-on-dark'),role:'img','aria-label':c[0]},
    h('svg',{width:size,height:size,viewBox:'0 0 40 40','aria-hidden':true},
      h('path',{d:'M20 36L36 20L20 4L4 20Z',className:cx('gv-pa-base',n===4&&'gv-pa-home')}),
      n>0&&h('path',{d:path+(n===4?'Z':''),className:'gv-pa-run'}),
      walk&&h('path',{d:'M20 36L36 20',className:'gv-pa-walk'}),
      p.result==='K'&&h('path',{d:'M16 13V27M25 13L16.5 20.5L25 27',className:'gv-pa-mark'}),
      p.result==='GO'&&h('path',{d:'M14 20H26',className:'gv-pa-mark'}),
      (p.result==='SF'||p.result==='FO')&&h('path',{d:'M14 24Q20 12 26 24',className:'gv-pa-mark'}),
      p.result==='GIDP'&&h('path',{d:'M15 17H25M15 23H25',className:'gv-pa-mark'})),
    p.label!==false&&h('span',{className:'gv-pa-label','aria-hidden':true},c[1]))}
function AtBats(p){return h('div',{className:'gv-pas'},p.results.map(function(r,i){return h(BaseDiamond,{key:i,result:r,onDark:p.onDark,size:p.size})}))}

function StatStrip(p){
  return h('dl',{className:cx('gv-strip',p.onRed&&'gv-strip-red')},p.items.map(function(it){
    return h('div',{key:it.label},h('dt',{className:'text-note'},it.label),h('dd',{className:'stat-lg'},it.value))}))}

function LeaderBoard(p){
  return h('section',{className:'gv-leader'},h('h3',{className:'text-ui'},p.title),
    h('ol',null,p.rows.map(function(r,i){
      return h('li',{key:r.id},h('button',{type:'button',onClick:function(){p.onSelect&&p.onSelect(r.id)}},
        h('span',{className:'gv-leader-no stat-md'},r.no!=null?r.no:'–'),h('span',{className:'text-ui gv-leader-name'},r.name),
        h('span',{className:r.value===p.rows[0].value?'stat-lg gv-leader-top':'stat-md'},r.value)))})))}

/* ---------- 能力六角圖 ---------- */
/* 每項先換成比率（未滿 8 打席補無安打打席），再看贏過多少比例的隊友。人數太少時不比較。 */
var MIN_TEAM=5;
var SKILLS=[
  ['打擊','打擊率',function(t,pa,ab){return t.h/ab},function(t){return rate(t.avg)}],
  ['長打','長打率減打擊率',function(t,pa,ab){return (t.tb-t.h)/ab},function(t){return t.ab?rate(t.slg-t.avg):'—'}],
  ['選球','四壞和觸身',function(t,pa){return (t.bb+t.hbp)/pa},function(t){return t.bb+t.hbp+' 次'}],
  ['碰球','三振，越少越好',function(t,pa){return (t.pa-t.k)/pa},function(t){return t.k+' 次'}],
  ['速度','盜壘',function(t,pa){return t.sb/pa},function(t){return t.sb+' 次'}],
  ['打點','打點',function(t,pa){return t.rbi/pa},function(t){return t.rbi+' 分'}]];
function abilities(players){
  var on=players.map(function(q){return{id:q.id,t:batting(q.log)}}).filter(function(x){return x.t.pa}),out={};
  if(on.length<MIN_TEAM)return out;
  on.forEach(function(x){var pad=Math.max(0,FULL_PA-x.t.pa);x.v=SKILLS.map(function(s){return s[2](x.t,x.t.pa+pad,(x.t.ab+pad)||1)})});
  on.forEach(function(x){out[x.id]=SKILLS.map(function(s,i){
    var beat=on.filter(function(y){return y.v[i]<x.v[i]-1e-9}).length;
    return{name:s[0],basis:s[1],raw:s[3](x.t),score:Math.round(beat/(on.length-1)*100)}})});
  return out}
function hexPoint(i,r,c){var a=Math.PI/3*i-Math.PI/2;return[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]}
/* 0 分落在中間的小六角，不是中心點，圖形才不會塌成一條線 */
function hexR(v,R){return R*(.2+.8*v/100)}
function hexPath(vals,R,c){return vals.map(function(v,i){return hexPoint(i,hexR(v,R),c).map(function(n){return n.toFixed(1)}).join(',')}).join(' ')}
var FULL=[100,100,100,100,100,100],HALF=[50,50,50,50,50,50],ZERO=[0,0,0,0,0,0];
function AbilityHex(p){
  var it=p.items,v=it.map(function(x){return x.score}),say='能力六角圖：'+it.map(function(x){return x.name+' '+x.score}).join('，');
  if(p.mini){var m=[32,32];return h('svg',{className:'gv-hex gv-hex-mini',viewBox:'0 0 64 64',role:'img','aria-label':say},
    h('polygon',{points:hexPath(FULL,30,m),className:'gv-hex-out'}),h('polygon',{points:hexPath(v,30,m),className:'gv-hex-fill'}))}
  var c=[180,160],R=108;
  return h('svg',{className:'gv-hex',viewBox:'0 0 360 324',role:'img','aria-label':say},
    h('polygon',{points:hexPath(FULL,R,c),className:'gv-hex-out'}),
    h('polygon',{points:hexPath(HALF,R,c),className:'gv-hex-mid'}),h('polygon',{points:hexPath(ZERO,R,c),className:'gv-hex-mid'}),
    it.map(function(x,i){var e=hexPoint(i,R,c),o=hexPoint(i,hexR(0,R),c);return h('line',{key:i,x1:o[0],y1:o[1],x2:e[0],y2:e[1],className:'gv-hex-mid'})}),
    h('polygon',{points:hexPath(v,R,c),className:'gv-hex-fill'}),
    it.map(function(x,i){var d=hexPoint(i,hexR(x.score,R),c);return h('circle',{key:i,cx:d[0],cy:d[1],r:4.5,className:'gv-hex-dot'})}),
    it.map(function(x,i){var side=i%3===0?0:i<3?1:-1,e=hexPoint(i,R,c),tx=e[0]+side*12,ty=i===0?e[1]-14:i===3?e[1]+31:e[1]+(i===1||i===5?-2:14);
      return h('text',{key:i,x:tx,y:ty,textAnchor:side?side>0?'start':'end':'middle'},h('tspan',{className:'gv-hex-name'},x.name),h('tspan',{className:'gv-hex-score',dx:6},x.score))}))}
function AbilityPanel(p){
  return h('div',{className:'gv-ability'},h(AbilityHex,{items:p.items}),
    h('div',null,h('table',{className:'gv-ability-table'},
      h('thead',null,h('tr',{className:'text-note'},h('th',{scope:'col'},'能力'),h('th',{scope:'col'},'實際成績'),h('th',{scope:'col'},'贏過隊友'))),
      h('tbody',null,p.items.map(function(x){return h('tr',{key:x.name},h('th',{scope:'row',className:'text-ui'},x.name),
        h('td',null,h('span',{className:'text-note'},x.basis),' ',h('span',{className:'stat-md'},x.raw.split(' ')[0]),x.raw.indexOf(' ')>0&&h('span',{className:'gv-unit'},x.raw.split(' ')[1])),h('td',{className:'stat-md'},x.score+'%'))}))),
      h('p',{className:'text-note gv-muted'},'越靠外圈越好：最外圈贏過所有隊友，中間那圈贏過一半，最裡面的小六角是 0。除了打擊和長打，其他都按打席數比較。'+(p.pa<FULL_PA?'目前只有 '+p.pa+' 個打席，比較時補無安打打席到 '+FULL_PA+' 個。':''))))}

function PlayerCard(p){
  var q=p.player,t=batting(q.log);
  return h('button',{type:'button',className:'gv-card',onClick:function(){p.onSelect&&p.onSelect(q.id)}},
    h('span',{className:cx('gv-card-no',sizeOf(q))},big(q)),
    h('span',{className:'gv-card-body'},h('span',{className:'gv-card-who'},h('span',{className:'title-2'},q.name),h('span',{className:'text-note'},q.pos||(q.no==null?'背號、守位待補':'守位待補'))),p.abilities&&h(AbilityHex,{items:p.abilities,mini:true})),
    h('span',{className:'gv-card-stats'},[['打擊率',rate(t.avg)],['安打',t.h],['打點',t.rbi]].map(function(s){
      return h('span',{key:s[0]},h('span',{className:'text-note'},s[0]),h('span',{className:'stat-md'},s[1]))})))}

function MatchRow(p){
  var m=p.match,done=m.us!=null,full=done&&m.them!=null,res=full?(m.us>m.them?'勝':m.us<m.them?'負':'和'):null;
  return h('li',{className:cx('gv-match',res==='勝'&&'gv-match-win')},
    h('span',{className:'gv-match-date'},h('span',{className:'stat-md'},when(m)),h('span',{className:'text-note'},m.date?week(m.date)+(m.time?' '+m.time:''):'日期待補')),
    h('span',{className:'gv-match-opp'},h('span',{className:'text-ui'},versus(m)),m.field&&h('span',{className:'text-note'},m.field)),
    done&&!full?h('span',{className:'gv-match-half'},h('span',{className:'stat-lg'},'得 '+m.us+' 分'),h('span',{className:'text-note'},'失分待補')):done?h('span',{className:'gv-match-score stat-lg','aria-label':'地熱谷 '+m.us+' 比 '+m.them},m.us+' : '+m.them):h('span',{className:'gv-match-score text-ui'},m.scoreNote||'未開賽'),
    full&&h('span',{className:'gv-match-res text-ui'},res))}

var BAT=[['g','出賽'],['pa','打席'],['ab','打數'],['h','安打'],['d','二安'],['t','三安'],['hr','全壘打'],['rbi','打點'],['r','得分'],['bb','四壞'],['hbp','觸身'],['k','三振'],['sb','盜壘'],['err','失誤'],['avg','打擊率',rate],['obp','上壘率',rate],['slg','長打率',rate],['ops','OPS',rate],['adj','校正 OPS',rate]];
function two(n){return n==null?'—':n.toFixed(2)}
function pct(n){return n==null?'—':(n*100-1e-9).toFixed(1)+'%'}
var PIT=[['g','出賽'],['outs','局數',innings],['h','被安打'],['r','失分'],['er','自責分'],['bb','四壞'],['hbp','觸身'],['k','三振'],['np','球數'],['pct','好球率',pct],['era','防禦率',two],['whip','WHIP',two]];
function PitchLog(p){
  var cols=PIT.slice(1,10),tot=pitching(p.log),row=function(t){return cols.map(function(c){return h('td',{key:c[0],className:'stat-md'},c[2]?c[2](t[c[0]]):t[c[0]])})};
  return h('div',{className:'gv-table-wrap',tabIndex:0,role:'region','aria-label':'逐場投球成績'},h('table',{className:'gv-table gv-pitch'},
    h('thead',null,h('tr',null,h('th',{scope:'col',className:'gv-sticky text-note'},'日期'),cols.map(function(c){return h('th',{key:c[0],scope:'col',className:'text-note'},c[1])}))),
    h('tbody',null,p.log.slice().sort(byDate).reverse().map(function(l,i){return h('tr',{key:i},h('th',{scope:'row',className:'gv-sticky stat-md'},when(l)),row(pitching([l])))})),
    h('tfoot',null,h('tr',null,h('th',{scope:'row',className:'gv-sticky text-ui'},'合計'),row(tot)))))}
function StatTable(p){
  var pit=p.kind==='pitching',cols=pit?PIT:BAT,first=pit?'era':'adj';
  var st=useState({k:first,asc:pit}),s=st[0],set=st[1];
  var min=minGames(p.players),ranked=!pit&&!!RATES[s.k],low=function(r){return ranked&&r.t.g<min};
  var rows=p.players.filter(function(q){return pit?q.pitching.length:q.log.length}).map(function(q){return{q:q,t:pit?pitching(q.pitching):batting(q.log)}})
    .sort(function(a,b){return low(a)-low(b)||(a.t[s.k]==null)-(b.t[s.k]==null)||(a.t[s.k]-b.t[s.k])*(s.asc?1:-1)||(pit?0:b.t.pa-a.t.pa)});
  if(!rows.length)return h('div',{className:'gv-empty'},h('p',{className:'title-2'},pit?'還沒有投球成績':'還沒有打擊成績'),h('p',{className:'text-body'},pit?'拿到投手的局數、自責分和三振後會列在這裡。':'登錄第一場後會列在這裡。'));
  return h('div',{className:'gv-table-wrap',tabIndex:0,role:'region','aria-label':pit?'投球成績表':'打擊成績表'},h('table',{className:'gv-table'},
    h('thead',null,h('tr',null,h('th',{scope:'col',className:'gv-sticky text-note'},'球員'),cols.map(function(c){var on=s.k===c[0];
      return h('th',{key:c[0],scope:'col','aria-sort':on?(s.asc?'ascending':'descending'):undefined,className:on?'gv-sorted':''},
        h('button',{type:'button',className:'text-note',onClick:function(){set({k:c[0],asc:on?!s.asc:(c[0]==='era'||c[0]==='whip')})}},c[1],h('span',{'aria-hidden':true,className:'gv-arrow'},on?(s.asc?'↑':'↓'):'')))}))),
    h('tbody',null,rows.map(function(r,i){return h(React.Fragment,{key:r.q.id},low(r)&&(!i||!low(rows[i-1]))&&h('tr',{className:'gv-cut'},h('th',{colSpan:cols.length+1,scope:'colgroup',className:'text-note'},h('span',null,'出賽未滿 '+min+' 場，不列入排名'))),h('tr',{className:low(r)?'gv-low':undefined},
      h('th',{scope:'row',className:'gv-sticky'},h('button',{type:'button',className:'text-ui',onClick:function(){p.onSelect&&p.onSelect(r.q.id)}},h('span',{className:'stat-md gv-no'},r.q.no!=null?r.q.no:'–'),r.q.name)),
      cols.map(function(c){return h('td',{key:c[0],className:cx('stat-md',s.k===c[0]&&'gv-sorted')},c[2]?c[2](r.t[c[0]]):r.t[c[0]]==null?'—':r.t[c[0]])})))}))))}

function TrendChart(p){
  var pts=p.log.map(function(l,i){return{d:when(l),v:batting(p.log.slice(0,i+1)).avg}});
  var max=Math.max(.6,Math.ceil(Math.max.apply(0,pts.map(function(q){return q.v}))*5)/5),n=pts.length;
  var X=function(i){return n===1?50:4+i*92/(n-1)},Y=function(v){return 100-v/max*100};
  return h('figure',{className:'gv-trend',role:'img','aria-label':'累計打擊率：'+pts.map(function(q){return q.d+' '+rate(q.v)}).join('，')},
    h('div',{className:'gv-trend-plot'},
      h('svg',{viewBox:'0 0 100 100',preserveAspectRatio:'none','aria-hidden':true},
        [0,.2,.4,.6,.8,1].filter(function(v){return v<=max+.001}).map(function(v){return h('line',{key:v,x1:0,x2:100,y1:Y(v),y2:Y(v),className:'gv-grid'})}),
        h('polyline',{points:pts.map(function(q,i){return X(i)+','+Y(q.v)}).join(' '),className:'gv-line'})),
      pts.map(function(q,i){return h('span',{key:i,className:cx('gv-dot stat-md',i===n-1&&'gv-dot-last'),style:{left:X(i)+'%',top:Y(q.v)+'%'}},h('b',null,rate(q.v)))})),
    h('div',{className:'gv-trend-x text-note','aria-hidden':true},pts.map(function(q,i){return h('span',{key:i,style:{left:X(i)+'%'}},q.d)})))}

function GameLog(p){
  var c=useState(null),ask=c[0],e=useState(''),err=e[0];
  function del(l){c[1](null);e[1]('');Promise.resolve(p.onRemove(l)).catch(function(x){e[1](x&&x.message||'沒有刪除，請再試一次。')})}
  return h('ol',{className:'gv-log'},p.log.slice().reverse().map(function(l,i){var t=batting([l]);
    return h('li',{key:i},h('div',{className:'gv-log-when'},h('span',{className:'text-ui'},when(l)),h('span',{className:'text-note'},versus(l)+(l.pos?'，'+l.pos:''))),
      h(AtBats,{results:l.pa}),
      h('p',{className:'gv-log-sum text-note'},h('b',{className:'text-ui'},t.ab+' 打數 '+t.h+' 安打'),h('span',null,l.rbi+' 打點，'+l.r+' 得分，'+l.sb+' 盜壘'+(l.err?'，'+l.err+' 失誤':''))),
      p.onRemove&&l.key&&h('div',{className:'gv-row gv-log-act'},ask===l.key?[h('button',{key:'y',type:'button',className:'gv-link text-ui',onClick:function(){del(l)}},'確認刪除這場'),h('button',{key:'n',type:'button',className:'gv-link text-ui',onClick:function(){c[1](null)}},'保留')]:h('button',{type:'button',className:'gv-link text-ui','aria-label':'刪除 '+when(l)+' '+versus(l),onClick:function(){c[1](l.key)}},'刪除')))}),
    err&&h('li',{key:'err',className:'gv-err text-ui',role:'alert'},err))}

function Stepper(p){return h('div',{className:'gv-step',role:'group','aria-label':p.label},h('span',{className:'text-note'},p.label),
  h('div',null,h('button',{type:'button','aria-label':'減少'+p.label,disabled:p.value<1,onClick:function(){p.onChange(p.value-1)}},'−'),h('output',{className:'stat-lg'},p.value),h('button',{type:'button','aria-label':'增加'+p.label,onClick:function(){p.onChange(p.value+1)}},'+')))}
function RecordForm(p){
  var a=useState(p.draft||{id:p.playerId!=null?p.playerId:p.players[0].id,date:p.date||today(),opp:'',pa:p.initialResults||[],r:(p.initialResults||[]).filter(function(c){return c==='HR'}).length,rbi:(p.initialResults||[]).filter(function(c){return c==='HR'}).length,sb:0,err:''}),f=a[0],set=a[1],b=useState(false),busy=b[0];
  React.useEffect(function(){p.onDraft&&p.onDraft(f)},[f]);
  function up(o){set(Object.assign({},f,{err:''},o))}
  var t=batting([f]);
  return h('form',{className:'gv-form',noValidate:true,onSubmit:function(e){e.preventDefault();
      if(!f.date)return up({err:'請選比賽日期。'});if(!f.opp.trim())return up({err:'請填對手名稱。'});if(!f.pa.length)return up({err:'還沒有打席。請依順序點選每個打席的結果。'});
      if(busy||!p.onSave)return;b[1](true);
      Promise.resolve().then(function(){return p.onSave(f.id,{date:f.date,opp:f.opp.trim(),pa:f.pa,r:f.r,rbi:f.rbi,sb:f.sb})})
        .catch(function(x){b[1](false);up({err:x&&x.message||'沒有儲存，請再試一次。'})})}},
    h('div',{className:'gv-fields'},
      h('label',null,h('span',{className:'text-ui'},'球員'),h('select',{value:f.id,onChange:function(e){up({id:e.target.value})}},p.players.map(function(q){return h('option',{key:q.id,value:q.id},label(q))}))),
      h('label',null,h('span',{className:'text-ui'},'日期'),h('input',{type:'date',value:f.date,onChange:function(e){up({date:e.target.value})}})),
      h('label',null,h('span',{className:'text-ui'},'對手'),h('input',{type:'text',value:f.opp,placeholder:'對手隊名',onChange:function(e){up({opp:e.target.value})}}))),
    h('fieldset',null,h('legend',{className:'text-ui'},'依順序點選每個打席的結果'),
      h('div',{className:'gv-picks'},PICKS.map(function(c){return h('button',{key:c,type:'button',className:'text-ui',onClick:function(){var n=c==='HR'?1:0;up({pa:f.pa.concat(c),r:f.r+n,rbi:f.rbi+n})}},CODES[c][0])}))),
    h('div',{className:'gv-sheet'},
      f.pa.length?h(AtBats,{results:f.pa,onDark:true,size:52}):h('p',{className:'text-body'},'點選後，這裡會畫出每個打席跑到幾壘。'),
      h('div',{className:'gv-sheet-foot'},h('span',{className:'text-ui','aria-live':'polite'},t.ab+' 打數 '+t.h+' 安打，單場打擊率 '+rate(t.avg)),
        h(Button,{variant:'dark',disabled:!f.pa.length,onClick:function(){var n=f.pa[f.pa.length-1]==='HR'?1:0;up({pa:f.pa.slice(0,-1),r:Math.max(0,f.r-n),rbi:Math.max(0,f.rbi-n)})}},'取消上一個打席'))),
    h('div',{className:'gv-steps'},[['rbi','打點'],['r','得分'],['sb','盜壘']].map(function(s){return h(Stepper,{key:s[0],label:s[1],value:f[s[0]],onChange:function(v){var o={};o[s[0]]=v;up(o)}})})),
    f.err&&h('p',{className:'gv-err text-ui',role:'alert'},f.err),
    h(Button,{type:'submit',disabled:busy},busy?'正在儲存':'儲存這場成績'))}

var NAV=[['home','首頁'],['stats','成績'],['players','球員'],['schedule','賽程']];
function SiteHeader(p){
  return h('header',{className:'gv-header'},
    h('button',{type:'button',className:'gv-brand',onClick:function(){p.onNavigate('home')}},h('img',{src:p.logo,alt:''}),h('span',{className:'title-2'},'地熱谷棒球隊')),
    h('nav',{'aria-label':'主選單'},NAV.map(function(n){return h('button',{key:n[0],type:'button',className:'text-ui','aria-current':p.current===n[0]?'page':undefined,onClick:function(){p.onNavigate(n[0])}},n[1])})),
    !p.readOnly&&h(Button,{onClick:function(){p.onNavigate('record')},className:'gv-header-cta'},'登錄成績'))}

/* ---------- 賽季切換 ---------- */
function SeasonPicker(p){
  var last=Math.max.apply(0,p.seasons.map(function(s){return +s.year})),now=p.seasons.find(function(s){return s.year===p.value});
  var a=useState(false),open=a[0],b=useState(''),val=b[0],c=useState(''),err=c[0],e=useState(false),busy=e[0],g=useState(false),ask=g[0];
  function show(o){a[1](o);b[1](String(last+1));c[1]('');g[1](false)}
  function run(job){e[1](true);c[1]('');Promise.resolve().then(job).then(function(){e[1](false);show(false)},function(x){e[1](false);c[1](x&&x.message||'沒有儲存，請再試一次。')})}
  function submit(ev){ev.preventDefault();var y=val.trim();
    if(!/^20\d\d$/.test(y))return c[1]('請填四位數的年份，例如 '+(last+1)+'。');
    if(p.seasons.some(function(s){return s.year===y}))return c[1](y+' 賽季已經有了，直接從選單切換。');
    run(function(){return p.onCreate(y)})}
  return h(React.Fragment,null,
    h('div',{className:'gv-season'},
      h('select',{'aria-label':'賽季',className:'text-ui',value:p.value,onChange:function(ev){show(false);p.onChange(ev.target.value)}},p.seasons.map(function(s){return h('option',{key:s.year,value:s.year},s.year+' 賽季')})),
      p.onCreate&&h('button',{type:'button',className:'text-ui','aria-expanded':open,onClick:function(){show(!open)}},open?'取消':'新增賽季')),
    open&&h('form',{className:'gv-season-form',noValidate:true,onSubmit:submit},
      h('label',{className:'text-ui'},'年份',h('input',{type:'text',inputMode:'numeric',maxLength:4,value:val,onChange:function(ev){b[1](ev.target.value);c[1]('')}})),
      h(Button,{type:'submit',disabled:busy},busy?'正在儲存':'建立賽季'),
      now&&now.removable&&p.onRemove&&h('button',{type:'button',className:'gv-season-del text-ui',disabled:busy,onClick:function(){ask?run(function(){return p.onRemove(now.year)}):g[1](true)}},(ask?'確認刪除 ':'刪除 ')+now.year+' 賽季'),
      h('p',{className:'text-note'},'沿用目前的球員名單，成績從零開始。'),
      err&&h('p',{className:'gv-season-err text-ui',role:'alert'},err)))}

/* ---------- 網站 ---------- */
function top(players,f,fmt,n,asc){return players.filter(function(q){return q.log.length}).map(function(q){return{id:q.id,no:q.no,name:q.name,v:f(q),pa:batting(q.log).pa}}).filter(function(r){return r.v!=null}).sort(function(a,b){return asc?a.v-b.v:b.v-a.v||b.pa-a.pa}).slice(0,n).map(function(r){r.value=fmt?fmt(r.v):r.v;return r})}
/* 先顯示靜態隊徽，動畫載入後再換上；可以暫停，並記住選擇。 */
function HeroCrest(p){
  var a=useState(function(){try{return localStorage.getItem('gv-crest')!=='off'}catch(e){return true}}),on=a[0],b=useState(false),ready=b[0];
  React.useEffect(function(){
    if(!p.moving||!on||ready)return;
    var live=true,im=new Image();im.onload=function(){live&&b[1](true)};im.src=p.moving;return function(){live=false}},[p.moving,on]);
  function toggle(){a[1](!on);try{localStorage.setItem('gv-crest',on?'off':'on')}catch(e){}}
  return h('div',{className:'gv-hero-crest'},h('img',{src:on&&ready?p.moving:p.still,alt:'地熱谷棒球隊隊徽：紅龍噴著火，握著棒球'}),
    p.moving&&h('button',{type:'button',className:'gv-crest-toggle text-note',onClick:toggle},on?'暫停動畫':'播放動畫'))}
function Home(p){
  if(!p.season.players.some(function(q){return q.log.length}))return h(React.Fragment,null,h('section',{className:'gv-hero'},
    h('div',{className:'gv-hero-text'},h('h1',{className:'title-1'},p.season.year+' 賽季還沒有成績'),h('p',{className:'text-body'},'登錄第一場後，這裡會顯示打擊率第一的球員和排行榜。'),h('div',{className:'gv-row'},!p.readOnly&&h(Button,{variant:'light',onClick:function(){p.go('record')}},'登錄第一場'),h(Button,{variant:'dark',onClick:function(){p.go('players')}},'看球員名單'))),
    h(HeroCrest,{still:p.heroStill||p.logo,moving:p.heroMoving})),
    h('section',{className:'gv-next'},h('p',{className:'title-2'},'球員名單 '+p.season.players.length+' 人')));
  var d=p.season,bat=function(k){return function(q){return batting(q.log)[k]}};
  var min=minGames(d.players),qual=d.players.filter(function(q){return batting(q.log).g>=min}),best=top(qual,bat('avg'),rate,1)[0],bp=d.players.find(function(q){return q.id===best.id}),bt=batting(bp.log),n=d.next[0],team=batting([].concat.apply([],d.players.map(function(q){return q.log})));
  return h(React.Fragment,null,
    h('section',{className:'gv-hero'},
      h('div',{className:'gv-hero-text'},
        h('h1',{className:'title-1'},d.year+' 賽季打擊率第一，',h('span',{style:{whiteSpace:'nowrap'}},label(best))),
        h('p',{className:'stat-hero'},best.value),
        h('p',{className:'text-ui'},bt.g+' 場 '+bt.pa+' 打席，'+bt.h+' 支安打，'+bt.rbi+' 分打點'),
        h('div',{className:'gv-row'},h(Button,{variant:'light',onClick:function(){p.player(best.id)}},'看完整成績'),h(Button,{variant:'dark',onClick:function(){p.go('stats')}},'全隊排行'))),
      h(HeroCrest,{still:p.heroStill||p.logo,moving:p.heroMoving})),
    h('section',{className:'gv-next'},n&&h('p',{className:'title-2'},'下一場 '+md(n.date)+' '+week(n.date)+' '+n.time+'，對'+n.opp),h('p',{className:n?'text-ui':'title-2'},'全隊 '+team.h+' 支安打，'+team.rbi+' 分打點'),!n&&h('p',{className:'text-ui'},'盜壘 '+team.sb+' 次，全隊打擊率 '+rate(team.avg))),
    h('section',{className:'gv-sec'},h('h2',{className:'title-1'},d.year+' 賽季成績榜'),
      h('div',{className:'gv-leaders'},
        h(LeaderBoard,{title:'校正 OPS',rows:top(d.players,bat('adj'),rate,4),onSelect:p.player}),
        h(LeaderBoard,{title:'打擊率',rows:top(qual,bat('avg'),rate,4),onSelect:p.player}),
        h(LeaderBoard,{title:'打點',rows:top(d.players,bat('rbi'),null,4),onSelect:p.player}),
        h(LeaderBoard,{title:'盜壘',rows:top(d.players,bat('sb'),null,4),onSelect:p.player})),
      h('p',{className:'text-note gv-muted'},(d.source||'')+'校正 OPS 會把未滿 8 打席的人補無安打打席到 8 個再算；打擊率要出賽滿 '+min+' 場才列入排名。')),
    d.matches.length>0&&h('section',{className:'gv-sec gv-dark'},h('h2',{className:'title-1'},'最近比賽'),h('ol',{className:'gv-matches'},d.matches.slice().reverse().slice(0,4).map(function(m){return h(MatchRow,{key:(m.date||'')+m.game+(m.opp||''),match:m})}))))}
function Stats(p){
  var a=useState('batting'),k=a[0],b=useState('all'),lg=b[0],all=p.season.players;
  var names=[];all.forEach(function(q){q.log.forEach(function(l){if(l.league&&names.indexOf(l.league)<0)names.push(l.league)})});
  var shown=lg==='all'?all:all.map(function(q){return Object.assign({},q,{log:q.log.filter(function(l){return lg==='solo'?!l.league:l.league===lg})})});
  return h('section',{className:'gv-sec'},h('div',{className:'gv-sec-head'},h('h1',{className:'title-1'},p.season.year+' 賽季成績'),
    h('div',{className:'gv-seg',role:'group','aria-label':'成績類型'},[['batting','打擊'],['pitching','投球']].map(function(t){return h('button',{key:t[0],type:'button',className:'text-ui','aria-pressed':k===t[0],onClick:function(){a[1](t[0])}},t[1])}))),
    k==='batting'&&(names.length>1||all.some(function(q){return q.log.some(function(l){return !l.league})}))&&h('div',{className:'gv-row',role:'group','aria-label':'比賽範圍'},[['all','全部']].concat(names.map(function(n){return[n,n]}),[['solo','單場紀錄']]).map(function(t){return h('button',{key:t[0],type:'button',className:'gv-chip text-ui','aria-pressed':lg===t[0],onClick:function(){b[1](t[0])}},t[1])})),
    h(StatTable,{key:k,kind:k,players:shown,onSelect:p.player}),
    h('p',{className:'text-note gv-muted'},k==='batting'?'預設依校正 OPS 排名：未滿 8 打席的人，補無安打打席到 8 個再算。打擊率、上壘率、長打率和 OPS 要出賽滿出賽最多者的三分之二才列入排名。點表頭可以排序，點球員看明細。四壞、觸身和高飛犧牲不算打數。失誤是守備失誤，來自聯盟成績表。':'防禦率以 9 局換算。局數 4.1 表示 4 局又 1 個出局數。'+(p.season.pitchNote||'')))}
function Player(p){
  var q=p.season.players.find(function(x){return x.id===p.id}),t=batting(q.log),pt=pitching(q.pitching),solo=q.log.filter(function(l){return !l.league}),able=abilities(p.season.players)[q.id];
  return h(React.Fragment,null,
    h('section',{className:'gv-phead'},h('div',{className:'gv-phead-top'},h('span',{className:cx('gv-phead-no',sizeOf(q)),'aria-hidden':true},big(q)),
        h('div',null,h('h1',{className:'title-1','aria-label':label(q)},q.name),h('p',{className:'text-body'},q.pos||(q.no==null?'背號、守位待補':'守位待補')),!p.readOnly&&h(Button,{variant:'light',onClick:function(){p.record(q.id)}},'登錄一場'))),
      h(StatStrip,{onRed:true,items:[['打擊率',rate(t.avg)],['安打',t.h],['打點',t.rbi],['盜壘',t.sb],['上壘率',rate(t.obp)],['校正 OPS',rate(t.adj)]].map(function(s){return{label:s[0],value:s[1]}})})),
    h('section',{className:'gv-sec gv-ability-sec'},h('h2',{className:'title-2'},'能力六角圖'),able?h(AbilityPanel,{items:able,pa:t.pa}):h('p',{className:'text-body gv-muted'},t.pa?'這個賽季有成績的球員滿 '+MIN_TEAM+' 人後，才能和隊友比較。':'登錄成績後會畫出六角圖。')),
    h('section',{className:'gv-sec gv-psplit'},
      h('div',null,h('h2',{className:'title-2'},p.season.year+' 賽季明細'),q.log.length?h(GameLog,{log:q.log,onRemove:p.remove}):h('p',{className:'text-body gv-muted'},'這個賽季還沒有成績。')),
      h('div',null,h('h2',{className:'title-2'},'累計打擊率'),solo.length>2?h(TrendChart,{log:solo}):h('p',{className:'text-body gv-muted'},'走勢只畫逐場紀錄，滿 3 場後顯示。目前有 '+solo.length+' 場'+(solo.length<q.log.length?'，聯盟合計不能拆成單場。':'。')))),
    q.pitching.length>0&&h('section',{className:'gv-sec gv-pit'},h('h2',{className:'title-2'},p.season.year+' 賽季投球'),
      h(StatStrip,{items:[['防禦率',two(pt.era)],['出賽',pt.g],['局數',innings(pt.outs)],['三振',pt.k],['WHIP',two(pt.whip)],['四壞',pt.bb]].map(function(s){return{label:s[0],value:s[1]}})}),
      h(PitchLog,{log:q.pitching}),
      h('p',{className:'text-note gv-muted'},'防禦率以 9 局換算。局數 1.2 表示 1 局又 2 個出局數。'+(p.season.pitchNote||''))))}
function byDate(x,y){var a=x.date||'',b=y.date||'';return a<b?-1:a>b?1:0}
function Website(p){
  var a=useState(null),d=a[0]||p.season||SEASON,r=useState({page:p.initialPage||'home',id:p.initialPlayer||d.players[0].id}),rt=r[0],root=React.useRef(null);
  if(p.route)rt={page:p.route.page,id:p.route.id!=null?p.route.id:rt.id};
  function go(page,id){var n={page:page,id:id!=null?id:rt.id};r[1](n);if(p.onRoute)p.onRoute(n);var el=root.current;if(el&&el.getBoundingClientRect().top<0)el.scrollIntoView()}
  function player(id){go('player',id)}
  if(p.entries&&p.entries.length)d=Object.assign({},d,{players:d.players.map(function(q){var add=p.entries.filter(function(e){return e.playerId===q.id});return add.length?Object.assign({},q,{log:q.log.concat(add).sort(byDate)}):q})});
  function save(id,g){if(p.onSave)return p.onSave(id,g).then(function(){go('player',id)});a[1](Object.assign({},d,{players:d.players.map(function(q){return q.id===id?Object.assign({},q,{log:q.log.concat([g]).sort(byDate)}):q})}));go('player',id)}
  var P=rt.page,c={readOnly:p.readOnly,heroStill:p.heroStill,heroMoving:p.heroMoving,remove:p.onRemove,season:d,logo:p.logo,go:go,player:player};
  return h('div',{className:'gv-site text-body',ref:root},
    h(SiteHeader,{readOnly:p.readOnly,logo:p.logo,current:P==='player'?'players':P,onNavigate:go}),
    h('main',null,
      P==='home'&&h(Home,c),P==='stats'&&h(Stats,c),
      P==='players'&&h('section',{className:'gv-sec'},h('h1',{className:'title-1'},'球員'),Object.keys(abilities(d.players)).length>0&&h('p',{className:'text-body gv-muted gv-roster-note'},'六角形從正上方順時針是打擊、長打、選球、碰球、速度、打點，越大越好。點球員看分數。'),h('div',{className:'gv-roster'},(function(){var ab=abilities(d.players);return d.players.map(function(q){return h(PlayerCard,{key:q.id,player:q,abilities:ab[q.id],onSelect:player})})})())),
      P==='player'&&h(Player,Object.assign({id:rt.id,record:function(id){go('record',id)}},c)),
      P==='schedule'&&h('section',{className:'gv-sec gv-dark'},h('h1',{className:'title-1'},d.year+' 賽季賽程'),!d.matches.length&&!d.next.length&&h('p',{className:'text-body'},'這個賽季還沒有比賽資料。'),d.next.length>0&&h('h2',{className:'title-2'},'接下來'),d.next.length>0&&h('ol',{className:'gv-matches'},d.next.map(function(m){return h(MatchRow,{key:(m.date||'')+m.game+(m.opp||''),match:m})})),d.matches.length>0&&h('h2',{className:'title-2'},'已結束'),h('ol',{className:'gv-matches'},d.matches.slice().reverse().map(function(m){return h(MatchRow,{key:(m.date||'')+m.game+(m.opp||''),match:m})}))),
      P==='record'&&h('section',{className:'gv-sec gv-narrow'},h('h1',{className:'title-1'},'登錄 '+d.year+' 賽季成績'),p.readOnly?h('p',{className:'text-body'},'登錄成績要先登入 Claude，並由球隊管理員給你編輯權限。'):h(RecordForm,{players:d.players,key:rt.id,playerId:rt.id,onSave:save,draft:p.draft,onDraft:p.onDraft}))),
    h('footer',{className:'gv-footer text-note'},h('span',{className:'title-2'},'地熱谷棒球隊'),h('span',null,p.note||'在這裡登錄的內容，重新整理後會還原。')))}

window.GeothermalValley={Website:Website,SiteHeader:SiteHeader,Button:Button,BaseDiamond:BaseDiamond,AtBats:AtBats,StatStrip:StatStrip,StatTable:StatTable,LeaderBoard:LeaderBoard,PlayerCard:PlayerCard,TrendChart:TrendChart,GameLog:GameLog,MatchRow:MatchRow,RecordForm:RecordForm,SeasonPicker:SeasonPicker,AbilityHex:AbilityHex,AbilityPanel:AbilityPanel,abilities:abilities,batting:batting,pitching:pitching,rate:rate,minGames:minGames,resultCodes:PICKS,season:SEASON};
})();
