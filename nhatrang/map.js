const HOUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z"/></svg>';
const RealMap=(()=>{
const pts=a=>{const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/1e5,y/1e5])}return o};
const ft=(type,coordinates,properties)=>({type:'Feature',properties,geometry:{type,coordinates}});
const poly=(rs,p)=>ft('Polygon',rs.map(pts),p),line=(a,p)=>ft('LineString',pts(a),p),fc=f=>({type:'FeatureCollection',features:f});
const cache={},load=n=>cache[n]||=fetch(`geo/${n}.json?v=ace682552d`).then(r=>{if(!r.ok)throw Error(n);return r.json()}).catch(e=>{delete cache[n];throw e});
const FONT=['Apple SD Gothic Neo','Noto Sans KR','sans-serif'];
const KIND=['#d9660b','#a0622d','#1e8449','#6a4fb3','#c0457d','#d63031','#2471c8','#5d6d7e','#6b7780'];
const K=k=>['==',['get','k'],k];
const z=(...s)=>['interpolate',['exponential',1.5],['zoom'],...s];
const text=(size,color,w=1.6)=>({layout:{'text-field':['get','n'],'text-font':FONT,'text-size':size,'text-max-width':7},paint:{'text-color':color,'text-halo-color':'#fff','text-halo-width':w}});
const road=(id,src,cls,min,color,width,edge)=>[
 {id:id+'-c',type:'line',source:src,minzoom:min,filter:['all',K('road'),['in',['get','c'],['literal',cls]]],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':edge,'line-width':width.map((v,i)=>i>2&&i%2===0?v+(v>2?1.8:.9):v)}},
 {id,type:'line',source:src,minzoom:min,filter:['all',K('road'),['in',['get','c'],['literal',cls]]],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':color,'line-width':width}}];
const fill=(id,src,f,color,extra={})=>({id,type:'fill',source:src,filter:f,paint:{'fill-color':color,...extra.paint},...(extra.minzoom?{minzoom:extra.minzoom}:{})});

const GREEN=['match',['get','c'],0,'#d3e8c6',1,'#c9e6b8',2,'#f3e8c8',3,'#ece9e4',4,'#efe6d8','#d3e8c6'];
function layers(){return [
 {id:'bg',type:'background',paint:{'background-color':'#a5d5ea'}},
 fill('w-land','wide',K('land'),'#f7f6f0'),fill('w-water','wide',K('water'),'#a5d5ea'),
 {id:'w-river',type:'line',source:'wide',filter:K('stream'),paint:{'line-color':'#a5d5ea','line-width':z(8,.6,14,3)}},
 {id:'w-rail',type:'line',source:'wide',minzoom:9,filter:K('rail'),paint:{'line-color':'#a9adb3','line-width':1.4,'line-dasharray':[4,2]}},
 ...road('w-sec','wide',[3],10,'#fff2b8',z(10,.8,13,2.6,17,12),'#dccf96'),
 ...road('w-pri','wide',[2],8.5,'#ffe07a',z(8,.7,12,2.6,17,15),'#dcb84c'),
 ...road('w-trunk','wide',[1],7,'#ffd05c',z(7,.8,12,3.4,17,18),'#d9a437'),
 ...road('w-motor','wide',[0],5,'#ffac5f',z(6,1,12,4,17,20),'#dd8336'),
 fill('d-sea','area',K('sea'),'#a5d5ea',{minzoom:10.5}),fill('d-land','area',K('land'),'#f7f6f0',{minzoom:10.5}),
 fill('d-green','area',K('green'),GREEN,{minzoom:10.5}),fill('d-water','area',K('water'),'#a5d5ea',{minzoom:10.5}),
 {id:'d-stream',type:'line',source:'area',minzoom:11.5,filter:K('stream'),paint:{'line-color':'#a5d5ea','line-width':z(11,.6,16,4)}},
 fill('d-bld','area',K('bld'),'#e3ddd3',{minzoom:14,paint:{'fill-outline-color':'#c9c0b3'}}),
 {id:'d-path',type:'line',source:'area',minzoom:15,filter:['all',['==',['get','k'],'road'],['==',['get','c'],8]],paint:{'line-color':'#b59a78','line-width':1.4,'line-dasharray':[2,1.5]}},
 ...road('d-small','area',[6,7],14.2,'#ffffff',z(14,.8,16,3,18,9),'#d5d2ca'),
 ...road('d-lane','area',[5],12.8,'#ffffff',z(12.8,.6,15,3.2,18,14),'#cfccc4'),
 ...road('d-ter','area',[4],11,'#fff9dc',z(11,.8,14,4,18,20),'#d6cfae'),
 ...road('d-sec','area',[3],10.5,'#fff2b8',z(10,.8,14,5.5,18,24),'#dccf96'),
 ...road('d-pri','area',[2],10.5,'#ffe07a',z(10,1.4,14,6.5,18,28),'#dcb84c'),
 ...road('d-trunk','area',[1],10.5,'#ffd05c',z(10,1.8,14,7.5,18,30),'#d9a437'),
 ...road('d-motor','area',[0],10.5,'#ffac5f',z(10,2,14,8,18,30),'#dd8336'),
 {id:'d-rail',type:'line',source:'area',minzoom:12,filter:K('rail'),paint:{'line-color':'#8d939b','line-width':2,'line-dasharray':[4,2]}},
 {id:'r-edge',type:'line',source:'route',filter:['!=',['get','dash'],1],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff','line-width':z(7,7,13,11,18,20)}},
 {id:'r-line',type:'line',source:'route',filter:['!=',['get','dash'],1],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','c'],'line-width':z(7,4.5,13,7,18,14),'line-opacity':.85}},
 {id:'r-dash',type:'line',source:'route',filter:['==',['get','dash'],1],paint:{'line-color':['get','c'],'line-width':z(9,4,13,6,18,9),'line-dasharray':[1.6,.8]}},
 {id:'n-road',type:'symbol',source:'area',minzoom:13,filter:['all',['==',['get','k'],'road'],['<',['get','c'],['step',['zoom'],5,15,8]],['!=',['get','n'],'']],
  layout:{'symbol-placement':'line','text-field':['get','n'],'text-font':FONT,'text-size':z(13,12,18,17),'symbol-spacing':260,'text-max-angle':35},paint:{'text-color':'#5b5648','text-halo-color':'#fffdf2','text-halo-width':1.6}},
 {id:'n-wroad',type:'symbol',source:'wide',minzoom:10.5,filter:['all',['==',['get','k'],'road'],['!=',['get','n'],''],['any',['==',['get','i'],0],['<',['zoom'],12]]],
  layout:{'symbol-placement':'line','text-field':['get','n'],'text-font':FONT,'text-size':13,'symbol-spacing':320,'text-max-angle':35},paint:{'text-color':'#5b5648','text-halo-color':'#fffdf2','text-halo-width':1.6}},
 {id:'n-poi',type:'symbol',source:'area',minzoom:14,filter:['all',['==',['get','k'],'poi'],['any',['>=',['zoom'],16],['==',['get','c'],2],['all',['>=',['zoom'],15],['>=',['get','s'],75]]]],
  layout:{'icon-image':['concat','k',['get','c']],'icon-size':['case',['==',['get','c'],2],.62,.5],'text-field':['get','n'],'text-font':FONT,'text-size':z(14,12.5,18,17),'text-anchor':'top','text-offset':[0,.55],'text-max-width':7,'symbol-sort-key':['-',['case',['==',['get','c'],2],0,100],['get','s']],'icon-padding':1,'text-padding':3},
  paint:{'text-color':['match',['get','c'],...KIND.flatMap((c,i)=>[i,c]).slice(0,-2),'#4d5860'],'text-halo-color':'#fff','text-halo-width':1.7}},
 {id:'n-vil',type:'symbol',source:'wide',minzoom:12,filter:['all',['==',['get','k'],'place'],['==',['get','c'],2]],...text(z(12,12.5,16,17),'#59646b')},
 {id:'n-town',type:'symbol',source:'wide',minzoom:9.5,maxzoom:14.5,filter:['all',['==',['get','k'],'place'],['==',['get','c'],1]],...text(z(9.5,13,14,17),'#3b474e')},
 {id:'n-city',type:'symbol',source:'wide',maxzoom:14,filter:['all',['==',['get','k'],'place'],['==',['get','c'],0]],...text(z(6,14,12,21),'#1c2a31',2)}
]}
function feats(o){const f=[];
 if(o.box){const [w,s,e,n]=o.box;f.push(ft('Polygon',[[[w,s],[e,s],[e,n],[w,n],[w,s]]],{k:'sea'}))}
 o.land.forEach(a=>f.push(poly(a[0],{k:'land'})));(o.green||[]).forEach(a=>f.push(poly(a[1],{k:'green',c:a[0]})));
 o.water.forEach(a=>f.push(poly(a[0],{k:'water'})));o.stream.forEach(a=>f.push(line(a[1],{k:'stream'})));
 (o.bld||[]).forEach(a=>f.push(poly(a[0],{k:'bld'})));o.rail.forEach(a=>f.push(line(a[0],{k:'rail'})));
 o.road.forEach(a=>f.push(line(a[a.length-1],{k:'road',c:a[0],n:a[1],i:o.box?0:a[2]})));
 (o.poi||[]).forEach(a=>f.push(ft('Point',[a[3]/1e5,a[4]/1e5],{k:'poi',n:a[0],c:a[1],s:a[2]})));
 (o.place||[]).forEach(a=>f.push(ft('Point',[a[3]/1e5,a[4]/1e5],{k:'place',n:a[0],c:a[1]})));
 return f}
function icon(c){const s=48,v=Object.assign(document.createElement('canvas'),{width:s,height:s}),g=v.getContext('2d');g.fillStyle='#fff';g.arc(24,24,22,0,7);g.fill();g.beginPath();g.fillStyle=c;g.arc(24,24,16,0,7);g.fill();return g.getImageData(0,0,s,s)}
// 한국(3일, 14일)과 베트남은 넓은 지도 파일과 움직일 수 있는 범위가 다르다
const LAND={vn:{f:'wide',c:[108.85,12],b:[[108.2,11.3],[109.45,12.5]]},kr:{f:'wide-kr',c:[126.6,37.56],b:[[126.3,37.35],[126.95,37.76]]}},land=l=>l.length&&l[0].at[1]>30?'kr':'vn';
return async function(box,onPin,first){
 let here=land(first);const [wide,routes]=await Promise.all([load(LAND[here].f),load('routes')]);
 const map=new maplibregl.Map({container:box,style:{version:8,sources:{wide:{type:'geojson',data:fc(feats(wide)),maxzoom:13,tolerance:.5},area:{type:'geojson',data:fc([]),maxzoom:16},route:{type:'geojson',data:fc([]),maxzoom:15}},layers:layers()},
  center:LAND[here].c,zoom:9,minZoom:7.2,maxZoom:18.5,maxBounds:LAND[here].b,attributionControl:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,fadeDuration:120,localIdeographFontFamily:FONT.join(',')});
 map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();
 KIND.forEach((c,i)=>map.addImage('k'+i,icon(c),{pixelRatio:1.5}));
 const layer=document.createElement('div');layer.className='pins';box.appendChild(layer);
 let stops=[],sel=null,seq=0;
 function pins(){
  const W=box.clientWidth,H=box.clientHeight,g=[];
  for(const s of stops){const p=map.project(s.at);const near=g.find(o=>Math.abs(o.x-p.x)<38+9*o.s.length&&Math.abs(o.y-p.y)<34);near?near.s.push(s):g.push({x:p.x,y:p.y,s:[s]})}
  const used=g.map(o=>[o.x-19,o.y-19,o.x+19,o.y+19]),hit=(a,i)=>used.some((b,j)=>j!==i&&a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]);
  layer.innerHTML='';
  g.forEach((o,i)=>{
   if(o.x<-40||o.y<-40||o.x>W+40||o.y>H+40)return;
   const b=document.createElement('button');b.type='button';b.className='pin'+(o.s.includes(sel)?' on':'')+(o.s.every(s=>s.stay)?' stay':'')+(o.s.length>1?' many':'');
   const n=[...new Set(o.s.map(s=>s.n))];b.textContent=n.reduce((r,v)=>{const l=r[r.length-1];l&&v===l[1]+1?l[1]=v:r.push([v,v]);return r},[]).map(([a,z])=>a===z?a:z===a+1?a+'·'+z:a+'~'+z).join('·');
   if(o.s.some(s=>s.stay))b.insertAdjacentHTML('afterbegin',HOUSE);
   b.style.transform=`translate(${o.x}px,${o.y}px) translate(-50%,-50%)`;b.setAttribute('aria-label',o.s.map(s=>s.n+' '+s.t).join(', '));
   b.onclick=e=>{e.stopPropagation();onPin(o.s)};layer.appendChild(b);
   const t=o.s.every(s=>s.t===o.s[0].t)?o.s[0].t:'';if(!t)return;
   const w=t.length*16+12,h=26;
   for(const [x,y] of [[o.x-w/2,o.y+20],[o.x-w/2,o.y-20-h],[o.x+21,o.y-h/2],[o.x-21-w,o.y-h/2]]){const a=[x,y,x+w,y+h];if(x<2||x+w>W-2||y<2||y+h>H-2||hit(a,i))continue;
    used.push(a);const l=document.createElement('span');l.className='name';l.textContent=t;l.style.cssText=`transform:translate(${x+w/2}px,${y}px) translate(-50%,0)`;layer.appendChild(l);break}
  });
 }
 map.on('move',pins);map.on('resize',pins);
 await new Promise((ok,no)=>{map.once('load',ok);map.once('error',e=>no(e.error||e))});
 const free=map.on('error',()=>{});
 return {map,
  async day(list,lines){ // list: [{n,t,at}], lines: [{key,c,dash}]
   const me=++seq;stops=list;sel=null;
   const to=land(list);if(to!==here){here=to;map.setMaxBounds(null);map.jumpTo({center:LAND[to].c,zoom:9});map.setMaxBounds(LAND[to].b);map.getSource('wide').setData(fc([]));map.getSource('area').setData(fc([]));load(LAND[to].f).then(o=>{if(here===to)map.getSource('wide').setData(fc(feats(o)))}).catch(e=>console.warn(e))}
   pins();
   map.getSource('route').setData(fc(lines.filter(l=>routes[l.key]).map(l=>line(routes[l.key],{c:l.c,dash:l.dash?1:0}))));
   const need=Object.keys(AREA).filter(k=>list.some(s=>{const b=AREA[k];return s.at[0]>b[0]&&s.at[0]<b[2]&&s.at[1]>b[1]&&s.at[1]<b[3]}));
   const o=await Promise.all(need.map(k=>load(k).catch(()=>null)));
   if(me===seq)map.getSource('area').setData(fc(o.filter(Boolean).flatMap(feats)));
  },
  fit(ns,ms=0){const b=new maplibregl.LngLatBounds();stops.filter(s=>!ns||ns.includes(s.n)).forEach(s=>b.extend(s.at));
   if(!ns||ns.length>1)map.getSource('route');map.fitBounds(b,{padding:{top:52,bottom:74,left:46,right:46},maxZoom:16,duration:ms})},
  go(s,zoom=16.6){sel=s;map.jumpTo({center:s.at,zoom});pins()},
  pick(s){sel=s;pins()},
  free(on){for(const h of ['dragPan','touchZoomRotate','doubleClickZoom','scrollZoom','boxZoom','keyboard'])map[h][on?'enable':'disable']();if(on)map.touchZoomRotate.disableRotation();map.resize()}
 };
}})();
