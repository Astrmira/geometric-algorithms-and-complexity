// Fixed all56 cube partitions, degree0/1/2, primes101/103/107, abstract quadratic spectra rank<=4 and tight Lagrangians rank<=8.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},bit=i=>1n<<BigInt(i),mask=a=>a.reduce((x,i)=>x^bit(i),0n),bv=(x,i)=>Number((x>>BigInt(i))&1n),par=x=>{let b=0;while(x){b^=1;x&=x-1n}return b};
function rank(vs){let P=new Map;for(let x of vs)while(x){let k=x.toString(2).length-1;if(P.has(k))x^=P.get(k);else{P.set(k,x);break}}return P.size}
function rawKernel(rows,n){let A=rows.slice(),piv=[],k=0;for(let j=0;j<n;j++){let z=k;while(z<A.length&&!(A[z]&bit(j)))z++;if(z===A.length)continue;[A[k],A[z]]=[A[z],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&(A[i]&bit(j)))A[i]^=A[k];piv.push(j);k++}
 let P=new Set(piv),V=[];for(let j=0;j<n;j++)if(!P.has(j)){let v=bit(j);for(let i=0;i<k;i++)if(A[i]&bit(j))v^=bit(piv[i]);V.push(v)}return {V,A,piv}}
function finish(W,E){let a=Array.from({length:2*W},()=>[]),U=Array.from({length:W},()=>[]);for(let e of E){a[e.l].push(e.id);a[W+e.r].push(e.id);U[e.u].push(e.id)}ok(a.concat(U).every(x=>x.length===3),'degree');ok(a.every(q=>new Set(q.map(i=>E[i].c)).size===3),'factor');ok(U.every(q=>new Set(q.map(i=>E[i].l)).size===3&&new Set(q.map(i=>E[i].r)).size===3),'proper U');ok(new Set(E.map(e=>e.l+','+e.r)).size===E.length,'simple');let seen=new Set([0]),Q=[0];for(let v of Q)for(let i of a[v]){let e=E[i],w=v===e.l?W+e.r:e.l;if(!seen.has(w)){seen.add(w);Q.push(w)}}ok(seen.size===2*W,'connected');return {W,E,a,U,rows:a.concat(U).map(mask)}}
function surface(G){const types=[[0,1],[0,2],[1,2]],nodes=[],corners=Array.from({length:2*G.W},()=>Array(3));for(let [ti,[p,q]]of types.entries()){let seen=new Set;for(let v=0;v<2*G.W;v++)if(!seen.has(v)){let vs=[v],es=new Set;seen.add(v);let j=nodes.length;for(let x of vs){corners[x][ti]=j;for(let i of G.a[x])if(G.E[i].c===p||G.E[i].c===q){es.add(i);let e=G.E[i],y=x===e.l?G.W+e.r:e.l;if(!seen.has(y)){seen.add(y);vs.push(y)}}}ok(es.size===vs.length,'pair link cycle');nodes.push({ti,vs,es:[...es],col:mask([...es])})}}
 let ends=[];for(let e of G.E){let ts=types.flatMap((q,j)=>q.includes(e.c)?[j]:[]),u=corners[e.l][ts[0]],v=corners[e.l][ts[1]];ok(u===corners[G.W+e.r][ts[0]]&&v===corners[G.W+e.r][ts[1]]&&u!==v,'side gluing');ends.push([u,v]);}
 for(let v=0;v<corners.length;v++){let C=corners[v];ok(new Set(C).size===3,'triangle corners');for(let e of G.a[v])ok(ends[e].every(x=>C.includes(x)),'triangle boundary');for(let node of nodes)ok(!par(node.col&mask(G.a[v])),'coboundary even')}
 let n=nodes.length,cols=nodes.map(x=>x.col);ok(rank(cols)===n-1,'connected coboundary rank');for(let j=0;j<n;j++)ok(cols[j]===mask(ends.flatMap((e,i)=>e.includes(j)?[i]:[])),'edge incidence coboundary');return {nodes,cols,types,corners,ends,genus:(G.W-n+2)/2}}
