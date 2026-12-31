function main(){
let stats={asserts:0,operations:0,inserts:0,deletions:0,noRebuildDeletions:0,compactions:0,carryBuilds:0,compactionBuilds:0,physicalBuiltLabels:0,logicalSlotsCharged:0,buildCost:0,slotBudget:0,peakLive:0,peakSlots:0,maxBlocks:0,invariantChecks:0,metricQueries:0,localRankChecks:0,globalRankChecks:0,nontrivialApproxSwaps:0,zeroRanks:0,exactForestQueries:0,engineUpperChecks:0,forestGenerated:0,forestReads:0,emptyQueries:0,snapshotsPinned:0,snapshotQueries:0,snapshotLabelChecks:0,snapshotStorageChecks:0,snapshotForestRankChecks:0};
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

let seed=481563;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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

const dist=(a,b)=>norm(a.map((x,i)=>su(x,b[i])));
function point(t,C){let a=2*t*C,b=C*C-t*t,N=C*C+t*t;return{raw:[Math.fround(a),Math.fround(b),0],u:[R(a,N),R(b,N),Z]}}
function sqrtUpper(x){let H=1n<<40n,l=0n,h=2n*H;while(l<h){let m=(l+h)>>1n;if(rc(R(m*m,H*H),x)>=0)h=m;else l=m+1n}return R(l,H)}
let snapshots=[];let active=new Map,records=[],blocks=new Map,dead=0,epoch=0,charged=new Set;
function geometry(labels){
 if(!labels.length)return null;let c=labels[0],radius=sqrtUpper(labels.map(v=>dist(v.u,c.u)).reduce(max)),node={c,radius,labels:labels.slice(),leaf:labels.length===1?c:null,child:[]};
 if(labels.length>1){let h=Math.floor(labels.length/2);node.child=[geometry(labels.slice(0,h)),geometry(labels.slice(h))]}
 return node
}
function build(level,slots,kind){
 let cap=2**level;ass(slots.length===cap,"slot capacity mismatch");let live=slots.filter(r=>r.active),cost=live.length*(live.length?Math.ceil(Math.log2(live.length+1)):0);ass(cost<=cap*(level+1),"build upper charge");
 for(let r of slots){let key=epoch+"|"+r.serial+"|"+level;ass(!charged.has(key),"slot rebuilt twice same level epoch");charged.add(key);stats.logicalSlotsCharged++;stats.slotBudget+=level+1}
 stats.buildCost+=cost;stats.physicalBuiltLabels+=live.length;if(kind==="carry")stats.carryBuilds++;else stats.compactionBuilds++;
 let B={level,cap,slots:slots.slice(),physical:live.slice(),root:geometry(live)};
 for(let r of live)r.block=B;return B
}
function check(){
 let slots=[...blocks.values()].reduce((a,b)=>a+b.cap,0),live=active.size,all=[...blocks.values()].flatMap(b=>b.slots),physical=[...blocks.values()].flatMap(b=>b.physical);
 ass(slots===live+dead&&new Set(all).size===slots,"global logical slot invariant");
 ass(physical.length<=slots&&new Set(physical).size===physical.length,"physical stock accounting");
 ass((live===0&&slots===0)||(slots<2*live),"compaction occupancy threshold");
 for(let [id,r] of active){ass(r.active&&r.id===id&&all.includes(r)&&physical.includes(r)&&r.block.physical.includes(r),"active exact label not indexed")}
 for(let r of physical){ass(all.includes(r),"physical not a valid slot");if(r.active)ass(active.get(r.id)===r,"duplicate/live map mismatch")}
 for(let [j,b] of blocks){ass(j===b.level&&b.cap===2**j,"binary level capacity");ass(b.slots.every(r=>!r.active||b.physical.includes(r)),"live omitted from block")}
 stats.invariantChecks++;stats.peakLive=Math.max(stats.peakLive,live);stats.peakSlots=Math.max(stats.peakSlots,slots);stats.maxBlocks=Math.max(stats.maxBlocks,blocks.size)
}
function insert(id,t,C){
 ass(!active.has(id),"duplicate active ID");let r={id,...point(t,C),serial:records.length,active:true};records.push(r);active.set(id,r);let level=0,slots=[r];
 // During carry, do not build an intermediate block that is immediately
 // carried again; fewer rebuilds than charging every occupied level.
 while(blocks.has(level)){let b=blocks.get(level);slots=b.slots.concat(slots);blocks.delete(level);level++}
 blocks.set(level,build(level,slots,"carry"));stats.inserts++;stats.operations++;check()
}
function compact(){
 let lr=[...active.values()].sort((a,b)=>a.id-b.id);ass(dead>=lr.length,"compaction lacks deletion budget");let D=dead;epoch++;charged.clear();blocks.clear();dead=0;let left=lr.length,j=0,start=0,costBefore=stats.buildCost;
 while(left){if(left%2){let cap=2**j;blocks.set(j,build(j,lr.slice(start,start+cap),"compact"));start+=cap}left=Math.floor(left/2);j++}
 ass(start===lr.length&&stats.buildCost-costBefore<=D*(Math.ceil(Math.log2(Math.max(1,lr.length)))+1),"compaction cost budget");stats.compactions++
}
function del(id){
 let r=active.get(id);ass(!!r,"delete absent");let before=stats.carryBuilds+stats.compactionBuilds;r.active=false;active.delete(id);dead++;stats.deletions++;stats.operations++;
 if(dead>=active.size)compact();else{ass(before===stats.carryBuilds+stats.compactionBuilds,"tombstone rebuilt geometry");stats.noRebuildDeletions++}
 check()
}
function pin(){
 let S={B:[...blocks.values()],live:new Set([...active.values()].map(r=>r.serial)),ids:new Map([...active.values()].map(r=>[r.id,r.serial])),slots:[...blocks.values()].reduce((s,b)=>s+b.cap,0)};snapshots.push(S);if(snapshots.length>6)snapshots.shift();stats.snapshotsPinned++
}
function snapshotTest(){
 let allBlocks=new Set([...blocks.values()]);for(let s of snapshots)for(let b of s.B)allBlocks.add(b);let actual=[...allBlocks].reduce((s,b)=>s+b.physical.length,0),bound=[...blocks.values()].reduce((s,b)=>s+b.cap,0)+snapshots.reduce((s,x)=>s+x.slots,0);ass(actual<=bound,"retained immutable blocks exceed snapshot union accounting");stats.snapshotStorageChecks++;
 for(let S of snapshots){
  let live=S.B.flatMap(b=>b.physical).filter(r=>S.live.has(r.serial));ass(live.length===S.live.size&&new Set(live.map(r=>r.id)).size===live.length&&live.every(r=>S.ids.get(r.id)===r.serial),"pinned generation snapshot lost or duplicated");stats.snapshotLabelChecks+=live.length;
  let q=point(Number(rand()%77)-38,50),k=Math.min(4,live.length),E=E64(3),truth=live.map(r=>({r,s:engine(q.raw,r.raw)})).sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,k),heap=[],known=[];
  function add(t){if(!t)return;let els=t.labels.filter(r=>S.live.has(r.serial));if(!els.length)return;let u=round32(clip(ad(min(O,ad(dot(q.u,t.c.u),t.radius)),E),R(-1),O));heap.push({t,u,mi:Math.min(...els.map(r=>r.id))})}
  S.B.forEach(b=>add(b.root));
  while(heap.length&&k){heap.sort((a,b)=>rc(b.u,a.u)||a.mi-b.mi);let x=heap[0],order=known.slice().sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id);if(order.length>=k&&(rc(x.u,order[k-1].s)<0||rc(x.u,order[k-1].s)===0&&x.mi>=order[k-1].r.id))break;heap.shift();if(x.t.leaf)known.push({r:x.t.leaf,s:engine(q.raw,x.t.leaf.raw)});else x.t.child.forEach(add)}
  let out=known.sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,k);ass(out.length===k&&out.every((r,i)=>r.r.serial===truth[i].r.serial&&rc(r.s,truth[i].s)===0),"pinned old snapshot wrong exact result");stats.snapshotQueries++;stats.snapshotForestRankChecks+=k
 }
}
function query(t,C,k){
 let q=point(t,C),F=new Set([...active.keys()].filter(()=>rand()%100<75)),all=[...active.values()].filter(r=>F.has(r.id)).map(r=>({r,d:dist(r.u,q.u)})).sort((a,b)=>rc(a.d,b.d)||a.r.id-b.r.id),want=Math.min(k,all.length),factor=R(9,4),union=[];
 for(let B of blocks.values()){
  let loc=B.physical.filter(r=>r.active&&F.has(r.id)).map(r=>({r,d:dist(r.u,q.u)})).sort((a,b)=>rc(a.d,b.d)||a.r.id-b.r.id),list=[],j=0;
  while(j<loc.length){let e=j+1;while(e<loc.length&&rc(loc[e].d,mu(factor,loc[j].d))<=0)e++;let group=loc.slice(j,e).reverse(),up=loc[e-1].d;
   if(group.length>1)stats.nontrivialApproxSwaps++;
   list.push(...group.map(x=>({...x,up})));j=e
  }
  list=list.slice(0,Math.min(k,loc.length));for(let j=0;j<list.length;j++){let x=list[j];ass(rc(x.d,x.up)<=0&&rc(x.up,mu(factor,loc[j].d))<=0,"local approximate rankwise promise");if(j)ass(rc(list[j-1].up,x.up)<=0,"local upper not ordered");stats.localRankChecks++}union.push(...list)
 }
 union.sort((a,b)=>rc(a.up,b.up)||a.r.id-b.r.id);let out=union.slice(0,want);ass(out.length===want&&new Set(out.map(x=>x.r.id)).size===want,"global candidate count/distinct");
 for(let j=0;j<out.length;j++){ass(rc(out[j].d,out[j].up)<=0&&rc(out[j].up,mu(factor,all[j].d))<=0,"global approximate merged rank fails");if(!all[j].d[0])stats.zeroRanks++;stats.globalRankChecks++}
 stats.metricQueries++;
 // Exact forest upper-key traversal on each immutable physical group. Raw
 // tombstones are excluded by exact eligibility but their old ball is valid.
 let scores=[...active.values()].filter(r=>F.has(r.id)).map(r=>({r,s:engine(q.raw,r.raw)})).sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id),oracle=new Map(scores.map(x=>[x.r.id,x.s])),E=E64(3),open=[],known=[];
 function add(N){if(!N)return;let eligible=N.labels.filter(r=>r.active&&F.has(r.id));if(!eligible.length)return;let c=dot(q.u,N.c.u),real=min(O,ad(c,N.radius)),ub=round32(clip(ad(real,E),R(-1),O)),mi=Math.min(...eligible.map(r=>r.id));for(let r of eligible){ass(rc(oracle.get(r.id),ub)<=0,"stale block ball upper fails");stats.engineUpperChecks++}open.push({N,ub,mi});stats.forestGenerated++}
 for(let B of blocks.values())add(B.root);
 while(open.length&&want){open.sort((a,b)=>rc(b.ub,a.ub)||a.mi-b.mi);let x=open[0],K=known.slice().sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id);if(K.length>=want&&(rc(x.ub,K[want-1].s)<0||rc(x.ub,K[want-1].s)===0&&x.mi>=K[want-1].r.id))break;open.shift();
  if(x.N.leaf){let r=x.N.leaf,s=engine(q.raw,r.raw);known.push({r,s});stats.forestReads++}else x.N.child.forEach(add)
 }
 let fin=known.sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,want);ass(fin.length===want&&fin.every((x,j)=>x.r.id===scores[j].r.id&&rc(x.s,scores[j].s)===0),"exact forest ranked score fails");stats.exactForestQueries++;if(!want)stats.emptyQueries++
}
for(let i=0;i<510;i++){
 if(active.size===0||rand()%100<64){let id=Number(rand()%200);while(active.has(id))id=(id+1)%200;insert(id,Number(rand()%77)-38,50)}
 else{let ids=[...active.keys()];del(ids[rand()%ids.length])}
 if(i%19===0){pin();snapshotTest()}if(i%7===0){let a=[...active.values()];if(a.length&&i%21===0){let r=a[rand()%a.length];let t=Math.round(Number(r.u[0][0])/Number(r.u[0][1])*50/(1+Number(r.u[1][0])/Number(r.u[1][1])));query(t,50,Number(rand()%15))}else query(Number(rand()%77)-38,50,Number(rand()%15))}
}
while(active.size){del([...active.keys()][0]);if(active.size%19===0)snapshotTest();if(active.size%9===0)query(0,50,12)}
ass(stats.buildCost<=stats.slotBudget,"total per-slot build budget");
return{stats}
}
console.log(JSON.stringify(main(),null,2));