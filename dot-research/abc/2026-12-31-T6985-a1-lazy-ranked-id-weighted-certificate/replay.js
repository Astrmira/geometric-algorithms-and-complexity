function main(){
let stats={asserts:0,abstractBanks:0,physicalBanks:0,eligibleLabels:0,certSubsetChecks:0,alternativeAssignmentChecks:0,offlineDPChecks:0,witnessCertChecks:0,dualWitnesses:0,reads:0,costOnline:0,costOffline:0,zeroCostBanks:0,unreadWinnerCount:0,effectiveUnreadWinnerCount:0,generatedNodes:0,expandedNodes:0,earlyCertifications:0,leafPairs:0,physicalUnreadNonSingleton:0,physicalScoredMandatory:0,actualScoreIntervalChecks:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,sq=a=>mu(a,a),neg=a=>R(-a[0],a[1]),max=(a,b)=>rc(a,b)>=0?a:b,min=(a,b)=>rc(a,b)<=0?a:b,sum=a=>a.reduce(ad,R(0)),norm=a=>sum(a.map(sq)),dot=(a,b)=>sum(a.map((z,i)=>mu(z,b[i]))),N=x=>Number(x[0])/Number(x[1]),ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
const Z=R(0),O=R(1),clip=(x,l,u)=>min(u,max(l,x));
function cmpVal(a,b){
 // sign of (a.c+sqrt(a.r))-(b.c+sqrt(b.r)), exact.
 let d=su(b.c,a.c);if(d[0]<0n)return -cmpVal(b,a);if(!d[0])return rc(a.r,b.r);
 let g=su(su(a.r,b.r),sq(d));if(g[0]<0n)return -1;return rc(sq(g),mu(R(4),mu(sq(d),b.r)))
}
function ratioCmp(a,L,b){// a/sqrt(L) vs b
 let sa=cmp(a[0],0n),sb=cmp(b[0],0n);if(sa!==sb)return cmp(sa,sb);if(!sa)return 0;let z=rc(sq(a),mu(sq(b),L));return sa>0?z:-z
}

let seed=194615;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
const view=new DataView(new ArrayBuffer(4)),fromBits=x=>{view.setUint32(0,x>>>0,false);return view.getFloat32(0,false)},bits=x=>{view.setFloat32(0,x,false);return view.getUint32(0,false)};
function scaled32(x){let u=bits(x),e=(u>>>23)&255,m=BigInt(u&0x7fffff);ass(e!==255,"sidecar nonfinite");if(e)m=(m+(1n<<23n))<<BigInt(e-1);return u>>>31?-m:m}
function random32(){let v=rand(),e=rand()%255,m=rand()&0x7fffff;return fromBits(((v&0x80000000)|(e<<23)|m)>>>0)}
function engine(a,b){
 let s=0,r=0,tail=[],A=0,B=0;
 function split(a,b){let z=a+b,t=Math.abs(a)>=Math.abs(b)?(a-z)+b:(b-z)+a;return[z,t]}
 function accumulate(P,v){let k=0;for(let i=0;i<P.length;i++){let [z,e]=split(v,P[i]);if(e!==0)P[k++]=e;v=z}P.length=k;P.push(v)}
 for(let i=0;i<a.length;i++){let [z,e]=split(s,a[i]*b[i]);s=z;if(e!==0){let [q,t]=split(r,e);r=q;if(t!==0)accumulate(tail,t)}A+=a[i]*a[i];B+=b[i]*b[i]}
 let p;if(!tail.length)p=s+r;else{accumulate(tail,r);accumulate(tail,s);p=tail.reduce((a,b)=>a+b,0)}
 if(!A||!B)return R(0);let q=Math.fround(Math.min(1,Math.max(-1,p/(Math.sqrt(A)*Math.sqrt(B)))));return R(scaled32(q),1n<<149n)
}
function round32(a){if(!a[0])return Z;let n=abs(a[0]),d=a[1],sign=a[0]<0n?-1n:1n,e=0,shift;if((n<<126n)<d)shift=149;else{while((n<<BigInt(-e))<d)e--;shift=23-e}let v=n<<BigInt(shift),k=v/d,r=v%d;if(2n*r>d||2n*r===d&&k%2n)k++;return R(sign*k,1n<<BigInt(shift))}
function E64(n){let Q=1n<<53n,v=BigInt(n),S=2n*v+(v+1n)*(v+2n)/2n,gn=R(v,Q-v),gd=R(v+2n,Q-v-2n),u=R(1,Q),Ed=dv(gd,su(O,mu(R(2n*S),u))),up=ad(O,u),down=su(O,u),Dl=mu(mu(mu(down,down),down),su(O,gn)),Dh=mu(mu(mu(up,up),up),ad(O,gn)),rmin=dv(down,Dh),rmax=dv(up,Dl);return ad(mu(rmax,Ed),max(su(O,rmin),su(rmax,O)))}

function better(x,i,y,j){let c=rc(x,y);return c>0||c===0&&i<j}
function keycmp(a,b){return rc(b.u,a.u)||a.min-b.min}
function actualCmp(a,b){return rc(b.s,a.s)||a.id-b.id}
function tree(ids,rows,makeCap){
 let s=ids.map(i=>rows[i].s).reduce(max),cap=makeCap(ids,s);
 if(ids.length===1)return{ids,cap,leaf:ids[0],children:[]};
 let m=Math.floor(ids.length/2);return{ids,cap,leaf:null,children:[tree(ids.slice(0,m),rows,makeCap),tree(ids.slice(m),rows,makeCap)]}
}
function effective(root,rows,F){
 let out=rows.map(r=>({...r}));function visit(t,U){let u=min(U,t.cap);if(t.leaf!==null){let r=out[t.leaf];r.u=min(r.u,u);ass(rc(r.l,r.s)<=0&&rc(r.s,r.u)<=0,"invalid effective interval")}
 else t.children.forEach(c=>visit(c,u))}
 visit(root,root.cap);return out
}
function comps(rows,F,k){let truth=rows.filter(r=>F.has(r.id)).sort(actualCmp),wins=truth.slice(0,k),others=truth.slice(k),pairs=[];for(let i=0;i<wins.length-1;i++)pairs.push([wins[i].id,wins[i+1].id]);if(wins.length)for(let o of others)pairs.push([wins[wins.length-1].id,o.id]);return{truth,wins,pairs}}
function certOK(rows,pairs,read){return pairs.every(([i,j])=>better(read.has(i)?rows[i].s:rows[i].l,i,read.has(j)?rows[j].s:rows[j].u,j))}
function bruteCert(rows,F,k,checkAlternatives){
 let {truth,wins,pairs}=comps(rows,F,k),ids=[...F].filter(i=>rc(rows[i].l,rows[i].u)!==0),valid=[],opt=Infinity;
 for(let m=0;m<2**ids.length;m++){let S=new Set(ids.filter((_,i)=>(m>>i)&1)),c=[...S].reduce((s,i)=>s+rows[i].c,0),ok=certOK(rows,pairs,S);stats.certSubsetChecks++;
  if(checkAlternatives){let C=[...F],assign=Array(rows.length),good=true;function enumerate(i){if(!good)return;if(i===C.length){stats.alternativeAssignmentChecks++;let out=C.map(id=>({id,s:assign[id]})).sort(actualCmp).slice(0,k);if(!out.every((x,j)=>x.id===wins[j].id))good=false;return}let id=C[i],r=rows[id];if(S.has(id)){assign[id]=r.s;enumerate(i+1)}else for(let z=Number(r.l[0]);z<=Number(r.u[0]);z++){assign[id]=R(z);enumerate(i+1)}}enumerate(0);ass(good===ok,"independent score completions disagree with comparison certificate")}
  if(ok){valid.push(S);opt=Math.min(opt,c)}
 }
 ass(Number.isFinite(opt),"no offline certificate");return{opt,valid,truth,wins,pairs}
}
function offlineDP(rows,pairs){
 let forced=new Set,edges=[];
 for(let [i,j] of pairs){let f=S=>certOK(rows,[[i,j]],new Set(S));if(f([]))continue;let a=f([i]),b=f([j]);if(a&&b)edges.push([i,j]);else if(a)forced.add(i);else if(b)forced.add(j);else{ass(f([i,j]),"true ranking not certified");forced.add(i);forced.add(j)}}
 let adj=new Map;for(let [i,j] of edges)if(!forced.has(i)&&!forced.has(j)){if(!adj.has(i))adj.set(i,new Set);if(!adj.has(j))adj.set(j,new Set);adj.get(i).add(j);adj.get(j).add(i)}
 let seen=new Set,total=[...forced].reduce((s,i)=>s+rows[i].c,0);
 function rec(v,p){ass(!seen.has(v),"certificate graph not a forest");seen.add(v);let a=0,b=rows[v].c;for(let w of adj.get(v)||[])if(w!==p){let [x,y]=rec(w,v);a+=y;b+=Math.min(x,y)}return[a,b]}
 for(let v of adj.keys())if(!seen.has(v)){let [a,b]=rec(v,-1);total+=Math.min(a,b)}return total
}
function lazy(rows,root,F,k,offline,physical=false){
 let effectiveRows=effective(root,rows,F),queue=[],output=[],remaining=new Set(F),read=new Set,D=rows.map(r=>r.c),dual=0,cost=0,gens=0,exp=0,early=0;
 function gen(t,inherited){
  let ids=t.ids.filter(i=>remaining.has(i));if(!ids.length)return;let u=min(inherited,t.cap);if(t.leaf!==null){let r=effectiveRows[t.leaf];ass(rc(min(u,rows[t.leaf].u),r.u)===0,"lazy effective upper mismatch");queue.push({t,u:r.u,l:r.l,min:r.id,id:r.id})}
  else queue.push({t,u,min:Math.min(...ids),id:null});
  gens++;stats.generatedNodes++;
 }
 gen(root,root.cap);
 function emit(a){ass(a.id===offline.wins[output.length].id,"incorrect unread/known emitted actual rank");output.push(a.id);remaining.delete(a.id);if(rc(rows[a.id].l,rows[a.id].u)!==0&&!read.has(a.id))stats.unreadWinnerCount++;if(rc(effectiveRows[a.id].l,effectiveRows[a.id].u)!==0&&!read.has(a.id))stats.effectiveUnreadWinnerCount++}
 function expose(a){while(queue.length){
  queue.sort(keycmp);let top=queue[0];if(a&&better(a.l,a.id,top.u,top.min)){early++;stats.earlyCertifications++;return null}
  queue.shift();if(top.id!==null)return top;
  exp++;stats.expandedNodes++;for(let c of top.t.children)gen(c,top.u)
 }return null}
 while(output.length<Math.min(k,F.size)){
  if(remaining.size===1){let i=[...remaining][0];emit({id:i});break}
  let a=expose(null);ass(!!a,"missing best leaf");let b=expose(a);if(!b){emit(a);continue}
  if(better(a.l,a.id,b.u,b.id)){queue.push(b);emit(a);continue}
  stats.leafPairs++;let W=[a,b].filter(x=>rc(x.l,x.u)!==0).map(x=>x.id);ass(W.length>0&&W.every(i=>!read.has(i)&&D[i]>0),"no unresolved witness");
  if(offline.valid)for(let S of offline.valid){ass(W.some(i=>S.has(i)),"witness misses a valid offline cert");stats.witnessCertChecks++}
  let val=Math.min(...W.map(i=>D[i]));dual+=val;stats.dualWitnesses++;for(let i of W)D[i]-=val;
  for(let x of [a,b])if(W.includes(x.id)&&D[x.id]===0){x.l=x.u=rows[x.id].s;read.add(x.id);cost+=rows[x.id].c;stats.reads++}
  queue.push(a,b)
 }
 ass(output.every((i,j)=>i===offline.wins[j].id)&&output.length===offline.wins.length,"wrong exact ID sequence");ass(cost<=2*dual&&(!Number.isFinite(offline.opt)||dual<=offline.opt),"dual weighted bound");ass(gens<=1+2*exp,"binary metadata expansion");
 return{output,reads:read.size,cost,dual,generated:gens,expanded:exp,early,unread:output.filter(i=>!read.has(i))}
}
for(let i=0;i<1300;i++){
 let n=2+i%7,rows=Array.from({length:n},(_,id)=>{let s=Number(rand()%5),l=Number(rand()%(s+1)),u=s+Number(rand()%(5-s));return{id,s:R(s),l:R(l),u:R(u),c:1+Number(rand()%13)}}),F=new Set(rows.filter(r=>rand()%100<87).map(r=>r.id)),k=F.size?1+Number(rand()%F.size):0;
 let ids=rows.map(r=>r.id);for(let j=ids.length-1;j>0;j--){let p=rand()%(j+1);[ids[j],ids[p]]=[ids[p],ids[j]]}
 let T=tree(ids,rows,(_,s)=>R(Number(s[0])+Number(rand()%(5-Number(s[0]))))),E=effective(T,rows,F),off=bruteCert(E,F,k,i<160&&n<=5),dp=offlineDP(E,off.pairs);
 ass(dp===off.opt,"path+star offline DP differs from exhaustive");stats.offlineDPChecks++;
 let r=lazy(rows,T,F,k,off);ass(r.cost<=2*off.opt,"online worse than twice exact offline");stats.abstractBanks++;stats.eligibleLabels+=F.size;stats.costOnline+=r.cost;stats.costOffline+=off.opt;if(!r.cost)stats.zeroCostBanks++
}
function sqrtUpper(x){let H=1n<<50n,l=0n,h=2n*H;while(l<h){let j=(l+h)>>1n;if(rc(R(j*j,H*H),x)>=0)h=j;else l=j+1n}return R(l,H)}
function sideLQ(u){let G=8n,w=u[0],v=abs(w[0]),k=(v*G)/w[1],a=R(k,G),b=R(k===G?G:k+1n,G);return w[0]<0n?[neg(b),neg(a)]:[a,b]}
function physicalBank(n){
 let raw=[[3,4,0]],U=[[R(3,5),R(4,5),Z]],M=1024;for(let i=1;i<n;i++){let a=i*i-M*M,b=2*M*i,N=i*i+M*M;raw.push([Math.fround(a),Math.fround(b),0]);U.push([R(a,N),R(b,N),Z])}
 let E=E64(3),meta=U.map(sideLQ),rows=raw.map((b,id)=>({id,s:engine([1,0,0],b),l:round32(clip(su(meta[id][0],E),R(-1),O)),u:round32(clip(ad(meta[id][1],E),R(-1),O)),c:1}));
 for(let r of rows){ass(rc(r.l,r.s)<=0&&rc(r.s,r.u)<=0,"physical leaf valid");stats.actualScoreIntervalChecks++}
 function cap(ids){let center=ids[0],R0=ids.map(v=>norm(U[v].map((x,j)=>su(x,U[center][j])))).reduce(max),rad=sqrtUpper(R0),real=min(O,ad(meta[center][1],rad));return round32(clip(ad(real,E),R(-1),O))}
 let rest=tree(rows.slice(1).map(r=>r.id),rows,ids=>cap(ids)),one=tree([0],rows,ids=>cap(ids)),T={ids:rows.map(r=>r.id),cap:cap(rows.map(r=>r.id)),leaf:null,children:[one,rest]},F=new Set(T.ids),Erows=effective(T,rows,F),off={...comps(Erows,F,1),opt:0},r=lazy(rows,T,F,1,off,true);
 ass(rc(Erows[0].l,Erows[0].u)<0&&r.output[0]===0&&r.reads===0&&r.generated===3,"physical non-singleton winner not certified unread");stats.physicalBanks++;stats.physicalUnreadNonSingleton++;stats.physicalScoredMandatory++;
 return{n,generated:r.generated,reads:r.reads,winnerInterval:[Erows[0].l.map(String),Erows[0].u.map(String)],scoredSDKMandatory:1}
}
let physical=[16,32,64,128].map(physicalBank);
return{stats,physical}
}
console.log(JSON.stringify(main(),null,2));