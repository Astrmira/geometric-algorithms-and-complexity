function complete(C,t){
 const keep=t.length;
 function stats(){let d=Array.from({length:3},()=>new Int32Array(C)),p=new Map();for(let e of t)for(let a=0;a<3;a++){d[a][e[a]]++;for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];p.set(k,(p.get(k)||0)+1);}}return{d,p};}
 let st=stats();if(st.d.some(a=>Array.from(a).some(x=>x>3))||[...st.p.values()].some(x=>x!==1))throw Error('partial');
 const slots=st.d.map(a=>Array.from(a).flatMap((x,i)=>Array(3-x).fill(i))),M=slots[0].length;
 if(M<=36||slots.some(a=>a.length!==M))throw Error('slots');
 for(let i=0;i<M;i++)t.push(slots.map(a=>a[i]));
 const pair=(a,b,x,y)=>a<b?a+','+b+':'+x+','+y:b+','+a+':'+y+','+x;
 let swaps=0;
 for(;;){
  st=stats();let clash=null;
  outer:for(let i=keep;i<t.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(st.p.get(pair(a,b,t[i][a],t[i][b]))>1){clash=[i,b];break outer;}
  if(!clash)break;const [i,b]=clash,e=t[i];let donor=-1;
  outer:for(let j=keep;j<t.length;j++){if(i===j)continue;let f=t[j];for(let a=0;a<3;a++)if(a!==b&&(st.p.has(pair(a,b,e[a],f[b]))||st.p.has(pair(a,b,f[a],e[b]))))continue outer;donor=j;break;}
  if(donor<0)throw Error('no donor');[t[i][b],t[donor][b]]=[t[donor][b],t[i][b]];if(++swaps>10*M)throw Error('cap');
 }
 const N=3*C;st=stats();if(t.length!==N||st.d.some(a=>Array.from(a).some(x=>x!==3))||[...st.p.values()].some(x=>x!==1))throw Error('completion');
 return{C,N,keep,triples:t,swaps};
}
function nativeCheck(raw){
 const {C,N,triples:t}=raw;
 let d=Array.from({length:3},()=>new Int32Array(C)),pairs=new Set(),adj=Array.from({length:2*N},()=>[]);
 t.forEach((e,id)=>{for(let a=0;a<3;a++){
  d[a][e[a]]++;adj[a*C+e[a]].push(N+id);adj[N+id].push(a*C+e[a]);for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];if(pairs.has(k))throw Error('improper');pairs.add(k);}
 }});
 if(t.length!==N||d.some(a=>Array.from(a).some(x=>x!==3)))throw Error('degree');
 let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v);}if(q.length!==2*N)throw Error('disconn');
}
function parse(raw){
 const {C,keep,triples}=raw,A=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
 let mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
 function aug(u,S){for(let e of A[u]){let v=triples[e][1];if(S[v])continue;S[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],S)){mR[v]=e;mL[u]=e;return true;}}return false;}
 for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('PM');
 let r=new Int32Array(C);for(let u=0;u<C;u++)r[triples[mL[u]][1]]=u;
 let arcs=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)if(e!==mL[triples[e][0]])arcs[triples[e][0]].push(r[triples[e][1]]);
 let reach=Array.from({length:C},(_,u)=>{let S=new Set([u]),Q=[u];for(let i=0;i<Q.length;i++)for(let v of arcs[Q[i]])if(!S.has(v)){S.add(v);Q.push(v);}return S;});
 let comp=new Int32Array(C).fill(-1),groups=[],fixed=[],counter=0;
 const sign=a=>{let z=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])z=-z;return z;};
 for(let u=0;u<C;u++)if(comp[u]<0){let L=[];for(let v=0;v<C;v++)if(reach[u].has(v)&&reach[v].has(u)){comp[v]=counter;L.push(v);}counter++;
  let es=Array.from({length:keep},(_,e)=>e).filter(e=>L.includes(triples[e][0])&&L.includes(r[triples[e][1]])),R=L.map(u=>triples[mL[u]][1]).sort((a,b)=>a-b),menu=[];
  if(es.length===L.length){fixed.push(...es);continue;}if(es.length!==2*L.length||L.some(u=>es.filter(e=>triples[e][0]===u).length!==2)||R.some(v=>es.filter(e=>triples[e][1]===v).length!==2))throw Error('not degree-two SCC');
  let M0=L.map(u=>mL[u]),rs=new Set(M0),M1=es.filter(e=>!rs.has(e)).sort((a,b)=>triples[a][0]-triples[b][0]);
  if(M1.length!==L.length||new Set(M1.map(e=>triples[e][0])).size!==L.length||new Set(M1.map(e=>triples[e][1])).size!==L.length)throw Error('complement mode');
  menu=M0[0]<M1[0]?[M0,M1]:[M1,M0];groups.push({L,R,es,menu});
 }
 let X=Array.from({length:keep},(_,e)=>BigInt((37*e+11)%97+1));
 groups.forEach(G=>{let ri=new Map(G.R.map((v,i)=>[v,i]));G.W=G.menu.map(M=>sign(M.map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n));});
 return{groups,fixed};
}
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(BigInt(a));

