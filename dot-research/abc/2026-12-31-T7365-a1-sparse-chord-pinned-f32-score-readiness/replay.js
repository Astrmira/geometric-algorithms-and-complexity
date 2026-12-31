function main(){
let stats={asserts:0,banks:0,rawReads:0,zeroQueryBanks:0,zeroStockRows:0,actualScoreBounds:0,canonicalZeroScores:0,actualTieBanks:0,chordComparisons:0,metricEndpointChecks:0,lazyLowerChecks:0,readyChecks:0,emitted:0,earlyIDs:0,earlyScoredReady:0,rawFreeScoredBanks:0,edgeRefinements:0,treeUpdates:0};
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

let seed=790581;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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


const kcmp=(a,b)=>a[0]-b[0]||a[1]-b[1],ids=n=>Array.from({length:n},(_,i)=>i),combine=(...a)=>a.flat().sort((a,b)=>a-b).slice(0,3);
class AVL{
 constructor(){this.root=null}
 H(t){return t?t.h:0}
 update(t){t.h=1+Math.max(this.H(t.l),this.H(t.r));t.best=combine(t.l?.best||[],[t.key[1]],t.r?.best||[]);return t}
 left(t){let q=t.r;t.r=q.l;q.l=this.update(t);return this.update(q)}
 right(t){let q=t.l;t.l=q.r;q.r=this.update(t);return this.update(q)}
 bal(t){if(!t)return t;this.update(t);let d=this.H(t.l)-this.H(t.r);if(d>1){if(this.H(t.l.l)<this.H(t.l.r))t.l=this.left(t.l);return this.right(t)}if(d<-1){if(this.H(t.r.r)<this.H(t.r.l))t.r=this.right(t.r);return this.left(t)}return t}
 insert(t,k){if(!t)return {key:k,l:null,r:null,h:1,best:[k[1]]};let c=kcmp(k,t.key);ass(c!==0,"unique tree key");if(c<0)t.l=this.insert(t.l,k);else t.r=this.insert(t.r,k);return this.bal(t)}
 put(k){this.root=this.insert(this.root,k);stats.treeUpdates++}
 delete(t,k){ass(t!==null,"erase existing");let c=kcmp(k,t.key);if(c<0)t.l=this.delete(t.l,k);else if(c>0)t.r=this.delete(t.r,k);else{if(!t.l)return t.r;if(!t.r)return t.l;let q=t.r;while(q.l)q=q.l;t.key=q.key;t.r=this.delete(t.r,q.key)}return this.bal(t)}
 erase(k){this.root=this.delete(this.root,k);stats.treeUpdates++}
 lowerBound(k,strict=false){let t=this.root,b=null;while(t){let c=kcmp(t.key,k);if(c>0||(!strict&&c===0)){b=t.key;t=t.l}else t=t.r}return b}
 minimum(ex=[]){let a=this.lowerBound([-Infinity,-Infinity]);while(a&&ex.includes(a[1]))a=this.lowerBound(a,true);return a}
 maximum(ex=[]){let bound=[Infinity,Infinity],a=null;do{let t=this.root;a=null;while(t){if(kcmp(t.key,bound)<0){a=t.key;t=t.r}else t=t.l}if(a&&ex.includes(a[1]))bound=a;else return a}while(true)}
 prefix(v){let t=this.root,b=[];while(t){if(t.key[0]<=v){b=combine(b,t.l?.best||[],[t.key[1]]);t=t.r}else t=t.l}return b}
 verify(){let f=t=>{if(!t)return {h:0,keys:[]};let a=f(t.l),b=f(t.r),h=1+Math.max(a.h,b.h);ass(h===t.h&&Math.abs(a.h-b.h)<=1,"AVL balance");let k=a.keys.concat([t.key],b.keys);ass(k.every((x,i)=>!i||kcmp(k[i-1],x)<0),"tree sorted");ass(JSON.stringify(t.best)===JSON.stringify(k.map(x=>x[1]).sort((a,b)=>a-b).slice(0,3)),"aug minID");return {h,keys:k}};f(this.root)}
}

const G=1n<<52n,INF=1000n*G, bmin=(a,b)=>a<b?a:b,bmax=(a,b)=>a>b?a:b, bmaxs=a=>a.reduce(bmax), bmins=a=>a.reduce(bmin);
function realRaw(a,b){let A=a.map(x=>R(scaled32(x))),B=b.map(x=>R(scaled32(x))),D=dot(A,B),N0=mu(norm(A),norm(B));ass(N0[0]>0n,"nonzero chord");return {D,N0}}
function chord(p,raw){let g=1n<<BigInt(p);function good(k){stats.chordComparisons++;let z=su(O,R(k*k,2n*g*g));return ratioCmp(raw.D,raw.N0,z)<=0}let l=0n,h=2n*g+1n;while(h-l>1n){let m=(l+h)>>1n;if(good(m))l=m;else h=m}
 let z=su(O,R(l*l,2n*g*g)),same=ratioCmp(raw.D,raw.N0,z)===0,k=G/g;return [l*k,(same?l:l+1n)*k]}
function bank(P,Q,mode){
 let non=P.filter(x=>x.some(v=>v!==0)),zeros=P.length-non.length,n=non.length,N0=P.length,raw=non.map(x=>realRaw(Q,x)),pair=non.map((x,i)=>non.map((y,j)=>i===j?null:realRaw(x,y))),scores=non.map(x=>-N(engine(Q,x))).concat(Array(zeros).fill(0));stats.banks++;stats.zeroStockRows+=zeros;stats.canonicalZeroScores+=scores.filter(x=>x===0).length;if(new Set(scores).size<scores.length)stats.actualTieBanks++;
 let err=E64(Q.length);
 const scoreKey=(r,upper)=>{let x=bmin(2n*G,bmax(0n,r)),c=su(O,R(x*x,2n*G*G)),s=round32(clip(upper?ad(c,err):su(c,err),R(-1),O));return -N(s)};
 let trueOrder=ids(N0).sort((a,b)=>scores[a]-scores[b]||a-b),F=ids(N0).filter(()=>rand()%3!==0);if(!F.length)F=[rand()%N0];trueOrder=trueOrder.filter(i=>F.includes(i));let k=1+rand()%F.length,eligible=new Set(F),pending=new Set(),out=[],known=new Set(ids(zeros).map(i=>n+i));
 let upEdges=new Map(),lowEdges=new Map(),key=(i,j)=>i<j?i+":"+j:j+":"+i,parse=k=>k.split(":").map(Number);
 for(let i=1;i<n;i++){let j=i-1,d=chord(8,pair[i][j]);upEdges.set(key(i,j),d[1]);lowEdges.set(key(i,j),d[0])}
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(rand()%4===0){let d=chord(8,pair[i][j]);upEdges.set(key(i,j),d[1]);lowEdges.set(key(i,j),d[0])}
 let a0=n<2?0n:bmins(ids(n).flatMap(i=>ids(i).map(j=>chord(8,pair[i][j])[0])));
 let prior=raw.map(r=>mode==="precise"?chord(48,r):mode==="wide"?[0n,2n*G]:chord(6,r)),l=prior.map(x=>x[0]),u=prior.map(x=>x[1]);
 let UT=new AVL(),LT=new AVL(),KT=new AVL(),PT=new AVL(),keysU=null,baseKey=null,oldKnown=null,Ls=null,Ud=null;
 function geometry(){let D=ids(n).map(i=>ids(n).map(j=>i===j?0n:INF));for(let [k,w] of upEdges){let [i,j]=parse(k);D[i][j]=D[j][i]=w}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i][j]=bmin(D[i][j],D[i][k]+D[k][j]);
 let U=ids(n).map(i=>bmins(ids(n).map(j=>u[j]+D[i][j]))),h=[...l];for(let [k,w] of lowEdges){let [i,j]=parse(k);h[i]=bmax(h[i],w-U[j]);h[j]=bmax(h[j],w-U[i])}
 let L=ids(n).map(i=>bmax(0n,bmaxs(ids(n).map(j=>h[j]-D[i][j]))));return [U,L]}
 function maps(B){let a=0;for(let j=1;j<n;j++)if(B[j]<B[a])a=j;let m=B[a],m2=n===1?INF:bmins(B.filter((_,i)=>i!==a));let b0=bmax(0n,a0-m),b1=bmax(0n,a0-m2);return{a,B0:scoreKey(b0,true),B1:scoreKey(b1,true),b0,b1}}
 function state(){let [U,L]=geometry(),V=ids(N0).map(i=>known.has(i)?scores[i]:scoreKey(U[i],false)),B=ids(N0).map(i=>known.has(i)?scores[i]:scoreKey(L[i],true)),A=maps(U);
 for(let i=0;i<n;i++){let actualL=bmax(L[i],i===A.a?A.b1:A.b0);let rawi=raw[i];ass(ratioCmp(rawi.D,rawi.N0,su(O,R(actualL*actualL,2n*G*G)))<=0&&ratioCmp(rawi.D,rawi.N0,su(O,R(bmin(U[i],2n*G)**2n,2n*G*G)))>=0,"true chord envelope");stats.metricEndpointChecks++;
 let lo=Math.max(B[i],i===A.a?A.B1:A.B0);ass(known.has(i)||lo<=scores[i]&&scores[i]<=V[i],"actual pinned f32 interval");if(known.has(i)){let s0=Math.max(scoreKey(L[i],true),i===A.a?A.B1:A.B0);ass(s0<=scores[i]&&scores[i]<=scoreKey(U[i],false),"known score remains geometrically valid")}stats.actualScoreBounds++}
 if(!keysU){for(let i of eligible){UT.put([V[i],i]);if(known.has(i))KT.put([B[i],i]);else LT.put([B[i],i]);}}
 else for(let i=0;i<N0;i++){let nk=known.has(i),ok=oldKnown.has(i);
 if(eligible.has(i)){if(V[i]!==keysU[i]){UT.erase([keysU[i],i]);UT.put([V[i],i]);}if(nk!==ok||B[i]!==baseKey[i]){(ok?KT:LT).erase([baseKey[i],i]);(nk?KT:LT).put([B[i],i])}}
 if(pending.has(i)&&(nk!==ok||V[i]!==keysU[i]||B[i]!==baseKey[i])){if(!ok&&baseKey[i]<keysU[i])PT.erase([keysU[i],i]);if(!nk&&B[i]<V[i])PT.put([V[i],i]);}}
 keysU=V;baseKey=B;oldKnown=new Set(known);Ud=U;Ls=L;return A}
 function lo(i,A){return known.has(i)?scores[i]:Math.max(baseKey[i],i===A.a?A.B1:A.B0)}
 function lowMin(A,w){stats.lazyLowerChecks++;let ex=[w,A.a],p=LT.prefix(A.B0).filter(i=>!ex.includes(i)),m=p.length?[A.B0,p[0]]:LT.minimum(ex);if(eligible.has(A.a)&&A.a!==w&&!known.has(A.a)){let q=[lo(A.a,A),A.a];if(!m||kcmp(m,q)>0)m=q}let K=KT.minimum([w]);if(K&&(!m||kcmp(m,K)>0))m=K;let direct=[...eligible].filter(i=>i!==w).map(i=>[lo(i,A),i]).sort(kcmp)[0]||null;ass(JSON.stringify(m)===JSON.stringify(direct),"mapped lazy min");return m}
 function ready(A){stats.readyChecks++;let mx=PT.maximum([A.a]);let yes=(!mx||mx[0]===A.B0)&&(!pending.has(A.a)||known.has(A.a)||keysU[A.a]===lo(A.a,A));ass(yes===[...pending].every(i=>keysU[i]===lo(i,A)),"mapped score readiness");if(yes)ass([...pending].every(i=>keysU[i]===scores[i]),"actual exact scored winners");return yes}
 let readN=0,A=state(),finished=false;
 for(let step=0;step<=n;step++){
  while(out.length<k){let best=UT.minimum(),m=lowMin(A,best[1]);if(m&&kcmp(best,m)>=0)break;let i=best[1];ass(i===trueOrder[out.length],"actual exact ID emitted");out.push(i);stats.emitted++;if(readN<n)stats.earlyIDs++;eligible.delete(i);UT.erase([keysU[i],i]);(known.has(i)?KT:LT).erase([baseKey[i],i]);pending.add(i);if(!known.has(i)&&baseKey[i]<keysU[i])PT.put([keysU[i],i]);}
  let done=ready(A);if(out.length===k&&done){if(readN<n)stats.earlyScoredReady++;if(readN===0)stats.rawFreeScoredBanks++;finished=true;break;}
  if(step===n)break;let a=ids(n).find(i=>!known.has(i));ass(a!==undefined,"remaining reads");known.add(a);readN++;stats.rawReads++;let d=chord(52,raw[a]);l[a]=bmax(l[a],d[0]);u[a]=bmin(u[a],d[1]);
  if(n>1){let j=(a+1)%n,d1=chord(16,pair[a][j]);let key1=key(a,j);upEdges.set(key1,bmin(upEdges.get(key1)??INF,d1[1]));lowEdges.set(key1,bmax(lowEdges.get(key1)??0n,d1[0]));stats.edgeRefinements++;}
  A=state();if(step%5===0){UT.verify();LT.verify();KT.verify();PT.verify()}
 }
 ass(finished&&out.length===k,"all actual output certified");
}
const nonzero=(x)=>x.some(v=>v!==0)?x:x.map((v,i)=>i===0?1:v);
for(let t=0;t<100;t++){let D=2+rand()%7,n=3+rand()%10,ext=t%6===0,Q=nonzero(Array.from({length:D},()=>ext?random32():(rand()%61)-30)),P=Array.from({length:n},()=>nonzero(Array.from({length:D},()=>ext?random32():(rand()%81)-40)));if(t%5===0)P[1]=[...P[0]];if(t%7===0)P[2]=P[0].map(x=>-x);if(t%4===0)P.push(Array(D).fill(0));bank(P,Q,t%5===0?"precise":t%3===0?"wide":"coarse")}
for(let t=0;t<12;t++){let D=2+rand()%5,Q=Array(D).fill(0);for(let j=0;j<13;j++)ass(!engine(Q,Array.from({length:D},()=>random32()))[0],"zero query canonical score");stats.zeroQueryBanks++}
return {stats};
}
console.log(JSON.stringify(main(),null,2));
