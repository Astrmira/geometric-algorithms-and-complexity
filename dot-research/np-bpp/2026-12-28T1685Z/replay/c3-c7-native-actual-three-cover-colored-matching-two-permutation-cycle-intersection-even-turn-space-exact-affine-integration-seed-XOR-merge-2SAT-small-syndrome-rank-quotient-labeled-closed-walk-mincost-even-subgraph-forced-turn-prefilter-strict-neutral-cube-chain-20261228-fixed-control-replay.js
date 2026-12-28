// Fixed turn cycle-space, independent raw odd enumeration, seed constraints and labeled even-subgraph controls.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function stock(k){let W=3*k,E=[];for(let h=0;h<k;h++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)E.push({id:E.length,l:3*h+i,r:3*h+j,u:3*h+mod(i+j,3),c:i===0?mod(j+h,2):0,raw:mod(i+j,3),h});let maps=[];for(let h=0;h<k;h++){let p=h%2?[1,0,2]:[0,1,2];maps.push(p);for(let e of E.filter(e=>e.h===h))e.c=p[e.raw]}
 // Right connector color p_h(1) equals next left p_{h+1}(0).
 for(let h=0;h+1<k;h++){let a=E[9*h+1],b=E[9*(h+1)];[a.r,b.r]=[b.r,a.r]}
 return finish(W,E,'chain'+k)}
function same(k){let W=3*k,E=[];for(let h=0;h<k;h++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){let c=mod(i+j,3);E.push({id:E.length,l:3*h+i,r:3*h+j,u:3*h+c,c})}for(let h=0;h+1<k;h++){let a=E[9*h+5],b=E[9*(h+1)];[a.r,b.r]=[b.r,a.r]}return finish(W,E,'same'+k)}
function cube(){let W=4,E=[];let d=[0,2,1];for(let l=0;l<W;l++)for(let c=0;c<3;c++){let shift=c+1;E.push({id:E.length,l,r:mod(l+shift,W),u:mod(l+d[c],W),c})}return finish(W,E,'cube')}
function finish(W,E,name){let L=Array.from({length:W},()=>[]),R=Array.from({length:W},()=>[]),U=Array.from({length:W},()=>[]);for(let e of E){L[e.l].push(e.id);R[e.r].push(e.id);U[e.u].push(e.id)}ok(L.concat(R).every(q=>q.length===3&&new Set(q.map(i=>E[i].c)).size===3),'proper factors');ok(U.every(q=>q.length===3&&new Set(q.map(i=>E[i].l)).size===3&&new Set(q.map(i=>E[i].r)).size===3),'proper U');return {W,E,L,R,U,name}}
function allPM(G){let P=[];function dfs(l,used,es){if(l===G.W){P.push([...es]);return}for(let i of G.L[l]){let r=G.E[i].r;if(used.has(r))continue;used.add(r);es.push(i);dfs(l+1,used,es);es.pop();used.delete(r)}}dfs(0,new Set,[]);return P}
function exact(G,p){let c=Array(G.W).fill(0);for(let i of p)c[G.E[i].u]++;return c.every(x=>x===1)}
function sy(G,p){let s=(1n<<BigInt(G.W))-1n;for(let i of p)s^=1n<<BigInt(G.E[i].u);return s}
function setup(G,t){let ref=G.L.map(q=>q.find(i=>G.E[i].c===t)),inv=Array(G.W);for(let i of ref){let e=G.E[i];inv[e.r]=e.l}let cols=[0,1,2].filter(x=>x!==t),arc=cols.map(c=>G.L.map(q=>q.find(i=>G.E[i].c===c))),next=arc.map(a=>a.map(i=>inv[G.E[i].r]));ok(next.every(p=>new Set(p).size===G.W),'permutation');return {ref,inv,cols,arc,next}}
function profile(G,S,p){let out=Array(G.W).fill(-1),inc=Array(G.W).fill(-1);for(let l=0;l<G.W;l++){let i=p[l],e=G.E[i],c=S.cols.indexOf(e.c);if(i===S.ref[l])continue;out[l]=c;inc[S.inv[e.r]]=c}
 let T=new Map;for(let v=0;v<G.W;v++){ok((out[v]<0)===(inc[v]<0),'balance');if(out[v]>=0&&out[v]!==inc[v])T.set(v,out[v])}return T}
