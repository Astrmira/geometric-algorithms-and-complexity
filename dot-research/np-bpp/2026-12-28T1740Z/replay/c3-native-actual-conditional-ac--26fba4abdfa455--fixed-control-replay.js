// Physical weight-two graph gain near theorem: all64 simple 4-vertex gain graphs, fixed parallel graph, 56 cube U partitions, hard chains p1..3.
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

function gain(G,c){return G.U.reduce((z,es,i)=>z^(par(c&mask(es))?bit(i):0n),0n)}
function cycleData(G,c){
 let es=G.E.filter(e=>bv(c,e.id)),verts=new Set;for(let e of es){verts.add(e.l);verts.add(G.W+e.r)}ok(verts.size===es.length&&[...verts].every(v=>G.a[v].filter(i=>bv(c,i)).length===2),'simple cycle degree');
 let e=es[0],u=e.l,start=u,prev=-1,A=0n,B=0n,k=0;
 do{let i=G.a[u].find(i=>bv(c,i)&&i!==prev);ok(i!==undefined,'cycle successor');let z=G.E[i],v=u===z.l?G.W+z.r:z.l;if(k++%2)B|=bit(i);else A|=bit(i);prev=i;u=v}while(u!==start);
 ok((A^B)===c&&k%2===0,'alternation');return {c,A,B,verts,d:gain(G,c)}
}
function greedy(G){let bank=allcycles4(G).map(c=>cycleData(G,c)).sort((a,b)=>a.c<b.c?-1:1),T=[],used=new Set,H=[];for(let a of bank)if(![...a.verts].some(v=>used.has(v))&&rank(H.concat(a.d))>H.length){T.push(a);H.push(a.d);for(let v of a.verts)used.add(v)}
 for(let a of bank)ok([...a.verts].some(v=>used.has(v))||rank(H.concat(a.d))===H.length,'greedy maximal');return T}
function signMoment(G,a,F,X){
 for(let es of G.a)if(es.filter(e=>bv(F,e)).length>1)return 0n;
 let A=Array.from({length:G.W},()=>Array(G.W).fill(0n));
 for(let e of G.E){let other=G.a[e.l].concat(G.a[G.W+e.r]).some(i=>i!==e.id&&bv(F,i));if(!other)A[e.l][e.r]+=BigInt(X[e.id])*(bv(a,e.u)?-1n:1n)}
 return determinant(A)*(par(a)?-1n:1n);
}

function cocircuits(gains,r){let R=[];for(let f=1n;f<(1n<<BigInt(r));f++){let M=mask(gains.flatMap((v,i)=>par(f&v)?[i]:[]));ok(M!==0n,'injective dual');R.push({f,M})}let B=R.filter(c=>!R.some(q=>q.M!==c.M&&(q.M&c.M)===q.M));for(let c of R){let rem=c.M,f=0n;while(rem){let v=B.find(x=>(x.M&rem)===x.M);ok(v!==undefined,'cocircuit decomposition');rem^=v.M;f^=v.f}ok(f===c.f,'dual exact decomposition')}return B}

function components(n,E,active){let adj=Array.from({length:n},()=>[]);for(let [i,e]of E.entries())if(bv(active,i)){adj[e[0]].push([e[1],i]);adj[e[1]].push([e[0],i])}let cc=[],ci=Array(n),visited=new Set;
 for(let u=0;u<n;u++)if(!visited.has(u)){let vs=[u];visited.add(u);let es=[];for(let v of vs){ci[v]=cc.length;for(let [w,j]of adj[v])if(!visited.has(w)){visited.add(w);vs.push(w);es.push([v,w,j])}}cc.push({vs,es})}
 return {cc,ci}}
