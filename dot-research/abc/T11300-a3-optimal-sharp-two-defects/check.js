function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}
function make(P){
 let n=P.length,E=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=0;b<a;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}
 let X=E.map(([a,b])=>E.reduce((m,[c,d],j)=>crossing(P,a,b,c,d)?m|(1n<<BigInt(j)):m,0n)),rows=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let H=0n;for(let u=0;u<n;u++)if(u!==s&&d2(P,u,t)<d2(P,s,t))H|=1n<<BigInt(id[s][u]);rows.push({s,t,H});}
 let maskBad=m=>rows.some(r=>!(r.H&~m)),good=[];let tests=0,sideTests=0,naiveFalse=0;
 for(let e=0;e<E.length;e++){
  let [a,b]=E[e],ok1=true,ok2=true,naive=true,elen=d2(P,a,b);
  for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!==t&&v!==a&&v!==b&&t!==a&&t!==b){let weak=Math.min(d2(P,a,t),d2(P,b,t))>=d2(P,v,t);
   if(crossing(P,a,b,v,t)&&weak)ok1=false;
   if(orient(P,a,b,v)*orient(P,a,b,t)<0&&weak){naive=false;let f=(P[t][0]-P[a][0])*(P[b][0]-P[a][0])+(P[t][1]-P[a][1])*(P[b][1]-P[a][1]);if(f>0&&f<elen)ok2=false;}tests++;}
  if(ok1!==ok2||ok1===maskBad(X[e]))throw Error('single criterion '+JSON.stringify({P,e:E[e],ok1,ok2,bad:maskBad(X[e])}));if(ok1&&!naive)naiveFalse++;good[e]=ok1;sideTests++;
 }
 return {P,n,E,id,X,rows,good,maskBad,tests,sideTests,naiveFalse};
}