const key=T=>[...T].sort((a,b)=>a[0]-b[0]).map(([v,c])=>v+':'+c).join(',');
function forced(G,S,T){let out=new Map,inc=new Map,used=new Set;for(let [v,c]of T){let w=v;for(let steps=0;;steps++){if(steps>=G.W||out.has(w))return null;let z=S.next[c][w];if(inc.has(z))return null;out.set(w,c);inc.set(z,c);used.add(w);used.add(z);w=z;if(T.has(w)){if(T.get(w)===c)return null;break}}}
 for(let v of used){if(!out.has(v)||!inc.has(v)||((out.get(v)!==inc.get(v))!==T.has(v)))return null}
 let base=S.ref.slice();for(let [v,c] of out)base[v]=S.arc[c][v];
 ok(new Set(base.map(i=>G.E[i].r)).size===G.W,'forced PM');let cs=[];for(let c=0;c<2;c++){let seen=new Set;for(let v=0;v<G.W;v++)if(!seen.has(v)){let vs=[],w=v;do{vs.push(w);seen.add(w);w=S.next[c][w]}while(w!==v);if(!vs.some(v=>used.has(v)))cs.push({c,vs})}}
 return {base,cs,used}}
function enumSel(G,S,F,cb){let used=new Set,p=F.base.slice(),sel=[];function dfs(j){if(j===F.cs.length){cb(p,sel);return}dfs(j+1);let C=F.cs[j];if(C.vs.some(v=>used.has(v)))return;for(let v of C.vs){used.add(v);p[v]=S.arc[C.c][v]}sel.push(j);dfs(j+1);sel.pop();for(let v of C.vs){used.delete(v);p[v]=F.base[v]}}dfs(0)}
function minRot(G,S,p,t){let target=new Set(p),inc=G.L.concat(G.R),seen=new Set,best=0;for(let v=0;v<2*G.W;v++)if(!seen.has(v)){let q=[v],es=new Set;seen.add(v);for(let x of q)for(let i of inc[x])if(!target.has(i)){es.add(i);let e=G.E[i],y=x===e.l?G.W+e.r:e.l;if(!seen.has(y)){seen.add(y);q.push(y)}}let adj=Array.from({length:2*G.W},()=>[]);for(let i of es){let e=G.E[i];adj[e.l].push(i);adj[G.W+e.r].push(i)}let nc=new Map,w=v,prev=-1,C=0;do{let i=adj[w].find(i=>i!==prev);nc.set(i,S.cols[C]);C^=1;let e=G.E[i];w=w===e.l?G.W+e.r:e.l;prev=i}while(w!==v);let rot=0,mis=0;for(let x of q){let pi=Array(3);for(let i of inc[x])pi[G.E[i].c]=target.has(i)?t:nc.get(i);if(pi[t]!==t)mis++;if(pi.every((y,i)=>y!==i))rot++}best+=Math.min(rot,mis-rot)}return best}

const bit=(i)=>1n<<BigInt(i);
function basis(vs){let P=new Map(),a=[];function red(x){let y=0n;for(let k of [...P.keys()].sort((a,b)=>b-a))if(x&bit(k)){let p=P.get(k);x^=p.v;y^=bit(p.i)}return {x,y}}
 for(let v of vs){let z=red(v).x;if(z){let k=z.toString(2).length-1;P.set(k,{v:z,i:a.length});a.push(z)}}
 return {a,red,rank:a.length}}
