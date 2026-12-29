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
function makeQuadratic(t){
 let E=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)E.push([i,j]);
 let C=2*E.length,N=3*C,tr=[],inc=Array.from({length:t},()=>[]);
 E.forEach((e,k)=>{inc[e[0]].push([k,0]);inc[e[1]].push([k,1]);});
 let pos=0;
 for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;for(let j=0;j<d;j++){let[e,b]=inc[i][j];tr.push([a+j,a+j,2*e+b],[a+(j+1)%d,a+j,2*e+(1-b)]);}}
 if(pos!==C||tr.length!==2*C)throw Error('count');
 let raw=complete(C,tr);nativeCheck(raw);
 // fixed blind relabel and material reorder.
 let sd=(0x6a8ad3c9^t)>>>0;function rand(){sd^=sd<<13;sd=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let perms=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))];
 raw.triples=order.map(e=>tr[e].map((v,j)=>perms[j][v]));nativeCheck(raw);return raw;
}

function makeCubic(t){
 let E=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)for(let k=j+1;k<t;k++)E.push([i,j,k]);
 let C=4*E.length,N=3*C,inc=Array.from({length:t},()=>[]),tr=[];
 E.forEach((es,e)=>es.forEach((i,k)=>inc[i].push([e,k])));
 let pos=0;for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;
  for(let j=0;j<d;j++){let[e,k]=inc[i][j],c=4*e,pr=c+1+k;
   tr.push([a+j,a+j,k===0?c:pr],[a+(j+1)%d,a+j,k===0?pr:c]);}}
 if(pos!==3*E.length)throw Error('count');
 for(let e=0;e<E.length;e++)tr.push([pos+e,pos+e,4*e+1]);
 let raw=complete(C,tr);nativeCheck(raw);let sd=(0x1abc399d^t)>>>0;function rand(){sd^=sd<<13;sd=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))];
 raw.triples=order.map(e=>tr[e].map((v,k)=>p[k][v]));nativeCheck(raw);return raw;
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
  function rec(k,S,M){if(k===L.length){menu.push(M);return;}for(let e of A[L[k]])if(es.includes(e)&&!S.has(triples[e][1])){let T=new Set(S);T.add(triples[e][1]);rec(k+1,T,[...M,e]);}}
  rec(0,new Set(),[]);if(menu.length===1){fixed.push(...menu[0]);continue;}if(menu.length!==2)throw Error('two mode');groups.push({L,R,es,menu});
 }
 let X=Array.from({length:keep},(_,e)=>BigInt((37*e+11)%97+1));
 groups.forEach(G=>{let ri=new Map(G.R.map((v,i)=>[v,i]));G.W=G.menu.map(M=>sign(M.map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n));});
 return{groups,fixed};
}
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(BigInt(a));
function matrix(n,f){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));}
function mm(A,B){let n=A.length;return matrix(n,(i,j)=>A[i].reduce((z,a,k)=>add(z,mul(a,B[k][j])),R(0)));}
function inertia(A){
 let pos=0,negc=0,M=A.map(r=>[...r]);
 while(M.length){
  let n=M.length,i=M.findIndex((r,j)=>!zero(r[j]));
  if(i>=0){let order=[i,...Array.from({length:n},(_,j)=>j).filter(j=>j!==i)];M=order.map(i=>order.map(j=>M[i][j]));let d=M[0][0];if(d[0]>0n)pos++;else negc++;M=matrix(n-1,(i,j)=>sub(M[i+1][j+1],div(mul(M[i+1][0],M[0][j+1]),d)));continue;}
  let pair=null;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!zero(M[a][b])&&!pair)pair=[a,b];if(!pair)break;
  let order=[...pair,...Array.from({length:n},(_,j)=>j).filter(j=>!pair.includes(j))];M=order.map(i=>order.map(j=>M[i][j]));let d=M[0][1];pos++;negc++;M=matrix(n-2,(i,j)=>sub(M[i+2][j+2],div(add(mul(M[i+2][0],M[1][j+2]),mul(M[i+2][1],M[0][j+2])),d)));
 }
 return pos-negc;
}
function iroots(P){
 while(P.length>1&&zero(P.at(-1)))P=P.slice(0,-1);
 const d=P.length-1;if(d===0){if(zero(P[0]))throw Error('zero poly');return[];}
 let A=matrix(d,(i,j)=>j===d-1?neg(div(P[i],P[d])):i===j+1?R(1):R(0)),pow=[matrix(d,(i,j)=>R(i===j?1:0))];
 for(let i=1;i<=2*d;i++)pow.push(mm(pow.at(-1),A));
 let trace=pow.map(A=>A.reduce((z,r,i)=>add(z,r[i]),R(0)));
 function sig(q){return inertia(matrix(d,(i,j)=>q.reduce((z,a,k)=>add(z,mul(a,trace[i+j+k])),R(0))));}
 function evalP(x){return [...P].reverse().reduce((z,a)=>add(mul(z,x),a),R(0));}
 const total=sig([R(1)]);let M=1n;
 for(let i=0;i<d;i++){let a=div(P[i],P[d]),c=(abs(a[0])+a[1]-1n)/a[1]+1n;if(c>M)M=c;}
 let out=[];
 function rec(u,v){
  if(u>v)return;
  let l=rat(2n*u-1n,2n),r=rat(2n*v+1n,2n),end=Number(zero(evalP(l)))+Number(zero(evalP(r))),sig2=sig([neg(mul(l,r)),add(l,r),R(-1)]),inside=(sig2+total-end)/2;
  if(!Number.isInteger(inside)||inside<0)throw Error('root count');
  if(!inside)return;if(u===v){if(zero(evalP(R(u))))out.push(u);return;}
  let mid=u+(v-u)/2n;rec(u,mid);rec(mid+1n,v);
 }
 rec(-M,M);return out;
}
function polyMul(A,B){let C=Array(A.length+B.length-1).fill(null).map(()=>R(0));for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=add(C[i+j],mul(A[i],B[j]));return C;}
let repeated=polyMul(polyMul([R(-2),R(1)],[R(-2),R(1)]),polyMul([R(3),R(1)],polyMul([R(1),R(0),R(1)],[R(-1),R(2)])));
let repeatedRoots=iroots(repeated);if(repeatedRoots.join(',')!=='-3,2')throw Error('repeated root');
let huge=2n**100n+17n,hugeRoots=iroots(polyMul([R(-huge),R(1)],[R(1),R(0),R(1)]));if(hugeRoots.length!==1||hugeRoots[0]!==huge)throw Error('huge root');
text({rootControls:repeatedRoots.map(String),hugeRoot:hugeRoots.map(String)});
function run(t,degree){
 let raw=degree===2?makeQuadratic(t):makeCubic(t),{C,N,keep,triples}=raw,{groups,fixed}=parse(raw),n=groups.length;
 if(n!==t)throw Error('group count');
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return {Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 function word(S){return [...fixed,...groups.flatMap((G,i)=>G.menu[S.includes(i)?1:0])];}
 let Q0=score(word([])).Q,H1=[],H2=new Map(),H3=new Map(),key=(...a)=>a.sort((x,y)=>x-y).join(','),Q=S=>score(word(S)).Q;
 for(let i=0;i<n;i++)H1.push(BigInt(Q([i])-Q0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)H2.set(key(i,j),BigInt(Q([i,j])-Q([i])-Q([j])+Q0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)H3.set(key(i,j,k),BigInt(Q([i,j,k])-Q([i,j])-Q([i,k])-Q([j,k])+Q([i])+Q([j])+Q([k])-Q0));
 if([...H2.values()].some(x=>degree===2&&x===0n)||[...H3.values()].some(x=>degree===2?x!==0n:x===0n))throw Error('scope');
 let h=Array(n).fill(null),kap,beta,delta,alpha;h[0]=R(1);
 if(degree===2){
  kap=rat(H2.get(key(0,1))*H2.get(key(0,2)),H2.get(key(1,2)));for(let i=1;i<n;i++)h[i]=div(R(H2.get(key(0,i))),kap);beta=div(kap,R(2));delta=R(0);
 }else{
  let T=(i,j,k)=>H3.get(key(i,j,k));
  h[1]=rat(T(1,2,3),T(0,2,3));h[2]=rat(T(1,2,3),T(0,1,3));h[3]=rat(T(1,2,3),T(0,1,2));
  kap=div(R(T(0,1,2)),mul(h[1],h[2]));for(let i=2;i<n;i++){let v=div(R(T(0,1,i)),mul(kap,h[1]));if(i<4&&!eq(v,h[i]))throw Error('ratio');h[i]=v;}
  delta=div(kap,R(6));let term=mul(mul(R(3),delta),add(h[1],mul(h[1],h[1])));
  beta=div(sub(R(H2.get(key(0,1))),term),mul(R(2),h[1]));
 }
 alpha=sub(sub(R(H1[0]),beta),delta);
 for(let i=0;i<n;i++){
  let u=h[i],v=add(add(mul(alpha,u),mul(beta,mul(u,u))),mul(delta,mul(mul(u,u),u)));
  if(!eq(v,R(H1[i])))throw Error('single');
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let u=h[i],v=h[j],uv=mul(u,v),term=add(mul(mul(R(2),beta),uv),mul(mul(R(3),delta),mul(uv,add(u,v))));
  if(!eq(term,R(H2.get(key(i,j)))))throw Error('pair');
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let u=mul(mul(h[i],h[j]),h[k]),v=mul(mul(R(6),delta),u);if(!eq(v,R(H3.get(key(i,j,k)))))throw Error('triple');
 }
 let denom=1n;for(let x of h)denom=denom/gcd(denom,x[1])*x[1];let weights=h.map(x=>x[0]*(denom/x[1])),a1=div(alpha,R(denom)),a2=div(beta,R(denom**2n)),a3=div(delta,R(denom**3n));
 let all=[],parity=new Set();
 for(let mask=0;mask<2**n;mask++){let S=Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1),M=word(S),{Q,p}=score(M),z=S.reduce((u,i)=>u+weights[i],0n),pred=add(add(add(R(Q0),mul(a1,R(z))),mul(a2,R(z*z))),mul(a3,R(z*z*z)));if(!eq(pred,R(Q)))throw Error('whole score');let W=groups.reduce((a,G,i)=>a*G.W[Number(S.includes(i))],1n);all.push({S,M,Q,z,W});parity.add(p);}
 let T=[];for(let q=0;q<=C;q++)T.push(...iroots([R(Q0-q),a1,a2,a3]));T=[...new Set(T)];if(all.some(z=>!T.includes(z.z)))throw Error('missing actual cost');
 let mod=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p)),p=2;function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}while(!prime(p)||new Set(T.map(t=>mod(t,p))).size!==T.length)p++;
 function coeff(t,d){let D=Array(p).fill(0n);D[0]=1n;for(let i=0;i<n;i++){let E=Array(p).fill(0n);for(let k=0;k<p;k++)for(let b=0;b<2;b++)if(d[i]<0||d[i]===b)E[(k+b*mod(weights[i],p))%p]+=D[k]*groups[i].W[b];D=E;}return D[t];}
 let targets=[],checks=0;
 for(let z of T){let v=coeff(mod(z,p),Array(n).fill(-1)),want=all.filter(x=>x.z===z).reduce((a,x)=>a+x.W,0n);if(v!==want)throw Error('cost');checks++;
  if(v&&eq(add(add(add(R(Q0),mul(a1,R(z))),mul(a2,R(z*z))),mul(a3,R(z*z*z))),R(C))){
   let d=Array(n).fill(-1);for(let i=0;i<n;i++){d[i]=0;if(!coeff(mod(z,p),d))d[i]=1;if(!coeff(mod(z,p),d))throw Error('extract');}let S=Array.from({length:n},(_,i)=>i).filter(i=>d[i]),M=word(S),ct=new Uint8Array(N);for(let e of M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1)||S.reduce((a,i)=>a+weights[i],0n)!==z)throw Error('target');targets.push(z.toString());
  }
 }
 if(targets.length!==(degree===2?2:1))throw Error('target number');
 text({degree,t,N,C,keep,repair:raw.swaps,PMs:all.length,parity:parity.size,fixed:fixed.length,Q0,kap:kap.join('/'),alpha:alpha.join('/'),beta:beta.join('/'),delta:delta.join('/'),weights:weights.map(String),Tsize:T.length,p,checks,targets,allD0:true});
}
run(7,2);run(8,2);run(10,2);run(5,3);run(6,3);run(8,3);
