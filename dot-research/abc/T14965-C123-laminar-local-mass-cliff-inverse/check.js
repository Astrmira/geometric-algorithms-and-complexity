let assertions=0,gridBanks=0,duplicateMemberships=0,repeatedLocations=0,laminarFamilies=0,distinctSets=0,tiers=0,maximalSets=0,ancestorChecks=0,splitChecks=0,physicalQueries=0,localTraceChecks=0,localRepairs=0,missQueries=0,crowdingChecks=0,biasedRepairChecks=0;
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
const pow2=j=>j>=0?R(1n<<BigInt(j)):R(1n,1n<<BigInt(-j));
const maskof=a=>a.reduce((m,i)=>m|(1n<<BigInt(i)),0n);
function count(a){let z=0;while(a){a&=a-1n;z++;}return z;}
const contained=(a,b)=>(a&b)===a;
function tier(m,p){let t=mul(R(m),p);if(cmp(t,one)<0)return -1;let j=0;while(cmp(t,pow2(j+1))>=0)j++;return j;}
function skeleton(raw,N,p){
 let U=[...new Set(raw)].filter(x=>x!==0n).map(x=>({x,m:count(x)}));
 duplicateMemberships+=raw.length-U.length;distinctSets+=U.length;
 for(let [i,j] of choose(U.length,2))ok((U[i].x&U[j].x)===0n||contained(U[i].x,U[j].x)||contained(U[j].x,U[i].x),"laminar exact label sets");
 let J=new Map();for(let q of U){q.j=tier(q.m,p);if(q.j>=0){if(!J.has(q.j))J.set(q.j,[]);J.get(q.j).push(q);}}
 let A=[];
 for(let [j,G] of J){let max=G.filter(q=>!G.some(w=>w.m>q.m&&contained(q.x,w.x)));
   let all=0n,total=0;for(let q of max){ok((all&q.x)===0n,"maximal tier pairwise disjoint");all|=q.x;total+=q.m;A.push(q);maximalSets++;}
   ok(total<=N&&cmp(mul(R(max.length),pow2(j)),mul(p,R(N)))<=0,"stock mass and tier count");
   for(let q of G){let a=max.find(x=>contained(q.x,x.x));ok(!!a&&a.m<2*q.m&&a.m>=q.m,"same-tier containing ancestor");ancestorChecks++;}
   tiers++;
 }
 laminarFamilies++;
 return {U,A};
}
function groups(P,levels,shift){let out=[];
 for(let j of levels){let L=pow2(j),M=new Map();for(let i=0;i<P.length;i++){
   // Third-grid shifts alternate with level parity so the parent grid is nested.
   let k=P[i].map((x,a)=>String(floor(sub(div(x,L),R((j%2===0?shift[a]:2*shift[a]%3),3))))).join(",");
   if(!M.has(k))M.set(k,[]);M.get(k).push(i);}
   for(let a of M.values())out.push(maskof(a));
 }
 return out;
}
let seed=26388183;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
let stocks=[];
for(let d of [2,3])for(let q=0;q<4;q++){
 let P=[];for(let i=0;i<24+8*q;i++)P.push(Array.from({length:d},()=>R((rnd()%81)-40,1n<<BigInt(rnd()%6))));
 // Add exact coincident labels at grid boundaries and a very distant point.
 for(let i=0;i<4;i++){P.push(P[i]);repeatedLocations++;}
 P.push(Array.from({length:d},(_,a)=>R(BigInt(a%2?-1:1)*(1n<<40n))));
 stocks.push(P);
 for(let sh of [Array(d).fill(0),Array.from({length:d},(_,i)=>(i+1)%3),Array(d).fill(2)]){
   let G=groups(P,Array.from({length:66},(_,i)=>i-8),sh);gridBanks++;
   for(let p of [R(1,2),R(1,3),R(1,5),R(1,11),R(1,29)])skeleton(G,P.length,p);
 }
}
for(let N of [15,63,127]){let U=[];for(let i=0;i<N;i++){let a=(1n<<BigInt(i+1))-1n;U.push(a,a,1n<<BigInt(i));}
 for(let p of [R(1,2),R(1,4),R(1,7),R(1,23)])skeleton(U,N,p);
}
function binom(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
for(let s=1;s<=10;s++)for(let t=0;t<=2*s;t++){
 let exact=R(binom(2*s-t,s),binom(2*s,s));ok(cmp(exact,pow2(-t))<=0,"exact partition probability");
 if(s<=6){let total=0n,success=0n;let hit=(1n<<BigInt(t))-1n;for(let L of choose(2*s,s)){total++;if((maskof(L)&hit)===0n)success++;}ok(cmp(exact,R(success,total))===0,"literal split enumeration");}
 splitChecks++;
}
function ceilR(r){return Number(-floor(neg(r)));}
for(let P of stocks){
 let d=P[0].length,N=P.length,raw=groups(P,Array.from({length:66},(_,i)=>i-8),Array(d).fill(0)),Q=[];
 for(let t=0;t<80;t++){let C=Array.from({length:d},()=>R((rnd()%21)-10,2)),rad=R(1+rnd()%15,2),e=Array.from({length:d},()=>R((rnd()%7)-3)),a=R((rnd()%15)-7),closed=t%2===0;
   let val=P.map(x=>t%3===0?cmp(dot(e,x),a):cmp(distance(x,C),sq(rad)));
   let M=maskof(val.map((v,i)=>closed?v<=0?i:-1:v<0?i:-1).filter(i=>i>=0));Q.push(M);physicalQueries++;
 }
 for(let p of [R(1,3),R(1,7),R(1,11)]){
   let {U,A}=skeleton(raw,N,p),S=0n;for(let i=0;i<N;i++)if(rnd()%Number(p[1])<Number(p[0]))S|=1n<<BigInt(i);
   let before=S;
   // Native finite-bank illustration only: use literal tier cutoff with a small constant,
   // then repair by adding one label per missed heavy explicit query trace.
   for(let a of A){let H=ceilR(div(R(a.j+1),p));for(let E of Q){let T=E&a.x;if(count(T)>=H&&(T&S)===0n){S|=T&(-T);localRepairs++;}}}
   ok(contained(before,S),"initial sample retained");
   for(let E of Q)if((E&S)===0n){missQueries++;for(let q of U){let h=count(E&q.x);if(q.j<0)ok(cmp(R(h),div(one,p))<0,"small stock trivial");else{
        let H=ceilR(div(R(q.j+1),p));ok(h<H,"actual missed query cube count via tier ancestor");
        // From h < ceil((j+1)/p) follows ph<j+1, while pm>=2^j.
        ok(cmp(mul(p,R(h)),R(q.j+1))<0&&cmp(mul(p,R(q.m)),pow2(q.j))>=0,"exact tier crowding implications");
        if(h>0){let ph=mul(p,R(h)),pm=mul(p,R(q.m));ok(cmp(pm,pow2(Number(floor(ph))-1))>=0,"dyadic exp lower on actual m");crowdingChecks++;}
     }localTraceChecks++;}}
 }
}
for(let j=0;j<20;j++)for(let t=1;t<=8;t++){
 let p=R(1,17),m=BigInt(t)*17n*(1n<<BigInt(j)),pm=mul(p,R(m));
 let cost=div(pm,mul(pm,mul(pm,pm)));ok(cmp(cost,mul(pm,pow2(-3*j)))<=0,"expected repair bound per node");biasedRepairChecks++;
}
const result={gridBanks,duplicateMemberships,repeatedLocations,laminarFamilies,distinctSets,tiers,maximalSets,ancestorChecks,splitChecks,physicalQueries,localTraceChecks,localRepairs,missQueries,crowdingChecks,biasedRepairChecks,assertions};
console.log(JSON.stringify(result));