function cycleChart(G,S){let q=0,id=[Array(G.W),Array(G.W)],cy=[];for(let i=0;i<2;i++)for(let v=0;v<G.W;v++)if(id[i][v]===undefined){let vs=[],w=v;do{id[i][w]=q;vs.push(w);w=S.next[i][w]}while(w!==v);cy.push({i,vs});q++}
 function even(T){return cy.every(C=>C.vs.reduce((p,v)=>p^Number((T>>BigInt(v))&1n),0)===0)}
 function integ(T,xi){let a=[Array(G.W),Array(G.W)];for(let [j,C]of cy.entries()){let b=Number((xi>>BigInt(j))&1n);for(let [k,v]of C.vs.entries()){if(k)b^=Number((T>>BigInt(v))&1n);a[C.i][v]=b}}return a}
 function x(T,xi){let a=integ(T,xi),x=0n;for(let v=0;v<G.W;v++){if(a[0][v])x|=bit(S.arc[0][v]);if(a[1][v])x|=bit(S.arc[1][v]);if(1^a[0][v]^a[1][v])x|=bit(S.ref[v])}return x}
 return {q,id,cy,even,integ,x,edges:Array.from({length:G.W},(_,v)=>[id[0][v],id[1][v]])}}
function parity(es,x){let z=0;for(let i of es)z^=Number((x>>BigInt(i))&1n);return z}
function count(es,x){return es.reduce((s,i)=>s+Number((x>>BigInt(i))&1n),0)}
function raw(G){let LR=new Set,U=new Set,P=new Set;function dfs(v,x){if(v===G.W){if(G.R.every(es=>parity(es,x)===1)){LR.add(x);if(G.U.every(es=>parity(es,x)===1))U.add(x);if(G.L.concat(G.R,G.U).every(es=>count(es,x)===1))P.add(x)}return}let es=G.L[v];for(let i of es)dfs(v+1,x|bit(i));dfs(v+1,x|bit(es[0])|bit(es[1])|bit(es[2]))}dfs(0,0n);return {LR,U,P}}
function read(G,x,pins=[]){let s=0n;for(let j=0;j<G.W;j++)if(parity(G.U[j],x))s|=bit(j);for(let j=0;j<pins.length;j++)if(x&bit(pins[j]))s|=bit(G.W+j);return s}
function merge(G,C,T){let a=C.integ(T,0n),Q=Array.from({length:C.q},()=>[]);for(let v=0;v<G.W;v++)if(T&bit(v)){let [i,j]=C.edges[v],b=1^a[0][v]^a[1][v];Q[i].push([j,b]);Q[j].push([i,b])}
 let cp=Array(C.q),of=Array(C.q),h=0;for(let u=0;u<C.q;u++)if(cp[u]===undefined){let es=[u];cp[u]=h;of[u]=0;for(let v of es)for(let [w,b]of Q[v]){let z=of[v]^b;if(cp[w]!==undefined){if(of[w]!==z)return null;}else{cp[w]=h;of[w]=z;es.push(w)}}h++}
 let clauses=[];for(let v=0;v<G.W;v++)if(!(T&bit(v))){let [i,j]=C.edges[v];clauses.push([cp[i],1^a[0][v]^of[i],cp[j],1^a[1][v]^of[j]])}
 function xi(y){let z=0n;for(let i=0;i<C.q;i++)if(of[i]^Number((y>>BigInt(cp[i]))&1n))z|=bit(i);return z}
 return {h,clauses,xi}}
const bval=(x,i)=>Number((x>>BigInt(i))&1n);
const good2=(clauses,y)=>clauses.every(([i,a,j,b])=>bval(y,i)!==a||bval(y,j)!==b);
function rank2sat(clauses,h,V,target){let baseline=null;for(let y=0n;y<(1n<<BigInt(h));y++)if(good2(clauses,y)){baseline=y;break}if(baseline===null)return false;
 let bad=[],forbid=0n,imp=Array.from({length:h},(_,i)=>bit(i));for(let [i,a,j,b]of clauses){a^=bval(baseline,i);b^=bval(baseline,j);if(i===j){if(a===b){ok(a!==0,'baseline');forbid|=bit(i)}continue}ok(a||b,'baseline');if(a&&b)bad.push([i,j]);else if(a)imp[i]|=bit(j);else imp[j]|=bit(i)}
 for(let k=0;k<h;k++)for(let i=0;i<h;i++)if(imp[i]&bit(k))imp[i]|=imp[k];
 let reps=[];for(let i=0;i<h;i++)if(!reps.some(j=>(imp[i]&bit(j))&&(imp[j]&bit(i))))reps.push(i);
 let s=target;for(let i=0;i<h;i++)if(baseline&bit(i))s^=V[i];let r=basis(V).rank,found=false;
 function good(f){if(f&forbid)return false;if(bad.some(([i,j])=>(f&bit(i))&&(f&bit(j))))return false;let z=0n;for(let i=0;i<h;i++)if(f&bit(i))z^=V[i];return z===s}
 function dfs(j,left,f){if(good(f)){found=true;return}if(j===reps.length||!left||found)return;dfs(j+1,left,f);if(!found)dfs(j+1,left-1,f|imp[reps[j]])}dfs(0,r,0n);return found}
