'use strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const neg=a=>Q(-a[0],a[1]),sum=a=>a.reduce(add,Z),txt=x=>x[0].toString()+'/'+x[1].toString();
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;}
function pow(a,n){let b=ONE;for(let i=0;i<n;i++)b=mul(b,a);return b;}
function bern(poly,l,r){const n=poly.length-1,d=sub(r,l),c=[];
 for(let j=0;j<=n;j++)c.push(sum(Array.from({length:n-j+1},(_,k)=>mul(poly[k+j],mul(Q(choose(k+j,j)),mul(pow(l,k),pow(d,j)))))));
 return Array.from({length:n+1},(_,i)=>sum(Array.from({length:i+1},(_,j)=>mul(c[j],Q(choose(i,j),choose(n,j))))));
}

function certificate(){
 let poly=Array(10).fill(Z),a0=Q(69465,100000),b2=Q(35757,100000),b8=Q(1365,100000),b9=Q(16,100000);
 let T2=[Q(-1),Z,Q(2)],T8=[Q(1),Z,Q(-32),Z,Q(160),Z,Q(-256),Z,Q(128)],T9=[Z,Q(9),Z,Q(-120),Z,Q(432),Z,Q(-576),Z,Q(256)];
 poly[0]=a0;poly[1]=Q(-1);
 for(let [c,T] of [[b2,T2],[b8,T8],[b9,T9]])for(let j=0;j<T.length;j++)poly[j]=add(poly[j],mul(c,T[j]));
 let nodes=0,leaves=0,min=null,depthmax=0,cert=[];
 function rec(l,r,dep){nodes++;let v=bern(poly,l,r),m=v.reduce(minQ);
 if(cmp(m,Z)>=0){leaves++;depthmax=Math.max(depthmax,dep);min=min===null?m:minQ(min,m);cert.push([txt(l),txt(r),txt(m)]);return;}
 if(dep>=25)throw Error('fail at '+txt(l)+' '+txt(r)+' '+txt(m));let mid=mul(HALF,add(l,r));rec(l,mid,dep+1);rec(mid,r,dep+1);}
 rec(Q(-1),ONE,0);
 let e=Q(29769,100000),u=sub(add(HALF,e),mul(HALF,sq(e))),l=sub(sub(HALF,e),mul(HALF,sq(e))),bound=add(a0,mul(l,sum([b2,b8,b9])));
 return {nodes,leaves,depthmax,min:txt(min),cert,upper:txt(bound),u:txt(u),difference:txt(sub(u,bound))};
}

