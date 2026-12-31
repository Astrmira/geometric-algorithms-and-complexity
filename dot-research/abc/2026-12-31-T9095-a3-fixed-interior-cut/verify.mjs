// Fixed-interior-point A3 cut-disk XP: independent integer controls.
let seed=819277,assertions=0;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,h1:0,h2:0,h3:0,weak:0,fullBranchBanks:0,fullH1:0,fullH2:0,fullH3:0,witnessBranchBanks:0,masks:0,navigable:0,forests:0,chordPairs:0,splitShared:0,sectorOrders:0,localSubsets:0,wrapCases:0,leftInversions:0,branches:0,dpStates:0,dpJoins:0,feasibleBranches:0,interiorForest:0};
function o(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function d(a,b){return(a[0]-b[0])**2+(a[1]-b[1])**2}
function on(a,b,c){return o(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1])}
function meet(a,b,c,d){return(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
function vec(a,b){return[b[0]-a[0],b[1]-a[1]]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]}function cr(a,b){return a[0]*b[1]-a[1]*b[0]}function half(a){return a[1]>0||(a[1]===0&&a[0]>=0)?0:1}
function ang(a,b){return half(a)-half(b)||-Math.sign(cr(a,b))}function rel(base,a,b){return ang([dot(base,a),cr(base,a)],[dot(base,b),cr(base,b)])}
function make(P,m,signed){let n=P.length,h=n-m,E=[],by=new Map(),conf=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!P.some((p,t)=>t!==u&&t!==v&&on(P[u],P[v],p))){let e={u,v,bit:1<<E.length,w:signed?rand(9)-4:1+rand(8)};E.push(e);by.set(u+","+v,e);by.set(v+","+u,e)}
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let a=E[i],b=E[j];if([a.u,a.v].includes(b.u)||[a.u,a.v].includes(b.v))continue;if(meet(P[a.u],P[a.v],P[b.u],P[b.v]))conf.push(a.bit|b.bit)}
 let I=P.map((p,s)=>P.map((q,v)=>P.reduce((m,t,i)=>i!==s&&d(q,t)<d(p,t)?m|(1<<i):m,0)));return{P,m,n,h,E,by,conf,I}
}
function plane(A,M){return !A.conf.some(c=>(M&c)===c)}function cost(A,M){return A.E.reduce((c,e)=>c+((M&e.bit)?e.w:0),0)}
function ns(A,M,s){return A.E.filter(e=>(M&e.bit)&&(e.u===s||e.v===s)).map(e=>e.u===s?e.v:e.u)}
function nav(A,M){return A.P.every((p,s)=>(ns(A,M,s).reduce((r,v)=>r|A.I[s][v],1<<s))===(1<<A.n)-1)}
function brute(A,F,B){let best={cost:Infinity,M:0};for(let M=0;M<(1<<A.E.length);M++){stats.masks++;if((M&F)!==F||(M&B)||!plane(A,M)||!nav(A,M))continue;stats.navigable++;let c=cost(A,M);if(c<best.cost)best={cost:c,M}}return best}
function stock(b){let h=b%7===0?3:b%3===0?2:1,weak=b%8===1,m=h===3?3:4;if(weak){h=1;stats.weak++}
 let P=m===3?[[0,0],[24,0],[0,24]]:[[-20,-20],[20,-20],[20,20],[-20,20]];
 if(weak){P.splice(1,0,[0,-20]);m++}
 while(P.length<m+h){let q=m===3?[2+rand(10),2+rand(10)]:[rand(27)-13,rand(27)-13];if(!P.slice(0,m).every((a,i)=>o(a,P[(i+1)%m],q)>0)||P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;
 if(!weak&&P.some((p,i)=>P.slice(i+1).some(r=>o(p,r,q)===0)))continue;P.push(q)}return{P,m}
}
function local(A,s,ref){
 let {P,m,n}=A,inner=s>=m,base=vec(P[s],P[ref]),T=inner?Array.from({length:m},(_,i)=>i).sort((i,j)=>rel(base,vec(P[s],P[i]),vec(P[s],P[j]))):Array.from({length:m-1},(_,i)=>(s+i+1)%m),m0=T.length,R=Array(n);
 let order=Array.from({length:n},(_,i)=>i).filter(i=>i!==s).sort((i,j)=>rel(base,vec(P[s],P[i]),vec(P[s],P[j]))||i-j);
 for(let v of order){let O=0,bits=0;for(let i=0;i<m0;i++)if(A.I[s][v]&(1<<T[i]))O|=1<<i;for(let t=m;t<n;t++)if(A.I[s][v]&(1<<t))bits|=1<<(t-m);
 let C=[];for(let i=0;i<m0;i++)if(O&(1<<i))C.push(i+1);let l=C[0]||0,r=C.at(-1)||0,wrap=false,a=0,b=0;
 if(inner&&v<m&&C.length&&l===1&&r===m0&&C.length<m0){wrap=true;while(a<m0&&(O&(1<<a)))a++;while(b<m0&&(O&(1<<(m0-1-b))))b++;ck(a+b===C.length,"wrap pieces")}
 else if(!inner||v<m)ck(C.length>0&&C.every((x,i)=>x===l+i),"interval");
 R[v]={O,bits,l,r,wrap,a,b}
 }
 let dyn=order.filter(v=>!inner||v<m&&!R[v].wrap);for(let i=0;i<dyn.length;i++)for(let j=i+1;j<dyn.length;j++)if(R[dyn[j]].l<R[dyn[i]].l){stats.leftInversions++;ck(R[dyn[j]].r>=R[dyn[i]].r,"anti reverse")}
 return{A,s,ref,inner,base,T,m0,R,order}
}
function guess(L,N){let im=0,P=0,Q=0;for(let v of N){if(v>=L.A.m)im|=1<<(v-L.A.m);if(L.R[v].wrap){P=Math.max(P,L.R[v].a);Q=Math.max(Q,L.R[v].b)}}return{im,P,Q}}
function machine(L,im,P,Q){let {A,s,inner,m0,R}=L,M=1<<A.h,K=inner?4:1,pre=0,bits=0;if(inner){
 for(let v=A.m;v<A.n;v++)if(v!==s&&(im&(1<<(v-A.m)))){pre|=R[v].O;bits|=R[v].bits}for(let i=0;i<P;i++)pre|=1<<i;for(let i=0;i<Q;i++)pre|=1<<(m0-1-i)}
 function close(p){while(p<m0&&(pre&(1<<p)))p++;return p}function enc(p,b,f){return(p*M+b)*K+f}
 let init=enc(close(0),bits,inner?((P===0?1:0)|(Q===0?2:0)):0),term=enc(m0,(M-1)&~(inner?(1<<(s-A.m)):0),inner?3:0);
 function next(z,v){if(z<0)return -1;let f=z%K,q=(z-f)/K,b=q%M,p=(q-b)/M,r=R[v];if(inner&&v>=A.m)return z;b|=r.bits;
 if(inner&&r.wrap){if(r.a>P||r.b>Q)return -1;if(r.a===P)f|=1;if(r.b===Q)f|=2}else if(r.l<=p+1)p=close(Math.max(p,r.r));return enc(p,b,f)}
 return{L,init,term,S:(m0+1)*M*K,next}
}
function testLocal(A){for(let s=0;s<A.n;s++){let L=local(A,s,s<A.m?(s+1)%A.m:0);
 for(let mask=0;mask<(1<<L.order.length);mask++){let N=L.order.filter((v,i)=>mask&(1<<i)),g=guess(L,N),M=machine(L,g.im,g.P,g.Q),z=M.init,truth=1<<s;for(let v of N){z=M.next(z,v);truth|=A.I[s][v]}ck((z===M.term)===(truth===(1<<A.n)-1),"local machine");stats.localSubsets++;if(g.P)stats.wrapCases++}
}}
function altern(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return(a<c&&c<b)!==(a<d&&d<b)}
function forests(A,allowed){let out=[],par=Array(A.n).fill(-1);function rec(u){if(u===A.n){let F=0;for(let s=A.m;s<A.n;s++){let seen=new Set(),v=s;while(v>=A.m){if(seen.has(v))return;seen.add(v);v=par[v];if(v<0)return}F|=A.by.get(s+","+par[s]).bit}if(plane(A,F))out.push(F);return}
for(let v=0;v<A.n;v++)if(v!==u){let e=A.by.get(u+","+v);if(e&&(allowed&e.bit)){par[u]=v;rec(u+1)}}}rec(A.m);return out}
function disk(A,F){let {P,n,m,h}=A,adj=Array.from({length:n},()=>[]),fa=Array.from({length:n},()=>[]);
 function link(u,v,f){adj[u].push(v);adj[v].push(u);if(f){fa[u].push(v);fa[v].push(u)}}
 for(let i=0;i<m;i++)link(i,(i+1)%m,false);for(let e of A.E)if(F&e.bit)link(e.u,e.v,true);
 for(let s=0;s<n;s++)adj[s].sort((i,j)=>ang(vec(P[s],P[i]),vec(P[s],P[j])));
 let darts=[],u=0,v=1;do{darts.push([u,v]);let a=adj[v],i=a.indexOf(u),w=a[(i+a.length-1)%a.length];u=v;v=w;ck(darts.length<=m+2*h,"face walk")}while(u!==0||v!==1);ck(darts.length===m+2*h,"disk length");
 let occ=darts.map(([s,out],i)=>({id:i,s,out,inc:darts[(i+darts.length-1)%darts.length][0]})),BV=Array.from({length:n},()=>[]);for(let q of occ)BV[q.s].push(q);
 function at(s,v){let a=vec(P[s],P[v]),hb=s<m&&v<m&&((s+1)%m===v||(v+1)%m===s);
 let T=BV[s].filter(q=>{if(hb&&(q.out===v||q.inc===v))return true;if(q.out===q.inc)return q.out!==v;let x=vec(P[s],P[q.out]),y=vec(P[s],P[q.inc]);return rel(x,a,x)>0&&rel(x,a,y)<0});ck(T.length===1,"unique occurrence "+s+","+v);return T[0].id}
 let C=[],by=new Map(),possible=F;
 for(let e of A.E)if(!(F&e.bit)&&plane(A,F|e.bit)){let i=at(e.u,e.v),j=at(e.v,e.u);let q={...e,i,j};C.push(q);by.set(i+","+j,q);by.set(j+","+i,q);possible|=e.bit}
 for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){let a=C[i],b=C[j];ck((!plane(A,a.bit|b.bit))===altern(a.i,a.j,b.i,b.j),"alternating vs crossing");stats.chordPairs++;if([a.u,a.v].includes(b.u)||[a.u,a.v].includes(b.v)){if(new Set([a.i,a.j,b.i,b.j]).size===4)stats.splitShared++}}
 function incident(q,M){return C.filter(e=>(M&e.bit)&&(e.i===q.id||e.j===q.id)).map(e=>e.i===q.id?e.j:e.i).sort((i,j)=>(i-q.id+occ.length)%occ.length-(j-q.id+occ.length)%occ.length)}
 for(let q of occ){let T=incident(q,possible),base=vec(P[q.s],P[q.out]);let U=T.slice().sort((i,j)=>rel(base,vec(P[q.s],P[occ[i].s]),vec(P[q.s],P[occ[j].s])));ck(T.every((v,i)=>v===U[i]),"sector order");stats.sectorOrders++}
 stats.forests++;if(A.E.some(e=>e.u>=m&&e.v>=m&&(F&e.bit)))stats.interiorForest++;
 return{F,fa,occ,BV,C,by,possible,incident}
}
function ref(A,D,s){return s<A.m?(s+1)%A.m:D.fa[s][0]}
function sectors(A,D,s){let base=vec(A.P[s],A.P[ref(A,D,s)]);return D.BV[s].slice().sort((a,b)=>rel(base,vec(A.P[s],A.P[a.out]),vec(A.P[s],A.P[b.out])))}
function witness(A,D,M){let mac=[],AB=Array(D.occ.length);for(let s=0;s<A.n;s++){let r=ref(A,D,s),L=local(A,s,r),g=guess(L,ns(A,M,s)),a=machine(L,g.im,g.P,g.Q);mac[s]=a;let z=a.init,order=sectors(A,D,s);if(s>=A.m)z=a.next(z,r);
 for(let i=0;i<order.length;i++){let q=order[i],start=z;for(let t of D.incident(q,M))z=a.next(z,D.occ[t].s);ck(z>=0,"witness z");AB[q.id]=[start,z];if(i+1<order.length){ck(D.fa[s].includes(q.inc),"forest sector separator");z=a.next(z,q.inc)}}ck(z===a.term,"witness terminal")}return{mac,AB}}
