let assertions=0,banks=0,randomOutcomes=0,nonuniformBanks=0,physicalSphereBanks=0,conditionalDegreeChecks=0,secondMomentChecks=0,colorStarChecks=0,dependencyIndependenceChecks=0,weightedIncidenceChecks=0,leakageProbabilityChecks=0,actualTraceEdges=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

const V=(...x)=>x.map(q=>Array.isArray(q)?q:R(q));
function pow(x,n){let y=one;for(let i=0;i<n;i++)y=mul(y,x);return y;}
const msk=a=>a.reduce((m,i)=>m|(1<<i),0);
function count(x){let n=0;while(x){x&=x-1;n++;}return n;}
function sets(n){return Array.from({length:1<<n},(_,i)=>i);}
function check(N,E,p,physical=false){
 let nE=E.length,wp=E.map(e=>div(e.w,pow(sub(one,p),count(e.mask)))),degs=Array.from({length:N},(_,v)=>sum(E.filter(e=>e.mask&(1<<v)).map(e=>e.w))),mu=sum(degs),maxD=degs.reduce((x,y)=>cmp(x,y)>=0?x:y),rmax=Math.max(...E.map(e=>count(e.mask))),b=0,codeg=0;
 for(let [i,j] of choose(nE,2))b=Math.max(b,count(E[i].mask&E[j].mask));
 for(let [u,v] of choose(N,2))codeg=Math.max(codeg,E.filter(e=>(e.mask&(1<<u))&&(e.mask&(1<<v))).length);
 const Cdep=1+(rmax-1)*Math.max(0,codeg-1);
 for(let v=0;v<N;v++){
   let star=E.map((e,i)=>({m:e.mask^(1<<v),i})).filter(e=>E[e.i].mask&(1<<v)),colors=[];
   for(let e of star){let j=colors.findIndex(M=>(M&e.m)===0);if(j<0){j=colors.length;colors.push(0);}
     colors[j]|=e.m;e.color=j;}
   ok(colors.length<=Cdep,"actual star greedy dependency bound");
   for(let j=0;j<colors.length;j++){
     let group=star.filter(e=>e.color===j),used=0,joint=one;
     for(let e of group){ok((used&e.m)===0,"within-color conditional disjoint survival variables");used|=e.m;joint=mul(joint,pow(sub(one,p),count(e.m)));}
     ok(cmp(joint,pow(sub(one,p),count(used)))===0,"exact conditional joint survivor independence");dependencyIndependenceChecks++;
   }colorStarChecks++;
 }
 let Ey=z,Ey2=z,Ed=zero(N),Econd=zero(N),tot=z;
 for(let Rm of sets(N)){
   let prob=mul(pow(p,count(Rm)),pow(sub(one,p),N-count(Rm))),sur=E.map((e,i)=>((e.mask&Rm)===0)?i:-1).filter(i=>i>=0),
       d2=Array.from({length:N},(_,v)=>sum(sur.filter(i=>E[i].mask&(1<<v)).map(i=>wp[i]))),Y=sum(d2),
       Y2=sum(sur.map(i=>mul(wp[i],R(count(E[i].mask)))));
   ok(cmp(Y,Y2)===0,"literal adjusted weighted total incidence");weightedIncidenceChecks++;
   Ey=add(Ey,mul(prob,Y));Ey2=add(Ey2,mul(prob,sq(Y)));
   Ed=plus(Ed,scale(d2,prob));
   for(let v=0;v<N;v++)if(!(Rm&(1<<v)))Econd[v]=add(Econd[v],mul(prob,d2[v]));
   // Original weighted incidence identity for any sample, used in lower lemma.
   let inc=sum(E.map(e=>mul(e.w,R(count(e.mask&Rm))))),inc2=sum(degs.map((v,i)=>(Rm&(1<<i))?v:z));
   ok(cmp(inc,inc2)===0,"edge-weight and vertex-weight actual incidence equal");weightedIncidenceChecks++;
   tot=add(tot,prob);randomOutcomes++;
 }
 ok(cmp(tot,one)===0&&cmp(Ey,mu)===0,"exact probability and expected surviving incidence");
 for(let v=0;v<N;v++){
   ok(cmp(Ed[v],degs[v])===0&&cmp(div(Econd[v],sub(one,p)),div(degs[v],sub(one,p)))===0,"exact unconditional & conditional adjusted degrees");conditionalDegreeChecks++;
 }
 let formula=z;
 for(let i=0;i<nE;i++)for(let j=0;j<nE;j++){
   let ai=mul(E[i].w,R(count(E[i].mask))),aj=mul(E[j].w,R(count(E[j].mask))),over=count(E[i].mask&E[j].mask);
   formula=add(formula,div(mul(ai,aj),pow(sub(one,p),over)));
 }
 let Wp=wp.reduce((a,b)=>cmp(a,b)>=0?a:b);
 ok(cmp(Ey2,formula)===0,"exact weighted nonuniform overlap second moment");
 ok(cmp(Ey2,add(div(sq(mu),pow(sub(one,p),b)),mul(mul(R(rmax),Wp),mu)))<=0,"second moment bound with max overlap");secondMomentChecks++;
 banks++;if(new Set(E.map(e=>count(e.mask))).size>1)nonuniformBanks++;if(physical){physicalSphereBanks++;actualTraceEdges+=E.length;}
}
let B=[
 {N:7,edges:[[0,1],[1,2,4],[0,1,2,3],[4,5,6],[0,5],[1,5,6]]},
 {N:8,edges:[[0,1,2],[0,1,3],[1,2,4,5],[0,4,6],[2,6,7],[5,6],[0,2,7,4]]},
 {N:9,edges:[[0,1,2,3,4],[0,1],[3,4,5],[5,6,7,8],[2,7,8],[0,6,8],[1,4,5],[1,2,5,7]]}
];
for(let b of B)for(let p of [R(1,3),R(1,2),R(2,3)])check(b.N,b.edges.map((a,i)=>({mask:msk(a),w:R(2+i,1+i%3)})),p);
let stock=[V(0,0,0),V(1,0,0),V(0,1,0),V(1,1,0),V(0,0,1),V(1,0,1),V(0,1,1),V(1,1,1),V(2,1,0),V(0,2,1)];
let U=new Map();
for(let c of [V(0,0,0),V(1,0,0),V(0,1,1),V(1,1,1),V(R(1,2),R(1,2),R(1,2)),V(2,0,1)])for(let r of [R(3,4),R(5,4),R(3,2)]){
 let m=msk(stock.map((x,i)=>cmp(distance(x,c),sq(r))<0?i:-1).filter(i=>i>=0));
 if(count(m))U.set(m,{mask:m,w:R(1+U.size%5,1+U.size%3)});
}
for(let p of [R(1,3),R(1,2)])check(stock.length,[...U.values()],p,true);
// Exact random contamination conditional pair probabilities via full enumeration.
for(let N of [7,8,9])for(let e of [[0,1,2],[1,2,3],[0,3,4]])for(let retained of [e.slice(0,2),e]){
 let M=msk(e),D=msk(retained),outside=Array.from({length:N},(_,i)=>i).filter(i=>!(M&(1<<i)));
 for(let l=0;l<=Math.min(3,outside.length);l++){
   let adds=[...choose(outside.length,l)].map(ids=>msk(ids.map(i=>outside[i]))),A=adds.map(x=>D|x);
   for(let [u,v] of choose(N,2)){
      let b=(1<<u)|(1<<v),expected;
      if((D&b)===b)expected=one;
      else if((D&b)!==0){let missing=b^(D&b);expected=(M&missing)?z:R(l,outside.length);}
      else if(M&b)expected=z;
      else expected=R(l*(l-1),outside.length*(outside.length-1));
      let actual=R(A.filter(x=>(x&b)===b).length,A.length);ok(cmp(actual,expected)===0,"exact leakage pair probability with deleted original vertices");leakageProbabilityChecks++;
   }
 }
}
const result={banks,randomOutcomes,nonuniformBanks,physicalSphereBanks,conditionalDegreeChecks,secondMomentChecks,colorStarChecks,dependencyIndependenceChecks,weightedIncidenceChecks,leakageProbabilityChecks,actualTraceEdges,assertions};
console.log(JSON.stringify(result));
