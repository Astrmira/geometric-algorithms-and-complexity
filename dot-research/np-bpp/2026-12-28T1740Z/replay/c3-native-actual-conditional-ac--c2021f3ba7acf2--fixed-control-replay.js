// Fixed dependent-gain W8 actual gadget, all56 cube partitions, and all 7^4 abstract nonzero GF2^3 gain columns.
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
function setup(G,T){
 let d=T.map(t=>t.d),H=independent(d),r=H.length,B=H.slice(),used=new Set;for(let t of T)for(let v of t.verts){ok(!used.has(v),'disjoint cycles');used.add(v)}for(let j=0;j<G.W;j++)if(rank(B.concat(bit(j)))>B.length)B.push(bit(j));let coord=coordinates(B),dg=d.map(coord),C=cocircuits(dg,r),cm=Array(G.W).fill(0n);for(let j=0;j<G.W;j++){let v=coord(bit(j));for(let i=0;i<G.W;i++)if(bv(v,i))cm[i]|=bit(j)}
 let feats=Array.from({length:G.W-r},(_,i)=>({mask:cm[r+i],cycles:[]})),rest=C.map(c=>({mask:cm.slice(0,r).reduce((z,a,i)=>z^(bv(c.f,i)?a:0n),0n),cycles:T.flatMap((t,i)=>bv(c.M,i)?[t]:[])}));return {T,d,H,r,B,coord,dg,C,feats:feats.concat(rest)}
}
function actMask(T,M){let a=0n;for(let [i,t]of T.entries()){let x=(M&t.A)===t.A,y=(M&t.B)===t.B;ok(!(x&&y),'active exclusive');if(x||y)a|=bit(i)}return a}
function spec(G,Q,M){let s=syndrome(G,M),a=actMask(Q.T,M),b=Q.coord(s),v=0n;for(let [i,F]of Q.feats.entries()){let z=par(F.mask&s);if(F.cycles.some(t=>((M&t.A)===t.A)||((M&t.B)===t.B)))z=0;if(z)v|=bit(i)}
 let active=Q.T.flatMap((t,i)=>bv(a,i)?[t]:[]),basis=[],rb=[];for(let t of active)if(rank(basis.concat(t.d))>basis.length){basis.push(t.d);rb.push(t)}
 let yes=rank(basis.concat(s))===basis.length;ok(yes===(!v),'cocircuit target equivalence');let output=null;if(yes){let co=coordinates(basis)(s),w=M;for(let i=0;i<rb.length;i++)if(bv(co,i))w^=rb[i].c;ok(exact(G,w),'exact active Gaussian physical backfill');output=w}
 return {s,a,v,yes,output,active}
}
function featTerms(F){let L=[{E:0n,sg:1}];for(let t of F.cycles){let M=[];for(let u of L)for(let [i,E]of [0n,t.A,t.B].entries())M.push({E:u.E|E,sg:u.sg*(i?-1:1)});L=M}return L.flatMap(u=>[{F:u.E,a:0n,sg:u.sg},{F:u.E,a:F.mask,sg:-u.sg}])}
let stats={abstractBanks:0,abstractProfiles:0,abstractCocircuits:0,actualBanks:0,PMs:0,zeroProfiles:0,explicitToggleModes:0,momentChecks:0,detTerms:0};
for(let mask0=0;mask0<7**4;mask0++){let z=mask0,d=[];for(let i=0;i<4;i++){d.push(BigInt(z%7+1));z=Math.floor(z/7)}let H=independent(d),co=coordinates(H),ds=d.map(co),r=H.length,C=cocircuits(ds,r);stats.abstractBanks++;stats.abstractCocircuits+=C.length;
 for(let a=0;a<16;a++){let A=ds.filter((_,i)=>a>>i&1);for(let s=0n;s<(1n<<BigInt(r));s++){let yes=C.every(c=>!par(c.f&s)||!!(c.M&BigInt(a)));ok(yes===(rank(A.concat(s))===rank(A)),'abstract active cocircuit exact');stats.abstractProfiles++}}
}
function run(G,Q,moment){let PMs=[],old=0,zero=0;eachPM(G,M=>{let R=spec(G,Q,M),yes=false;if(!R.s)old++;if(R.yes)zero++;for(let a=0;a<2**R.active.length;a++){let z=M;for(let i=0;i<R.active.length;i++)if(a>>i&1)z^=R.active[i].c;ok(G.a.every(es=>cnt(es,z)===1),'active subset PM');if(!syndrome(G,z))yes=true;stats.explicitToggleModes++}ok(yes===R.yes,'literal active modes');stats.PMs++;stats.zeroProfiles+=+yes;PMs.push({M,...R})});
 if(moment){let X=G.E.map(e=>1+(e.id%3)),z=4n*signMoment(G,0n,0n,X);stats.detTerms++;for(let i=0;i<Q.feats.length;i++){let A=featTerms(Q.feats[i]);for(let t of A){z-=2n*BigInt(t.sg)*signMoment(G,t.a,t.F,X);stats.detTerms++}for(let j=i+1;j<Q.feats.length;j++)for(let t of A)for(let u of featTerms(Q.feats[j])){z+=2n*BigInt(t.sg*u.sg)*signMoment(G,t.a^u.a,t.F|u.F,X);stats.detTerms++}}let brute=0n;for(let v of PMs){let c=BigInt(1-wt(v.v)),w=G.E.reduce((a,e)=>a*(bv(v.M,e.id)?BigInt(X[e.id]):1n),1n);brute+=4n*c*c*w*(signDetTerm(G,0n,v.M)?-1n:1n)}ok(z===brute,'actual dependent nonlinear moment');stats.momentChecks++}
 stats.actualBanks++;return {old,zero,PMs:PMs.length,r:Q.r,cocircuits:Q.C.length}
}
let cube=[];for(let [i,G]of localCubePartitions().entries()){let T=[],used=new Set;for(let c of allcycles4(G).sort((a,b)=>a<b?-1:1)){let t=cycleData(G,c);if(t.d&&![...t.verts].some(v=>used.has(v))){T.push(t);for(let v of t.verts)used.add(v)}}let Q=setup(G,T);cube.push({id:i,cycles:T.length,...run(G,Q,true)})}
let f2=[4,6,5,7,0,2,1,3],U=[[0,5,6],[1,7,18],[2,8,11],[3,10,13],[4,9,19],[12,15,22],[14,17,23],[16,20,21]],E=[],uc0=[];U.forEach((es,i)=>es.forEach(e=>uc0[e]=i));for(let l=0;l<8;l++)for(let c=0;c<3;c++)E.push({id:3*l+c,l,r:[l,l^1,f2[l]][c],c,u:uc0[3*l+c]});let G=finish(8,E),T=[cycleData(G,mask([0,1,3,4])),cycleData(G,mask([6,7,9,10]))],Q=setup(G,T),A=mask([0,3,8,9,12,17,18,21]),B=mask([2,3,6,9,14,15,18,21]);
ok(exact(G,A)&&exact(G,B)&&actMask(T,A)===1n&&actMask(T,B)===2n,'literal conditional target modes');ok(T[0].d===T[1].d&&T[0].d!==0n&&Q.C.length===1&&Q.C[0].M===3n,'dependent cycle duplicate gain');
let spec1=setup(G,[T[0]]),spec2=setup(G,[T[1]]),M=A^T[0].c,N=B^T[1].c;ok(syndrome(G,M)===T[0].d&&syndrome(G,N)===T[1].d,'actual nonzero original syndrome');ok(spec(G,Q,M).yes&&spec(G,Q,N).yes&&!spec(G,spec1,N).yes&&!spec(G,spec2,M).yes,'strict each singleton loses representative');
let out={actual:run(G,Q,true),single1:run(G,spec1,false),single2:run(G,spec2,false),d:Q.d.map(x=>x.toString(16)),cocircuits:Q.C.map(x=>x.M.toString(16)),targetA:A.toString(16),targetB:B.toString(16),lostRep1:N.toString(16),lostRep2:M.toString(16)};ok(out.actual.zero>out.single1.zero&&out.actual.zero>out.single2.zero,'strict full orbit expansion');
return {stats,cube,strict:out};})();text(result.stats);text(result.strict);store("dependent_orbit_result",result);