function solve(A,D,mac,AB,F,B){if((F&D.possible)!==F||(B&D.F)||F&B)return Infinity;
 let N=D.occ.length,table=new Map(),forced=D.C.filter(e=>F&e.bit);
 function add(map,b,a,M,c){let k=b+","+a,x=map.get(k);if(!x||c<x.c)map.set(k,{b,a,M,c})}
 function U(q,z,v,take){return take?mac[D.occ[q].s].next(z,D.occ[v].s):z}
 for(let len=1;len<N;len++)for(let i=0;i+len<N;i++){let j=i+len,e=D.by.get(i+","+j),R=new Map();table.set(i+","+j,R);if(forced.some(f=>altern(i,j,f.i,f.j)))continue;let Sj=mac[D.occ[j].s].S;
 let choices=e?(F&e.bit?[1]:B&e.bit?[0]:[0,1]):[0];
 if(len===1){for(let take of choices){let b=U(i,AB[i][0],j,take);if(b<0)continue;for(let a=0;a<Sj;a++)if(U(j,a,i,take)===AB[j][1])add(R,b,a,take?e.bit:0,take?e.w:0)}}
 else for(let k=i+1;k<j;k++){let L=table.get(i+","+k),T=table.get(k+","+j),H=new Map(),row=new Map();for(let r of T.values()){if(!row.has(r.b))row.set(r.b,[]);row.get(r.b).push(r)}
 for(let l of L.values())for(let r of row.get(l.a)||[]){stats.dpJoins++;ck(!(l.M&r.M),"duplicate child");add(H,l.b,r.a,l.M|r.M,l.c+r.c)}
 let col=new Map();for(let x of H.values()){if(!col.has(x.a))col.set(x.a,[]);col.get(x.a).push(x)}
 for(let take of choices)for(let a=0;a<Sj;a++){let y=U(j,a,i,take);for(let x of col.get(y)||[]){let b=U(i,x.b,j,take);if(b<0)continue;ck(!e||!(x.M&e.bit),"duplicate side");add(R,b,a,x.M|(take?e.bit:0),x.c+(take?e.w:0))}}
 }stats.dpStates+=R.size}
 stats.branches++;let ans=table.get("0,"+(N-1)).get(AB[0][1]+","+AB[N-1][0]);if(!ans)return Infinity;let M=ans.M|D.F,c=ans.c+cost(A,D.F);ck(plane(A,M)&&nav(A,M)&&(M&F)===F&&!(M&B)&&cost(A,M)===c,"disk final");stats.feasibleBranches++;return c}
