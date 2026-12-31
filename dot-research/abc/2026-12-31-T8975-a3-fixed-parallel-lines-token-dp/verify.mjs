// Fixed-k unrestricted plane navigation on parallel lines; exact integer-coordinate controls.
let seed=9247301, assertions=0;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function ck(a,msg){assertions++;if(!a)throw Error(msg)}
const stats={banks:0,signed:0,forced:0,forbidden:0,ties:0,nonadjacentEdges:0,throughExcluded:0,virtualTokens:0,tokenCollisions:0,fullMasks:0,planeMasks:0,navigable:0,summaryChecks:0,topologicalChecks:0,forcedPastChecks:0,states:0,chosenRemote:0,spanBlocks:0,occupationBlocks:0,blockingTests:0};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1}
function rat(n,d=1){if(d<0){d=-d;n=-n}let g=gcd(n,d);return [n/g,d/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function keyR(a){return a.join("/")}
function makeStock(k,lens){
 let P=[],L=[],X=[],x=0;
 for(let i=0;i<k;i++){if(i)x+=1+rand(4);X.push(x);let ys=[];while(ys.length<lens[i]){let y=rand(13)-6;if(!ys.includes(y))ys.push(y)}ys.sort((a,b)=>a-b);L.push(ys.map((y,j)=>{let id=P.length;P.push({i,j,x,y,id});return id}))}
 return {P,L,X,k,lens}
}
function d2(a,b){return (a.x-b.x)**2+(a.y-b.y)**2}
function orient(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
function on(a,b,p){return orient(a,b,p)===0&&Math.min(a.x,b.x)<=p.x&&p.x<=Math.max(a.x,b.x)&&Math.min(a.y,b.y)<=p.y&&p.y<=Math.max(a.y,b.y)}
function meet(a,b,c,d){
 let x=orient(a,b,c),y=orient(a,b,d),z=orient(c,d,a),w=orient(c,d,b);
 return (x*y<0&&z*w<0)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)
}
function sumRow(st,u,v){
 let a=st.P[u],b=st.P[v],out=Array(2*st.k).fill(0),tie=false;
 for(let l=0;l<st.k;l++){
 let T=st.L[l],gain=T.map(t=>d2(b,st.P[t])<d2(a,st.P[t]));
 tie ||= T.some(t=>t!==u&&d2(a,st.P[t])===d2(b,st.P[t]));
 if(l===a.i){out[0]=a.j>0&&gain[a.j-1]?1:0;out[1]=a.j+1<T.length&&gain[a.j+1]?1:0}
 else {let p=0,s=0,A=2+2*(l-(l>a.i?1:0));while(p<T.length&&gain[p])p++;while(s<T.length&&gain[T.length-1-s])s++;ck(gain.every((g,i)=>g===(i<p||i>=T.length-s)),"row ray");out[A]=p;out[A+1]=s}
 }
 return {out,tie}
}
function merge(a,b){return a.map((x,i)=>Math.max(x,b[i]))}
function valid(st,u,R){let p=st.P[u];if((p.j>0&&!R[0])||(p.j+1<st.lens[p.i]&&!R[1]))return false;for(let l=0;l<st.k;l++)if(l!==p.i){let i=2+2*(l-(l>p.i?1:0));if(R[i]+R[i+1]<st.lens[l])return false}return true}
function build(st,signed){
 let E=[],C=[],L=st.L,lookup=new Map(),T=L.map(ids=>new Map(ids.map(id=>[keyR(rat(st.P[id].y)),{Y:rat(st.P[id].y),id,edges:[]}]))),tie=false;
 for(let u=0;u<st.P.length;u++)for(let v=u+1;v<st.P.length;v++){
  let a=st.P[u],b=st.P[v];if(st.P.some(p=>p.id!==u&&p.id!==v&&on(a,b,p))){stats.throughExcluded++;continue}
  let su=sumRow(st,u,v),sv=sumRow(st,v,u),e={u,v,lo:a.i,hi:b.i,bit:1<<E.length,w:signed?rand(9)-4:1+rand(8),su:su.out,sv:sv.out,ys:[],tokens:[]};tie||=su.tie||sv.tie;
  E.push(e);lookup.set(u+","+v,e);lookup.set(v+","+u,e);
  if(a.i===b.i){ck(b.j===a.j+1,"same line adjacency");continue}
  C.push(e);if(b.i>a.i+1)stats.nonadjacentEdges++;
  for(let l=a.i;l<=b.i;l++){
   let Y=rat(a.y*(b.x-a.x)+(b.y-a.y)*(st.X[l]-a.x),b.x-a.x),K=keyR(Y);
   if(!T[l].has(K)){T[l].set(K,{Y,id:-1,edges:[]});stats.virtualTokens++}
   let tok=T[l].get(K);if(l>a.i&&l<b.i){ck(tok.id<0,"through site");if(tok.edges.length)stats.tokenCollisions++}
   tok.edges.push(e);e.ys.push(Y);
  }
 }
 T=T.map(t=>[...t.values()].sort((a,b)=>cmp(a.Y,b.Y)));
 for(let l=0;l<st.k;l++)for(let j=0;j<T[l].length;j++)for(let e of T[l][j].edges)e.tokens[l-e.lo]=j;
 const pair=(i,j)=>i*st.k+j;
 let conflict=[];
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){
  let a=E[i],b=E[j];if(a.u===b.u||a.u===b.v||a.v===b.u||a.v===b.v)continue;
  if(meet(st.P[a.u],st.P[a.v],st.P[b.u],st.P[b.v]))conflict.push(a.bit|b.bit)
 }
 let direct=st.P.map(a=>st.P.map(b=>E.reduce((m,e)=>{let t=e.u===a.id?e.v:(e.v===a.id?e.u:-1);return t>=0&&d2(st.P[t],b)<d2(a,b)?m|e.bit:m},0)));
 return {E,C,T,lookup,conflict,tie,direct,pair}
}
function plane(A,M){return !A.conflict.some(c=>(M&c)===c)}
function directNav(st,A,M){return A.direct.every((R,i)=>R.every((m,j)=>i===j||!!(m&M)))}
function sumNav(st,A,M){let R=st.P.map(()=>Array(2*st.k).fill(0));for(let e of A.E)if(M&e.bit){R[e.u]=merge(R[e.u],e.su);R[e.v]=merge(R[e.v],e.sv)}return R.every((r,i)=>valid(st,i,r))}
function cost(A,M){return A.E.reduce((s,e)=>s+((M&e.bit)?e.w:0),0)}
function topological(st,A,M){
 let E=A.C.filter(e=>M&e.bit), out=E.map(()=>[]),deg=E.map(()=>0);
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){
 let a=E[i],b=E[j],sign=0;for(let l=Math.max(a.lo,b.lo);l<=Math.min(a.hi,b.hi);l++){let z=Math.sign(cmp(a.ys[l-a.lo],b.ys[l-b.lo]));if(z){ck(!sign||z===sign,"plane order conflict");sign=z}}
 if(sign){let x=sign<0?i:j,y=sign<0?j:i;out[x].push(y);deg[y]++}
 }
 let order=[];while(order.length<E.length){let i=deg.findIndex(d=>d===0);ck(i>=0,"vertical order cycle");order.push(E[i]);deg[i]=-1;for(let j of out[i])deg[j]--}
 let I=Array(st.k).fill(0),selected=0;
 for(let e of order){
 for(let l=e.lo;l<=e.hi;l++){let p=e.tokens[l-e.lo];ck(I[l]<=p,"topological backwards");for(let i=I[l];i<p;i++)ck(A.T[l][i].edges.every(f=>!(M&f.bit)||!!(selected&f.bit)),"skipped selected");I[l]=p}
 selected|=e.bit
 }
 stats.topologicalChecks++
}
function brute(st,A,F,B){
 let best=Infinity;
 for(let M=0;M<(1<<A.E.length);M++){
  stats.fullMasks++;if((M&F)!==F||(M&B)||!plane(A,M))continue;stats.planeMasks++;
  let x=directNav(st,A,M);ck(x===sumNav(st,A,M),"summary nav");stats.summaryChecks++;
  if(stats.planeMasks%19===0)topological(st,A,M);
  if(x){stats.navigable++;best=Math.min(best,cost(A,M))}
 }
 return best
}
function solve(st,A,F,B){
 let K=st.k, T=A.T, N=T.reduce((s,t)=>s+t.length,0),z=()=>Array(2*K).fill(0),cap=K*K;
 let key=s=>s.I.join(",")+";"+s.occupy+";"+s.span+";"+s.flags.join(",")+";"+s.R.map(r=>r.join(",")).join(";");
 let initial={I:Array(K).fill(0),R:Array.from({length:K},z),occupy:0,span:0,flags:Array(cap).fill(0),c:0,M:0};
 let layers=[new Map([[key(initial),initial]])];
 function add(map,s){let k=key(s),old=map.get(k);if(!old||s.c<old.c)map.set(k,s)}
 for(let step=0;step<=N;step++){
  let map=layers[step];if(!map)continue;
  // Local purchases increase number of flags; dynamic programming by this secondary order.
  let bucket=Array.from({length:cap+1},()=>new Map());
  for(let s of map.values())add(bucket[s.flags.reduce((a,b)=>a+b,0)],s);
  for(let count=0;count<=cap;count++)for(let s of bucket[count].values()){
   stats.states++;
   if(step===N)continue;
   for(let e of A.C){
    if(B&e.bit)continue;let f=A.pair(e.lo,e.hi);if(s.flags[f])continue;
    if(!e.tokens.every((j,i)=>s.I[e.lo+i]===j))continue;
    let mid=0;for(let l=e.lo+1;l<e.hi;l++)mid|=1<<l;
    if(s.span&mid){stats.spanBlocks++;continue}if(s.occupy&mid){stats.occupationBlocks++;continue}
    let flags=s.flags.slice(),R=s.R.map(r=>r.slice());flags[f]=1;
    R[e.lo]=merge(R[e.lo],e.su);R[e.hi]=merge(R[e.hi],e.sv);
    ck(!(s.M&e.bit),"duplicate buy");
    add(bucket[count+1],{...s,R,flags,occupy:s.occupy|mid,c:s.c+e.w,M:s.M|e.bit})
   }
   for(let l=0;l<K;l++)if(s.I[l]<T[l].length){
    let tok=T[l][s.I[l]],blocked=false;
    for(let e of tok.edges)if(F&e.bit){
      if(e.tokens.some((j,i)=>s.I[e.lo+i]>j)){stats.forcedPastChecks++;ck(!!(s.M&e.bit),"induction forced past");continue}
      if(!e.tokens.every((j,i)=>s.I[e.lo+i]===j)||!s.flags[A.pair(e.lo,e.hi)]){blocked=true;stats.blockingTests++;break}
    }
    if(blocked)continue;
    let real=tok.id>=0, p=real?st.P[tok.id]:null, adjacent=real&&p.j+1<st.lens[l]?A.lookup.get(tok.id+","+st.L[l][p.j+1]):null;
    for(let take=0;take<=(adjacent?1:0);take++){
     if(adjacent&&((take&&B&adjacent.bit)||(!take&&F&adjacent.bit)))continue;
     let c=s.c,M=s.M,span=s.span;if(real){
       let row=s.R[l];span&=~(1<<l);
       if(take){row=merge(row,adjacent.su);c+=adjacent.w;M|=adjacent.bit;span|=1<<l;ck(!(s.M&adjacent.bit),"same line once")}
       if(!valid(st,tok.id,row))continue
     }
     let I=s.I.slice(),flags=s.flags.slice(),R=s.R.map(r=>r.slice()),occupy=s.occupy&~(1<<l);I[l]++;
     for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)if(i<=l&&l<=j)flags[A.pair(i,j)]=0;
     R[l]=z();
     let t=T[l][I[l]];if(t&&t.id>=0){
       if(span&(1<<l)){let q=st.P[t.id],e=A.lookup.get(st.L[l][q.j-1]+","+t.id);R[l]=e.sv.slice()}
       span&=~(1<<l)
     }
     if(!t)span&=~(1<<l);
     if(!layers[step+1])layers[step+1]=new Map();
     add(layers[step+1],{I,R,occupy,span,flags,c,M})
    }
   }
  }
  if(step===N){
   let best=Infinity,mask=0;
   for(let s of bucket.flatMap(x=>[...x.values()]))if(s.c<best){best=s.c;mask=s.M;ck((mask&F)===F&&!(mask&B),"final force");ck(plane(A,mask),"final plane");ck(directNav(st,A,mask),"final nav");ck(cost(A,mask)===best,"exact cost")}
   if(A.C.some(e=>e.hi>e.lo+1&&(mask&e.bit)))stats.chosenRemote++;
   return best
  }
  layers[step]=null;
 }
 return Infinity
}
for(let b=0;b<110;b++){
 let K=3+b%2,lens=Array.from({length:K},()=>1+rand(3));if(lens.reduce((a,b)=>a+b)>6+(b%5===0?1:0)){b--;continue}
 let st=makeStock(K,lens),signed=b%3===0,A=build(st,signed);if(A.E.length>19){b--;continue}
 let F=0,B=0;if(b%5>=2){F=A.E[rand(A.E.length)].bit;stats.forced++}if(b%4>=2){let e=A.E[rand(A.E.length)];if(!(F&e.bit)){B=e.bit;stats.forbidden++}}
 let exact=brute(st,A,F,B),dp=solve(st,A,F,B);ck(exact===dp,"optimum mismatch bank "+b+" expected "+exact+" got "+dp);stats.banks++;if(signed)stats.signed++;if(A.tie)stats.ties++;
}