const dot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),R(0)),vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>A.map(a=>B[0].map((_,j)=>a.reduce((z,x,i)=>add(z,mul(x,B[i][j])),R(0)))),det2=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0])),inv2=A=>{let d=det2(A);if(zero(d))throw Error('singular');return [[div(A[1][1],d),div(neg(A[0][1]),d)],[div(neg(A[1][0]),d),div(A[0][0],d)]];};
function floorR(a){let[x,y]=a;return x>=0n?x/y:-((-x+y-1n)/y);}function floorSqrt(x){let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0;}


function cube(E){
 let C=4*E,inc=Array.from({length:3},()=>[]),t=[];
 for(let e=0;e<E;e++)for(let i=0;i<3;i++)inc[i].push([e,i]);
 for(let i=0;i<3;i++)for(let j=0;j<E;j++){let e=inc[i][j][0],a=i*E,c=4*e,p=c+1+i;t.push([a+j,a+j,i===0?c:p],[a+(j+1)%E,a+j,i===0?p:c]);}
 for(let e=0;e<E;e++)t.push([3*E+e,3*E+e,4*e+1]);
 let raw=complete(C,t);nativeCheck(raw);return raw;
}
function line(){
 let C=4,t=[],p=[2,0,0,2];for(let j=0;j<4;j++)t.push([j,j,j],[(j+1)%4,j,p[j]]);
 t.push([3,0,1],[0,1,3],[1,2,3],[2,3,1]);let raw={C,N:12,keep:8,triples:t,swaps:0};nativeCheck(raw);return raw;
}
function make(mode,m){
 let mods=mode==='positive'?[cube(m),...Array.from({length:m},line)]:Array.from({length:m},()=>cube(8)),C=0,keep=[],forbid=[],repair=0;
 for(let G of mods){G.offset=C;G.triples=G.triples.map(e=>e.map(x=>x+C));C+=G.C;repair+=G.swaps;G.used=0;}
 for(let i=0;i+1<mods.length;i++){let a=mods[i],b=mods[i+1],x=a.triples[a.keep+a.used++],y=b.triples[b.keep+b.used++];[x[2],y[2]]=[y[2],x[2]];}
 for(let G of mods){keep.push(...G.triples.slice(0,G.keep));forbid.push(...G.triples.slice(G.keep));}
 let raw={C,N:3*C,keep:keep.length,triples:[...keep,...forbid],swaps:repair,joins:mods.length-1};nativeCheck(raw);
 let sd=(0x7c10a971^m^(mode==='positive'?0x31:0x56))>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:raw.N-raw.keep},(_,i)=>raw.keep+i))];raw.triples=order.map(e=>raw.triples[e].map((v,j)=>p[j][v]));nativeCheck(raw);return raw;
}
function run(mode,m){
 let raw=make(mode,m),{C,N,keep,triples}=raw,{groups,fixed}=parse(raw),n=groups.length;
 if(n!==(mode==='positive'?m+3:3*m))throw Error('actual SCC count');
 let score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 const word=S=>[...fixed,...groups.flatMap((G,i)=>G.menu[(S>>i)&1])],Q=S=>score(word(S)).Q,Q0=Q(0),H1=Array.from({length:n},(_,i)=>Q(2**i)-Q0),H2=[],H3=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let h=Q(2**i+2**j)-Q0-H1[i]-H1[j];if(h)H2.push({ids:[i,j],h});}
 const hp=(i,j)=>H2.find(a=>a.ids[0]===i&&a.ids[1]===j)?.h||0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let h=Q(2**i+2**j+2**k)-Q0-H1[i]-H1[j]-H1[k]-hp(i,j)-hp(i,k)-hp(j,k);if(h)H3.push({ids:[i,j,k],h});}
 let active=[...new Set([...H2,...H3].flatMap(a=>a.ids))].sort((a,b)=>a-b),d=groups.map(G=>G.menu[1].length),Rb=1n;while(Rb*Rb<2n*BigInt(C))Rb*=2n;
 let norm2=d.map(D=>rat(Rb*Rb,BigInt(D))),K=R(0),certTerms=0;
 // Exact rational rank-one PSD block certificate for M=[B | T_flat].
 // Each term c a b^T uses a row vector alpha_i and a column vector alpha_j or alpha_j⊗alpha_k,
 // with PSD block lambda (a;c b/lambda)(...)^T. Their supports are literal disjoint actual mode edges.
 function cert(c,i,js){let aa=norm2[i],bb=js.reduce((a,j)=>mul(a,norm2[j]),R(1)),k=1n;while(cmp(R(k*k),div(bb,aa))<0)k++;let ab=c[0]<0n?neg(c):c,lambda=mul(ab,R(k));K=add(K,div(add(mul(lambda,aa),mul(div(mul(c,c),lambda),bb)),R(2)));certTerms++;}
 for(let a of H2){let[i,j]=a.ids,c=rat(BigInt(a.h),2n*BigInt(C));cert(c,i,[j]);cert(c,j,[i]);}
 for(let a of H3){let[i,j,k]=a.ids,c=rat(BigInt(a.h),6n*BigInt(C));for(let [u,v,w]of [[i,j,k],[i,k,j],[j,i,k],[j,k,i],[k,i,j],[k,j,i]])cert(c,u,[v,w]);}
 // Exact affine normalized phase chart: alpha_i has coefficient Rb/d_i on every alt edge.
 // Any degree<=3 polynomial in actual indicators restricts to degree<=3 in these actual phase bits.
 // The actual witness words of Hamming weight <=3 are its complete evaluation bank.
 let parity=new Set(),all=[],Qmax=-1,total=2**n,parityCount=null;
 if(mode==='negative'&&n>15){
  let seenColor=new Set(),seenGroup=new Set(),allBest=0,Qcalc=Q0;
  for(let h of H3){let G=h.ids,colors=new Set(G.flatMap(i=>groups[i].es.map(e=>triples[e][2])));
   if(G.some(i=>seenGroup.has(i))||[...colors].some(c=>seenColor.has(c)))throw Error('separate actual color cubes');G.forEach(i=>seenGroup.add(i));colors.forEach(c=>seenColor.add(c));
   let local=new Set(),best=-Infinity,sm=0;
   for(let v=0;v<8;v++){let S=G.reduce((z,i,j)=>z+((v>>j)&1)*2**i,0),M=word(S),a=score(M),p=[...colors].map(c=>a.p[c]).join('');local.add(p);if(a.Q>best){best=a.Q;sm=S;}}
   if(local.size!==8)throw Error('local actual parity support');Qcalc+=best-Q0;allBest+=sm;
  }
  if(seenGroup.size!==n||H2.some(e=>!H3.some(h=>e.ids.every(i=>h.ids.includes(i)))))throw Error('actual anchored scope');
  Qmax=score(word(allBest)).Q;if(Qmax!==Qcalc||Qmax!==C)throw Error('allword additive maximum');let ct=new Uint8Array(N);for(let e of word(allBest))for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('physical negative-method target');
  parityCount=8**m;
 } else for(let S=0;S<total;S++){let M=word(S),{Q,p}=score(M),v=Q0;for(let i=0;i<n;i++)if((S>>i)&1)v+=H1[i];for(let a of [...H2,...H3])if(a.ids.every(i=>(S>>i)&1))v+=a.h;if(v!==Q)throw Error('full score identity');if(M.length!==C||new Set(M.map(e=>triples[e][0])).size!==C||new Set(M.map(e=>triples[e][1])).size!==C)throw Error('physical PM');parity.add(p);Qmax=Math.max(Qmax,Q);all.push({S,Q});}
 if(Qmax!==C)throw Error('YES');let witnessSize=1+n+n*(n-1)/2+n*(n-1)*(n-2)/6;
 if(mode==='negative'){
  let seen=new Set(),lower=R(0);for(let a of H3){if(a.ids.some(i=>seen.has(i))||a.ids.some(i=>d[i]!==8))throw Error('disjoint cubes');a.ids.forEach(i=>seen.add(i));lower=add(lower,rat(BigInt(Math.abs(a.h))*Rb**3n,6n*BigInt(C)*64n));}
  if(H3.length!==m||cmp(K,lower)<0)throw Error('lower');
  text({mode,m,N,C,keep,repairs:raw.swaps,joins:raw.joins,n,PMs:total,parity:parityCount===null?parity.size:parityCount,Q0,Qmax,H2:H2.length,H3:H3.length,witnessSize,rank:active.length,psdTrace:K.join('/'),anyRepresentationNuclearLower:lower.join('/'),certTerms});return;
 }
 if(H3.length!==1||active.length!==3||n!==m+3||cmp(K,R(400))>0)throw Error('positive proof');
 // Exact rational orthogonal projection onto actual active alpha vectors. Orthogonal scaled b_i=alpha_i/k_i, norm in (1/2,1].
 let kscale=active.map(i=>{let k=1n;while(cmp(R(k*k),norm2[i])<0)k*=2n;return k;}),eps=rat(1n,4n),cap=add(K,R(1)),a=div(eps,mul(mul(cap,R(256*(C+1))),R(2))),a0=div(eps,R(128*(C+1)));
 let round=x=>floorR(add(x,rat(1n,2n))),wi=active.map((i,j)=>BigInt(d[i])*round(div(rat(1n,BigInt(d[i])*kscale[j]),a))),wi0=d.map((D,i)=>BigInt(D)*round(div(rat(BigInt(H1[i]),BigInt(C*D)),a0)));
 // Literal integer affine cost coefficients are rounded per actual selected alt material, not per state after aggregation.
 let Bvec=-floorR(neg(div(R(2),a))),Blin=-floorR(neg(div(add(R(2),mul(R(2),K)),a0))),B0=Bvec>Blin?Bvec:Blin,L=2n*B0+1n,off=Array.from({length:4},(_,j)=>B0*L**BigInt(j)).reduce((a,b)=>a+b,0n),weights=Array.from({length:n},(_,i)=>wi0[i]*L**3n);
 active.forEach((i,j)=>{weights[i]+=wi[j]*L**BigInt(j);});let codes=new Set(),err=R(0);
 for(let z of all){let S=z.S,code=off,lin=0n,v=active.map((i,j)=>(S>>i)&1?wi[j]:0n);for(let i=0;i<n;i++)if((S>>i)&1){code+=weights[i];lin+=wi0[i];}if(v.some(x=>abs(x)>Bvec)||abs(lin)>Blin)throw Error('range');
  let state=active.map((i,j)=>mul(mul(R(v[j]),a),R(kscale[j]))),sd=new Map(active.map((i,j)=>[i,state[j]])),approx=add(rat(BigInt(Q0),BigInt(C)),mul(R(lin),a0));
  for(let g of [...H2,...H3])approx=add(approx,g.ids.reduce((q,i)=>mul(q,sd.get(i)),rat(BigInt(g.h),BigInt(C))));
  let er=sub(approx,rat(BigInt(z.Q),BigInt(C)));if(er[0]<0n)er=neg(er);if(cmp(er,err)>0)err=er;if(cmp(er,div(eps,R(8)))>0)throw Error('rounding loss');z.code=code;codes.add(code);
 }
 function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}function prime(a){if(a<2)return false;for(let i=2;i*i<=a;i++)if(a%i===0)return false;return true;}
 let p=2;while(!prime(p)||new Set([...codes].map(x=>mod(x,p))).size!==codes.size)p++;
 let X=Array.from({length:keep},(_,e)=>BigInt((37*e+11)%97+1)),fixedW=fixed.reduce((a,e)=>a*X[e],1n);
 function coeff(f){let D=new Map([[mod(off,p),fixedW]]);for(let i=0;i<n;i++){let E=new Map();for(let[k,v]of D)for(let b=0;b<2;b++)if(f[i]<0||f[i]===b){let z=(k+b*mod(weights[i],p))%p;E.set(z,(E.get(z)||0n)+v*groups[i].W[b]);}D=E;}return D;}
 let poly=coeff(Array(n).fill(-1)),want=new Map();for(let a of all){let k=mod(a.code,p),w=groups.reduce((z,G,i)=>z*G.W[(a.S>>i)&1],fixedW);want.set(k,(want.get(k)||0n)+w);}for(let k of new Set([...poly.keys(),...want.keys()]))if((poly.get(k)||0n)!==(want.get(k)||0n))throw Error('modular exact coefficients');
 let best=null,queries=0;for(let code of codes){let k=mod(code,p);if(!(poly.get(k)||0n))continue;let f=Array(n).fill(-1);for(let i=0;i<n;i++){f[i]=0;if(!(coeff(f).get(k)||0n))f[i]=1;if(!(coeff(f).get(k)||0n))throw Error('self reduction');}
  let S=f.reduce((z,b,i)=>z+b*2**i,0),M=word(S),Q=score(M).Q;if(off+f.reduce((z,b,i)=>z+BigInt(b)*weights[i],0n)!==code)throw Error('cost');queries++;if(!best||Q>best.Q)best={M,Q};}
 if(!best||best.Q!==C)throw Error('target');let ct=new Uint8Array(N);for(let e of best.M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('physical');
 text({mode,m,N,C,keep,repairs:raw.swaps,joins:raw.joins,n,PMs:total,parity:parity.size,Q0,Qmax,H2:H2.length,H3:H3.length,witnessSize,rank:active.length,psdTrace:K.join('/'),certTerms,R:Rb.toString(),roundedCodes:codes.size,prime:p,queries,maxError:err.join('/'),bestQ:best.Q,D:0});
}
run('positive',8);run('positive',10);run('negative',3);run('negative',4);run('negative',8);