function fullAll(A,D,F,B){if(B&D.F)return Infinity;let best=Infinity,mac=[],AB=Array(D.occ.length),Loc=A.P.map((p,s)=>local(A,s,ref(A,D,s))),FI=A.E.filter(e=>e.u>=A.m&&e.v>=A.m);
 for(let bits=0;bits<(1<<FI.length);bits++){
  let force=F|D.F,ban=B;for(let i=0;i<FI.length;i++)if(bits&(1<<i))force|=FI[i].bit;else ban|=FI[i].bit;
  if(force&ban||(force&D.possible)!==force||!plane(A,force))continue;
  let opts=[];
  for(let s=0;s<A.n;s++){
   let L=Loc[s],im=0;if(s<A.m){opts.push([machine(L,0,0,0)]);continue}
   for(let e of FI)if((force&e.bit)&&(e.u===s||e.v===s))im|=1<<((e.u===s?e.v:e.u)-A.m);
   let aa=new Set([0]),bb=new Set([0]);for(let v=0;v<A.m;v++)if(L.R[v].wrap){aa.add(L.R[v].a);bb.add(L.R[v].b)}
   let X=[];for(let p of aa)for(let q of bb)if((p===0)===(q===0))X.push(machine(L,im,p,q));opts.push(X)
  }
  function reach(t,a,z){let Q=new Set([z]);for(let v of D.incident(t,D.possible)){let e=D.by.get(t.id+","+v),W=new Set();for(let q of Q){if(!(force&e.bit))W.add(q);if(!(ban&e.bit)){let y=a.next(q,D.occ[v].s);if(y>=0)W.add(y)}}Q=W}return Q}
  function choose(s){if(s===A.n){best=Math.min(best,solve(A,D,mac,AB,force,ban));return}
   let a=mac[s],order=sectors(A,D,s),z=s>=A.m?a.next(a.init,ref(A,D,s)):a.init;if(z<0)return;
   function rec(i,z){let t=order[i],R=reach(t,a,z);if(i===order.length-1){if(R.has(a.term)){AB[t.id]=[z,a.term];choose(s+1)}return}
    for(let b of R){let z1=a.next(b,t.inc);if(z1>=0){AB[t.id]=[z,b];rec(i+1,z1)}}}rec(0,z)
  }
  function pick(s){if(s===A.n){choose(0);return}for(let a of opts[s]){mac[s]=a;pick(s+1)}}pick(0)
 }return best
}
for(let b=0;b<60;b++){let st=stock(b),A=make(st.P,st.m,b%3===0);testLocal(A);
 let F=b%4===1?A.E[rand(A.E.length)].bit:0,B=b%5===2?A.E[rand(A.E.length)].bit:0;if(F&B)B=0;
 let truth=brute(A,F,B),all=forests(A,(1<<A.E.length)-1);
 for(let ft of all)disk(A,ft);
 if(Number.isFinite(truth.cost)){let ff=forests(A,truth.M);ck(ff.length>0,"navigable forest exists");let D=disk(A,ff[0]),G=witness(A,D,truth.M),force=F|D.F,ban=B;
 for(let e of A.E)if(e.u>=A.m&&e.v>=A.m){if(truth.M&e.bit)force|=e.bit;else ban|=e.bit}
 ck(solve(A,D,G.mac,G.AB,force,ban)===truth.cost,"witness branch");stats.witnessBranchBanks++}
 if(b<30){let best=Infinity;for(let ft of all)best=Math.min(best,fullAll(A,disk(A,ft),F,B));ck(best===truth.cost,"all branches");stats.fullBranchBanks++;stats["fullH"+A.h]++}
 stats.banks++;stats["h"+A.h]++
}
console.log(JSON.stringify({...stats,assertions},null,2));