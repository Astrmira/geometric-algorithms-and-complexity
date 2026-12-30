// Fixed all56 ordinary cube U partitions, V upper9/16, rational disk weights, alias chains m=1..6 strict real-sign slices.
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

const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],scale=(a,k)=>[a[0]*k,a[1]*k],norm=a=>a[0]*a[0]+a[1]*a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let stats={banks:0,PMs:0,initialTrials:0,branchTrials:0,detMoments:0,directMomentChecks:0,diskChecks:0,acceptedTrials:0,initialYES:0,initialNO:0,verifiedWitnesses:0,branchSteps:0,realSignPatterns:0,realTargetWords:0,rawWords:0};
let rng=20261228|0;function rnd(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0}
const Q=131072,S=100000000n,D0=S+2n,MAX=512,den=256n*D0**4n;ok(Q*7>=128*4*82*16,'grid proof bound');
function disk(n){return Array.from({length:n},()=>{let k=rnd()&(Q-1),t=2*Math.PI*k/Q,z=[BigInt(Math.round(Number(S)*Math.cos(t))),BigInt(Math.round(Number(S)*Math.sin(t)))];ok(norm(z)<=D0*D0,'exact rational disk');stats.diskChecks++;return z})}
function gaussDet(G,X,a,allow){let A=Array.from({length:G.W},()=>Array.from({length:G.W},()=>[0n,0n]));for(let e of G.E)if(allow[e.id])A[e.l][e.r]=add(A[e.l][e.r],bv(BigInt(a),e.u)?neg(X[e.id]):X[e.id]);let sum=[0n,0n];function rec(l,R,w,s){if(l===G.W){sum=add(sum,s?neg(w):w);return}for(let r=0;r<G.W;r++)if(!(R>>r&1)&&(A[l][r][0]||A[l][r][1])){let q=0;for(let j=r+1;j<G.W;j++)q^=R>>j&1;rec(l+1,R|1<<r,mul(w,A[l][r]),s^q)}}rec(0,0,[1n,0n],0);return par(BigInt(a))?neg(sum):sum}
function trial(G,PMS,allow,branch){stats[branch?'branchTrials':'initialTrials']++;let X=disk(G.E.length),M=Array.from({length:16},(_,a)=>gaussDet(G,X,a,allow));stats.detMoments+=16;let z=add(scale(M[0],16n),scale(M.reduce(add,[0n,0n]),15n)); // (1/16)+(15/16)*delta0, common denominator 256 D0^4
 let direct=[0n,0n],actual=0;for(let v of PMS)if(G.E.every(e=>allow[e.id]||!bv(v.M,e.id))){let p=[1n,0n];for(let e of G.E)if(bv(v.M,e.id))p=mul(p,X[e.id]);let c=v.s===0n?256n:16n;if(v.s===0n)actual++;direct=add(direct,scale(p,(v.sign?-1n:1n)*c))}
 ok(eq(z,direct),'actual exact determinant/projector identity');stats.directMomentChecks++;
 let yes=256n*norm(z)>81n*den*den; // |Z|>9/16
 ok(!yes||actual>0,'one sided actual certification');if(yes)stats.acceptedTrials++;return yes;
}
let cubes=[];for(let [i,G]of localCubePartitions().entries()){stats.banks++;let P=[];eachPM(G,M=>P.push({M,s:syndrome(G,M),sign:signDetTerm(G,0n,M)}));stats.PMs+=P.length;let T=P.filter(x=>!x.s).length,allow=Array(G.E.length).fill(1),hit=false,used=0;for(let j=0;j<MAX;j++){used++;if(trial(G,P,allow,false)){hit=true;break}}
 ok(hit===(T>0),'fixed cube detection agreement');stats[hit?'initialYES':'initialNO']++;
 if(hit){for(let l=0;l<G.W;l++){let cand=G.a[l].filter(e=>allow[e]),next=null;for(let k=0;k<MAX&&!next;k++)for(let e of cand){let X=allow.slice(),E=G.E[e];for(let j of G.a[E.l].concat(G.a[G.W+E.r]))if(j!==e)X[j]=0;if(trial(G,P,X,true)){next=X;break}}ok(next,'fixed slice witness');allow=next;stats.branchSteps++}let M=mask(G.E.flatMap(e=>allow[e.id]?[e.id]:[]));ok(exact(G,M),'literal actual backfill');stats.verifiedWitnesses++}
 cubes.push({id:i,targets:T,trials:used,hit});
}
let UU=[[0,3,6],[1,4,9],[2,7,10],[5,8,11]],uc2=[];UU.forEach((q,i)=>q.forEach(e=>uc2[e]=i));
function aliasStock(m){let E=[],W=4*m;for(let h=0;h<m;h++)for(let l=0;l<4;l++)for(let c=0;c<3;c++)E.push({id:E.length,l:4*h+l,r:4*h+(l+c+1)%4,c,u:4*h+uc2[3*l+c]});for(let h=0;h<m-1;h++){let a=E[12*h+9],b=E[12*(h+1)+3];[a.r,b.r]=[b.r,a.r]}return finish(W,E)}
let chains=[];
for(let m=1;m<=6;m++){let G=aliasStock(m),K=rawKernel(G.rows,G.E.length),base=(1n<<BigInt(G.E.length))-1n,h=0n,gs=[];for(let i=0;i<m;i++){h^=0x76en<<BigInt(12*i);gs.push(0xcf3n<<BigInt(12*i))}
 ok(K.V.length===m+1&&rank(gs.concat(h))===m+1&&G.rows.every(x=>!par(x&h)&&gs.every(y=>!par(x&y))),'raw chain basis');
 let targets=[],forced=[];for(let a=0;a<(1<<(m+1));a++){let x=base^((a>>m&1)?h:0n);for(let i=0;i<m;i++)if(a>>i&1)x^=gs[i];stats.rawWords++;if(exact(G,x)){targets.push(x);if(!bv(x,3))forced.push(x)}}
 ok(targets.length===1+2**m&&forced.length===2**m,'actual forced target family');stats.realTargetWords+=forced.length;
 let A=0x891n,B=0x462n;ok((A&B)===0n&&wt(A)===4&&wt(B)===4,'disjoint monomials');
 let epsA=signDetTerm(aliasStock(1),0n,A),epsB=signDetTerm(aliasStock(1),0n,B);
 for(let x of forced){let s=0;for(let i=0;i<m;i++){let T=(x>>BigInt(12*i))&0xfffn;ok(T===A||T===B,'local matching choices');s^=T===A?epsA:epsB}ok(signDetTerm(G,0n,x)===s,'blockwise product determinant sign')}
 // Two independent monomial signs per cube after sampling its disjoint material variable signs.
 let nonzero=0;for(let z=0;z<4**m;z++){let product=1;for(let i=0;i<m;i++){let a=(z>>(2*i)&1)^epsA,b=(z>>(2*i+1)&1)^epsB;product*=((a?-1:1)+(b?-1:1))}stats.realSignPatterns++;if(product)nonzero++}
 ok(nonzero===2**m,'real-sign exact exponential failure');chains.push({m,N:G.E.length,fullTargets:targets.length,forcedTargets:forced.length,patterns:4**m,nonzero,probability:'1/'+2**m})
}
return {stats,V:'9/16',gridQ:Q,diskDenominator:D0.toString(),cubes,chains};
})();text(result.stats);text(result.chains);store("mahler_target_result",result);
