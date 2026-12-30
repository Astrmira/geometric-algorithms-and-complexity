function replay(){
const A=(v,m)=>{if(!v)throw Error(m)},E=[1,0],W=[-1,0],N=[0,1],S=[0,-1],arms={T:[[W,N],[E,N]],A:[[W,N],[E,S]],B:[[W,N],[E,N]],C:[[W,N],[N,W]],H:[[N,W],[S,W],[E,N]]},OUT=1600,NEAR=1300,CO=1200,CHECK=1000;
const point=(v,h,a,b)=>[a*v[0]+b*h[0],a*v[1]+b*h[1]],key=p=>p.join(','),pair=(a,b)=>a<b?a+'|'+b:b+'|'+a,d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,max=p=>Math.max(...p.map(Math.abs));
const moves={T:{},A:{'0,-100':[-1,-1],'100,100':[1,1]},B:{'-100,-200':[-1,-1],'100,-200':[1,-1]},C:{'-300,200':[-1,1],'-200,300':[-1,1],'0,-100':[-1,-1],'100,-100':[1,-1],'100,0':[1,1]},H:{'-100,-100':[-1,1],'-100,100':[-1,-1],'100,-200':[-1,0],'200,-300':[-2,1]}},
specialH={'200,-200>100,-200':2,'100,-200>200,-200':0,'200,-200>200,-300':0,'200,-300>200,-200':2};
function template(tag){let P=new Map();for(let x=-OUT;x<=OUT;x+=100)for(let y=-OUT;y<=OUT;y+=100)P.set(key([x,y]),[x,y]);P.delete('0,0');for(let[v,h]of arms[tag])for(let a=100;a<=OUT;a+=100){P.delete(key(point(v,h,a,0)));let p=point(v,h,a-50,65);P.set(key(p),p)}const del=p=>{A(P.has(key(p)),'template removal');P.delete(key(p))},add=p=>P.set(key(p),p);
if(tag=='A'){del([50,-65]);add([25,65]);add([75,-65])}if(tag=='B'){del([0,-100]);add([-50,-140]);add([50,-140])}if(tag=='C'){for(let a of [50,150,250]){del([-a,65]);del([-65,a])}for(let p of [[-200,100],[-100,100],[-100,200]])del(p);for(let p of [[-235,135],[-135,235],[60,-60]])add(p)}if(tag=='H'){for(let p of [[-65,50],[-65,-50],[50,65],[350,65],[100,100],[100,-100]])del(p);for(let p of [[90,90],[90,-90],[350,35]])add(p)}return [...P.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function inspect(p,tag,near,coCut,checkCut){
 let n=p.length,Ns=Array.from({length:n},()=>null),co=new Map(),M=new Map(),counts={sites:n,nearestTargets:0,marks:0,forcedChecked:0,coTargetPairs:0,doubleCoTargetPairs:0,triangles:0,robustDefects:0,nonmutualDefects:0,dangerousAfter:0,strictDangerousSigns:0,unresolvedDangerousSigns:0,capacityChecks:0},defects=[],dangerous=[];
 for(let t=0;t<n;t++)if(max(p[t])<=near){let md=Infinity,a=[];for(let s=0;s<n;s++)if(s!=t){let dd=d2(p[s],p[t]);if(dd<md){md=dd;a=[s]}else if(dd==md)a.push(s)}A(md<=12200,'old true nearest within local cutoff');Ns[t]=a;counts.nearestTargets++;counts.marks+=a.length;for(let s of a)M.set(pair(s,t),true);
  if(max(p[t])<=coCut)for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let k=pair(a[i],a[j]);if(!co.has(k))co.set(k,[]);co.get(k).push(t)}
 }
 const w0=(s,t)=>Ns[s]?.includes(t)?1:2,w=(s,t)=>tag=='H'?(specialH[key(p[s])+'>'+key(p[t])]??w0(s,t)):w0(s,t),mv=s=>moves[tag]?.[key(p[s])]??[0,0];
 function coeff(s,t){let a=p[s],b=p[t],u=mv(s),v=mv(t),x=a[0]-b[0],y=a[1]-b[1],dx=u[0]-v[0],dy=u[1]-v[1];return[2n*(BigInt(x)*BigInt(dx)+BigInt(y)*BigInt(dy)),BigInt(dx*dx+dy*dy)]}
 function sign(s,u,t){let a=coeff(s,t),b=coeff(u,t),lin=a[0]-b[0],quad=a[1]-b[1],sg=lin<0n?-1:lin>0n?1:quad<0n?-1:quad>0n?1:0;return{lin:String(lin),quad:String(quad),sg}}
 function direct(s,u,ww){return (Ns[u]?.includes(s)?ww(s,u):0)+(Ns[s]?.includes(u)?ww(u,s):0)}
 for(let [k] of M){let[s,u]=k.split('|').map(Number);if(Math.min(max(p[s]),max(p[u]))>checkCut)continue;A(Ns[s]&&Ns[u],'full nearest neighborhoods');A(direct(s,u,w)==2,'old forced edge full dual weight');counts.forcedChecked++}
 for(let [k,ts] of co){let [s,u]=k.split('|').map(Number);if(Math.min(max(p[s]),max(p[u]))>checkCut)continue;A(Ns[s]&&Ns[u]&&ts.every(t=>max(p[t])<=coCut),'complete local co-target list');A(ts.length<=2,'at most two co-targets');counts.coTargetPairs++;if(ts.length==2)counts.doubleCoTargetPairs++;if(M.has(k))counts.triangles++;
  let old=direct(s,u,w0),newCap=direct(s,u,w),rs=[],hasDanger=false;
  for(let t of ts){let a=w(s,t),b=w(u,t),sg=sign(s,u,t),charge=sg.sg>0?a:sg.sg<0?b:Math.max(a,b);old+=Math.max(w0(s,t),w0(u,t));newCap+=charge;let orig=[w0(s,t),w0(u,t)];
    rs.push({target:p[t],oldWeights:orig,newWeights:[a,b],difference:sg,charge});if(ts.length==2&&Math.max(a,b)==2){hasDanger=true;if(sg.sg)counts.strictDangerousSigns++;else counts.unresolvedDangerousSigns++}
  }
  if(old>2){counts.robustDefects++;let zs=ts.map(t=>[s,u].filter(a=>w0(a,t)==2));if(ts.length==2&&zs.every(x=>x.length))counts.nonmutualDefects++;defects.push({endpoints:[p[s],p[u]],targets:rs.map(r=>r.target),oldCapacity:old,nonmutual:zs.map(a=>a.map(i=>p[i]))})}
  if(hasDanger){counts.dangerousAfter++;dangerous.push({endpoints:[p[s],p[u]],rows:rs,capacity:newCap})}
  A(newCap<=2,'all mark columns safe after explicit infinitesimal shifts, even with unresolved ties');counts.capacityChecks++;
 }
 return{tag,counts,defects,dangerous};
}
const bank=[];for(let tag of Object.keys(arms))bank.push(inspect(template(tag),tag,NEAR,CO,CHECK));
// Ordinary rectangular stock exact complete nearest marks; all distances ordinary integer.
for(let [a,b] of [[2,2],[3,6],[5,5],[9,12]]){let p=[];for(let x=0;x<a;x++)for(let y=0;y<b;y++)p.push([100*x,100*y]);bank.push(inspect(p,'grid',100000,100000,100000))}
return{banks:bank};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