function labels(G,C,pins){let x0=C.x(0n,0n),b0=read(G,x0,pins),V=Array.from({length:C.q},(_,j)=>read(G,C.x(0n,bit(j)),pins)^b0),D=Array.from({length:G.W},(_,v)=>read(G,C.x(bit(v),0n),pins)^b0),B=basis(V),L=D.map(d=>B.red(d).x),adj=Array.from({length:C.q},()=>[]);for(let [i,[u,v]]of C.edges.entries()){adj[u].push([v,i]);adj[v].push([u,i])}
 let p=Array(C.q);for(let u=0;u<C.q;u++)if(p[u]===undefined){p[u]=0n;let Q=[u];for(let v of Q)for(let [w,e]of adj[v])if(p[w]===undefined){p[w]=p[v]^L[e];Q.push(w)}}let gau=L.map((l,i)=>l^p[C.edges[i][0]]^p[C.edges[i][1]]),K=basis(gau),ell=gau.map(g=>Number(K.red(g).y));
 return {b0,V,D,B,L,gau,K,ell,adj}}
function dijkstra(adj,ell,wt,k,root,skip=-1){let m=1<<k,n=adj.length*m,dist=Array(n).fill(Infinity),used=new Uint8Array(n),start=root*m;dist[start]=0;for(let iter=0;iter<n;iter++){let x=-1,b=Infinity;for(let i=0;i<n;i++)if(!used[i]&&dist[i]<b){x=i;b=dist[i]}if(x<0)break;used[x]=1;let v=x/m|0,a=x%m;for(let [w,e]of adj[v])if(e!==skip){let y=w*m+(a^ell[e]);if(dist[y]>b+wt[e])dist[y]=b+wt[e]}}return dist}
function groupDist(C,L,wt,skip=-1){let k=L.K.rank,m=1<<k,closed=Array(m).fill(Infinity);for(let v=0;v<C.q;v++){let d=dijkstra(L.adj,L.ell,wt,k,v,skip);for(let a=0;a<m;a++)closed[a]=Math.min(closed[a],d[v*m+a])}
 let dist=Array(m).fill(Infinity),used=new Uint8Array(m);dist[0]=0;for(let i=0;i<m;i++){let x=-1,b=Infinity;for(let j=0;j<m;j++)if(!used[j]&&dist[j]<b){x=j;b=dist[j]}if(x<0)break;used[x]=1;for(let a=0;a<m;a++)dist[x^a]=Math.min(dist[x^a],b+closed[a])}return dist}