function turnNormal(G,t){let L=G.a.slice(0,G.W),ref=L.map(q=>q.find(e=>G.E[e].c===t)),inv=[];for(let i of ref)inv[G.E[i].r]=G.E[i].l;let c=(t+1)%3,arc=L.map(q=>q.find(e=>G.E[e].c===c)),pred=[];for(let v=0;v<G.W;v++)pred[inv[G.E[arc[v]].r]]=v;return Array.from({length:G.W},(_,v)=>bit(arc[v])^bit(arc[pred[v]]))}

const Uhard=[[0,3,6],[1,5,10],[2,8,9],[4,7,11]],uc=[];Uhard.forEach((q,c)=>q.forEach(i=>uc[i]=c));function stock(p){let E=[],W=8*p;for(let h=0;h<2*p;h++)for(let l=0;l<4;l++)for(let c=0;c<3;c++){let i=3*l+c;E.push({id:E.length,l:4*h+l,r:4*h+(l+c+1)%4,c,u:4*h+uc[i]})}for(let h=0;h<2*p-1;h++){let a,b;if(h%2===0){a=E[12*h+4];b=E[12*(h+1)+1]}else{a=E[12*h+3];b=E[12*(h+1)+3]}[a.r,b.r]=[b.r,a.r]}return finish(W,E)}
function wt(x){let n=0;while(x){n++;x&=x-1n}return n}
function cnt(es,x){return es.reduce((s,e)=>s+bv(x,e),0)}
function exact(G,x){return G.a.concat(G.U).every(es=>cnt(es,x)===1)}
function defect(G,x){return G.a.concat(G.U).filter(es=>cnt(es,x)%2===0).length}
function allcycles4(G){let masks=new Set;for(let v=0;v<G.a.length;v++){let seen=new Set([v]);function dfs(w,path,edges){if(path===4){if(w===v)masks.add(mask(edges));return}for(let i of G.a[w])if(!edges.includes(i)){let e=G.E[i],z=w===e.l?G.W+e.r:e.l;if(z===v&&path===3){dfs(z,path+1,edges.concat(i));continue}if(seen.has(z)||path>=3)continue;seen.add(z);dfs(z,path+1,edges.concat(i));seen.delete(z)}}dfs(v,0,[])}
 return [...masks]}

function elimination(vs){let A=new Map;for(let x of vs)while(x){let k=x.toString(2).length-1;if(A.has(k))x^=A.get(k);else{A.set(k,x);break}}return x=>{for(let k of [...A.keys()].sort((a,b)=>b-a))if(x&bit(k))x^=A.get(k);return x}}
function coordinates(vs){let A=new Map;for(let [i,v]of vs.entries()){let x=v,y=bit(i);while(x){let k=x.toString(2).length-1;if(A.has(k)){let a=A.get(k);x^=a.x;y^=a.y}else{A.set(k,{x,y});break}}ok(x!==0n,'ind basis')}return x=>{let y=0n;for(let k of [...A.keys()].sort((a,b)=>b-a))if(x&bit(k)){let a=A.get(k);x^=a.x;y^=a.y}ok(!x,'coordinate span');return y}}
function independent(vs){let out=[];for(let x of vs)if(rank(out.concat(x))>out.length)out.push(x);return out}
function cost(G,c){return G.U.filter(es=>es.some(e=>bv(c,e))).length+4*G.a.slice(0,G.W).filter(es=>es.some(e=>bv(c,e))).length}

