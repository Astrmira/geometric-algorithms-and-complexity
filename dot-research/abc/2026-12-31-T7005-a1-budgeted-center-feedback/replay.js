function main(){
let stats={asserts:0,abstractBanks:0,physicalBanks:0,baseExpansions:0,refinedExpansions:0,baseLeafReads:0,refinedLeafReads:0,proxyReads:0,proxyCost:0,staleRefreshes:0,expansionSubsetChecks:0,leafSubsetChecks:0,strictExpansionGains:0,noExpansionGains:0,feedbackIntervalChecks:0,physicalUseful:0,physicalNoBenefit:0};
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

let seed=194815;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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
function makeTree(ids,rows,params){
 let serial=0;
 function go(ids){
  let t={ids,id:serial++,leaf:ids.length===1?ids[0]:null},p=params(t,rows);Object.assign(t,p);
  if(t.leaf===null){let m=Math.floor(ids.length/2);t.children=[go(ids.slice(0,m)),go(ids.slice(m))]}else t.children=[];
  let s=ids.map(i=>rows[i].s).reduce(max);ass(rc(s,t.u0)<=0&&rc(s,t.u1)<=0&&rc(t.u1,t.u0)<=0,"invalid group cap");
  if(t.leaf!==null)ass(rc(t.l1,t.l0)>=0&&rc(t.l1,s)<=0&&rc(t.l0,s)<=0,"invalid lower");
  return t
 }
 return go(ids)
}
function run(T,rows,F,k,initial,costs,adaptive){
 let known=new Map(initial.filter(i=>F.has(i)).map(i=>[i,rows[i]])),truth=rows.filter(r=>F.has(r.id)).sort(actualCmp).slice(0,k),open=[],ref=new Set,cnt=new Map,expanded=new Set,leafRead=new Set,proxy=[],refresh=0,generated=0;
 function updated(p){let yes=ref.has(p.t.c);p.version=yes;p.u=min(p.inherit,yes?p.t.u1:p.t.u0);p.l=p.t.leaf!==null?(yes?p.t.l1:p.t.l0):null}
 function gen(t,inherited){let ids=t.ids.filter(i=>F.has(i)&&!known.has(i));if(!ids.length)return;let p={t,inherit:inherited,min:Math.min(...ids)};updated(p);open.push(p);generated++}
 gen(T,T.u0);
 while(open.length&&k>0){
  open.sort(keycmp);let p=open[0],K=[...known.values()].sort(actualCmp);if(K.length>=k&&!better(p.u,p.min,K[k-1].s,K[k-1].id))break;open.shift();
  if(p.version!==ref.has(p.t.c)){updated(p);open.push(p);refresh++;continue}
  if(p.t.leaf===null&&adaptive&&!ref.has(p.t.c)&&(cnt.get(p.t.c)||0)>=costs[p.t.c]){
   ref.add(p.t.c);proxy.push(p.t.c);updated(p);open.push(p);refresh++;continue
  }
  if(p.t.leaf===null){expanded.add(p.t.id);cnt.set(p.t.c,(cnt.get(p.t.c)||0)+1);for(let ch of p.t.children)gen(ch,p.u)}
  else{let r=rows[p.t.leaf];ass(rc(p.l,r.s)<=0&&rc(r.s,p.u)<=0,"leaf interval excludes true");if(rc(p.l,p.u)!==0)leafRead.add(r.id);known.set(r.id,r)}
 }
 let out=[...known.values()].sort(actualCmp).slice(0,k);ass(out.length===truth.length&&out.every((r,i)=>r.id===truth[i].id&&rc(r.s,truth[i].s)===0),"wrong exact scored result");
 let cost=proxy.reduce((s,c)=>s+costs[c],0);ass(cost<=expanded.size&&proxy.length===ref.size&&refresh<=generated,"proxy budget/stale refresh violated");
 return{expanded,leafRead,proxy,cost,refresh,generated}
}
function compare(T,rows,F,k,initial,costs,physical=false){
 let a=run(T,rows,F,k,initial,costs,false),b=run(T,rows,F,k,initial,costs,true);
 ass([...b.expanded].every(v=>a.expanded.has(v)),"refinement creates new expansions");ass([...b.leafRead].every(v=>a.leafRead.has(v)),"refinement creates new leaf-score reads");
 stats.expansionSubsetChecks++;stats.leafSubsetChecks++;stats.baseExpansions+=a.expanded.size;stats.refinedExpansions+=b.expanded.size;stats.baseLeafReads+=a.leafRead.size;stats.refinedLeafReads+=b.leafRead.size;stats.proxyReads+=b.proxy.length;stats.proxyCost+=b.cost;stats.staleRefreshes+=b.refresh;if(b.expanded.size<a.expanded.size)stats.strictExpansionGains++;else stats.noExpansionGains++;
 return{baseExp:a.expanded.size,refinedExp:b.expanded.size,baseReads:a.leafRead.size,refinedReads:b.leafRead.size,proxy:b.proxy.length,cost:b.cost}
}
for(let i=0;i<1500;i++){
 let n=3+i%23,rows=Array.from({length:n},(_,id)=>({id,s:R(Number(rand()%9))})),centers=1+i%7,costs=Array.from({length:centers},()=>1+Number(rand()%5)),F=new Set(rows.filter(r=>rand()%100<85).map(r=>r.id)),k=F.size?1+Number(rand()%F.size):0,initial=[...F].filter(()=>rand()%100<12),ids=rows.map(r=>r.id);
 for(let j=ids.length-1;j>0;j--){let p=rand()%(j+1);[ids[j],ids[p]]=[ids[p],ids[j]]}
 let T=makeTree(ids,rows,(t,rs)=>{let s=Number(t.ids.map(i=>rs[i].s).reduce(max)[0]),u0=s+Number(rand()%(10-s)),u1=s+Number(rand()%(u0-s+1)),l0=t.leaf===null?0:s-Number(rand()%(s+1)),l1=t.leaf===null?0:l0+Number(rand()%(s-l0+1));return{c:Number(rand()%centers),u0:R(u0),u1:R(u1),l0:R(l0),l1:R(l1)}});
 compare(T,rows,F,k,initial,costs);stats.abstractBanks++
}
function sqrtUpper(x){let H=1n<<50n,l=0n,h=2n*H;while(l<h){let j=(l+h)>>1n;if(rc(R(j*j,H*H),x)>=0)h=j;else l=j+1n}return R(l,H)}
function absR(x){return x[0]<0n?neg(x):x}
function invScoreInterval(raw,E){
 let u=bits(Number(raw[0])/Number(raw[1])),p,n;
 function exactBits(z){return R(scaled32(fromBits(z)),1n<<149n)}
 if(!raw[0]){p=R(-1n,1n<<150n);n=R(1n,1n<<150n)}
 else{let lo=raw[0]>0n?u-1:u+1,hi=raw[0]>0n?u+1:u-1;p=rc(raw,R(-1))===0?R(-1):dv(ad(exactBits(lo),raw),R(2));n=rc(raw,O)===0?O:dv(ad(exactBits(hi),raw),R(2))}
 return{l:max(R(-1),su(p,E)),u:min(O,ad(n,E))}
}
function physicalBank(n,useful){
 // Independent true proxy center is excluded; all internal groups share it.
 // An already-scored eligible seed establishes the real cutoff.
 let proxyRaw=useful?[-1,0,0]:[0,1,0],proxyU=proxyRaw.map(x=>R(x)),query=useful?[1,0,0]:[0,0,1],seedRaw=useful?[3,4,0]:[1,0,0],E=E64(3),pScore=engine(query,proxyRaw),P=invScoreInterval(pScore,E),rows=[{id:0,s:engine(query,seedRaw)}],U=[],M=1024;
 let qP=dot(query.map(x=>R(x)),proxyU);ass(rc(P.l,qP)<=0&&rc(qP,P.u)<=0,"physical feedback excludes proxy real score");stats.feedbackIntervalChecks++;
 for(let i=1;i<=n;i++){let x=useful?i*i-M*M:2*i*M,y=useful?2*i*M:M*M-i*i,N=M*M+i*i,raw=[Math.fround(x),Math.fround(y),0];U.push([R(x,N),R(y,N),Z]);rows.push({id:i,s:engine(query,raw)})}
 let F=new Set(rows.map(r=>r.id)),ids=rows.slice(1).map(r=>r.id);
 // Every internal node has the same actual proxy, while leaves have coarse
 // independent metadata and never use a proxy fetch of their own.
 let T=makeTree(ids,rows,t=>{
  if(t.leaf!==null)return{c:1,u0:O,u1:O,l0:R(-1),l1:R(-1)};
  let rad=sqrtUpper(t.ids.map(id=>norm(U[id-1].map((x,j)=>su(x,proxyU[j])))).reduce(max)),u1=round32(clip(ad(min(O,ad(P.u,rad)),E),R(-1),O));
  return{c:0,u0:O,u1,l0:Z,l1:Z}
 });
 let x=compare(T,rows,F,1,[0],[1,1000000],true);stats.physicalBanks++;
 if(useful){ass(x.baseReads===n&&x.refinedReads===0&&x.refinedExp===1&&x.proxy===1,"physical useful feedback case");stats.physicalUseful++}
 else{ass(x.baseReads===n&&x.refinedReads===n&&x.baseExp===x.refinedExp&&x.proxy===1,"physical failed-usefulness control");stats.physicalNoBenefit++}
 return{n,name:useful?"useful":"no-benefit",...x}
}
let physical=[];for(let n of [8,16,32,64]){physical.push(physicalBank(n,true),physicalBank(n,false))}
return{stats,physical}
}
console.log(JSON.stringify(main(),null,2));