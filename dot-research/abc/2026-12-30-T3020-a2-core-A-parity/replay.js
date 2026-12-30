function build(){
const E=[1,0],W=[-1,0],N=[0,1],S=[0,-1],arms={T:[[W,N,800],[E,N,800]],A:[[W,N,800],[E,S,800]],B:[[W,N,800],[E,N,800]],C:[[W,N,800],[N,W,800]],H:[[N,W,800],[S,W,750],[E,N,750]]},OUT=3200;
const frame=(v,h,a,b)=>[a*v[0]+b*h[0],a*v[1]+b*h[1]],station=(v,h,a)=>frame(v,h,a,a%100?65:-100),key=p=>p.join(','),pair=(a,b)=>a<b?[a,b]:[b,a],ek=(a,b)=>pair(a,b).join(','),max=p=>Math.max(...p.map(Math.abs)),ds=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,cmp=(a,b)=>{for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!=b[i])return a[i]-b[i];return a.length-b.length},A=(v,m)=>{if(!v)throw Error(m)};
function template(tag){let P=new Map();for(let x=-OUT;x<=OUT;x+=100)for(let y=-OUT;y<=OUT;y+=100)P.set(key([x,y]),[x,y]);P.delete('0,0');for(let[v,h]of arms[tag])for(let a=100;a<=OUT;a+=100){P.delete(key(frame(v,h,a,0)));let p=frame(v,h,a-50,65);P.set(key(p),p)}const del=p=>{A(P.has(key(p)),'template removal');P.delete(key(p))},add=p=>P.set(key(p),p);
if(tag=='A'){del([50,-65]);add([25,65]);add([75,-65])}if(tag=='B'){del([0,-100]);add([-50,-140]);add([50,-140])}if(tag=='C'){for(let a of [50,150,250]){del([-a,65]);del([-65,a])}for(let p of [[-200,100],[-100,100],[-100,200]])del(p);for(let p of [[-235,135],[-135,235],[60,-60]])add(p)}if(tag=='H'){for(let p of [[-65,50],[-65,-50],[50,65],[350,65],[100,100],[100,-100]])del(p);for(let p of [[90,90],[90,-90],[350,35]])add(p)}return [...P.values()].sort(cmp)}
let out={};
for(let tag of ['A']){
 let p=template(tag),n=p.length,at=new Map(p.map((x,i)=>[key(x),i])),cells=new Map(),Ns=new Map(),F=new Map();
 for(let i=0;i<n;i++){let x=p[i],k=Math.floor(x[0]/100)+','+Math.floor(x[1]/100);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)}
 function sq(s,r){let [x,y]=p[s],out=[];for(let i=Math.floor((x-r)/100);i<=Math.floor((x+r)/100);i++)for(let j=Math.floor((y-r)/100);j<=Math.floor((y+r)/100);j++)for(let u of cells.get(i+','+j)??[])if(Math.abs(p[u][0]-x)<=r&&Math.abs(p[u][1]-y)<=r)out.push(u);return out}
 function near(t){if(!Ns.has(t)){let a=sq(t,150).filter(s=>s!=t),d=Math.min(...a.map(s=>ds(p[s],p[t])));Ns.set(t,a.filter(s=>ds(p[s],p[t])==d))}return Ns.get(t)}
 function forced(s){if(!F.has(s)){let a=sq(s,150).filter(t=>t!=s&&(near(s).includes(t)||near(t).includes(s)));F.set(s,a)}return F.get(s)}
 function residual(s){let f=forced(s),[x,y]=p[s];if([[x+100,y],[x-100,y],[x,y+100],[x,y-100]].every(v=>f.includes(at.get(key(v))))&&sq(s,50).every(t=>t==s))return[];
  let rows=new Map();for(let t of sq(s,900)){if(t==s)continue;let d=ds(p[s],p[t]);if(f.some(u=>ds(p[u],p[t])<d))continue;let a=sq(t,Math.floor(Math.sqrt(d))).filter(u=>ds(p[u],p[t])<d).sort((x,y)=>x-y),ties=sq(t,Math.floor(Math.sqrt(d))).filter(u=>u!=s&&ds(p[u],p[t])==d).sort((x,y)=>x-y),k=a.join(',');if(!rows.has(k))rows.set(k,{a,targets:[]});rows.get(k).targets.push({t,ties})}
  let vals=[...rows.values()].sort((a,b)=>a.a.length-b.a.length||cmp(a.a,b.a)),min=[];for(let r of vals)if(!min.some(q=>q.a.every(u=>r.a.includes(u))))min.push(r);return min.sort((a,b)=>cmp(a.a,b.a));
 }
 let core=[],rows=[],allLive=new Set(),outside=new Set(),ports=[];
 for(let [v,h,cut] of arms[tag]){let a=at.get(key(station(v,h,cut))),b=at.get(key(station(v,h,cut+50)));ports.push(pair(a,b));for(let s=cut+50;s<=3000;s+=50){let j=at.get(key(station(v,h,s)));if(j!==undefined)outside.add(j)}}
 for(let s=0;s<n;s++)if(max(p[s])<=800&&!outside.has(s)){let r=residual(s);if(r.length){core.push(s);allLive.add(s);for(let q of r)rows.push({s,a:q.a,targets:q.targets})}}
 let col=Array.from(new Map(rows.flatMap(r=>r.a.map(u=>{let e=pair(r.s,u);return[e.join(','),e]}))).values()).sort(cmp),external=col.filter(e=>e.some(v=>outside.has(v))),portIDs=ports.map(e=>col.findIndex(f=>cmp(e,f)==0));
 let expected={A:[34,115,487,24,[17,482]],B:[34,116,539,24,[17,534]],C:[31,85,496,24,[17,493]],H:[43,146,670,40,[476,240,660]]}[tag];A(JSON.stringify([core.length,rows.length,col.length,external.length,portIDs])==JSON.stringify(expected),tag+' main matrix mismatch');
 out[tag]={p,rows,core,col,external,ports,portIDs};
}
return out;
}