function solve(rows,rhs,n){let A=rows.map((x,i)=>x|(rhs[i]?bit(n):0n)),k=0,piv=[];for(let j=0;j<n;j++){let z=k;while(z<A.length&&!(A[z]&bit(j)))z++;if(z===A.length)continue;[A[k],A[z]]=[A[z],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&(A[i]&bit(j)))A[i]^=A[k];piv.push(j);k++;}for(let i=k;i<A.length;i++)ok(!A[i],'consistent Kast equations');let x=0n;for(let i=0;i<k;i++)if(bv(A[i],n))x|=bit(piv[i]);return x}
function bits(n){return Array.from({length:n},(_,i)=>bit(i))}
function cup(G,c,d){let s=0;for(let es of G.a){let a=es.find(i=>G.E[i].c===0),b=es.find(i=>G.E[i].c===2);s^=bv(c,a)&bv(d,b)}return s}
function qvalue(G,ori,M0,c){ok(G.a.every(es=>!par(c&mask(es))),'cycle q');let rem=new Set(G.E.flatMap(e=>bv(c,e.id)?[e.id]:[])),q=0;
 while(rem.size){let e=G.E[[...rem][0]],start=e.l,v=start,prev=null,first=null,N=0,L=0;
  let route=[];do{let i=G.a[v].find(i=>rem.has(i)&&i!==prev);ok(i!==undefined,'cycle continuation');if(first===null)first=i;rem.delete(i);let edge=G.E[i],w=v===edge.l?G.W+edge.r:edge.l;route.push([v,i,w]);N^=(v>=G.W?1:0)^bv(ori,i);prev=i;v=w}while(v!==start);
  for(let k=0;k<route.length;k++){let [v,next]=route[k],prev=route[(k+route.length-1)%route.length][1],d=G.a[v].find(i=>bv(M0,i));if(d!==prev&&d!==next){
    let cyc=v<G.W?[0,2,1]:[0,1,2],ip=cyc.indexOf(G.E[prev].c),in0=cyc.indexOf(G.E[next].c),id=cyc.indexOf(G.E[d].c);
    let dis=(ip-in0+3)%3,ds=(id-in0+3)%3;if(ds<dis)L^=1;
  }}
  q^=N^L^1;
 }
 return q;
}
function signDetTerm(G,ori,M){let perm=Array(G.W),s=0;for(let e of G.E)if(bv(M,e.id)){perm[e.l]=e.r;s^=bv(ori,e.id)}for(let i=0;i<G.W;i++)for(let j=0;j<i;j++)if(perm[j]>perm[i])s^=1;return s}
function eachPM(G,visit){let L=G.a.slice(0,G.W);function rec(i,used,z){if(i===G.W){visit(z);return}for(let j of L[i]){let r=G.E[j].r;if(!bv(used,r))rec(i+1,used|bit(r),z|bit(j))}}rec(0,0n,0n)}
function syndrome(G,M){let x=0n;for(let i=0;i<G.W;i++)if(!par(M&mask(G.U[i])))x|=bit(i);return x}
function determinant(A){let B=A.map(x=>x.slice()),z=1n,sign=1n,n=B.length;for(let j=0;j<n-1;j++){let k=j;while(k<n&&B[k][j]===0n)k++;if(k===n)return 0n;if(k!==j){[B[j],B[k]]=[B[k],B[j]];sign=-sign}let p=B[j][j];for(let u=j+1;u<n;u++){for(let v=j+1;v<n;v++){let x=B[u][v]*p-B[u][j]*B[j][v];ok(x%z===0n,'Bareiss exact');B[u][v]=x/z}B[u][j]=0n;}z=p}return sign*B[n-1][n-1]}
function detSum(G,ori,t,a,drop=-1){let A=Array.from({length:G.W},()=>Array(G.W).fill(0n));for(let e of G.E)if(e.id!==drop)A[e.l][e.r]+=((bv(ori,e.id)^bv(t,e.id)^bv(a,e.u))?-1n:1n);return determinant(A)*(par(a)?-1n:1n)}
function localCubePartitions(){let es=[];for(let l=0;l<4;l++)for(let c=0;c<3;c++)es.push({id:es.length,l,r:(l+c+1)%4,c});let P=[];function rec(rem,parts){if(!rem.length){P.push(parts);return}let x=rem[0];for(let i=1;i<rem.length;i++)for(let j=i+1;j<rem.length;j++){let Q=[x,rem[i],rem[j]],E=Q.map(t=>es[t]);if(new Set(E.map(e=>e.l)).size!==3||new Set(E.map(e=>e.r)).size!==3)continue;rec(rem.filter(k=>!Q.includes(k)),parts.concat([Q]));}}
 rec(es.map(e=>e.id),[]);ok(P.length===56,'complete cube partitions');return P.map(parts=>{let E=es.map(e=>({...e,u:parts.findIndex(q=>q.includes(e.id))}));return finish(4,E)})
}