const TWO=Q(2),THREE=Q(3),maxQ=(a,b)=>cmp(a,b)>=0?a:b;
function circle(t){let d=add(ONE,sq(t));return [div(sub(ONE,sq(t)),d),div(mul(TWO,t),d)];}
function rotate(v,t){let[c,s]=circle(t),[x,y,z]=v;return [sub(mul(c,x),mul(s,y)),add(mul(s,x),mul(c,y)),z];}
function graph(V,r,e){
 let A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'unit');
  let diff=minus(scale(v,r[i]),scale(w,r[j])),d=dot(diff,diff),yes=cmp(d,mul(sq(sub(ONE,e)),sq(r[i])))<=0;
  if(!yes)assert(cmp(d,mul(sq(add(ONE,e)),sq(r[i])))>=0,'relative margin');
  return yes?1:0;
 }));assert(A.every((row,i)=>row.every((v,j)=>v===A[j][i])),'relative symmetry');return A;
}
function brute(A){
 let n=A.length,full=(1<<n)-1,row=A.map(r=>r.reduce((a,v,i)=>a|(v<<i),0)),min=n;
 for(let m=1;m<=full;m++){let k=0,mask=0;for(let i=0;i<n;i++)if(m&(1<<i)){k++;mask|=row[i];}if(mask===full&&k<min)min=k;}return min;
}
function cert(A){
 let groups=[...new Set(A.map(r=>r.join('')))].map(k=>A.flatMap((r,i)=>r.join('')===k?[i]:[])),
 B=groups.map(a=>groups.map(b=>A[a[0]][b[0]])),n=B.length,adj=B.map((r,i)=>r.flatMap((v,j)=>i!==j&&v?[j]:[]));
 assert(adj.every(r=>r.length<=2),'quotient path/cycle');
 let seen=new Set(),primal=[],dual=[];
 for(let s=0;s<n;s++)if(!seen.has(s)){
  let todo=[s],cc=[];seen.add(s);while(todo.length){let a=todo.pop();cc.push(a);for(let v of adj[a])if(!seen.has(v)){seen.add(v);todo.push(v);}}
  let e=cc.find(i=>adj[i].length<=1),cycle=e===undefined;
  assert(!cycle||cc.length===9,'only 9 cycle');let ord=[],at=cycle?s:e,prev=-1;
  while(ord.length<cc.length){ord.push(at);let nx=adj[at].find(v=>v!==prev&&(!cycle||v!==s));if(nx===undefined)break;prev=at;at=nx;}
  assert(ord.length===cc.length&&new Set(ord).size===cc.length,'component order');
  for(let i=0;i<ord.length;i+=3){primal.push(groups[ord[Math.min(i+1,ord.length-1)]][0]);dual.push(groups[ord[i]][0]);}
 }
 assert(A.every((r,j)=>primal.some(i=>A[i][j])),'primal cover');
 assert(A.every((r,i)=>dual.reduce((s,j)=>s+A[i][j],0)<=1),'dual unit loads');
 assert(primal.length===dual.length&&primal.length===brute(A),'prices');return {primal,dual,classes:n};
}
function symRun(){
 const c=certificate(),elo=Q(29769,100000),ehi=Q(2977,10000),high=Q(30438,100000),
 u=e=>sub(add(HALF,e),mul(HALF,sq(e))),l=e=>sub(sub(HALF,e),mul(HALF,sq(e))),
 R=e=>div(sub(u(e),l(e)),sub(ONE,l(e)));
 assert(cmp(sq(R(elo)),HALF)<0&&cmp(sq(R(ehi)),HALF)>0,'exact C8 critical bracket');
 const ulo=Q(7533,10000),uhi=Q(7581,10000),llo=Q(1492,10000),lhi=Q(1581,10000),t=Q(771,1000),eta=Q(216,1000),s=Q(659,1000),err=Q(143,1000);
 assert(cmp(u(elo),ulo)>0&&cmp(u(high),uhi)<0&&cmp(l(elo),lhi)<0&&cmp(l(high),llo)>0,'uniform u,l bounds');
 let tg=sub(t,mul(uhi,lhi));assert(cmp(tg,Z)>0&&cmp(mul(sub(ONE,sq(llo)),sub(ONE,sq(ulo))),sq(tg))<0,'uniform t');
 assert(cmp(sub(add(TWO,mul(TWO,lhi)),mul(Q(4),sq(ulo))),sq(eta))<0&&cmp(sub(ONE,sq(ulo)),sq(s))<0&&cmp(mul(eta,s),err)<0,'tangent error');
 assert(cmp(mul(TWO,mul(ulo,sub(ONE,t))),eta)>0,'both neighbor');
 assert(cmp(sub(sub(sub(mul(TWO,sq(ulo)),t),err),lhi),Z)>0,'one neighbor');
 assert(cmp(sub(sub(mul(TWO,sq(ulo)),err),mul(TWO,lhi)),Z)>0,'neither neighbor');
 assert(cmp(sub(mul(Q(2236,1000),ulo),Q(3,2)),lhi)>0,'m10 exclusion');
 const stats={banks:0,relativeComparisons:0,primalDualBrute:0,cloneBanks:0},examples={};
 // Actual path in 3D, actual C9 in 4D (two harmonic planes), no assumed dimension bound.
 let P=[[ONE,Z,Z]],az=[0,363970,839100,1732051,5671282,-5671282,-1732051,-839100,-363970].map(k=>Q(k,1000000));
 for(let i=1;i<7;i++)P.push(rotate(P[i-1],Q(37,100)));
 let [h,z]=circle(Q(66849,1000000)),C9=az.map(t=>{let[c,s]=circle(t);return [mul(h,c),mul(h,s),mul(z,sub(sq(c),sq(s))),mul(z,mul(TWO,mul(c,s)))];});
 const expected=(n,cycle)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j||Math.abs(i-j)===1||(cycle&&Math.abs(i-j)===n-1)?1:0));
 for(let [V,cyc] of [[P,false],[C9,true]]){
  let A=graph(V,Array(V.length).fill(ONE),ehi);assert(JSON.stringify(A)===JSON.stringify(expected(V.length,cyc)),'actual path / C9');
  for(let m=1;m<(1<<V.length);m++){
   let W=V.filter((_,i)=>m&(1<<i)),R=Array(W.length).fill(ONE);let a=graph(W,R,ehi);cert(a);stats.banks++;stats.relativeComparisons+=W.length**2;stats.primalDualBrute++;
  }
  examples[cyc?'C9FourDim':'P7']={V:V.map(v=>v.map(txt)),epsilon:txt(ehi),A,cert:cert(A)};
 }
 for(let j=0;j<12;j++){
  let V=[],R=[];
  for(let i=0;i<P.length;i++){V.push(P[i]);R.push(add(ONE,Q(i,1000000)));if((i+j)%3===0){V.push(rotate(P[i],Q(j+1,100000000)));R.push(add(ONE,Q(i+1,1000000)));}}
  let A=graph(V,R,ehi),ct=cert(A);assert(ct.classes===P.length,'literal clones');stats.banks++;stats.relativeComparisons+=V.length**2;stats.primalDualBrute++;stats.cloneBanks++;
 }
 // Rational C8 at .29769 within 4e-6 of the exact radical threshold.
 {
  let [z,h]=circle(Q(6566146,10000000)),[c,s]=circle(Q(414213562,1000000000)),V=[];
  for(let i=0;i<4;i++){let a=[ONE,Z],d=[c,s];for(let k=0;k<i;k++){a=[neg(a[1]),a[0]];d=[neg(d[1]),d[0]];}for(let v of [a,d])V.push([mul(h,v[0]),mul(h,v[1]),z]);}
  let A=graph(V,Array(8).fill(ONE),elo);assert(JSON.stringify(A)===JSON.stringify(expected(8,true))&&brute(A)===3&&A.every(r=>r.reduce((s,v)=>s+v,0)===3),'literal C8');
  examples.C8Lower={V:V.map(v=>v.map(txt)),epsilon:txt(elo),integer:3,fractional:'8/3',gap:'9/8'};
 }
 return {bern:c,stats,examples,criticalBracket:[txt(elo),txt(ehi)],lowerChecks:64};
}