function isqrt(n){if(n<0n)throw Error('negative');if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
let P=[[-17,12],[-19,8],[-12,-9],[15,-3],[-11,-11],[-11,3]],B=make(P),n=B.n,m=B.E.length,Q=1000000000n,lower=B.E.map(([a,b])=>isqrt(BigInt(d2(P,a,b))*Q*Q)),upper=B.E.map(([a,b],i)=>lower[i]*lower[i]===BigInt(d2(P,a,b))*Q*Q?lower[i]:lower[i]+1n),G=[[1,0],[2,0],[4,2],[5,1],[5,3],[5,4]],C=[[1,0],[4,2],[5,0],[5,1],[5,2],[5,3],[5,4]],id=B.id;
let mask=E=>E.reduce((m,[a,b])=>m|1n<<BigInt(id[a][b]),0n),g=mask(G),c=mask(C),L=(m,arr)=>arr.reduce((s,w,i)=>s+(m>>BigInt(i)&1n?w:0n),0n);
let gu=L(g,upper),cu=L(c,upper),minOther=null,minPlaneOther=null,all=0,plane=0;
for(let i=0;i<1<<m;i++){let M=BigInt(i);if(B.rows.some(r=>!(r.H&M)))continue;all++;let w=L(M,lower);if(M!==g){if(w<=gu)throw Error('cost gap U');if(minOther===null||w<minOther)minOther=w;}if(!B.X.every((x,i)=>!(M>>BigInt(i)&1n)||!(M&x)))continue;plane++;if(M!==c){if(w<=cu)throw Error('cost gap C');if(minPlaneOther===null||w<minPlaneOther)minPlaneOther=w;}}
if(B.rows.some(r=>!(r.H&g)||!(r.H&c))||!B.X.every((x,i)=>!(c>>BigInt(i)&1n)||!(c&x)))throw Error('target invalid');
let out={baseFeasible:all,planeFeasible:plane,Ulow:L(g,lower).toString(),Uupper:gu.toString(),UnoLow:minOther.toString(),Clow:L(c,lower).toString(),Cupper:cu.toString(),CnoLow:minPlaneOther.toString(),copies:0,rows:0,gabDefects:0,rngDefects:0,nearestGates:0,interblockTests:0,genericStocks:0,distinctDistances:0,orientationTests:0,perturbedLocalFeasible:0,perturbedLocalCostTests:0};
let rng=seedRand(7130221);
let Y=P.map(([x,y])=>[10*x+y,-x+10*y]),D=1000000n,V=Y.map(p=>p.map(BigInt));
function sd(P,a,b){let dx=P[a][0]-P[b][0],dy=P[a][1]-P[b][1];return dx*dx+dy*dy;}
for(let b of [1,2,3,5,10,20]){
let S=[],E=[];for(let k=0;k<b;k++){for(let [x,y] of V)S.push([x+D*BigInt(k),y]);for(let [i,j] of G)E.push([6*k+i,6*k+j]);if(k)E.push([6*(k-1)+3,6*k+1]);}
let A=S.map(()=>[]);for(let [i,j] of E){A[i].push(j);A[j].push(i);}
for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)if(i!==j){if(!A[i].some(k=>sd(S,k,j)<sd(S,i,j)))throw Error('glue nav');out.rows++;}
let q=0,r=0;for(let [i,j] of E){let d=sd(S,i,j);if(S.some((_,k)=>k!==i&&k!==j&&sd(S,i,k)+sd(S,j,k)<d))q++;if(S.some((_,k)=>k!==i&&k!==j&&sd(S,i,k)<d&&sd(S,j,k)<d))r++;}
if(q!==2*b||r!==2*b||E.length-S.length+1!==b)throw Error('glue defect');
out.gabDefects+=q;out.rngDefects+=r;
for(let i=0;i<b;i++)for(let j=i+1;j<b;j++){let a=6*i+3,c=6*j+1,v=sd(S,a,c);for(let x=6*i;x<6*i+6;x++)for(let y=6*j;y<6*j+6;y++){if((x!==a||y!==c)&&sd(S,x,y)<=v)throw Error('gate min');out.interblockTests++;}out.nearestGates++;}
for(let i=0;i<b-1;i++){let d=sd(S,6*i+3,6*(i+1)+1);for(let x=0;x<6*(i+1);x++)for(let y=6*(i+1);y<S.length;y++){if((x!==6*i+3||y!==6*(i+1)+1)&&sd(S,x,y)<=d)throw Error('cut unique minimum');}}
out.copies+=b;
let A0=S.map(p=>p.slice()),S1=null;for(let attempt=0;attempt<50;attempt++){let X=A0.map(([x,y])=>[x*1000000n+BigInt(rng(2001)-1000),y*1000000n+BigInt(rng(2001)-1000)]),seen=new Set(),ok=true;
 for(let i=0;i<X.length;i++)for(let j=0;j<i;j++){let d=sd(X,i,j).toString();if(seen.has(d))ok=false;seen.add(d);}
 if(!ok)continue;
 for(let i=0;i<X.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){let d=(X[j][0]-X[i][0])*(X[k][1]-X[i][1])-(X[j][1]-X[i][1])*(X[k][0]-X[i][0]);if(!d)ok=false;}
 if(ok){S1=X;out.distinctDistances+=seen.size;out.orientationTests+=X.length*(X.length-1)*(X.length-2)/6;break;}}
if(!S1)throw Error('generic perturb fail');out.genericStocks++;
for(let i=0;i<S1.length;i++)for(let j=0;j<S1.length;j++)if(i!==j&&!A[i].some(k=>sd(S1,k,j)<sd(S1,i,j)))throw Error('generic nav');
let q1=0;for(let [i,j] of E){let d=sd(S1,i,j);if(S1.some((_,k)=>k!==i&&k!==j&&sd(S1,i,k)+sd(S1,j,k)<d))q1++;}if(q1!==2*b)throw Error('generic sharp');
for(let i=0;i<b-1;i++){let d=sd(S1,6*i+3,6*(i+1)+1);for(let x=0;x<6*(i+1);x++)for(let y=6*(i+1);y<S1.length;y++)if((x!==6*i+3||y!==6*(i+1)+1)&&sd(S1,x,y)<=d)throw Error('generic cut unique min');}
for(let i=0;i<b;i++){
let v=S1.slice(6*i,6*i+6),Rs=[];for(let a=0;a<6;a++)for(let t=0;t<6;t++)if(a!==t){let M=0n;for(let u=0;u<6;u++)if(a!==u&&sd(v,u,t)<sd(v,a,t))M|=1n<<BigInt(id[a][u]);Rs.push(M);
for(let u=0;u<S1.length;u++)if(u<6*i||u>=6*i+6)if(sd(S1,u,6*i+t)<=sd(v,a,t))throw Error('outside local');}
let lbs=B.E.map(([a,b])=>isqrt(sd(v,a,b)*Q*Q)),ubs=lbs.map((x,i)=>x+1n),ub=L(g,ubs);
for(let M=0;M<1<<m;M++)if(Rs.every(r=>r&BigInt(M))){out.perturbedLocalFeasible++;if(BigInt(M)!==g){out.perturbedLocalCostTests++;if(L(BigInt(M),lbs)<=ub)throw Error('generic local cost');}}
}
}
console.log(JSON.stringify({out,P,G,C,Y,residualRows:B.rows.filter(r=>!(r.H&B.rows.filter(v=>(v.H&(v.H-1n))===0n).reduce((m,v)=>m|v.H,0n))).map(r=>({s:r.s,t:r.t,allow:B.E.filter((_,i)=>r.H>>BigInt(i)&1n)}))},null,2));