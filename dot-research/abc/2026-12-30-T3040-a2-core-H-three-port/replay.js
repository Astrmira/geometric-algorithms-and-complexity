function build(){
const E=[1,0],W=[-1,0],N=[0,1],S=[0,-1],arms={T:[[W,N,800],[E,N,800]],A:[[W,N,800],[E,S,800]],B:[[W,N,800],[E,N,800]],C:[[W,N,800],[N,W,800]],H:[[N,W,800],[S,W,750],[E,N,750]]},OUT=3200;
const frame=(v,h,a,b)=>[a*v[0]+b*h[0],a*v[1]+b*h[1]],station=(v,h,a)=>frame(v,h,a,a%100?65:-100),key=p=>p.join(','),pair=(a,b)=>a<b?[a,b]:[b,a],ek=(a,b)=>pair(a,b).join(','),max=p=>Math.max(...p.map(Math.abs)),ds=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,cmp=(a,b)=>{for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!=b[i])return a[i]-b[i];return a.length-b.length},A=(v,m)=>{if(!v)throw Error(m)};
function template(tag){let P=new Map();for(let x=-OUT;x<=OUT;x+=100)for(let y=-OUT;y<=OUT;y+=100)P.set(key([x,y]),[x,y]);P.delete('0,0');for(let[v,h]of arms[tag])for(let a=100;a<=OUT;a+=100){P.delete(key(frame(v,h,a,0)));let p=frame(v,h,a-50,65);P.set(key(p),p)}const del=p=>{A(P.has(key(p)),'template removal');P.delete(key(p))},add=p=>P.set(key(p),p);
if(tag=='A'){del([50,-65]);add([25,65]);add([75,-65])}if(tag=='B'){del([0,-100]);add([-50,-140]);add([50,-140])}if(tag=='C'){for(let a of [50,150,250]){del([-a,65]);del([-65,a])}for(let p of [[-200,100],[-100,100],[-100,200]])del(p);for(let p of [[-235,135],[-135,235],[60,-60]])add(p)}if(tag=='H'){for(let p of [[-65,50],[-65,-50],[50,65],[350,65],[100,100],[100,-100]])del(p);for(let p of [[90,90],[90,-90],[350,35]])add(p)}return [...P.values()].sort(cmp)}
let out={};
for(let tag of ['H']){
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
const A=(v,m)=>{if(!v)throw Error(m)},o=build().H,p=o.p,key=a=>a.join(','),at=new Map(p.map((a,i)=>[key(a),i])),ds=(a,b)=>(p[a][0]-p[b][0])**2+(p[a][1]-p[b][1])**2,ek=(a,b)=>a<b?a+','+b:b+','+a,
 lev1={'-100,-100':[-1,1],'-100,100':[-1,-1],'100,-200':[-1,0],'200,-300':[-2,1]},v1=i=>lev1[key(p[i])]??[0,0],special={'200,-200>100,-200':2,'100,-200>200,-200':0,'200,-200>200,-300':0,'200,-300>200,-200':2};
function v2(i){let[x,y]=p[i];if(y>=200&&x==100&&y%100==0)return[y/100,0];if(y>=150&&x==-65&&(y-50)%100==0)return[-(y-50)/100,0];if(y<=-200&&x==100&&y%100==0)return[-y/100,0];if(y<=-150&&x==-65&&(-y-50)%100==0)return[-(-y-50)/100,0];if(x>=200&&y==-100&&x%100==0)return[0,-x/100];if(x>=150&&y==65&&(x-50)%100==0)return[0,(x-50)/100];return[0,0]}
function polys(i,j){let z=Array(5).fill(0n),a=[p[i],v1(i),v2(i)],b=[p[j],v1(j),v2(j)],d=a.map((v,k)=>[BigInt(v[0]-b[k][0]),BigInt(v[1]-b[k][1])]);for(let r=0;r<3;r++)for(let s=0;s<3;s++)z[r+s]+=d[r][0]*d[s][0]+d[r][1]*d[s][1];return z}
function diff(u,s,t){let a=polys(u,t),b=polys(s,t);return a.map((x,i)=>x-b[i])}
const sign=a=>a.find(x=>x!==0n)??0n;
let C={coreSites:o.core.length,oldMinimalRows:o.rows.length,oldColumns:o.col.length,selectedRows:0,strictTieControls:0,unresolvedTieControls:0,extraCandidateControls:0,baselineDirect:0,baselineColumns:0,clearedPairs:0,residualColumns:0,externalControls:0};
let near=new Map,cells=new Map;for(let i=0;i<p.length;i++){let[x,y]=p[i],k=Math.floor(x/100)+','+Math.floor(y/100);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)}
function sq(s,r){let[x,y]=p[s],a=[];for(let i=Math.floor((x-r)/100);i<=Math.floor((x+r)/100);i++)for(let j=Math.floor((y-r)/100);j<=Math.floor((y+r)/100);j++)for(let u of cells.get(i+','+j)??[])if(Math.abs(p[u][0]-x)<=r&&Math.abs(p[u][1]-y)<=r)a.push(u);return a}
function N(t){if(!near.has(t)){let a=sq(t,150).filter(u=>u!=t),md=Math.min(...a.map(u=>ds(u,t)));near.set(t,a.filter(u=>ds(u,t)==md))}return near.get(t)}
const teeth=i=>{let[x,y]=p[i];return x>=150&&y==65&&(x-50)%100==0||Math.abs(y)>=150&&x==-65&&(Math.abs(y)-50)%100==0},zero=new Set,clear=[];
for(let t=0;t<p.length;t++)if(Math.max(...p[t].map(Math.abs))<=1500){let a=N(t);if(a.length!=2||!a.every(s=>N(s).includes(t))||!a.every(teeth))continue;let[s,u]=a,sg=sign(diff(s,u,t));A(sg!==0n,'all cleared tooth-pair ties resolved');let far=sg>0n?s:u;zero.add(far+'>'+t);clear.push({target:p[t],pair:a.map(i=>p[i]),far:p[far],coeff:diff(s,u,t).map(String)});C.clearedPairs++}
for(let r of zero){let[s,t]=r.split('>').map(Number);A(!zero.has(t+'>'+s)&&special[key(p[s])+'>'+key(p[t])]===undefined&&special[key(p[t])+'>'+key(p[s])]===undefined,'no incompatible nearest weight on a cleared pair')}
const w=(s,t)=>special[key(p[s])+'>'+key(p[t])]??(zero.has(s+'>'+t)?0:zero.has(t+'>'+s)?2:N(s).includes(t)?1:2);
function basecap(s,u){let c=(N(u).includes(s)?w(s,u):0)+(N(s).includes(u)?w(u,s):0);for(let t of sq(s,150).filter(t=>t!=s&&t!=u&&N(t).includes(s)&&N(t).includes(u))){let sg=sign(diff(s,u,t));c+=sg>0n?w(s,t):sg<0n?w(u,t):Math.max(w(s,t),w(u,t))}return c}
let candidates=new Map(),forced=new Map();for(let t=0;t<p.length;t++)if(Math.max(...p[t].map(Math.abs))<=1200){let a=N(t);for(let s of a)forced.set(ek(s,t),[s,t]);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)candidates.set(ek(a[i],a[j]),[a[i],a[j]])}
for(let [k,e] of forced){if(Math.min(...e.map(i=>Math.max(...p[i].map(Math.abs))))>1000)continue;let[s,u]=e;A((N(u).includes(s)?w(s,u):0)+(N(s).includes(u)?w(u,s):0)==2,'full marked direct weight');C.baselineDirect++}
for(let [k,e] of candidates){if(Math.min(...e.map(i=>Math.max(...p[i].map(Math.abs))))>1000)continue;A(basecap(...e)<=2,'all marked capacities including unresolved ties');C.baselineColumns++}
let selectedLists=[[[[90,-90],[-100,-100]],[[90,-90],[90,90]],[[90,90],[-100,100]],[[90,90],[100,200]],[[100,-700],[-100,-700]],[[100,-600],[-100,-600]],[[100,-500],[-100,-500]],[[100,-400],[-100,-400]],[[100,-300],[-100,-300]],[[100,-200],[-100,-200]],[[100,200],[-100,200]],[[100,300],[-100,300]],[[100,400],[-100,400]],[[100,500],[-100,500]],[[100,600],[-100,600]],[[100,700],[-100,700]],[[100,800],[-100,800]],[[200,-100],[200,100]],[[300,-100],[350,35]],[[400,-100],[450,65]],[[500,-100],[500,100]],[[600,-100],[600,100]],[[700,-100],[700,100]]],[[[-100,0],[350,35]],[[-65,-750],[100,-900]],[[-65,-650],[100,-800]],[[-65,-550],[100,-700]],[[-65,-450],[100,-600]],[[-65,-350],[100,-500]],[[-65,-250],[100,-400]],[[-65,-150],[100,-300]],[[-65,150],[100,300]],[[-65,250],[100,400]],[[-65,350],[100,400]],[[-65,450],[100,400]],[[-65,550],[100,400]],[[-65,650],[100,500]],[[-65,750],[100,600]],[[90,-90],[90,90]],[[90,90],[100,200]],[[200,-100],[200,100]],[[300,-100],[350,35]],[[400,-100],[450,65]],[[500,-100],[500,100]],[[600,-100],[600,100]],[[700,-100],[700,100]]],[[[-65,150],[100,300]],[[-65,250],[100,400]],[[-65,350],[100,400]],[[-65,450],[100,400]],[[-65,550],[100,400]],[[-65,650],[100,500]],[[-65,750],[100,600]],[[90,-90],[-100,-100]],[[90,90],[-65,-250]],[[90,90],[100,200]],[[100,-700],[-100,-700]],[[100,-600],[-100,-600]],[[100,-500],[-100,-500]],[[100,-400],[-100,-400]],[[100,-300],[-100,-300]],[[100,-200],[-100,-200]],[[150,65],[90,-90]],[[250,65],[200,-100]],[[350,35],[400,-100]],[[450,65],[500,-100]],[[550,65],[600,-100]],[[650,65],[500,-100]],[[750,65],[600,-100]]]],allData=[];
for(let port=0;port<3;port++){let charged=new Map,records=[];A(selectedLists[port].length==23,'each H core dual 23 rows');
 for(let [sp,tp] of selectedLists[port]){let s=at.get(key(sp)),t=at.get(key(tp)),r=o.rows.find(r=>r.s==s&&r.targets[0].t==t);A(r,'actual old residual row selected');let us=r.a.slice(),extra=[],signs=[];
  for(let u of r.targets[0].ties){let aa=diff(u,s,t),sg=sign(aa);if(sg>0n)C.strictTieControls++;else{if(!sg)C.unresolvedTieControls++;us.push(u);extra.push(p[u]);C.extraCandidateControls++}signs.push({u:p[u],coeff:aa.map(String),included:sg<=0n})}
  for(let u of us){let k=ek(s,u);charged.set(k,(charged.get(k)??0)+2);let[x,y]=p[u],up=y>800&&(x==100||x==-65)&&((x==100)==(y%100==0)),down=y< -750&&(x==100||x==-65)&&((x==100)==(y%100==0)),right=x>750&&(y==-100||y==65)&&((y==-100)==(x%100==0));if(up||down||right){let tt=at.get((up?[x==100?-65:100,y+50]:down?[x==100?-65:100,y-50]:[x+50,y==-100?65:-100]).join(','));A(tt!==undefined,'outside outward actual target');if(!o.ports.some(e=>e.join(',')==k))A(ds(s,tt)>=ds(u,tt),'nonport external not duplicated');C.externalControls++}}
  records.push({s:sp,t:tp,strictCount:r.a.length,extra,signs});C.selectedRows++;
 }
 for(let [k,y] of charged){let e=k.split(',').map(Number);A(y+basecap(...e)<=2,'joint baseline plus real H residual column capacity');C.residualColumns++}
 let ps=o.ports.map(e=>charged.get(e.join(','))??0);A(ps.every((x,i)=>x==(i==port?2:0)),'only designated port charged once');allData.push({port,rows:records,portCharges:ps,chargedColumns:charged.size});
}
return{counts:C,cleared:clear,certificates:allData};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