function dgraph(V,r,e){
 let n=V.length,A=V.map((v,i)=>V.map((w,j)=>{
  assert(eq(dot(v,v),ONE),'unit');
  const diff=minus(scale(v,r[i]),scale(w,r[j])),d=dot(diff,diff),yes=cmp(d,mul(sq(sub(ONE,e)),sq(r[i])))<=0;
  if(!yes)assert(cmp(d,mul(sq(add(ONE,e)),sq(r[i])))>=0,'directed relative margin');
  let p=scale(v,div(ONE,r[i])),q=scale(w,div(ONE,r[j])),dd=dot(minus(p,q),minus(p,q));
  assert(eq(div(dd,dot(q,q)),div(d,sq(r[i]))),'original true distance ratio');
  return yes?1:0;
 }));return A;
}
function dcert(V,r,A,e){
 let n=A.length,R=div(add(ONE,e),sub(ONE,e)),M=sub(TWO,e),r0=Q(107,100),
 mutual=(i,j)=>A[i][j]&&A[j][i],ratio=(i,j)=>div(maxQ(r[i],r[j]),minQ(r[i],r[j])),
 stats={oneWay:0,downNontrans:0,dominanceChecks:0,wideDeletions:0,twinDeletions:0,componentArcPairs:0,dagTransit:0,sourceComponents:0,mutualPaths:0,mutualCycles:0};
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
  if(A[i][j]&&!A[j][i]){assert(cmp(r[i],r[j])>0&&cmp(div(r[i],r[j]),R)>=0,'literal one-way ratio');stats.oneWay++;}
  if(mutual(i,j))assert(cmp(ratio(i,j),M)<=0,'mutual ratio');
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)
 if(A[i][j]&&A[j][k]&&!A[i][k]&&cmp(r[i],r[k])>=0){
  assert(mutual(i,j)&&mutual(j,k)&&!A[k][i]&&cmp(ratio(i,j),r0)<0&&cmp(ratio(j,k),r0)<0,'actual downward nontransitive chain lemma');
  stats.downNontrans++;
 }
 let left=Array.from({length:n},(_,i)=>i),deleted=[];
 while(true){
  let pair=null;
  outer:for(let i of left)for(let j of left)if(i!==j&&cmp(r[i],r[j])>=0&&mutual(i,j)){
   let wide=cmp(ratio(i,j),r0)>=0,twin=left.every(k=>mutual(i,k)===mutual(j,k));
   if(wide||twin){pair=[i,j,wide];break outer;}
  }
  if(!pair)break;const [i,j,wide]=pair;
  for(let k=0;k<n;k++){
   // Wide/twin predicate for mutual graph is defined on current bank;
   // column/row implication is required on current labels only. Original
   // deleted rows/columns lift by transitive dominance links.
   if(left.includes(k)){assert(A[i][k]>=A[j][k]&&A[k][i]<=A[k][j],'literal current dominance');stats.dominanceChecks+=2;}
  }
  if(wide)stats.wideDeletions++;else stats.twinDeletions++;
  left=left.filter(x=>x!==j);deleted.push([j,i,wide?'wide':'twin']);
 }
 let H=left.map(i=>left.map(j=>mutual(i,j)?1:0)),adj=H.map((row,i)=>row.flatMap((v,j)=>v&&i!==j?[j]:[]));
 assert(adj.every(r=>r.length<=2),'mutual components maxdegree 2');
 assert(new Set(H.map(r=>r.join(''))).size===H.length,'no mutual twins');
 let seen=new Set(),comps=[],orders=[],cycs=[];
 for(let s=0;s<left.length;s++)if(!seen.has(s)){
  let todo=[s],cc=[];seen.add(s);
  while(todo.length){let a=todo.pop();cc.push(a);for(let v of adj[a])if(!seen.has(v)){seen.add(v);todo.push(v);}}
  let e=cc.find(i=>adj[i].length<=1),cycle=e===undefined;
  assert(!cycle||cc.length===9,'mutual cycle only 9');
  if(cycle)stats.mutualCycles++;else stats.mutualPaths++;
  let ord=[],at=cycle?s:e,prev=-1;
  while(ord.length<cc.length){ord.push(left[at]);let next=adj[at].find(v=>v!==prev&&(!cycle||v!==s));if(next===undefined)break;prev=at;at=next;}
  assert(ord.length===cc.length,'actual path/cycle traversal');
  let labels=cc.map(i=>left[i]);
  for(let i of labels)for(let j of labels)assert(A[i][j]===A[j][i],'no one-way within mutual component');
  comps.push(labels);orders.push(ord);cycs.push(cycle);
 }
 const D=comps.map((C,i)=>comps.map((E,j)=>{
  if(i===j)return 0;
  let edge=A[C[0]][E[0]];
  for(let p of C)for(let q of E){assert(A[p][q]===edge,'actual complete intercomponent incidence');
   if(edge){assert(cmp(r[p],r[q])>0&&!A[q][p],'strict downward component');stats.componentArcPairs++;}
  }return edge;
 }));
 for(let i=0;i<D.length;i++)for(let j=0;j<D.length;j++)if(D[i][j])for(let k=0;k<D.length;k++)if(D[j][k]){
  assert(D[i][k],'literal component transitivity');stats.dagTransit++;
 }
 let sources=D.flatMap((r,i)=>D.every(a=>!a[i])?[i]:[]),primal=[],dual=[];
 stats.sourceComponents=sources.length;
 for(let i of sources){let a=orders[i];for(let k=0;k<a.length;k+=3){primal.push(a[Math.min(k+1,a.length-1)]);dual.push(a[k]);}}
 for(let j=0;j<n;j++)assert(primal.some(i=>A[i][j]),'lifted original primal cover');
 for(let i=0;i<n;i++)assert(dual.reduce((s,j)=>s+A[i][j],0)<=1,'lifted original dual load');
 assert(primal.length===dual.length&&brute(A)===primal.length,'original exact prices');
 return {primal,dual,left,deleted,comps,D,sources,stats};
}
function run(){
 let sym=symRun(),e=Q(2977,10000),elo=Q(29769,100000),eps=elo,
     a=sub(ONE,eps),alpha=sub(ONE,sq(a)),b=add(ONE,eps),M=add(ONE,a),R=div(b,a),r0=Q(107,100),
     smin=div(add(sub(sq(b),ONE),sq(alpha)),mul(TWO,sub(ONE,alpha)));
 assert(cmp(R,Q(1847,1000))>0&&cmp(M,Q(1703,1000))<0&&cmp(div(M,R),Q(922,1000))<0&&cmp(smin,Q(953,1000))>0,'uniform radial constants');
 let pow9=ONE;for(let i=0;i<9;i++)pow9=mul(pow9,r0);
 assert(cmp(pow9,Q(1847,1000))<0&&cmp(mul(HALF,add(r0,div(alpha,r0))),Q(771,1000))>0,'ratio path bounds and wide edge');
 const stats={banks:0,relativeAndOriginalComparisons:0,primalDualBrute:0,oneWay:0,downNontrans:0,dominanceChecks:0,wideDeletions:0,twinDeletions:0,componentArcPairs:0,dagTransit:0,sourceComponents:0,mutualPaths:0,mutualCycles:0},examples={};
 function test(V,r,save=null){
  let A=dgraph(V,r,e),D=dcert(V,r,A,e);stats.banks++;stats.relativeAndOriginalComparisons+=V.length*V.length;stats.primalDualBrute++;
  for(let k of Object.keys(D.stats))stats[k]+=D.stats[k];
  if(save)examples[save]={V:V.map(v=>v.map(txt)),r:r.map(txt),A,D};return D;
 }
 // Literal one-way EDGE WITHIN initial mutual component; wide-edge reduction is essential.
 const P=[ONE,Z,Z],N=[Q(-1),Z,Z];let V=[P,P,P],r=[ONE,Q(3,5),Q(9,25)];
 let d=test(V,r,'wideMutualInitialMixed');assert(d.deleted.length>0&&d.primal.length===1,'mixed wide mutual');
 for(let m=1;m<8;m++){let ids=[0,1,2].filter(i=>m&(1<<i));test(ids.map(i=>V[i]),ids.map(i=>r[i]));}
 // Two opposite groups, each with a near-twin and a wide directed/mutual hierarchy.
 V=[];r=[];
 for(let v of [P,N])for(let [rad,rot] of [[ONE,Z],[Q(3,5),Z],[Q(6001,10000),Q(1,1000000)],[Q(9,25),Z]]){
  V.push(rotate(v,rot));r.push(rad);
 }
 test(V,r,'twoFamiliesDirectedMixed');
 for(let m=1;m<256;m++){let ids=V.flatMap((_,i)=>m&(1<<i)?[i]:[]);test(ids.map(i=>V[i]),ids.map(i=>r[i]));}
 // Literal path with differing radii and H-twin clones, all near the same scale.
 let P7=[[ONE,Z,Z]];for(let i=1;i<7;i++)P7.push(rotate(P7[i-1],Q(37,100)));
 for(let m=1;m<128;m++){let ids=P7.flatMap((_,i)=>m&(1<<i)?[i]:[]);test(ids.map(i=>P7[i]),ids.map(i=>add(ONE,Q(i,1000000))));}
 V=[];r=[];
 for(let i=0;i<7;i++){V.push(P7[i]);r.push(add(ONE,Q(i,1000000)));if(i%2===0){V.push(rotate(P7[i],Q(1,10000000)));r.push(add(ONE,Q(i+1,1000000)));}}
 test(V,r,'mixedRadiiPathClones');
 // Four-dimensional cycle (real, not abstract).
 let [h,z]=circle(Q(66849,1000000)),az=[0,363970,839100,1732051,5671282,-5671282,-1732051,-839100,-363970].map(k=>Q(k,1000000));
 let C9=az.map(t=>{let[c,s]=circle(t);return [mul(h,c),mul(h,s),mul(z,sub(sq(c),sq(s))),mul(z,mul(TWO,mul(c,s)))];});
 test(C9,C9.map((_,i)=>add(ONE,Q(i,1000000))),'unequalRadiiC9');
 for(let m=1;m<512;m++){let ids=C9.flatMap((_,i)=>m&(1<<i)?[i]:[]);test(ids.map(i=>C9[i]),ids.map(i=>add(ONE,Q(i,1000000))));}
 return {stats,examples,symmetricControls:sym,radiusConstants:{oneWay:txt(R),M:txt(M),sMin:txt(smin),r0pow9:txt(pow9)}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
