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

function make(t){
 let V=Array.from({length:t},(_,i)=>i<t/2?[3,1]:[3,2]),inc=Array.from({length:t},()=>[]),tr=[],C=0;
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++){
  let w=V[i][0]*V[j][0]-V[i][1]*V[j][1];
  for(let k=0;k<w;k++){let a=C++,b=C++;inc[i].push([a,b]);inc[j].push([b,a]);}
 }
 let N=3*C,pos=0;for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;for(let j=0;j<d;j++){let[u,v]=inc[i][j];tr.push([a+j,a+j,u],[a+(j+1)%d,a+j,v]);}}
 if(pos!==C||tr.length!==2*C)throw Error('count');
 let raw=complete(C,tr);nativeCheck(raw);let sd=(0x5f2e9aa1^t)>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))];raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);return raw;
}
const dot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),R(0)),vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>A.map(a=>B[0].map((_,j)=>a.reduce((z,x,i)=>add(z,mul(x,B[i][j])),R(0)))),det2=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0])),inv2=A=>{let d=det2(A);if(zero(d))throw Error('singular');return [[div(A[1][1],d),div(neg(A[0][1]),d)],[div(neg(A[1][0]),d),div(A[0][0],d)]];};
function floorR(a){let[x,y]=a;return x>=0n?x/y:-((-x+y-1n)/y);}function floorSqrt(x){let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0;}
function run(t){
 let raw=make(t),{C,N,keep,triples}=raw,{groups,fixed}=parse(raw),n=groups.length;if(n!==t||fixed.length)throw Error('component');
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 function word(S){return groups.flatMap((G,i)=>G.menu[S.includes(i)?1:0]);}const Q=S=>score(word(S)).Q;
 let Q0=Q([]),H1=Array.from({length:n},(_,i)=>Q([i])-Q0),H2=Array.from({length:n},()=>Array(n).fill(0)),triplesChecked=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)H2[i][j]=H2[j][i]=Q([i,j])-Q([i])-Q([j])+Q0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let v=Q([i,j,k])-Q0-H1[i]-H1[j]-H1[k]-H2[i][j]-H2[i][k]-H2[j][k];if(v)throw Error('triple');triplesChecked++;}
 let nonrank=null;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=0;k<n;k++)for(let l=k+1;l<n;l++)if(new Set([i,j,k,l]).size===4&&H2[i][j]*H2[k][l]!==H2[i][k]*H2[j][l])nonrank=[i,j,k,l,H2[i][j]*H2[k][l],H2[i][k]*H2[j][l]];
 if(!nonrank||H2.some((a,i)=>a.some((v,j)=>i!==j&&!v)))throw Error('univariate contradiction');
 const X=(A,B)=>A.map(i=>B.map(j=>rat(BigInt(H2[i][j]),2n))),pairs=A=>A.flatMap((i,a)=>A.slice(a+1).map(j=>[i,j]));
 let seed=(0x6a238ef2^t)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
 let A=null,B=null,Ca=null,partition=null,trials=0;
 for(;trials<10000&&!A;trials++){
  let S=[[],[],[]];for(let i=0;i<n;i++)S[rand()%3].push(i);
  outer:for(let a of pairs(S[0]))for(let b of pairs(S[1]))if(!zero(det2(X(a,b))))for(let c of pairs(S[2]))if(!zero(det2(X(c,a)))&&!zero(det2(X(c,b)))){A=a;B=b;Ca=c;partition=S;break outer;}
 }
 if(!A)throw Error('no anchors');
 let G=mm(mm(X(A,B),inv2(X(Ca,B))),X(Ca,A));
 if(!eq(G[0][1],G[1][0])||cmp(G[0][0],R(0))<=0||cmp(det2(G),R(0))>=0)throw Error('indefinite');
 let coords=[];
 for(let i=0;i<n;i++){
  let z;if(partition[0].includes(i)){let rhs=B.map(j=>rat(BigInt(H2[j][i]),2n));z=mv(inv2(X(B,A)),rhs);}else{let rhs=A.map(j=>rat(BigInt(H2[j][i]),2n));z=mv(inv2(G),rhs);}coords.push(z);
 }
 A.forEach((i,j)=>{if(!coords[i].every((a,k)=>eq(a,R(j===k?1:0))))throw Error('anchor coordinate');});
 let b=A.map((i,j)=>sub(R(H1[i]),G[j][j])),center=mv(inv2(G),b).map(a=>div(a,R(2))),gamma=sub(R(Q0),div(dot(b,mv(inv2(G),b)),R(4)));

 for(let i=0;i<n;i++){let u=coords[i],s=add(dot(b,u),dot(u,mv(G,u)));if(!eq(s,R(H1[i])))throw Error('single');for(let j=i+1;j<n;j++)if(!eq(mul(R(2),dot(u,mv(G,coords[j]))),R(H2[i][j])))throw Error('pair');}
 // Each local coordinate is exactly an actual alternative-mode marker times coords[i].
 for(let G0 of groups){let e=G0.menu[1][0];if(G0.menu[0].includes(e))throw Error('marker');}
 let all=[],parity=new Set(),Qmax=0;
 for(let mask=0;mask<2**n;mask++){let S=Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1),M=word(S),{Q,p}=score(M),z=S.reduce((a,i)=>vadd(a,coords[i]),[R(0),R(0)]),pred=add(add(R(Q0),dot(b,z)),dot(z,mv(G,z)));if(!eq(pred,R(Q)))throw Error('full identity');all.push({S,M,Q});parity.add(p);Qmax=Math.max(Qmax,Q);}

 // Exact rational LDL, here one positive and one negative pivot.
 let D=[G[0][0],sub(G[1][1],div(mul(G[0][1],G[0][1]),G[0][0]))],l=div(G[1][0],G[0][0]);if(!(D[0][0]>0n&&D[1][0]<0n))throw Error('signature');
 let Dabs=D.map(a=>a[0]<0n?neg(a):a);
 function metric(eta,bits){let den=2n**BigInt(bits),sd=Dabs.map(a=>rat(floorSqrt(a[0]*den*den/a[1]),den));for(let i=0;i<2;i++){let q=mul(sd[i],sd[i]);if(cmp(q,mul(sub(R(1),eta),Dabs[i]))<0||cmp(q,mul(add(R(1),eta),Dabs[i]))>0)throw Error('metric approximation');}return [[sd[0],mul(sd[0],l)],[R(0),sd[1]]];}
 let T0=metric(rat(1n,4n),16),Y0=coords.map(x=>mv(T0,x)),yc0=mv(T0,center),support=null,energyDirections=0;
 let step=rat(1n,16n),rad=rat(5n,4n),Bnd=Number(floorR(div(rad,step)));
 for(let i=-Bnd;i<=Bnd;i++)for(let j=-Bnd;j<=Bnd;j++)if(i||j){let v=[mul(R(i),step),mul(R(j),step)];if(cmp(dot(v,v),mul(rad,rad))>0)continue;energyDirections++;let s=Y0.reduce((z,y)=>{let q=dot(v,y);return cmp(q,R(0))>0?add(z,q):z;},dot(v,yc0));if(support===null||cmp(s,support)>0)support=s;}
 if(cmp(support,R(0))<=0)throw Error('energy');
 let U0=mul(div(support,rat(15n,16n)),div(support,rat(15n,16n))),U=mul(R(2),U0),K=div(U,R(C));if(cmp(K,R(1))<0)K=R(1);
 let eps=rat(1n,4n),eta=div(eps,mul(R(32),K)),T=metric(eta,24),Y=coords.map(x=>mv(T,x)),yc=mv(T,center);
 let maxEnergy=R(0);for(let z of all){let y=z.S.reduce((x,i)=>vadd(x,Y[i]),yc),E=dot(y,y);if(cmp(E,U)>0)throw Error('energy bound');if(cmp(E,maxEnergy)>0)maxEnergy=E;}
 let Rb=R(1);while(cmp(mul(Rb,Rb),U)<0)Rb=mul(Rb,R(2));while(cmp(mul(div(Rb,R(2)),div(Rb,R(2))),U)>=0)Rb=div(Rb,R(2));
 let tau=div(eps,mul(R(128),K)),a=div(mul(tau,Rb),R(4*(C+1))),Ball=div(mul(add(R(1),tau),Rb),a),B0=floorR(neg(Ball))*-1n;
 const rr=v=>v.map(x=>floorR(add(div(x,a),rat(1n,2n)))),Yint=Y.map(rr),cy=rr(yc),L=2n*B0+1n,code0=(cy[0]+B0)+(cy[1]+B0)*L,w=Yint.map(z=>z[0]+z[1]*L);
 let Tcodes=new Map(),maxErr=R(0);
 for(let z of all){let v=z.S.reduce((a,i)=>[a[0]+Yint[i][0],a[1]+Yint[i][1]],cy),code=code0+z.S.reduce((a,i)=>a+w[i],0n);if(v.some(x=>abs(x)>B0)||cmp(R(v[0]*v[0]+v[1]*v[1]),mul(Ball,Ball))>0||code!==(v[0]+B0)+(v[1]+B0)*L)throw Error('lattice');let ap=add(gamma,mul(mul(a,a),R(v[0]*v[0]-v[1]*v[1]))),err=sub(ap,R(z.Q));if(err[0]<0n)err=neg(err);if(cmp(err,div(mul(eps,R(C)),R(4)))>0)throw Error('round bound');if(cmp(err,maxErr)>0)maxErr=err;z.cost=code;Tcodes.set(code,v);}
 // Finite controls enumerate only their independently complete actual rounded vector support; general theorem uses full lattice ball superset.
 function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}
 let p=2;while(!prime(p)||new Set([...Tcodes.keys()].map(z=>mod(z,p))).size!==Tcodes.size)p++;
 function coeff(f){let A=new Map([[mod(code0,p),1n]]);for(let i=0;i<n;i++){let B=new Map();for(let[k,v] of A)for(let b=0;b<2;b++)if(f[i]<0||f[i]===b){let z=(k+b*mod(w[i],p))%p;B.set(z,(B.get(z)||0n)+v*groups[i].W[b]);}A=B;}return A;}
 let dict=coeff(Array(n).fill(-1)),want=new Map();for(let z of all){let k=mod(z.cost,p),val=groups.reduce((a,G,i)=>a*G.W[Number(z.S.includes(i))],1n);want.set(k,(want.get(k)||0n)+val);}
 for(let k of new Set([...dict.keys(),...want.keys()]))if((dict.get(k)||0n)!==(want.get(k)||0n))throw Error('cost coefficient');
 let best=null,queried=0;for(let code of Tcodes.keys()){let k=mod(code,p),z=dict.get(k)||0n;if(!z)continue;let f=Array(n).fill(-1);for(let i=0;i<n;i++){f[i]=0;if(!(coeff(f).get(k)||0n))f[i]=1;if(!(coeff(f).get(k)||0n))throw Error('extract');}
  let S=Array.from({length:n},(_,i)=>i).filter(i=>f[i]),M=word(S),Q=score(M).Q,actual=code0+S.reduce((a,i)=>a+w[i],0n);if(actual!==code)throw Error('cost label');queried++;if(!best||Q>best.Q)best={Q,M};}
 if(!best||best.Q!==Qmax)throw Error('best');let ct=new Uint8Array(N);for(let e of best.M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('physical');
 text({t,N,C,keep,repair:raw.swaps,PMs:all.length,parity:parity.size,Q0,triplesChecked,nonrank,partitionTrials:trials,anchors:[A,B,Ca],G:G.map(r=>r.map(a=>a.join('/'))),gamma:gamma.join('/'),signature:[1,-1],energyDirections,U0:U0.join('/'),K:K.join('/'),maxEnergy:maxEnergy.join('/'),metricEta:eta.join('/'),R:Rb.join('/'),grid:a.join('/'),ballRadius:Ball.join('/'),attainedBuckets:Tcodes.size,separatingPrime:p,queried,maxErr:maxErr.join('/'),bestQ:best.Q,Qmax,D:0});
}
run(6);run(8);