let checks={rawLR:0,rawU:0,exactPM:0,turnPatterns:0,seedAssignments:0,mergedSeedAssignments:0,rank2satBranches:0,quotientPinCases:0,minWalkChecks:0,forcedEdgeChecks:0},controls=[];
for(let G of [stock(1),stock(2),stock(3),same(3),cube()]){let R=raw(G),rows=G.L.concat(G.R,G.U).map(es=>es.reduce((s,e)=>s^bit(e),0n)),d2=G.E.length-basis(rows).rank;
 for(let t=0;t<3;t++){let S=setup(G,t),C=cycleChart(G,S),LR=new Set,U=new Set,P=new Set,even=[],Tfeas=[],maxK=0,mergeReject=0;
 for(let T=0n;T<(1n<<BigInt(G.W));T++)if(C.even(T)){even.push(T);checks.turnPatterns++;let trueM=new Set;
 for(let xi=0n;xi<(1n<<BigInt(C.q));xi++){let x=C.x(T,xi);checks.seedAssignments++;ok(!LR.has(x)&&R.LR.has(x),'aff LR');LR.add(x);if(R.U.has(x)){U.add(x);if(R.P.has(x)){P.add(x);trueM.add(x)}}
 let a=C.integ(T,xi);for(let i=0;i<2;i++)for(let v=0;v<G.W;v++){let pred=S.next[i].indexOf(v);ok((a[i][v]^a[i][pred])===bval(T,v),'recurrence')}}
 let M=merge(G,C,T),got=new Set,feasibleU=false;for(let xi=0n;xi<(1n<<BigInt(C.q));xi++)if(R.U.has(C.x(T,xi)))feasibleU=true;if(feasibleU)Tfeas.push(T);
 if(!M){mergeReject++;ok(!trueM.size,'merge reject')}else{let x0=C.x(T,M.xi(0n)),b0=read(G,x0),V=Array.from({length:M.h},(_,i)=>read(G,C.x(T,M.xi(bit(i))))^b0),target=b0^((1n<<BigInt(G.W))-1n);for(let y=0n;y<(1n<<BigInt(M.h));y++){let x=C.x(T,M.xi(y));checks.mergedSeedAssignments++;if(good2(M.clauses,y)){ok(G.L.concat(G.R).every(es=>count(es,x)===1),'collision exact LR');if(R.U.has(x)){ok(R.P.has(x),'collision + parity');got.add(x)}}}
 ok(got.size===trueM.size&&[...trueM].every(x=>got.has(x)),'seed family exact');ok(rank2sat(M.clauses,M.h,V,target)===(trueM.size>0),'rank2sat backend');checks.rank2satBranches++}}
 ok(LR.size===R.LR.size&&U.size===R.U.size&&P.size===R.P.size,'all raw family');checks.rawLR+=LR.size;checks.rawU+=U.size;checks.exactPM+=P.size;let L=labels(G,C,[]),tdim=Math.log2(Tfeas.length),beta=Math.log2(even.length);ok(tdim+C.q-L.B.rank===d2&&tdim===beta-L.K.rank,'dimension identity');ok(Tfeas.includes(0n),'raw allone turnzero');
 for(let pinN of [0,1,2]){let pins=Array.from({length:pinN},(_,i)=>i),L=labels(G,C,pins),k=L.K.rank;maxK=Math.max(maxK,k);for(let mode=0;mode<2;mode++){let wt=Array.from({length:G.W},(_,i)=>mode?i%3:1),mn=groupDist(C,L,wt),skip=G.W-1,ms=groupDist(C,L,wt,skip),[a,b]=C.edges[skip],path=dijkstra(L.adj,L.ell,wt,k,a,skip),m=1<<k;
 for(let p=0;p<(1<<pinN);p++){checks.quotientPinCases++;let target=((1n<<BigInt(G.W))-1n)|(BigInt(p)<<BigInt(G.W)),r=L.K.red(L.B.red(target^L.b0).x),best=Infinity,forced=Infinity;for(let T of even){let lab=L.D.reduce((s,d,i)=>s^(bval(T,i)?d:0n),target^L.b0);if(L.B.red(lab).x)continue;let cost=wt.reduce((s,w,i)=>s+w*bval(T,i),0);best=Math.min(best,cost);if(bval(T,skip))forced=Math.min(forced,cost)}
 let val=Infinity,fr=Infinity;if(!r.x){let z=Number(r.y);val=mn[z];for(let c=0;c<m;c++)fr=Math.min(fr,wt[skip]+path[b*m+c]+ms[z^L.ell[skip]^c])}
 ok(val===best,'min even quotient');ok(fr===forced,'forced edge path+cycles');checks.minWalkChecks++;checks.forcedEdgeChecks++;}
 }}
 controls.push({name:G.name,t,N:G.E.length,d2,q0:C.q,beta,turnDimension:tdim,pureSeedRank:L.B.rank,pureSeedNullity:C.q-L.B.rank,rawLR:LR.size,rawU:U.size,exact:P.size,maxLabelRankWithPins:maxK,mergeReject})
 }}