function gdata(n,E,T){let all=(1n<<BigInt(E.length))-1n,F=components(n,E,all),bonds=[],feats=F.cc.map(c=>({a:mask(c.vs),C:0n,weight:1}));
 for(let c of F.cc){let ids=E.flatMap((e,i)=>F.ci[e[0]]===F.ci[c.vs[0]]?[i]:[]),G=ids.map(i=>E[i]),r=c.vs[0];for(let b=1;b<(1<<(c.vs.length-1));b++){let S=new Set(c.vs.slice(1).filter((_,i)=>b>>i&1)),M=mask(ids.filter(i=>S.has(E[i][0])!==S.has(E[i][1])));if(!M)continue;
   let good=true;for(let side of [true,false]){let vs=c.vs.filter(v=>S.has(v)===side),seen=new Set([vs[0]]),Q=[vs[0]];for(let v of Q)for(let [u,w]of G){if(u!==v&&w!==v)continue;let a=u===v?w:u;if(vs.includes(a)&&!seen.has(a)){seen.add(a);Q.push(a)}}if(seen.size!==vs.length)good=false}
   if(good){let a=mask([...S]);bonds.push({a,C:M,weight:2});feats.push({a,C:M,weight:2})}
 }}return {n,E,T,F,bonds,feats,all};
}
function near(Q,a,s){let A=components(Q.n,Q.E,a),w=0,sy=0n,F=Q.feats.reduce((z,t)=>z+(t.C&a?0:par(t.a&s)*t.weight),0);
 for(let c of A.cc){let b=par(mask(c.vs)&s);if(b){w++;sy|=bit(c.vs[0])}}
 let t=0n,x=s;for(let c of A.cc){for(let [u,v,j]of c.es.slice().reverse())if(bv(x,v)){t^=bit(j);x^=bit(u)^bit(v)}}
 ok(x===sy&&w<=F,'active root parity near');return {a,s,w,sy,F,t}
}
function active(T,M){let a=0n;for(let [i,t]of T.entries()){let x=(M&t.A)===t.A,y=(M&t.B)===t.B;ok(!(x&&y),'exclusive');if(x||y)a|=bit(i)}return a}
function featTerms(T,f){let L=[{F:0n,sg:1}];for(let [i,t]of T.entries())if(bv(f.C,i)){let R=[];for(let z of L)for(let [j,M]of [0n,t.A,t.B].entries())R.push({F:z.F|M,sg:z.sg*(j?-1:1)});L=R}return L.flatMap(z=>[{F:z.F,a:0n,sg:z.sg},{F:z.F,a:f.a,sg:-z.sg}])}
let stats={abstractBanks:0,abstractProfiles:0,abstractBonds:0,strictTight:0,actualBanks:0,PMs:0,actualModes:0,weightedNear:0,momentChecks:0,detTerms:0},abs=[];
let edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([i,j]);let graphs=Array.from({length:64},(_,i)=>edges.filter((_,j)=>i>>j&1));graphs.push([[0,1],[0,1],[1,2],[2,3],[3,0]]);
for(let E of graphs){let Q=gdata(4,E,[]);stats.abstractBanks++;stats.abstractBonds+=Q.bonds.length;for(let a=0n;a<(1n<<BigInt(E.length));a++)for(let s=0n;s<16n;s++){let R=near(Q,a,s),best=Infinity;for(let f=a;;f=(f-1n)&a){let x=s;for(let [i,e]of E.entries())if(bv(f,i))x^=bit(e[0])^bit(e[1]);best=Math.min(best,wt(x));if(!f)break}ok(best===R.w,'true active min defect');if(R.F&&R.F===R.w)stats.strictTight++;stats.abstractProfiles++}}
function getE(T,n){return T.map(t=>{let e=Array.from({length:n},(_,i)=>i).filter(i=>bv(t.d,i));ok(e.length===2,'physical weight2');return e})}
function run(G,T,mom){let Q=gdata(G.W,getE(T,G.W),T),PMs=[],mx=0,ms=0,md=0,zeros=0;eachPM(G,M=>{let R=near(Q,active(T,M),syndrome(G,M)),x=M;for(let [i,t]of T.entries())if(bv(R.t,i))x^=t.c;ok(G.a.every(es=>cnt(es,x)===1)&&syndrome(G,x)===R.sy,'actual toggled min syndrome');let pack=0n,n0=0;for(let es of G.U){let i=es.find(i=>bv(x,i));if(i===undefined)n0++;else pack|=bit(i)}ok(wt(pack)<=G.W&&G.rows.every(es=>true)&&G.a.concat(G.U).every(es=>cnt(es,pack)<=1)&&defect(G,pack)===3*n0&&defect(G,pack)<=3*R.w&&defect(G,pack)<=3*R.F,'actual weighted near');
  let best=Infinity,activeCycles=T.flatMap((t,i)=>bv(R.a,i)?[t]:[]);for(let a=0;a<2**activeCycles.length;a++){let z=M;for(let i=0;i<activeCycles.length;i++)if(a>>i&1)z^=activeCycles[i].c;best=Math.min(best,wt(syndrome(G,z)));stats.actualModes++}ok(best===R.w,'actual active optimum');stats.PMs++;stats.weightedNear++;mx=Math.max(mx,R.F);ms=Math.max(ms,R.w);md=Math.max(md,defect(G,pack));if(!R.w)zeros++;PMs.push({M,...R})
 });
 if(mom){let X=G.E.map(e=>1+e.id%3),Z=4n*signMoment(G,0n,0n,X);stats.detTerms++;
  // For P=1-sum weights_i y_i, squared coefficients: zi has wi²−2wi, zi zj has 2wi wj.
  for(let [i,F]of Q.feats.entries()){let a=F.weight,Ts=featTerms(T,F);for(let t of Ts){Z+=2n*BigInt((a*a-2*a)*t.sg)*signMoment(G,t.a,t.F,X);stats.detTerms++}for(let [j,U]of Q.feats.entries())if(j>i)for(let t of Ts)for(let u of featTerms(T,U)){Z+=2n*BigInt(a*U.weight*t.sg*u.sg)*signMoment(G,t.a^u.a,t.F|u.F,X);stats.detTerms++}}
  let brute=0n;for(let R of PMs){let w=G.E.reduce((z,e)=>z*(bv(R.M,e.id)?BigInt(X[e.id]):1n),1n);brute+=4n*BigInt(1-R.F)**2n*w*(signDetTerm(G,0n,R.M)?-1n:1n)}ok(Z===brute,'weighted near parity determinant moments');stats.momentChecks++;
 }
 stats.actualBanks++;return {bank:T.length,bonds:Q.bonds.length,PMs:PMs.length,zero:zeros,maxScore:mx,maxResidual:ms,maxPhysicalD:md}
}
let cube=[],hard=[];for(let [i,G]of localCubePartitions().entries()){let T=[],v=new Set;for(let c of allcycles4(G).sort((a,b)=>a<b?-1:1)){let t=cycleData(G,c);if(wt(t.d)===2&&![...t.verts].some(u=>v.has(u))){T.push(t);for(let u of t.verts)v.add(u)}}cube.push({id:i,...run(G,T,true)})}
for(let p=1;p<=3;p++){let G=stock(p),T=Array.from({length:2*p},(_,i)=>cycleData(G,0x780n<<BigInt(12*i)));hard.push({p,N:G.E.length,...run(G,T,false)})}