function manual(X,rows){let P=[],L=[];for(let i=0;i<X.length;i++)L.push(rows[i].map((y,j)=>{let id=P.length;P.push({x:X[i],y,i,j,id});return id}));return {P,L,X,k:X.length,lens:rows.map(r=>r.length)}}
const extra=[
 manual([0,1,2],[[0,2],[-1,3],[0,2]]),
 manual([0,1,2,3],[[0],[-2,2],[-1,1],[0]]),
 manual([0,1,2,3,4],[[0],[-2],[4],[1],[-1]]),
 manual([0,1,2,3,4,5],[[0],[1],[-1],[2],[-2],[1]]),
 manual([0,1,2,3,4,5],[[0],[0],[0],[0],[0],[0]])
];
for(let b=0;b<35;b++){let K=5+b%2;extra.push(makeStock(K,Array(K).fill(1)))}
for(let b=0;b<extra.length;b++){
 let st=extra[b],signed=b%2===0,A=build(st,signed);
 let F=0,B=0;if(b%3===1){F=A.E[rand(A.E.length)].bit;stats.forced++}if(b%4===1){let e=A.E[rand(A.E.length)];if(!(F&e.bit)){B=e.bit;stats.forbidden++}}
 let exact=brute(st,A,F,B),dp=solve(st,A,F,B);ck(exact===dp,"extra bank mismatch "+b);stats.banks++;if(signed)stats.signed++;if(A.tie)stats.ties++;
}
console.log(JSON.stringify({...stats,assertions},null,2));