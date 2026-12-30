// Fixed supplied Fano-block cocycle bundle banks on hard-pair cube chains m=1..4; no raw files.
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

let checks={bankSubsets:0,localCircuits:0,oddQueries:0,greedySteps:0,exhaustiveTriples:0,cutoffChecks:0},controls=[];
for(let m=1;m<=4;m++){
 let p=3*m,G=stock(p),S=surface(G),K=rawKernel(G.rows,G.E.length),red=elimination(S.cols),J=independent(K.V.map(red)),redJ=elimination(J),rL=[],rR=[],j=[],qRep=[];
 for(let i=0;i<p;i++){rL[i]=0x780n<<BigInt(24*i);rR[i]=0x780n<<BigInt(24*i+12);j[i]=red(rL[i]^rR[i]);qRep[i]=red(rL[i])}
 let jc=coordinates(j),Q=qRep.map(redJ),qc=coordinates(Q);
 ok(K.V.length===3*p&&J.length===p&&rank(j)===p&&j.every(x=>!redJ(x))&&rank(Q)===p,'raw and quotient dims');
 let X=[],local=[],use={3:0,5:2,6:1};
 for(let b=0;b<m;b++)for(let a=1;a<8;a++){
   let q=BigInt(a)<<BigInt(3*b),gain=0n,c=0n;
   for(let k=0;k<3;k++)if(a>>k&1)c^=(use[a]===k?rR:rL)[3*b+k];
   if(use[a]!==undefined)gain=bit(3*b+use[a]);
   let v=red(c),coord=qc(redJ(v)),gg=v;for(let k=0;k<p;k++)if(bv(coord,k))gg^=qRep[k];
   ok(coord===q&&jc(gg)===gain,'literal quotient and gain');
   ok(G.a.every(es=>!par(c&mask(es))),'ordinary cocycle');ok(cost(G,c)===11*wt(q),'physical cost exact');
   X.push({id:X.length,b,a,c,q,gain,cost:cost(G,c)});
 }
 ok(rank(X.map(x=>x.q))===p&&X.every(x=>x.q!==0n),'F7 blocks full rank no loop');
 for(let b=0;b<m;b++){
  let E=X.filter(x=>x.b===b),C=[];
  for(let M=1n;M<128n;M++){checks.bankSubsets++;let q=0n,gain=0n,w=0,ids=[];for(let i=0;i<7;i++)if(bv(M,i)){q^=E[i].q;gain^=E[i].gain;w+=E[i].cost;ids.push(E[i].id)}if(!q)C.push({M,gain,cost:w,ids})}
  let B=C.filter(x=>!C.some(y=>y.M!==x.M&&(y.M&x.M)===y.M));ok(B.length===14&&B.filter(x=>wt(x.M)===3).length===7&&B.filter(x=>wt(x.M)===4).length===7,'Fano circuits');
  ok(B.filter(x=>x.gain).every(x=>x.cost>=44),'lower bound nonzero gain');
  let opt=Infinity;for(let a=0;a<B.length;a++)for(let d=a+1;d<B.length;d++)for(let e=d+1;e<B.length;e++){checks.exhaustiveTriples++;let F=[B[a],B[d],B[e]];if(rank(F.map(t=>t.gain))===3)opt=Math.min(opt,F.reduce((s,t)=>s+t.cost,0))}
  ok(opt===132,'independent gain optimum');checks.localCircuits+=B.length;local.push(...B);
 }
 function oddOracle(f){let good=local.filter(c=>par(c.gain&f)).sort((a,b)=>a.cost-b.cost||a.ids[0]-b.ids[0]||Number(a.M-b.M));
   if(!good.length)return null;
   // Independently check exact threshold encoding of designated-odd into S(M,a,b).
   // All local circuits, all odd flags. Integer-scaled weights w plus penalty cutoff.
   let best=good[0];for(let cutoff of [best.cost,best.cost+1]){
    let any=false;for(let C of local){for(let F=1;F<(1<<C.ids.length);F++){if(!par(BigInt(F)))continue;let l=0;for(let [i,j]of C.ids.entries())l+=X[j].cost+((F>>i&1)!==par(X[j].gain&f)?cutoff:0);if(l<cutoff)any=true;checks.cutoffChecks++}}
    ok(any===(cutoff===best.cost+1),'SOC exact strict reduction');
   }
   return best;
 }
 let H=[],chosen=[],total=0;
 for(let i=0;i<p;i++){let best=null;for(let f of rawKernel(H,p).V){checks.oddQueries++;let t=oddOracle(f);if(t&&(!best||t.cost<best.cost))best=t}ok(best&&best.cost===44&&rank(H.concat(best.gain))===H.length+1,'implicit weighted greedy');H.push(best.gain);chosen.push(best);total+=best.cost;checks.greedySteps++}
 let paidIds=new Set(chosen.flatMap(c=>c.ids)),paid=0n,uniqueCost=0;for(let i of paidIds){paid|=X[i].c;uniqueCost+=X[i].cost}
 let goal=(1n<<BigInt(p))-1n,coeff=coordinates(H)(goal),rep=0n;for(let [i,C]of chosen.entries())if(bv(coeff,i))for(let j of C.ids)rep^=X[j].c;
 let rAll=0n;for(let i=0;i<p;i++)rAll^=rL[i]^rR[i];ok(rep===rAll&&(rep&paid)===rep&&wt(paid)===8*p,'actual original support paid once');
 let target=0n;for(let h=0;h<2*p;h++)target|=0x48cn<<BigInt(12*h);ok(exact(G,target),'explicit physical target');
 let y=target^rep,base=(1n<<BigInt(G.E.length))-1n;
 ok(wt(y)===G.W&&defect(G,y)===4*p&&red(y^base)===0n,'actual near target zero homology');
 let P=[G.a.slice(0,G.W),G.a.slice(G.W),G.U].map(q=>q.filter(es=>es.some(e=>bv(paid,e))).length);
 controls.push({m,N:G.E.length,rawDim:K.V.length,rawHomologyDim:J.length,quotientRank:rank(X.map(e=>e.q)),bankItems:X.length,circuits:local.length,circuitBasisCost:total,originalItemsPaid:paidIds.size,sumOriginalItemCost:uniqueCost,supportMaterials:wt(paid),pay:P,legalD:defect(G,y)});
}
return {checks,controls};})();text(result);store("fano_quotient_result",result);