let f2=[4,8,6,9,0,7,2,5,1,3],U=[[1,4,15],[7,10,21],[0,6,13],[3,9,16],[11,17,18],[2,8,28],[5,12,25],[14,19,24],[20,22,27],[23,26,29]];
let E=[],uc0=[];U.forEach((q,i)=>q.forEach(e=>uc0[e]=i));for(let l=0;l<10;l++)for(let c=0;c<3;c++)E.push({id:3*l+c,l,r:[l,l^1,f2[l]][c],c,u:uc0[3*l+c]});
let G=finish(10,E),T=[cycleData(G,mask([0,1,3,4])),cycleData(G,mask([6,7,9,10]))],MA=mask([0,3,8,11,12,15,20,21,24,29]),MB=mask([2,5,6,9,14,15,18,21,26,27]);ok(exact(G,MA)&&exact(G,MB)&&active(T,MA)===1n&&active(T,MB)===2n,'strict actual distinct activity targets');ok(T[0].d===T[1].d&&T[0].d===12n,'strict physical duplicate wt2');
let full=run(G,T,true),single1=run(G,[T[0]],false),single2=run(G,[T[1]],false);ok(full.zero>single1.zero&&full.zero>single2.zero&&full.bonds===1,'strict target orbit gain');let a=MA^T[0].c,b=MB^T[1].c,allQ=gdata(G.W,getE(T,G.W),T),Q1=gdata(G.W,getE([T[0]],G.W),[T[0]]),Q2=gdata(G.W,getE([T[1]],G.W),[T[1]]);
ok(near(allQ,active(T,a),syndrome(G,a)).w===0&&near(allQ,active(T,b),syndrome(G,b)).w===0&&near(Q2,active([T[1]],a),syndrome(G,a)).w===2&&near(Q1,active([T[0]],b),syndrome(G,b)).w===2,'strict conditional minimum residual gain');
let strict={N:30,full,single1,single2,gain:T[0].d.toString(16),MA:MA.toString(16),MB:MB.toString(16),repA:a.toString(16),repB:b.toString(16)};
return {stats,cube,hard,strict};})();text(result.stats);text(result.hard);text(result.strict);store("weight2_orbit_result",result);
