// Predeclared all 56 ordinary cube U partitions and hard-pair chains p=1..3. No input files.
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
let stats={banks:0,PMs:0,targetPMs:0,qPairChecks:0,cupChecks:0,radicalChecks:0,walshCoeffChecks:0,correctedPMs:0,detMomentChecks:0,smallIsolationChecks:0,squaredMomentChecks:0,perturbedCountChecks:0,nontrivTwists:0},census={},controls=[],cubeAll=[];
function run(G,name,full){
 let S=surface(G),n=G.E.length,B=independent(S.cols),Bred=elimination(B),C=rawKernel(G.a.map(mask),n).V,K=rawKernel(G.rows,n).V;
 let J=[],jred=[];for(let v of K){let x=Bred(v);if(rank(jred.concat(x))>jred.length){J.push(v);jred.push(x)}}
 let Jc=coordinates(jred),jdim=J.length,H=J.slice(),hred=jred.slice();
 for(let v of C){let x=Bred(v);if(rank(hred.concat(x))>hred.length){H.push(v);hred.push(x)}}
 ok(H.length===2*S.genus,'dim H');let coordH=coordinates(hred);
 let M0=mask(G.E.filter(e=>e.c===1).map(e=>e.id)),one=(1n<<BigInt(n))-1n;ok(!Bred(one^M0),'allone reference coboundary');
 let ori=solve(S.cols,S.nodes.map(v=>1^((v.es.length/2)%2)),n);for(let [i,v]of S.nodes.entries())ok((par(ori&v.col)^((v.es.length/2)%2))===1,'Kast face');
 let q=v=>qvalue(G,ori,M0,v);
 let Hmat=H.map(x=>mask(H.flatMap((y,i)=>cup(G,x,y)?[i]:[])));
 ok(rank(Hmat)===H.length,'nondegenerate intersection');
 for(let x of B)for(let y of C){ok(cup(G,x,y)===0&&cup(G,y,x)===0,'coboundary radical');stats.cupChecks++}
 for(let x of H){ok(!cup(G,x,x),'alternating');for(let y of H){ok(cup(G,x,y)===cup(G,y,x),'symmetric');ok(q(x^y)===(q(x)^q(y)^cup(G,x,y)),'quadratic polarization exact');stats.qPairChecks++}}
 let Jmat=J.map(x=>mask(J.flatMap((y,i)=>cup(G,x,y)?[i]:[]))),r=rank(Jmat),R=rawKernel(Jmat,jdim).V;ok(r%2===0&&R.length+r===jdim,'restricted rank');
 let jrep=v=>J.reduce((a,x,i)=>a^(bv(v,i)?x:0n),0n);
 let Cbasis=R.slice();for(let i=0;i<jdim;i++)if(rank(Cbasis.concat(bit(i)))>Cbasis.length)Cbasis.push(bit(i));
 let newH=Cbasis.map(jrep).concat(H.slice(jdim)),newC=coordinates(newH.map(Bred)),rd=R.length;
 let radmask=0n;for(let i=0;i<rd;i++){let v=newH[i];for(let y of J)ok(!cup(G,v,y),'radical');if(q(v))radmask|=bit(i);stats.radicalChecks++}
 if(radmask)stats.nontrivTwists++;
 let all=independent(B.concat(newH,C,bits(n)));ok(all.length===n,'extend edge basis');
 // B first, then newH; polynomial linear extension of each H coordinate, zero on complements.
 let allcoord=coordinates(all),offset=B.length;
 function edgeCoeffs(Hmask){let out=0n;for(let i=0;i<n;i++){let z=allcoord(bit(i));if(par((z>>BigInt(offset))&Hmask))out|=bit(i)}return out}
 let t0=edgeCoeffs(radmask),D=2**r,coeff=[];
 for(let a=0;a<D;a++){let c=0;for(let z=0;z<D;z++){let u=0n;for(let k=0;k<r;k++)if(z>>k&1)u^=newH[rd+k];c+=q(u)^par(BigInt(a&z))?-1:1}ok(Math.abs(c)===2**(r/2),'Walsh magnitude');coeff.push(c);stats.walshCoeffChecks++}
 let T=coeff.map((_,a)=>t0^edgeCoeffs(BigInt(a)<<BigInt(rd))),s0=T.map(t=>signDetTerm(G,ori^t,M0));
 let total=0,targets=0,negTargets=0,correctedNeg=0,signMom=Array.from({length:D},()=>Array(1+G.W).fill(0)),correctedNum=Array(1+G.W).fill(0),risk=0,approx=0;
 let drop=0,exactRestricted=0,exactCoeff=Array(1<<Math.min(G.W,8)).fill(0),exactCoeffSub=Array(exactCoeff.length).fill(0);let canExactMom=full&&G.W<=8;
 eachPM(G,M=>{
  total++;stats.PMs++;let c=M^M0,co=newC(c===0n?0n:Bred(c)),h=co,sy=syndrome(G,M),old=signDetTerm(G,ori,M)^signDetTerm(G,ori,M0);
  ok(old===q(c),'CR sign identity on actual PM');let inJ=(co>>BigInt(jdim))===0n;
  if(sy===0n){ok(inJ,'target h in J');targets++;stats.targetPMs++;if(old)negTargets++;if(!bv(M,drop))exactRestricted++}
  let sum=0;for(let a=0;a<D;a++){let sign=signDetTerm(G,ori^T[a],M)^s0[a];ok(sign===(old^par((M^M0)&T[a])),'edge twist ratio');let val=sign?-1:1;sum+=coeff[a]*val;signMom[a][0]+=val;for(let j=0;j<G.W;j++)signMom[a][j+1]+=val*(bv(sy,j)?-1:1)}
  ok(Math.abs(sum)===D&&(sy!==0n||sum===D),'coherent corrected sign');if(sum<0)correctedNeg++;stats.correctedPMs++;let w=wt(sy);risk+=(sy===0n?0:(1-w)**2);approx+=(sum/D)*(1-w)**2;
  correctedNum[0]+=sum;for(let j=0;j<G.W;j++)correctedNum[j+1]+=sum*(bv(sy,j)?-1:1);
  if(canExactMom){for(let a=0;a<exactCoeff.length;a++){let val=(sum/D)*(par(BigInt(a)&sy)?-1:1);exactCoeff[a]+=val;if(!bv(M,drop))exactCoeffSub[a]+=val}}
 });
 for(let a=0;a<D;a++)for(let j=0;j<=G.W;j++){let got=detSum(G,ori,T[a],j?bit(j-1):0n)*(s0[a]?-1n:1n);ok(got===BigInt(signMom[a][j]),'actual signed determinant moment');stats.detMomentChecks++}
 ok(Math.abs(approx-targets)<=risk,'signed squared moment residual bound');stats.smallIsolationChecks++;
 // P(s)=1-wt(s): doubled Boolean/Fourier expansion
 // 2*P^2 = 2-W+binom(W,2) + (2-W) sum chi_i + sum_{i<j} chi_i chi_j.
 let num=0n;for(let a=0;a<D;a++){let S=BigInt(2-G.W+G.W*(G.W-1)/2)*detSum(G,ori,T[a],0n);for(let i=0;i<G.W;i++)S+=BigInt(2-G.W)*detSum(G,ori,T[a],bit(i));for(let i=0;i<G.W;i++)for(let j=i+1;j<G.W;j++){S+=detSum(G,ori,T[a],bit(i)^bit(j));stats.detMomentChecks++}num+=BigInt(coeff[a])*S*(s0[a]?-1n:1n)}
 ok(num===BigInt(2*D*approx),'actual degree-two signed squared Fourier moment');stats.squaredMomentChecks++;
 if(canExactMom){for(let restrict of [-1,drop]){let sum=0n;for(let a=0;a<D;a++)for(let b=0;b<exactCoeff.length;b++){let v=detSum(G,ori,T[a],BigInt(b),restrict)*(s0[a]?-1n:1n);sum+=BigInt(coeff[a])*v;stats.detMomentChecks++}ok(sum===BigInt(D*exactCoeff.length*(restrict<0?targets:exactRestricted)),'exact target isolate determinant and deletion');let C0=restrict<0?targets:exactRestricted;let Z=0n;for(let a=0;a<D;a++)Z+=BigInt(coeff[a])*detSum(G,ori,T[a],0n,restrict)*(s0[a]?-1n:1n);let pert=63n*BigInt(D*C0)+Z;ok(2n*(pert-64n*BigInt(D*C0))<64n*BigInt(D)&&2n*(64n*BigInt(D*C0)-pert)<64n*BigInt(D),'perturbed squared isolate nearest integer');stats.perturbedCountChecks++}}
 stats.banks++;let key='J'+jdim+'r'+r+'t'+targets;census[key]=(census[key]||0)+1;
 if(full)cubeAll.push({name,J:jdim,r,targets,negativeOriginalTargets:negTargets,twistBits:wt(t0),coeff});if(!full||name==="cube0")controls.push({name,N:n,W:G.W,genus:S.genus,J:jdim,r,radical:rd,twistBits:wt(t0),PMs:total,targets,negativeOriginalTargets:negTargets,correctedNegativePMs:correctedNeg,coeff,approxResidualBound:risk,approxSigned:approx});
 return {r,jdim,targets}
}
for(let [i,G]of localCubePartitions().entries())run(G,'cube'+i,true);
for(let p=1;p<=3;p++)run(stock(p),'hardPair'+p,false);
return {stats,census,controls,cubeAll};
})();text(result);store("target_kast_result",result);
