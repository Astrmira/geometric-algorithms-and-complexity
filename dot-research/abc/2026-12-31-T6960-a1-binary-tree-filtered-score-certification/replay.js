function main(){
let stats={asserts:0,banks:0,sites:0,originalEvents:0,originalDrops:0,binaryNodes:0,maxDepth:0,maxOriginalDepth:0,clusterCoverageChecks:0,sidecarBuilds:0,centerIntervalComputations:0,nodeUpperChecks:0,generatedNodes:0,expandedNodes:0,poppedLeaves:0,exactScoreReads:0,seedKnown:0,singletonLeaves:0,loserReads:0,marginNodeChecks:0,depthPopulationChecks:0,minIDTieChecks:0,postingBuildNodes:0,postingRangeQueries:0,postingPathCopies:0,postingRemovals:0,postingRankComparisons:0,emptyFilters:0,zeroEligible:0,duplicateMixedBanks:0,duplicateDirectionScores:0,zeroQueryRows:0,prunableBanks:0,allReadBanks:0,actualDirectionChecks:0,tailBounds:0,midtight:0,topDerivedTight:0};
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

function signedRootLE(D,B,v){// D/sqrt(B) <= c+sqrt(r)
 if(D>=0n)return cmpVal({c:Z,r:R(D*D,B)},v)<=0;
 if(v.c[0]>=0n)return true;let a=R(D*D,B),b=v.r,g=su(sq(v.c),ad(a,b));if(g[0]<=0n)return true;return rc(mu(R(4),mu(a,b)),sq(g))>=0
}


let seed=418632;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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


function floorMag(a,N,G){
 let l=0n,h=G,v=a<0n?-a:a;while(l<h){let k=(l+h+1n)>>1n;if(k*k*N<=G*G*v*v)l=k;else h=k-1n}return l
}
function ceilTail(T,N,G){let l=0n,h=G;while(l<h){let k=(l+h)>>1n;if(k*k*N>=G*G*T)h=k;else l=k+1n}return l}
function top(b,m){return b.map((_,i)=>i).sort((i,j)=>cmp(abs(b[j]),abs(b[i]))||i-j).slice(0,m)}
function sidecar(b,S,t,tr){
 let N=b.reduce((s,x)=>s+x*x,0n);if(N===0n)return null;let G=1n<<BigInt(t),GR=1n<<BigInt(tr),z0=[],l=[],h=[],C=Z,M=Z,rawTail=N,mid=[],caps=[];
 for(let i of S){let k=floorMag(b[i],N,G),v=R(k,G),u=R(k===G?G:k+1n,G);if(b[i]<0n){l.push(neg(u));h.push(neg(v));z0.push(neg(v))}else{l.push(v);h.push(u);z0.push(v)}C=ad(C,sq(v));rawTail-=b[i]*b[i];caps.push(u)}
 for(let i=0;i<S.length;i++){mid.push(dv(ad(l[i],h[i]),R(2)));M=ad(M,sq(dv(su(h[i],l[i]),R(2))));ass(ratioCmp(R(b[S[i]]),R(N),l[i])>=0&&ratioCmp(R(b[S[i]]),R(N),h[i])<=0,"bad coordinate box")}
 let T=R(ceilTail(rawTail,N,GR),GR),r2=su(O,C),er2=ad(M,sq(T)),tailByTop=S.length?min(O,mu(R(b.length-S.length),sq(caps.reduce(min)))):O,topErr=ad(M,min(tailByTop,sq(T)));
 ass(rc(sq(T),R(rawTail,N))>=0,"bad tail cap");
 if(T[0])ass(rc(sq(su(T,R(1,GR))),R(rawTail,N))<0,"nonminimal tail cap");
 ass(rc(C,O)<=0,"actual box infeasible");
 // Lower bound of selected magnitudes and cap center distance.
 let proj=S.map(i=>R(b[i])),zDot=dot(z0,proj),mDot=dot(mid,proj);
 ass(ratioCmp(zDot,R(N),C)>=0,"center halfspace excludes actual direction");
 ass(ratioCmp(mDot,R(N),dv(su(ad(O,norm(mid)),er2),R(2)))>=0,"midpoint tail radius excludes direction");
 ass(rc(sq(T),O)<=0,"tail too large");
 stats.actualDirectionChecks++;stats.tailBounds++;if(rc(er2,r2)<0)stats.midtight++;if(rc(topErr,er2)<0)stats.topDerivedTight++;
 return{N,S,t,l,h,z0,mid,C,r2,M,T,er2,tailByTop,topErr,rawTail}
}
function capUpper(q,B){
 let Q=norm(q),Qdot=dot(B.z0,B.S.map(i=>q[i]));if(!B.C[0])return{c:Z,r:Q};
 if(Qdot[0]>=0n&&rc(sq(Qdot),mu(sq(B.C),Q))>=0)return{c:Z,r:Q};
 let tang=su(Q,dv(sq(Qdot),B.C));ass(rc(tang,Z)>=0,"negative tangential query norm");return{c:Qdot,r:mu(B.r2,tang)}
}

function ratioBracket(a,Q,precision=72){let H=1n<<BigInt(precision),l=-2n*H,h=2n*H;while(l<h){let k=(l+h+1n)>>1n;if(ratioCmp(a,R(Q),R(k,H))>=0)l=k;else h=k-1n}return[R(l,H),R(l+1n,H)]}
function sqrtUpper(a,precision=72){let H=1n<<BigInt(precision),l=0n,h=4n*H;ass(rc(a,R(16))<=0,"sqrt bracket range");while(l<h){let j=(l+h)>>1n;if(rc(R(j*j,H*H),a)>=0)h=j;else l=j+1n}return R(l,H)}

const dsq=(a,b)=>norm(a.map((z,i)=>su(z,b[i]))),point=(a,b,C)=>[2*a*C,2*b*C,C*C-a*a-b*b].map(x=>Math.fround(x));
function direction(b){let x=b.map(z=>BigInt(z)),N=x.reduce((s,z)=>s+z*z,0n),s=BigInt(Math.sqrt(Number(N)));ass(s*s===N&&s>0n,"raw integer points must have integer norm");return x.map(v=>R(v,s))}
function eventTree(P){
 let n=P.length,active=Array.from({length:n},(_,i)=>i),W=Array(n).fill(1),children=Array.from({length:n},()=>[]),par=Array(n).fill(-1),edge=Array(n).fill(Z),D=P.map(p=>P.map(q=>dsq(p,q))),T=Z;
 while(active.length>1){
  let before=W.slice(),f=null;for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){let x=D[active[i]][active[j]];if(!f||rc(x,f)<0)f=x}
  ass(f&&f[0]>0n,"distinct stock");
  T=max(mu(R(4),T),f);let order=active.slice().sort((a,b)=>W[b]-W[a]||a-b),kept=[],drops=[];
  for(let v of order){let p=kept.find(z=>rc(D[v][z],T)<=0);if(p===undefined)kept.push(v);else drops.push([v,p])}
  ass(drops.length>0,"event must drop");
  for(let [v,p] of drops){ass(before[p]>=before[v],"parent preweight smaller");par[v]=p;edge[v]=sqrtUpper(D[v][p],50);children[p].push(v);W[p]+=W[v];stats.originalDrops++}
  active=kept;stats.originalEvents++;
 }
 let root=active[0];for(let v=0;v<n;v++){let x=v,dep=0;while(par[x]!==-1){ass(W[par[x]]>=2*W[x],"final mass doubling");x=par[x];dep++}stats.maxOriginalDepth=Math.max(stats.maxOriginalDepth,dep);ass(x===root,"not rooted")}
 return{root,W,children,edge}
}
function binaryTree(P,H){
 let nextNode=0;
 function make(v){
  let local=[{w:1,R:Z,node:{id:nextNode++,center:v,R:Z,leaf:v,child:[],labels:[v]}}];
  for(let z of H.children[v]){let c=make(z);local.push({w:H.W[z],R:ad(H.edge[z],c.R),node:c})}
  let W=local.reduce((s,x)=>s+x.w,0);ass(W===H.W[v],"subtree weights inconsistent");let tri={},prefix=0;
  for(let block of local){
   let e=0;while((1n<<BigInt(e))*BigInt(block.w)<BigInt(W))e++;e++;let frac2=BigInt(2*prefix+block.w),base=BigInt(2*W),code=(frac2<<BigInt(e))/base,key=code.toString(2).padStart(e,"0");
   // Dyadic code cell lies completely in the corresponding ordered interval.
   ass(code*BigInt(W)>=BigInt(prefix)*(1n<<BigInt(e))&&(code+1n)*BigInt(W)<=BigInt(prefix+block.w)*(1n<<BigInt(e)),"alphabetic interval outside block");
   let t=tri;for(let ch of key){ass(!t.block,"prefix collision");t[ch]??={};t=t[ch]}ass(!t.block&&!t["0"]&&!t["1"],"not prefix free");t.block=block;prefix+=block.w
  }
  function conv(t){
   if(t.block)return{node:t.block.node,R:t.block.R};
   let b=[t["0"],t["1"]].filter(Boolean).map(conv);ass(b.length>0,"empty trie");
   if(b.length===1)return b[0];let R0=max(b[0].R,b[1].R),node={id:nextNode++,center:v,R:R0,leaf:null,child:b.map(x=>x.node),labels:b.flatMap(x=>x.node.labels)};return{node,R:R0}
  }
  return conv(tri).node
 }
 let root=make(H.root),n=P.length,leaves=[],all=[];
 function check(t,depth){t.depth=depth;t.lo=leaves.length;all.push(t);stats.binaryNodes++;stats.maxDepth=Math.max(stats.maxDepth,depth);if(!t.child.length){ass(t.leaf!==null&&t.labels.length===1,"not leaf");leaves.push(t.leaf)}else{ass(t.child.length===2&&t.labels.length===t.child[0].labels.length+t.child[1].labels.length,"not binary tree");for(let c of t.child){ass(rc(c.R,t.R)<=0,"nonmonotone radius");check(c,depth+1)}}
  t.hi=leaves.length;ass(t.labels.every((v,i)=>v===leaves[t.lo+i]),"noncontiguous Euler group");
  for(let v of t.labels){ass(rc(dsq(P[v],P[t.center]),sq(t.R))<=0,"cluster does not cover actual label");stats.clusterCoverageChecks++}
  ass(depth<=3*Math.ceil(Math.log2(n))+2,"weighted alphabetic depth bound")
 }
 check(root,0);ass(leaves.length===n&&new Set(leaves).size===n&&all.length===2*n-1,"linear full binary index");return{root,all,leaves}
}
function buildMeta(b,m,t,tr,adaptive){
 let X=b.map(scaled32),S=adaptive?top(X,m):Array.from({length:m},(_,i)=>i),B=sidecar(X,S,t,tr);ass(!!B,"stock nonzero");stats.sidecarBuilds++;
 // Only metadata returned, not raw data or actual direction. With arbitrary
 // support, the top-derived tail cap is not used.
 let midErr=adaptive?B.topErr:B.er2,useMid=rc(midErr,B.r2)<0;
 return{S,center:useMid?B.mid:B.z0,err2:useMid?midErr:B.r2}
}
function engineCenterHull(q,meta){
 let Q=norm(q),c=dot(meta.center,meta.S.map(i=>q[i])),[l,u]=ratioBracket(c,Q[0]/Q[1],72);
 // The raw queries in this replay are integer coordinates, hence Q integer.
 ass(Q[1]===1n,"query norm integer");
 let e=sqrtUpper(meta.err2,72);return{l:clip(su(l,e),R(-1),O),u:clip(ad(u,e),R(-1),O)}
}
function capBound(u,R0){
 if(rc(R0,R(2))>=0)return O;let c0=su(O,dv(sq(R0),R(2)));if(rc(u,c0)>=0)return min(O,ad(u,R0));
 let v=ad(mu(c0,u),sqrtUpper(mu(su(O,sq(c0)),su(O,sq(u))),72));return min(O,min(v,ad(u,R0)))
}
function postingOracle(leaves,eligible,initial){
 let pos=Array(leaves.length);for(let i=0;i<leaves.length;i++)pos[leaves[i]]=i;let A=eligible.map(id=>({id,p:pos[id]})).sort((a,b)=>a.p-b.p);
 function lower(x){let l=0,h=A.length;while(l<h){let m=(l+h)>>1;stats.postingRankComparisons++;if(A[m].p<x)l=m+1;else h=m}return l}
 function build(l,h){if(l===h)return null;stats.postingBuildNodes++;if(h-l===1)return{l,h,c:1,min:A[l].id};let m=(l+h)>>1,a=build(l,m),b=build(m,h);return{l,h,c:a.c+b.c,min:Math.min(a.min,b.min),a,b}}
 let root=build(0,A.length);
 function update(v,j){stats.postingPathCopies++;if(v.h-v.l===1){ass(v.c===1,"double posting deletion");return{l:v.l,h:v.h,c:0,min:Infinity}}let a=v.a,b=v.b;if(j<a.h)a=update(a,j);else b=update(b,j);return{l:v.l,h:v.h,c:a.c+b.c,min:Math.min(a.min,b.min),a,b}}
 function remove(id){let j=lower(pos[id]);ass(j<A.length&&A[j].id===id,"posting delete ineligible");root=update(root,j);stats.postingRemovals++}
 function range(v,l,h){if(!v||v.h<=l||v.l>=h)return{c:0,min:Infinity};if(l<=v.l&&v.h<=h)return v;let a=range(v.a,l,h),b=range(v.b,l,h);return{c:a.c+b.c,min:Math.min(a.min,b.min)}}
 function ask(l,h){stats.postingRangeQueries++;return range(root,lower(l),lower(h))}
 for(let id of initial)remove(id);return{ask,remove}
}
function cmpKey(a,b){let z=rc(b.ub,a.ub);return z||a.minID-b.minID}
function scoreCmp(a,b){return rc(b.s,a.s)||a.id-b.id}
function runBank(raw,q0,eligible,k,m,t,adaptive,initial=[],name="random"){
 let P=raw.map(direction),n=raw.length,H=eventTree(P),B=binaryTree(P,H),metadata=raw.map(b=>buildMeta(b,m,t,8,adaptive)),F=new Set(eligible),sc=raw.map((b,i)=>({id:i,s:engine(q0,b)})),trueSorted=sc.filter(x=>F.has(x.id)).sort(scoreCmp),kk=Math.min(k,eligible.length),E=E64(q0.length),known=new Map(initial.filter(x=>F.has(x)).map(x=>[x,sc[x]]));stats.seedKnown+=known.size;stats.banks++;stats.sites+=n;
 if(kk===0){stats.emptyFilters++;return{reads:0,generated:0,expanded:0,losers:0}}
 let post=postingOracle(B.leaves,eligible,[...known.keys()]),q=q0.map(x=>R(BigInt(x))),qh=new Map,theta=trueSorted[kk-1],winners=new Set(trueSorted.slice(0,kk).map(x=>x.id)),open=[],reads=[],poppedByDepth=new Map,generated=0,expanded=0,losers=0;
 function center(v){if(!qh.has(v)){let c=engineCenterHull(q,metadata[v]);qh.set(v,c);stats.centerIntervalComputations++;
 // independent check from actual rational unit direction
 let trueDot=dot(q,P[v]),Q=norm(q);ass(ratioCmp(trueDot,Q,c.l)>=0&&ratioCmp(trueDot,Q,c.u)<=0,"true center outside metadata interval")
 }return qh.get(v)}
 function addNode(t){
  let info=post.ask(t.lo,t.hi),remaining=t.labels.filter(i=>F.has(i)&&!known.has(i));ass(info.c===remaining.length&&info.min===(remaining.length?Math.min(...remaining):Infinity),"posting oracle mismatch");if(!info.c)return;
  let c=center(t.center),U0=capBound(c.u,t.R),ub=round32(clip(ad(U0,E),R(-1),O)),minID=info.min,L0=t.leaf!==null?round32(clip(su(c.l,E),R(-1),O)):null;
  let margin=ad(ad(su(c.u,c.l),mu(R(2),t.R)),ad(mu(R(2),E),R(1n,1n<<24n)));
  for(let v of remaining){ass(rc(sc[v].s,ub)<=0,"cluster upper excludes true score");ass(rc(su(ub,sc[v].s),margin)<=0,"cluster margin formula false");if(rc(ub,sc[v].s)===0)ass(minID<=v,"ID upper violates tie");stats.nodeUpperChecks++;stats.minIDTieChecks++}
  open.push({t,ub,minID,L0,margin,remaining});generated++;stats.generatedNodes++
 }
 addNode(B.root);
 while(open.length){
  open.sort(cmpKey);let p=open[0],K=[...known.values()].sort(scoreCmp);if(K.length>=kk&&(rc(p.ub,K[kk-1].s)<0||rc(p.ub,K[kk-1].s)===0&&p.minID>=K[kk-1].id))break;open.shift();
  let t=p.t;if(!poppedByDepth.has(t.depth))poppedByDepth.set(t.depth,[]);poppedByDepth.get(t.depth).push(p);
  ass(rc(p.ub,theta.s)>=0,"popped cluster below true cutoff");
  for(let v of p.remaining){ass(rc(su(theta.s,sc[v].s),p.margin)<=0,"popped node includes far score");stats.marginNodeChecks++}
  if(t.leaf===null){expanded++;stats.expandedNodes++;for(let c of t.child)addNode(c)}
  else {let v=t.leaf;if(rc(p.L0,p.ub)===0){ass(rc(sc[v].s,p.ub)===0,"invalid leaf singleton");stats.singletonLeaves++}else{reads.push(v);stats.exactScoreReads++;if(!winners.has(v)){losers++;stats.loserReads++}}known.set(v,sc[v]);post.remove(v);stats.poppedLeaves++}
 }
 let result=[...known.values()].sort(scoreCmp).slice(0,kk);ass(result.length===kk&&result.every((v,i)=>v.id===trueSorted[i].id&&rc(v.s,trueSorted[i].s)===0),"best-first exact rank fails");
 for(let [lev,list] of poppedByDepth){let mx=list.reduce((s,p)=>max(s,p.margin),Z),count=eligible.filter(v=>rc(su(theta.s,sc[v].s),mx)<=0).length;ass(list.length<=count,"depth near population false");let v=setOfNodes(list);ass(v.size>=list.length,"popped depth labels overlap");stats.depthPopulationChecks++}
 function setOfNodes(list){let s=new Set;for(let p of list)for(let v of p.t.labels){ass(!s.has(v),"same-depth nodes overlap");s.add(v)}return s}
 ass(generated<=1+2*expanded,"expanded metadata degree cost");
 return{n,k:kk,reads:reads.length,generated,expanded,losers}
}
let sharp=[];
for(let i=0;i<108;i++){
 let n=8+i%25,raw=[],used=new Set;for(let j=0;j<n;j++){let a,b,c;do{a=Number(rand()%61)-30;b=Number(rand()%47)-23;c=a+","+b}while(used.has(c));used.add(c);raw.push(point(a,b,64))}
 let q=[Number(rand()%31)-15,Number(rand()%25)-12,Number(rand()%21)-10].map(Math.fround);if(q.every(x=>x===0))q[0]=1;
 let F=Array.from({length:n},(_,j)=>j).filter(j=>i%11!==0&&rand()%100<30+i%71),k=1+i%5,initial=F.filter(j=>i%4===0&&j%5===0);runBank(raw,q,F,k,1+i%2,4+i%8,!!(i%2),initial)
}
for(let n of [16,32,64,128]){
 // One exact near winner along +x; all other directions concentrated at -x,
 // and the retained two coordinates plus zero tail certify their real cosines.
 let raw=[[1,0,0]];for(let i=1;i<n;i++){let M=512;raw.push([Math.fround(i*i-M*M),Math.fround(2*i*M),0])}
 let r=runBank(raw,[1,0,0],Array.from({length:n},(_,i)=>i),1,2,12,false,[],"separated");ass(r.reads<=1&&r.generated<=1+2*(3*Math.ceil(Math.log2(n))+2),"separated metadata not compressed");stats.prunableBanks++;sharp.push({name:"separated",...r})
}
for(let n of [12,24,48,96]){
 // Distinct planar directions, all actual cosine zero to omitted-axis q.
 // Keeping only x and a coarse box/tail radius leaves all scores unresolved.
 let raw=[];for(let i=1;i<=n;i++){let M=512;raw.push([Math.fround(2*i*M),Math.fround(M*M-i*i),0])}
 let r=runBank(raw,[0,0,1],Array.from({length:n},(_,i)=>i),1,1,5,false,[],"weak-box-ties");ass(r.reads===n,"adversarial metadata not all reads");stats.allReadBanks++;sharp.push({name:"weak-box-ties",...r})
}
// Dedicated radius-zero direction classes, with extreme finite binary32
// scales, a separate exact-zero vector subtree, and actual score/ID ties.
for(let i=0;i<36;i++){
 let raw=[],idsA=[],idsZ=[];for(let j=0;j<14;j++){if(j%4===0){idsZ.push(j);raw.push([0,0,0])}else{idsA.push(j);let e=[-149,-145,-30,-1,0,20,100][(i+j)%7];raw.push([Math.fround(3*2**e),Math.fround(4*2**e),0])}}
 let q0=i%7===0?[0,0,0]:[1+i%3,-2+i%5,3],F=new Set(Array.from({length:14},(_,j)=>j).filter(j=>rand()%100<75)),k=Math.min(1+i%8,F.size);
 let rows=raw.map((b,j)=>({id:j,s:engine(q0,b)})).filter(x=>F.has(x.id)),truth=rows.slice().sort(scoreCmp).slice(0,k);
 if(q0.every(x=>!x)){ass(rows.every(x=>rc(x.s,Z)===0),"zero query score not zero");let out=rows.slice().sort((a,b)=>a.id-b.id).slice(0,k);ass(out.every((x,j)=>x.id===truth[j].id),"zero query ID order");stats.zeroQueryRows+=rows.length;continue}
 let q=q0.map(x=>R(x)),B=buildMeta([3,4,0],2,5+i%6,8,false),c=engineCenterHull(q,B),E=E64(q0.length),L=round32(clip(su(c.l,E),R(-1),O)),U=round32(clip(ad(c.u,E),R(-1),O));
 for(let r of rows)if(idsA.includes(r.id)){ass(rc(r.s,L)>=0&&rc(r.s,U)<=0,"identical direction raw scale outside radius-zero hull");stats.duplicateDirectionScores++}else{ass(rc(r.s,Z)===0,"zero-data score not zero");stats.zeroEligible++}
 function mk(ids,l,u){ids=ids.filter(id=>F.has(id));if(!ids.length)return null;if(ids.length===1)return{ids,l,u,leaf:ids[0],child:[]};let h=Math.floor(ids.length/2);return{ids,l,u,leaf:null,child:[mk(ids.slice(0,h),l,u),mk(ids.slice(h),l,u)]}}
 let queue=[mk(idsA,L,U),mk(idsZ,Z,Z)].filter(Boolean),known=[];
 while(queue.length&&k>0){queue.sort((a,b)=>rc(b.u,a.u)||Math.min(...a.ids)-Math.min(...b.ids));let p=queue[0],K=known.slice().sort(scoreCmp);if(K.length>=k&&(rc(p.u,K[k-1].s)<0||rc(p.u,K[k-1].s)===0&&Math.min(...p.ids)>=K[k-1].id))break;queue.shift();if(p.leaf===null)queue.push(...p.child);else known.push({id:p.leaf,s:rc(p.l,p.u)===0?p.u:engine(q0,raw[p.leaf])})}
 let out=known.sort(scoreCmp).slice(0,k);ass(out.length===truth.length&&out.every((x,j)=>x.id===truth[j].id&&rc(x.s,truth[j].s)===0),"mixed zero and duplicate score tie");stats.duplicateMixedBanks++
}
return{stats,sharp}
}
console.log(JSON.stringify(main(),null,2));