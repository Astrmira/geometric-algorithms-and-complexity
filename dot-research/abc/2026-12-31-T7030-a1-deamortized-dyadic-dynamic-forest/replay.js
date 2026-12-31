function main(){
let stats={asserts:0,ops:0,inserts:0,deletes:0,chunkJobsStarted:0,chunkJobsPublished:0,cancelledJobs:0,compactionStarted:0,compactionPublished:0,immediateCompactions:0,phase1Completions:0,phase2LeafChecks:0,jobDeletionMaskUpdates:0,targetedInitializedDeletions:0,visibleDeletionMaskUpdates:0,work:0,maxChunkWorkPerInsert:0,maxCompWorkPerOp:0,maxJobDeletionUpdates:0,maxRoots:0,maxBlocksPerLevel:0,peakLive:0,peakVisibleSlots:0,peakCompactionJobs:0,invariants:0,queries:0,rankChecks:0,upperChecks:0,snapshotsPinned:0,oldSnapshotQueries:0,oldSnapshotRanks:0};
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

let seed=148195;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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
function sqrtUpper(x){let H=1n<<40n,l=0n,h=2n*H;while(l<h){let m=(l+h)>>1n;if(rc(R(m*m,H*H),x)>=0)h=m;else l=m+1n}return R(l,H)}
function point(t,C){let a=2*t*C,b=C*C-t*t,N=C*C+t*t;return{raw:[Math.fround(a),Math.fround(b),0],u:[R(a,N),R(b,N),Z]}}
function geometry(labels){
 if(!labels.length)return null;let c=labels[0],radius=sqrtUpper(labels.map(r=>dist(c.u,r.u)).reduce(max)),t={c,radius,labels:labels.slice(),leaf:labels.length===1?c:null,child:[]};if(labels.length>1){let h=Math.floor(labels.length/2);t.child=[geometry(labels.slice(0,h)),geometry(labels.slice(h))]}return t
}
let serial=0,op=0,active=new Map,base=null,frozen=null,comp=null,snaps=[];
function makeOverlay(){return{slots:[],front:[],jobs:new Map}}
let ov=makeOverlay();
function makeBlock(labels,start,end){return{labels:labels.slice(),root:geometry(labels),mask:new Set,processed:new Set,start,end}}
function job(labels,start,end,deadline,period,kind){
 let m=labels.length,W1=m*(Math.ceil(Math.log2(m+1))+2),W=W1+m;
 return{labels:labels.slice(),start,end,deadline,period,kind,W1,W,done:0,budget:Math.ceil(W/Math.max(1,period)),block:null,processed:0}
}
function initBlock(j){j.block=makeBlock(j.labels,j.start,j.end);stats.phase1Completions++}
function advance(j,tick=null){
 if(j.kind==="chunk"){
  let s=j.period,mid=j.end+s/2,w=0;
  if(tick<=mid){
   let d=Math.min(Math.ceil(2*j.W1/s),j.W1-j.done);j.done+=d;w+=d;
   if(tick===mid){ass(j.done===j.W1,"phase1 missed midpoint");initBlock(j)}
  }else{
   ass(j.block&&j.done>=j.W1,"phase2 no mapping");let target=Math.min(j.labels.length,j.processed+2);
   while(j.processed<target){let r=j.labels[j.processed++];j.block.processed.add(r.serial);if(r.active)j.block.mask.add(r.serial);stats.phase2LeafChecks++;w++;j.done++}
  }
  stats.work+=w;return w
 }
 let cap=Math.min(j.budget,j.W-j.done),old=j.done,end=j.done+cap;
 if(end>=j.W1&&!j.block)initBlock(j);
 if(j.block){let h=Math.min(j.labels.length,Math.max(0,end-j.W1));while(j.processed<h){let r=j.labels[j.processed++];j.block.processed.add(r.serial);if(r.active)j.block.mask.add(r.serial);stats.phase2LeafChecks++}}
 j.done=end;stats.work+=cap;return cap
}
function ready(j){ass(j.done===j.W&&j.block&&j.processed===j.labels.length,"job deadline unfinished");ass(j.labels.every(r=>j.block.mask.has(r.serial)===r.active),"published mask stale");return j.block}
function one(r,i){let b=makeBlock([r],i,i+1);b.mask.add(r.serial);b.processed.add(r.serial);return b}
function publishChunk(Ov,j){
 let B=ready(j),mid=(j.start+j.end)/2,ia=Ov.front.findIndex(x=>x.start===j.start&&x.end===mid),ib=Ov.front.findIndex(x=>x.start===mid&&x.end===j.end);ass(ia>=0&&ib===ia+1,"parent did not find both live child frontier intervals");
 Ov.front.splice(ia,2,B);stats.chunkJobsPublished++
}
function insertOverlay(Ov,r){
 let i=Ov.slots.length;Ov.slots.push(r);Ov.front.push(one(r,i));let tick=i+1,w=0,upper=0;
 for(let [s,j] of [...Ov.jobs].sort((a,b)=>a[0]-b[0])){upper+=Math.max(2,Math.ceil(2*j.W1/s));w+=advance(j,tick);if(tick===j.deadline){publishChunk(Ov,j);Ov.jobs.delete(s)}else ass(tick<j.deadline,"late chunk job")}
 ass(w<=upper,"per insert scheduled work");stats.maxChunkWorkPerInsert=Math.max(stats.maxChunkWorkPerInsert,w);
 for(let s=2;s<=tick;s*=2)if(tick%s===0){ass(!Ov.jobs.has(s),"overlapping same-size job windows");let start=tick-s,j=job(Ov.slots.slice(start,tick),start,tick,tick+s,s,"chunk");Ov.jobs.set(s,j);stats.chunkJobsStarted++}
}
function visible(){return[...(base?[base]:[]),...(frozen?frozen.front:[]),...ov.front]}
function jobs(){return[...ov.jobs.values(),...(comp?[comp.j]:[])]}
function deleteRecord(r){
 r.active=false;active.delete(r.id);let found=0,u=0;for(let B of visible())if(B.mask.delete(r.serial)){found++;stats.visibleDeletionMaskUpdates++}ass(found===1,"active generation visible in wrong number of blocks");
 for(let j of jobs())if(j.block&&j.block.processed.has(r.serial)){ass(j.block.mask.delete(r.serial),"mapping-ready processed deletion was absent");u++;stats.jobDeletionMaskUpdates++}
 ass(u<=1,"more than one mapping-ready job updated by deletion");stats.maxJobDeletionUpdates=Math.max(stats.maxJobDeletionUpdates,u);
}
function slotsVisible(){return(base?base.labels.length:0)+(frozen?frozen.slots.length:0)+ov.slots.length}
function immediate(){let labels=[...active.values()];stats.cancelledJobs+=ov.jobs.size;ov=makeOverlay();base=labels.length?makeBlock(labels,-1,-1):null;if(base)for(let r of labels){base.mask.add(r.serial);base.processed.add(r.serial)}stats.immediateCompactions++}
function trigger(){
 let L=active.size,D=slotsVisible()-L;if(comp||D<L/2)return;
 if(L<=4){immediate();return}
 let H=Math.floor(L/4);frozen=ov;stats.cancelledJobs+=frozen.jobs.size;frozen.jobs.clear();ov=makeOverlay();let labels=[...active.values()],j=job(labels,-1,-1,op+H,H,"base");comp={j,L,H,start:op,M0:slotsVisible()};stats.compactionStarted++;
}
function compStep(){
 if(!comp||op===comp.start)return;let j=comp.j,w=advance(j);stats.maxCompWorkPerOp=Math.max(stats.maxCompWorkPerOp,w);if(op===j.deadline){let B=ready(j);base=B;frozen=null;let D=slotsVisible()-active.size;ass(D<=comp.H&&active.size>=comp.L-comp.H&&2*D<active.size,"post compaction debt/hysteresis");stats.compactionPublished++;comp=null}else ass(op<j.deadline,"late global compaction")
}
function checkOverlay(Ov){
 let p=0,count=new Map;for(let b of Ov.front){ass(b.start===p&&b.end>b.start&&b.labels.length===b.end-b.start&&b.labels.every((r,i)=>r===Ov.slots[p+i]),"frontier not exact slot partition");let s=b.end-b.start;ass((s&(s-1))===0&&b.start%s===0,"not dyadic chunk");count.set(s,(count.get(s)||0)+1);p=b.end}ass(p===Ov.slots.length,"frontier missing slot tail");
 for(let n of count.values()){ass(n<=3,"too many published chunks at one level");stats.maxBlocksPerLevel=Math.max(stats.maxBlocksPerLevel,n)}
 for(let [s,j] of Ov.jobs){ass(j.end===j.start+s&&j.deadline===j.end+s&&Ov.slots.length>=j.end&&Ov.slots.length<j.deadline,"chunk job timing");if(j.block){ass(Ov.slots.length>=j.end+s/2,"mapping-ready before midpoint");}if(j.block)for(let r of j.labels.filter(r=>j.block.processed.has(r.serial)))ass(j.block.mask.has(r.serial)===r.active,"in progress initialized mask stale")}
}
function invariant(){
 checkOverlay(ov);if(frozen){checkOverlay(frozen);ass(!frozen.jobs.size,"frozen job leak")}
 let readyLabels=new Set;for(let j of jobs())if(j.block)for(let r of j.labels){ass(!readyLabels.has(r.serial),"two mapping-ready jobs cover same slot");readyLabels.add(r.serial)}let B=visible(),count=new Map,physical=0;for(let b of B){physical+=b.labels.length;for(let r of b.labels){ass(b.mask.has(r.serial)===r.active,"visible active mask stale");if(b.mask.has(r.serial))count.set(r.serial,(count.get(r.serial)||0)+1)}}
 ass(physical===slotsVisible()&&count.size===active.size&&[...active.values()].every(r=>count.get(r.serial)===1),"global live generation partition");
 if(comp){ass(active.size>=comp.L-(op-comp.start)&&op-comp.start<=comp.H&&slotsVisible()<=2*comp.L+3,"compaction occupancy horizon");if(comp.j.block)for(let r of comp.j.labels.filter(r=>comp.j.block.processed.has(r.serial)))ass(comp.j.block.mask.has(r.serial)===r.active,"background base mask stale")}
 else ass(active.size===0?slotsVisible()===0:2*(slotsVisible()-active.size)<active.size,"uncompacted debt threshold");
 stats.maxRoots=Math.max(stats.maxRoots,B.length);stats.peakLive=Math.max(stats.peakLive,active.size);stats.peakVisibleSlots=Math.max(stats.peakVisibleSlots,slotsVisible());stats.peakCompactionJobs=Math.max(stats.peakCompactionJobs,jobs().length);stats.invariants++
}
function insert(id,t,C){
 op++;stats.ops++;stats.inserts++;ass(!active.has(id),"active ID duplication");let r={id,serial:serial++,active:true,...point(t,C)};active.set(id,r);insertOverlay(ov,r);compStep();trigger();invariant();
}
function del(id){op++;stats.ops++;stats.deletes++;let r=active.get(id);ass(!!r,"delete absent");deleteRecord(r);compStep();trigger();invariant()}
function snapshot(){let S={B:visible().map(b=>({root:b.root,labels:b.labels,mask:new Set(b.mask)})),live:new Map([...active].map(([id,r])=>[id,r.serial]))};snaps.push(S);if(snaps.length>5)snaps.shift();stats.snapshotsPinned++}
function exactQuery(S,t,C,k,old=false){
 let q=point(t,C),E=E64(3),labels=S.B.flatMap(b=>b.labels.filter(r=>b.mask.has(r.serial))),F=new Set(labels.filter(()=>rand()%100<78).map(r=>r.serial)),want=Math.min(k,F.size),truth=labels.filter(r=>F.has(r.serial)).map(r=>({r,s:engine(q.raw,r.raw)})).sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,want),open=[],known=[];
 ass(labels.length===S.live.size&&labels.every(r=>S.live.get(r.id)===r.serial),"snapshot generation order");
 function add(N,mask){if(!N)return;let el=N.labels.filter(r=>mask.has(r.serial)&&F.has(r.serial));if(!el.length)return;let ub=round32(clip(ad(min(O,ad(dot(q.u,N.c.u),N.radius)),E),R(-1),O)),mi=Math.min(...el.map(r=>r.id));for(let r of el){ass(rc(engine(q.raw,r.raw),ub)<=0,"physical midpoint tree upper fails");stats.upperChecks++}open.push({N,mask,ub,mi})}
 for(let b of S.B)add(b.root,b.mask);
 while(open.length&&want){open.sort((a,b)=>rc(b.ub,a.ub)||a.mi-b.mi);let p=open[0],K=known.slice().sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id);if(K.length>=want&&(rc(p.ub,K[want-1].s)<0||rc(p.ub,K[want-1].s)===0&&p.mi>=K[want-1].r.id))break;open.shift();
  if(p.N.leaf)known.push({r:p.N.leaf,s:engine(q.raw,p.N.leaf.raw)});else p.N.child.forEach(c=>add(c,p.mask))}
 let out=known.sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,want);ass(out.length===want&&out.every((x,i)=>x.r.serial===truth[i].r.serial&&rc(x.s,truth[i].s)===0),"concurrent-snapshot rank mismatch");
 if(old){stats.oldSnapshotQueries++;stats.oldSnapshotRanks+=want}else{stats.queries++;stats.rankChecks+=want}
}
function curQ(){let S={B:visible().map(b=>({root:b.root,labels:b.labels,mask:b.mask})),live:new Map([...active].map(([id,r])=>[id,r.serial]))};exactQuery(S,Number(rand()%81)-40,50,1+Number(rand()%8))}
for(let i=0;i<128;i++){insert(i,i%71-35,50);if(i%17===0){snapshot();curQ()}}
for(let i=0;i<70;i++){del(i);if(i%7===0){insert(2000+i,i-20,50);curQ()}}
for(let i=0;i<380;i++){
 if(!active.size||rand()%100<57){let id=Number(rand()%260);while(active.has(id))id=(id+1)%260;insert(id,Number(rand()%81)-40,50)}
 else{let A=[...active.keys()];del(A[rand()%A.length])}
 if(i%11===0)curQ();if(i%23===0){snapshot();for(let S of snaps)exactQuery(S,Number(rand()%81)-40,50,4,true)}
}
for(let i=0;i<160;i++){
 let target=null;for(let j of jobs())if(j.block){target=j.labels.find(r=>r.active&&j.block.processed.has(r.serial))??target}
 if(target){del(target.id);stats.targetedInitializedDeletions++}
 insert(3000+i,Number(rand()%81)-40,50);
 if(i%17===0){snapshot();curQ()}
}
while(active.size){del([...active.keys()][0]);if(active.size%17===0){curQ();for(let S of snaps)exactQuery(S,Number(rand()%81)-40,50,3,true)}}
ass(!comp&&visible().length===0,"empty final forest");
return{stats}
}
console.log(JSON.stringify(main(),null,2));