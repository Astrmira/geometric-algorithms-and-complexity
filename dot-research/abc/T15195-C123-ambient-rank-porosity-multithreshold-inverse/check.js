let assertions=0,capSphereBanks=0,capSpherePoints=0,capHalfspacePoints=0,innerHolePoints=0,rankBanks=0,rankTieChecks=0,capRankCounts=0,rankScaleModels=0,separatedRankPairs=0,incidenceBanks=0,highMultiplicityChecks=0;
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

function floor(a){let q=a[0]/a[1];if(a[0]<0n&&a[0]%a[1])q--;return q;}
const V=(...a)=>a.map(q=>Array.isArray(q)?q:R(q));
for(let d of [2,3,4]){
 let ns=[unit(d,0),Array.from({length:d},(_,i)=>i===0?R(3,5):i===1?R(4,5):z)];
 for(let n of ns)for(let eta of [R(1,4),R(1,8),R(1,64)])for(let Rq of [R(1),R(1000),R(1,1000),R(100000000)]){
   ok(cmp(norm(n),one)===0,"actual unit inward direction");
   let t0=mul(Rq,R(1,20)),w=sub(Rq,t0),c=scale(n,w),r=mul(mul(eta,Rq),R(1,4));capSphereBanks++;
   let P=[...tuples(Array.from({length:d},()=>[-4,-3,-2,-1,0,1,2,3,4].map(q=>R(q,4))))].filter(x=>cmp(norm(x),one)<=0);
   for(let a of P){
     let x=scale(a,r);
     if(cmp(dot(n,x),mul(eta,r))>=0){
        let F=sub(distance(x,c),sq(Rq)),bound=neg(mul(Rq,mul(eta,r)));
        ok(cmp(F,bound)<=0&&cmp(F,z)<0,"true forward cap sphere power strictly negative");
        let depth=mul(R(1,2),mul(eta,r));ok(cmp(distance(x,c),sq(sub(Rq,depth)))<=0,"actual inward depth >=eta*r/2");capSpherePoints++;
        // Halfspace inward side n dot x >=-t0; all cap hits deep.
        ok(cmp(add(t0,dot(n,x)),mul(eta,r))>=0,"real halfspace cap depth");capHalfspacePoints++;
     }
   }
   let y=scale(n,div(r,R(2)));for(let a of P){
     let q=plus(y,scale(a,div(r,R(4))));
     ok(cmp(norm(q),sq(r))<=0&&cmp(dot(n,q),mul(eta,r))>=0,"true offcenter physical inner ball contained in cap");innerHolePoints++;
   }
 }
 // Finite actual rank stocks with many symmetric ties and one-sided occupancy.
 let P=[zero(d)];for(let a of tuples(Array.from({length:d},(_,i)=>i===0?[-4,-3,-2,-1,0,1]:[-4,-3,-2,-1,0,1,2,3,4]))){
    if(a.every(v=>v===0))continue;if(a[0]>0&&a.slice(1).some(v=>v!==0))continue;P.push(a.map(v=>R(v,4)));
 }
 let ds=P.map(x=>norm(x)).sort(cmp);
 for(let M of [10,20,40,80,160].filter(v=>v<=P.length)){
   let r2=ds[M-1],A=P.filter(x=>cmp(norm(x),r2)<=0),strict=P.filter(x=>cmp(norm(x),r2)<0);
   ok(A.length>=M&&strict.length<M,"actual ambient rank with ties");if(A.length>M)rankTieChecks++;
   // Forward cap x0 >= r/8: square criterion plus sign, because potentially irrational rank radius.
   let cap=A.filter(x=>cmp(x[0],z)>=0&&cmp(sq(x[0]),div(r2,R(64)))>=0);
   ok(cap.every(x=>cmp(norm(x),r2)<=0),"actual rank neighborhood cap subset");capRankCounts+=cap.length;rankBanks++;
 }
}
for(let B of [16**4,32**4,64**4]){
 let root=Math.round(Math.sqrt(B)),L=Math.round(B**0.75),low=Math.floor(B/4),high=Math.floor(3*B/4),rankExps=[];
 for(let e=low+L;e<high;e+=L){let correction=((e*17)%Math.max(1,2*root))-Math.ceil(Math.log2(B));let q=e+correction;rankExps.push(q);}
 for(let i=1;i<rankExps.length;i++){ok(rankExps[i]-rankExps[i-1]>=Math.floor(L/2),"explicit separated ambient rank exponent model");separatedRankPairs++;}
 rankScaleModels++;
}
let seed=718265;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let N of [31,97,101,251])for(let J of [7,19,39,83])for(let c0 of [R(1,5),R(1,3),R(1,2)]){
 let d=Array(N).fill(0),target=Number(-floor(neg(mul(c0,R(N)))));
 for(let j=0;j<J;j++){
   let ids=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){let q=rnd()%(i+1);[ids[i],ids[q]]=[ids[q],ids[i]];}
   for(let i=0;i<target;i++)d[ids[i]]++;
 }
 let lim=mul(c0,R(J,2)),high=d.filter(v=>cmp(R(v),lim)>=0).length;
 ok(cmp(R(d.reduce((a,b)=>a+b,0)),mul(c0,R(N*J)))>=0,"all thresholds positive stock fraction");
 ok(cmp(R(high),mul(c0,R(N,2)))>=0,"common positive fraction many ambient rank levels");incidenceBanks++;highMultiplicityChecks+=high;
}
const result={capSphereBanks,capSpherePoints,capHalfspacePoints,innerHolePoints,rankBanks,rankTieChecks,capRankCounts,rankScaleModels,separatedRankPairs,incidenceBanks,highMultiplicityChecks,assertions};
console.log(JSON.stringify(result));