const mod=(x,p)=>((x%p)+p)%p;function pow(x,k,p){let q=1;while(k){if(k&1)q=q*x%p;x=x*x%p;k>>=1}return q}
function inv(x,p){ok(mod(x,p)!==0,'field inverse');return pow(mod(x,p),p-2,p)}
function detmod(A,p){let B=A.map(q=>q.map(x=>mod(x,p))),z=1;for(let i=0;i<B.length;i++){let j=i;while(j<B.length&&!B[j][i])j++;if(j===B.length)return 0;if(i!==j){[B[i],B[j]]=[B[j],B[i]];z=mod(-z,p)}let t=B[i][i];z=z*t%p;let v=inv(t,p);for(let k=i+1;k<B.length;k++){let a=B[k][i]*v%p;for(let l=i;l<B.length;l++)B[k][l]=mod(B[k][l]-a*B[i][l],p)}}return z}
function moment(G,ori,X,a,p){let A=Array.from({length:G.W},()=>Array(G.W).fill(0));for(let e of G.E)A[e.l][e.r]=mod(A[e.l][e.r]+(((bv(ori,e.id)^bv(BigInt(a),e.u))?-1:1)*X[e.id]),p);return mod(detmod(A,p)*(par(BigInt(a))?-1:1),p)}
function reduceBank(V,p){let D=V.length?V[0].length:0,R=[],piv=[];for(let v0 of V){let v=v0.map(x=>mod(x,p));for(let i=0;i<R.length;i++){let a=v[piv[i]];for(let j=0;j<D;j++)v[j]=mod(v[j]-a*R[i][j],p)}let k=v.findIndex(x=>x!==0);if(k<0)continue;let z=inv(v[k],p);v=v.map(x=>x*z%p);for(let u of R){let a=u[k];for(let j=0;j<D;j++)u[j]=mod(u[j]-a*v[j],p)}let j=0;while(j<piv.length&&piv[j]<k)j++;piv.splice(j,0,k);R.splice(j,0,v)}return {R,piv}}
function solveP(R,D,p){let A=R.map(v=>v.concat(0));A.push([1].concat(Array(D-1).fill(0),[1]));let {R:B,piv}=reduceBank(A,p);if(piv.includes(D))return null;let v=Array(D).fill(0);for(let [i,k]of piv.entries())v[k]=B[i][D];return v}
function submasks(a){let s=[];for(let b=a;;b=(b-1)&a){s.push(b);if(!b)break}return s}
function feat(s,I){return I.map(a=>(s&a)===a?1:0)}
function EvalP(P,I,s,p){return mod(P.reduce((z,v,i)=>z+v*((s&I[i])===I[i]?1:0),0),p)}
function monSigned(a,mom,p){let z=0;for(let b of submasks(a))z+=(par(BigInt(b))?-1:1)*mom[b];return mod(z*inv(pow(2,wt(BigInt(a)),p),p),p)}
let rng=20261228|0;function rnd(p){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%p}
function setup(G){
 let S=surface(G),n=G.E.length,B=independent(S.cols),red=elimination(B),C=rawKernel(G.a.map(mask),n).V,K=rawKernel(G.rows,n).V,J=[],jr=[];
 for(let v of K){let x=red(v);if(rank(jr.concat(x))>jr.length){J.push(v);jr.push(x)}}
 let jd=J.length,H=J.slice(),hr=jr.slice();for(let v of C){let x=red(v);if(rank(hr.concat(x))>hr.length){H.push(v);hr.push(x)}}
 let M0=mask(G.E.filter(e=>e.c===1).map(e=>e.id)),ori=solve(S.cols,S.nodes.map(v=>1^((v.es.length/2)%2)),n),q=v=>qvalue(G,ori,M0,v),JM=J.map(x=>mask(J.flatMap((y,i)=>cup(G,x,y)?[i]:[]))),r=rank(JM),R=rawKernel(JM,jd).V,BJ=R.slice(),rd=R.length;
 for(let i=0;i<jd;i++)if(rank(BJ.concat(bit(i)))>BJ.length)BJ.push(bit(i));
 let newH=BJ.map(z=>J.reduce((a,v,i)=>a^(bv(z,i)?v:0n),0n)).concat(H.slice(jd)),all=independent(B.concat(newH,C,bits(n))),co=coordinates(all);
 function edge(Hmask){let out=0n;for(let i=0;i<n;i++)if(par((co(bit(i))>>BigInt(B.length))&Hmask))out|=bit(i);return out}
 let rad=0n;for(let i=0;i<rd;i++)if(q(newH[i]))rad|=bit(i);
 let tw=[],coeff=[],D=2**r;for(let a=0;a<D;a++){let s=0;for(let b=0;b<D;b++){let z=0n;for(let i=0;i<r;i++)if(b>>i&1)z^=newH[rd+i];s+=q(z)^par(BigInt(a&b))?-1:1}coeff.push(s);tw.push(ori^edge(rad^(BigInt(a)<<BigInt(rd))))}
 return {M0,r,tw,coeff,normal:tw.map(t=>signDetTerm(G,t,M0)?-1:1)};
}
function CRT(res,ps){let x=0n,M=1n;for(let [i,p]of ps.entries()){let z=mod((res[i]-Number(x%BigInt(p)))*inv(Number(M%BigInt(p)),p),p);x+=M*BigInt(z);M*=BigInt(p)}return {x,M}}
let stats={abstractMasks:0,abstractTight:0,tightLagrangians:0,banks:0,spanQueries:0,spanDeficits:0,featureChecks:0,successfulIsolators:0,detMoments:0,CRTCounts:0,CRTInsufficient:0,signedTwists:0,selfReduceBranches:0,verifiedWitnesses:0},abstract=[],census={},primes=[101,103,107];
function fw(a){let b=a.slice();for(let k=1;k<b.length;k*=2)for(let i=0;i<b.length;i+=2*k)for(let j=0;j<k;j++){let x=b[i+j],y=b[i+j+k];b[i+j]=x+y;b[i+j+k]=x-y}return b}
for(let r of [0,2,4]){let m=r/2,D=2**r,sg=Array.from({length:D},(_,z)=>par(BigInt((z&((1<<m)-1))&(z>>m)))?-1:1),min=Infinity,tight=0,modes=r===2?3:2;for(let a=1;a<modes**D;a++){let z=a,n=[],C=0;for(let i=0;i<D;i++){n[i]=z%modes;C+=n[i];z=Math.floor(z/modes)}let T=fw(n.map((v,i)=>v*sg[i])),k=T.filter(Boolean).length;ok(k>=2**m,'twist support lower');if(k===2**m){tight++;stats.abstractTight++}min=Math.min(min,k);stats.abstractMasks++}abstract.push({r,modes,min,tight});}
for(let r of [0,2,4,6,8]){let m=r/2,D=2**r,n=Array.from({length:D},(_,z)=>z<2**m?1:0),T=fw(n);ok(T.filter(Boolean).length===2**m,'Lagrangian tight');stats.tightLagrangians++}
let cases=[];
for(let [idx,G]of localCubePartitions().entries()){
 stats.banks++;let K=setup(G),PMS=[];eachPM(G,M=>PMS.push({M,s:Number(syndrome(G,M))}));let targets=PMS.filter(v=>!v.s).length,bank={id:idx,targets,r:K.r,isolators:[],counts:[]},use=[];
 for(let h of [0,1,2])for(let p of primes){
  let I=Array.from({length:16},(_,i)=>i).filter(a=>wt(BigInt(a))<=h),D=I.length,exact=reduceBank(PMS.filter(v=>v.s).map(v=>feat(v.s,I)),p),S=[];
  for(let iter=0;iter<D+2;iter++){
   let X=Array.from({length:G.E.length},()=>rnd(p)),mom=Array.from({length:16},(_,a)=>moment(G,0n,X,a,p));stats.detMoments+=16;
   for(let j=0;j<G.W;j++){let v=I.map(a=>monSigned(a|(1<<j),mom,p));let rr=reduceBank(S.concat([v]),p);S=rr.R;stats.spanQueries++}
  }
  if(S.length!==exact.R.length){stats.spanDeficits++;continue}
  ok(JSON.stringify(reduceBank(S.concat(exact.R),p).R)===JSON.stringify(exact.R),'full measured span');
  let P=solveP(S,D,p),truth=solveP(exact.R,D,p);ok((P===null)===(truth===null),'measured feasibility');
  if(!P)continue;stats.successfulIsolators++;ok(EvalP(P,I,0,p)===1,'target 1');for(let v of PMS){ok(EvalP(P,I,v.s,p)===(v.s?0:1),'exact attained residue feature');stats.featureChecks++}
  bank.isolators.push([h,p]);
  if(h!==2)continue;
  function signed(aa,drop){let mom=Array.from({length:16},(_,a)=>mod(K.normal[aa]*moment(G,K.tw[aa],drop,a,p),p));stats.detMoments+=16;return mod(P.reduce((z,v,i)=>z+v*monSigned(I[i],mom,p),0),p)}
  let X=Array(G.E.length).fill(1),vals=K.tw.map((_,a)=>signed(a,X)),exactT=K.tw.map((t,a)=>PMS.filter(v=>!v.s).reduce((z,v)=>z+(signDetTerm(G,t,v.M)?-1:1)*K.normal[a],0));
  for(let [i,v]of vals.entries()){ok(v===mod(exactT[i],p),'signed isolated T');stats.signedTwists++}
  let Corr=mod(vals.reduce((z,v,i)=>z+v*K.coeff[i],0)*inv(K.tw.length,p),p);ok(Corr===targets%p,'corrected residue count');bank.counts.push([p,Corr]);use.push({p,signed,vals,exactT});
 }
 for(let h=0;h<=2;h++){let n=bank.isolators.filter(a=>a[0]===h).length,c='h'+h+'p'+n;census[c]=(census[c]||0)+1}
 if(use.length&&use.reduce((z,v)=>z*BigInt(v.p),1n)>81n){
  let crt=CRT(bank.counts.map(v=>v[1]),bank.counts.map(v=>v[0]));ok(crt.x===BigInt(targets),'CRT exact count');stats.CRTCounts++;
  let ex=use[0].exactT,k=ex.filter(Boolean).length;if(targets)ok(k>=2**(K.r/2),'actual half exponent');
  if(targets){let t=ex.findIndex(Boolean),drop=Array(G.E.length).fill(1),T=ex[t];
   for(let l=0;l<G.W;l++){let candidates=G.a[l].filter(e=>drop[e]);let sum=0,chosen=null;for(let e of candidates){let X=drop.slice(),E=G.E[e];for(let j of G.a[E.l].concat(G.a[G.W+E.r]))if(j!==e)X[j]=0;let truth=PMS.filter(v=>!v.s&&G.E.every(z=>X[z.id]||!bv(v.M,z.id))).reduce((z,v)=>z+(signDetTerm(G,K.tw[t],v.M)?-1:1)*K.normal[t],0);sum+=truth;let vals=use.map(u=>u.signed(t,X));ok(vals.every((x,i)=>x===mod(truth,use[i].p)),'signed branch residues');stats.selfReduceBranches++;if(!chosen&&vals.some(Boolean)){ok(truth!==0,'nonzero child');chosen=[X,truth]}}
    ok(sum===T&&chosen,'cancellation-safe split');[drop,T]=chosen;
   }
   let M=mask(G.E.flatMap(e=>drop[e.id]?[e.id]:[]));ok(exact(G,M),'verified physical witness');stats.verifiedWitnesses++;
  }
 }else stats.CRTInsufficient++;
 cases.push(bank);
}
return {stats,abstract,census,cases};
})();text(result.stats);text(result.abstract);text(result.census);store("kast_half_crt_result",result);