function neutralChain(m){let E=[],W=3+4*m;for(let i=0;i<3;i++)for(let j=0;j<3;j++)E.push({id:E.length,l:i,r:j,u:mod(i+j,3),c:mod(i+j,3)});
 let prev=1;for(let h=0;h<m;h++){let off=3+4*h,start=E.length,d=[0,2,1],cols=[1,0,2];for(let i=0;i<4;i++)for(let c=0;c<3;c++)E.push({id:E.length,l:off+i,r:off+mod(i+c+1,4),u:off+mod(i+d[c],4),c:cols[c]});let a=E[prev],b=E[start];[a.r,b.r]=[b.r,a.r];prev=start+3}return finish(W,E,'neutral'+m)}
function rawKernel(rows,n){let A=rows.slice(),piv=[],k=0;for(let j=0;j<n;j++){let z=k;while(z<A.length&&!(A[z]&bit(j)))z++;if(z===A.length)continue;[A[k],A[z]]=[A[z],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&(A[i]&bit(j)))A[i]^=A[k];piv.push(j);k++}
 let P=new Set(piv),V=[];for(let j=0;j<n;j++)if(!P.has(j)){let v=bit(j);for(let i=0;i<k;i++)if(A[i]&bit(j))v^=bit(piv[i]);V.push(v)}return V}
let neutralControls=[];for(let m=1;m<=6;m++){let G=neutralChain(m),S=setup(G,0),C=cycleChart(G,S),L=labels(G,C,[]),rows=G.L.concat(G.R,G.U).map(es=>es.reduce((s,e)=>s^bit(e),0n)),K=rawKernel(rows,G.E.length),base=(1n<<BigInt(G.E.length))-1n,patterns=new Map(),exactSet=new Set();
 ok(K.length===m+2&&C.q===m+2&&L.B.rank===2,'strict neutral dims');for(let mask=0n;mask<(1n<<BigInt(K.length));mask++){let x=base;for(let j=0;j<K.length;j++)if(bval(mask,j))x^=K[j];ok(G.L.concat(G.R,G.U).every(es=>parity(es,x)===1),'raw gaussian');let T=0n;for(let v=0;v<G.W;v++){let pr=S.next[0].indexOf(v);if(bval(x,S.arc[0][v])^bval(x,S.arc[0][pr]))T|=bit(v)}ok(C.even(T)&&(T>>3n)===0n,'turn support');if(!patterns.has(T))patterns.set(T,new Set);if(G.L.concat(G.R,G.U).every(es=>count(es,x)===1)){patterns.get(T).add(x);exactSet.add(x)}}
 ok(patterns.size===4,'projected dimension');let countExact=0,successfulBranches=0,maxMergeRank=0;for(let [T,want] of patterns){let M=merge(G,C,T);if(!M){ok(!want.size,'failed merge');continue}let x0=C.x(T,M.xi(0n)),b0=read(G,x0),V=Array.from({length:M.h},(_,i)=>read(G,C.x(T,M.xi(bit(i))))^b0),target=b0^((1n<<BigInt(G.W))-1n);maxMergeRank=Math.max(maxMergeRank,basis(V).rank);
 let got=new Set;for(let y=0n;y<(1n<<BigInt(M.h));y++){let x=C.x(T,M.xi(y));if(good2(M.clauses,y)&&read(G,x)===((1n<<BigInt(G.W))-1n))got.add(x)}ok(got.size===want.size&&[...want].every(x=>got.has(x)),'neutral seed family');ok(rank2sat(M.clauses,M.h,V,target)===(want.size>0),'neutral rank2sat');countExact+=got.size;successfulBranches+=+(got.size>0)}
 let ref=S.ref.reduce((x,e)=>x|bit(e),0n);ok(!exactSet.has(ref)&&countExact===exactSet.size&&successfulBranches>0&&maxMergeRank<=2,'strict solver');let tar=0n;for(let i=0;i<3;i++)tar|=bit(3*i+mod(i+2,3));for(let e of G.E)if(e.l>=3&&e.c===0)tar|=bit(e.id);ok(exactSet.has(tar),'explicit neutral target');neutralControls.push({m,N:G.E.length,d2:K.length,turnDimension:2,q0:C.q,pureSeedRank:L.B.rank,pureSeedNullity:C.q-L.B.rank,rawWords:2**K.length,exact:exactSet.size,successfulBranches,maxMergedRank:maxMergeRank})}
return {checks,controls,neutralControls};
})();text(result);store("turn_space_result",result);