function replay(){
const A=(v,m)=>{if(!v)throw Error(m)},o=build().A,p=o.p,key=a=>a.join(','),at=new Map(p.map((a,i)=>[key(a),i])),ds=(a,b)=>(p[a][0]-p[b][0])**2+(p[a][1]-p[b][1])**2,ek=(a,b)=>a<b?a+','+b:b+','+a,lev1={'0,-100':[-4,-1],'100,100':[4,1]},v1=i=>lev1[key(p[i])]??[0,0];
function v2(i){let[x,y]=p[i];if(x<0&&y==-100&&x%100==0)return[0,x/100];if(x<0&&y==65&&(x+50)%100==0)return[0,(-x-50)/100];if(x>=200&&y==100&&x%100==0)return[0,x/100];if(x>=150&&y==-65&&(x-50)%100==0)return[0,-(x-50)/100];return[0,0]}
function diff(u,s,t){let a=p[u],b=p[s],c=p[t],x=v1(u),y=v1(s),z=v1(t),X=v2(u),Y=v2(s),Z=v2(t),sub=(a,b)=>[BigInt(a[0])-BigInt(b[0]),BigInt(a[1])-BigInt(b[1])],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],e=sub(a,c),f=sub(b,c),r=sub(x,z),q=sub(y,z),R=sub(X,Z),Q=sub(Y,Z);return[2n*(dot(e,r)-dot(f,q)),dot(r,r)-dot(q,q)+2n*(dot(e,R)-dot(f,Q)),2n*(dot(r,R)-dot(q,Q)),dot(R,R)-dot(Q,Q)]}
let C={coreSites:o.core.length,oldMinimalRows:o.rows.length,oldColumns:o.col.length,selectedRows:0,tieSigns:0,liveParityChecks:0,zeroMarkColumns:0,externalControls:0,parityColumns:0,markCapacityChecks:0,dangerousMarkSigns:0};
let near=new Map,cells=new Map;for(let i=0;i<p.length;i++){let[x,y]=p[i],k=Math.floor(x/100)+','+Math.floor(y/100);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)}
function sq(s,r){let[x,y]=p[s],a=[];for(let i=Math.floor((x-r)/100);i<=Math.floor((x+r)/100);i++)for(let j=Math.floor((y-r)/100);j<=Math.floor((y+r)/100);j++)for(let u of cells.get(i+','+j)??[])if(Math.abs(p[u][0]-x)<=r&&Math.abs(p[u][1]-y)<=r)a.push(u);return a}
function N(t){if(!near.has(t)){let a=sq(t,150).filter(u=>u!=t),md=Math.min(...a.map(u=>ds(u,t)));near.set(t,a.filter(u=>ds(u,t)==md))}return near.get(t)}
let order=o.core.slice().sort((a,b)=>p[a][0]-p[b][0]),pos=new Map(order.map((s,i)=>[s,i])),selected=[],data=[];
for(let s of order){let[x,y]=p[s],tp=x<0?[x-50,y==-100?65:-100]:x==0?[-50,65]:x==25?[75,-65]:x==75?[100,100]:x==100?[150,-65]:[x+50,y==100?-65:100],t=at.get(key(tp)),r=o.rows.find(r=>r.s==s&&r.targets[0].t==t);A(r&&r.targets.length==1,'chosen exact old residual row');let signs=[];
 for(let u of r.targets[0].ties){let co=diff(u,s,t),sg=co.find(x=>x!==0n);A(sg>0n,'old tied competitor strictly farther under hierarchy');signs.push({u:p[u],coeff:co.map(String)});C.tieSigns++}
 for(let u of r.a){if(pos.has(u)){A((pos.get(u)-pos.get(s))%2!=0,'all live core helpers opposite parity');C.liveParityChecks++}
  A(!N(s).includes(u)&&!N(u).includes(s)&&!sq(s,150).some(t=>t!=s&&t!=u&&N(t).includes(s)&&N(t).includes(u)),'selected edge no possible old nearest mark');C.zeroMarkColumns++;
  let[x,y]=p[u],side=x< -800&&(y==-100||y==65)?'L':x>800&&(y==100||y==-65)?'R':null;if(side){let tt=at.get(key([x+(side=='L'?-50:50),side=='L'?(y==-100?65:-100):(y==100?-65:100)]));A(tt!==undefined,'outside chosen target');let isPort=o.ports.some(e=>e.join(',')==ek(s,u));if(!isPort)A(ds(s,tt)>=ds(u,tt),'external ordinary outward row does not pay this column');C.externalControls++}
 }
 selected.push({s,a:r.a});C.selectedRows++;data.push({source:p[s],target:tp,helperCount:r.a.length,live:r.a.filter(u=>pos.has(u)).map(u=>p[u]),tieSigns:signs});
}
let parityData=[];for(let parity=0;parity<2;parity++){let load=new Map;for(let j=parity;j<selected.length;j+=2){let r=selected[j];for(let u of r.a){let k=ek(r.s,u);load.set(k,(load.get(k)??0)+1)}}A([...load.values()].every(x=>x<=1),'all core residual dual columns fit unit cap');let ps=o.ports.map(e=>load.get(e.join(','))??0);A(ps[parity]==1&&ps[1-parity]==0,'one selected port per parity');C.parityColumns+=load.size;parityData.push({parity,rows:17,ports:ps,columns:load.size})}
// Exact local mark baseline robustness with the modified first-level A shifts, treating remaining signs adversarially.
let co=new Map;for(let t=0;t<p.length;t++)if(Math.max(...p[t].map(Math.abs))<=1200){let a=N(t);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let k=ek(a[i],a[j]);if(!co.has(k))co.set(k,[]);co.get(k).push(t)}}
for(let [k,ts] of co){let[s,u]=k.split(',').map(Number);if(Math.min(Math.max(...p[s].map(Math.abs)),Math.max(...p[u].map(Math.abs)))>1000)continue;let w=(a,t)=>N(a).includes(t)?1:2,total=(N(s).includes(u)?w(u,s):0)+(N(u).includes(s)?w(s,u):0);
 for(let t of ts){let d=diff(s,u,t).slice(0,2); // first two coefficients here include v2 in second; recompute pure level1 quadratic
  let a=v1(s),b=v1(u),c=v1(t),Q=BigInt((a[0]-c[0])**2+(a[1]-c[1])**2-(b[0]-c[0])**2-(b[1]-c[1])**2),sg=d[0]||Q;total+=sg>0n?w(s,t):sg<0n?w(u,t):Math.max(w(s,t),w(u,t));if(ts.length==2&&Math.max(w(s,t),w(u,t))==2){A(sg!==0n,'dangerous mark resolved at priority one');C.dangerousMarkSigns++}}
 A(total<=2,'modified mandatory mark dual still safe');C.markCapacityChecks++;
}
return{counts:C,selected:data,parity:parityData};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
