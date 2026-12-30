// Fixed all56 cube U partitions, tau=0 and2 high filters, L2 frequency tests, actual alias PM transfer counts m=1..64.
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

let stats={banks:0,thresholdTests:0,initialYES:0,initialNO:0,samples:0,detMoments:0,directChecks:0,diskChecks:0,branchCalls:0,verifiedWitnesses:0,nearWords:0,positiveHighSamples:0,negativeHighSamples:0,aliasDP:0};
let rng=20261229|0;function rnd(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0}
const Q=131072,S=100000000n,D0=S+2n,ROUNDS=64,L=8,den=4096n*D0**4n;
function disk(n){return Array.from({length:n},()=>{let k=rnd()&(Q-1),t=2*Math.PI*k/Q,z=[BigInt(Math.round(Number(S)*Math.cos(t))),BigInt(Math.round(Number(S)*Math.sin(t)))];ok(norm(z)<=D0*D0,'exact disk');stats.diskChecks++;return z})}
function gaussDet(G,X,a,allow){let A=Array.from({length:G.W},()=>Array.from({length:G.W},()=>[0n,0n]));for(let e of G.E)if(allow[e.id])A[e.l][e.r]=add(A[e.l][e.r],bv(BigInt(a),e.u)?neg(X[e.id]):X[e.id]);let sum=[0n,0n];function rec(l,R,w,s){if(l===G.W){sum=add(sum,s?neg(w):w);return}for(let r=0;r<G.W;r++)if(!(R>>r&1)&&(A[l][r][0]||A[l][r][1])){let q=0;for(let j=r+1;j<G.W;j++)q^=R>>j&1;rec(l+1,R|1<<r,mul(w,A[l][r]),s^q)}}rec(0,0,[1n,0n],0);return par(BigInt(a))?neg(sum):sum}

function wco(tau){return Array.from({length:16},(_,a)=>BigInt(Array.from({length:16},(_,s)=>(par(BigInt(a&s))?-1:1)*(wt(BigInt(s))<=tau?256:1)).reduce((s,x)=>s+x,0)))}
function freq(G,PMS,allow,tau,co,branch){let hits=0,high=PMS.filter(v=>wt(v.s)<=tau&&G.E.every(e=>allow[e.id]||!bv(v.M,e.id))).length;
 for(let k=0;k<ROUNDS;k++){stats.samples++;let X=disk(G.E.length),M=Array.from({length:16},(_,a)=>gaussDet(G,X,a,allow));stats.detMoments+=16;let z=M.reduce((s,v,i)=>add(s,scale(v,co[i])),[0n,0n]),direct=[0n,0n];for(let v of PMS)if(G.E.every(e=>allow[e.id]||!bv(v.M,e.id))){let p=[1n,0n];for(let e of G.E)if(bv(v.M,e.id))p=mul(p,X[e.id]);let w=wt(v.s)<=tau?4096n:16n;direct=add(direct,scale(p,(v.sign?-1n:1n)*w))}
 ok(eq(z,direct),'independent moment');stats.directChecks++;
 let yes=64n*norm(z)>9n*den*den; // threshold 3/8; strict is equivalent in our sampled controls
 if(yes)hits++;
 }
 stats[high?'positiveHighSamples':'negativeHighSamples']+=hits;
 let positive=hits*2*L>=ROUNDS;ok(positive===(high>0),'fixed frequency decision');if(branch)stats.branchCalls++;return {positive,hits,high};
}
let cube=[];
for(let [i,G]of localCubePartitions().entries()){stats.banks++;let P=[];eachPM(G,M=>P.push({M,s:syndrome(G,M),sign:signDetTerm(G,0n,M)}));for(let tau of [0,2]){stats.thresholdTests++;let co=wco(tau),allow=Array(G.E.length).fill(1),u=freq(G,P,allow,tau,co,false);stats[u.positive?'initialYES':'initialNO']++;
  if(u.positive){for(let l=0;l<G.W;l++){let next=null;for(let e of G.a[l].filter(e=>allow[e])){let X=allow.slice(),E=G.E[e];for(let j of G.a[E.l].concat(G.a[G.W+E.r]))if(j!==e)X[j]=0;let v=freq(G,P,X,tau,co,true);if(v.positive){next=X;break}}ok(next,'frequency child');allow=next}
    let M=mask(G.E.flatMap(e=>allow[e.id]?[e.id]:[])),s=syndrome(G,M);ok(wt(s)<=tau&&G.a.every(es=>cnt(es,M)===1),'actual high match');let pack=0n,zeros=0;for(let es of G.U){let j=es.find(e=>bv(M,e));if(j===undefined)zeros++;else pack|=bit(j)}ok(wt(pack)===G.W-zeros&&G.a.concat(G.U).every(es=>cnt(es,pack)<=1)&&defect(G,pack)===3*zeros&&defect(G,pack)<=3*tau,'physical legal packing');stats.verifiedWitnesses++;if(defect(G,pack))stats.nearWords++;
  }
  cube.push({id:i,tau,high:u.high,hits:u.hits});
 }}
let UU=[[0,3,6],[1,4,9],[2,7,10],[5,8,11]],uc2=[];UU.forEach((q,i)=>q.forEach(e=>uc2[e]=i));let E=[];for(let l=0;l<4;l++)for(let c=0;c<3;c++)E.push({id:E.length,l,r:(l+c+1)%4,c,u:uc2[3*l+c]});let G=finish(4,E),T=[[0n,0n],[0n,0n]];eachPM(G,M=>T[bv(M,3)][bv(M,9)]++);ok(T[0][0]===5n&&T.flat().reduce((a,b)=>a+b,0n)===9n,'local transfer');
let v=[1n,0n],strict=[],first=null;for(let m=1;m<=64;m++){
 v=[v[0]*T[0][0]+v[1]*T[1][0],v[0]*T[0][1]+v[1]*T[1][1]];
 let n=v[0]+v[1],targets=2n**BigInt(m),bad=n-targets,den1=4n**BigInt(m),den2=16n**BigInt(m),U=3n**BigInt(4*m)*2n**BigInt(8*m),Lbits=U.toString(2).length+1;
 ok(n>=5n**BigInt(m)&&n<=9n**BigInt(m)&&bad>=0n,'actual transfer bounds');stats.aliasDP++;
 let good=128n*BigInt(Lbits)*bad<=den2,bad1=bad>den1;
 if(good&&bad1&&first===null)first=m;
 if([1,2,6,12,16,20,32,64].includes(m)||m===first)strict.push({m,N:12*m,PMs:n.toString(),target:targets.toString(),V1:[bad.toString(),den1.toString()],V2:[bad.toString(),den2.toString()],L:Lbits,L1Fails:bad1,L2Admitted:good});
}
ok(first!==null,'strict L1 fail/L2 pass');return {stats,cube,transfer:T.map(r=>r.map(x=>x.toString())),firstAdmitted:first,strict};})();text(result.stats);text(result.transfer);text(result.firstAdmitted);text(result.strict);store("mahler_L2_result",result);
