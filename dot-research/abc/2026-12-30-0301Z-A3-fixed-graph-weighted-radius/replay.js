/* Weighted order-stability and proper-crossing radius exact polygon certificates. */
const assert=x=>{if(!x)throw Error("assert")},add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,c)=>a.map(x=>x*c),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],o=(a,b,c)=>cross(sub(b,a),sub(c,a)),max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,abs=x=>x<0n?-x:x,less=(a,b)=>a[0]*b[1]<b[0]*a[1],eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
function hull(P){let I=P.map((_,i)=>i).sort((i,j)=>P[i][0]===P[j][0]?P[i][1]<P[j][1]?-1:P[i][1]>P[j][1]?1:0:P[i][0]<P[j][0]?-1:1),lo=[],hi=[];for(let i of I){while(lo.length>=2&&o(P[lo.at(-2)],P[lo.at(-1)],P[i])<=0n)lo.pop();lo.push(i)}for(let i of [...I].reverse()){while(hi.length>=2&&o(P[hi.at(-2)],P[hi.at(-1)],P[i])<=0n)hi.pop();hi.push(i)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
function orderRadius(P,W){let pairs=[[0,1],[0,2],[1,2]],den=pairs.reduce((z,[i,j])=>z*(W[i]+W[j]),1n),K=[];for(let [i,j] of pairs){let p=mul(sub(P[i],P[j]),den/(W[i]+W[j]));K.push(p,mul(p,-1n))}
let H=hull(K),best=null,edge=null;for(let i=0;i<H.length;i++){let a=K[H[i]],b=K[H[(i+1)%H.length]],cr=cross(a,b);assert(cr>0n);let d=[cr*cr,den*den*sq(sub(b,a))];if(!best||less(d,best)){best=d;edge=[a,b]}}
let [a,b]=edge,v=sub(b,a),N=[v[1],-v[0]],support=dot(N,a);assert(support>0n&&K.every(p=>dot(N,p)<=support));
let lo=P.map((p,i)=>den*dot(N,p)-W[i]*support).reduce(max),hi=P.map((p,i)=>den*dot(N,p)+W[i]*support).reduce(min);assert(lo<=hi);
let D=den*sq(N),witness=P.map((p,i)=>{let z=add(mul(p,D),mul(N,lo-den*dot(N,p)));assert(dot(N,z)===lo*sq(N));assert(sq(sub(z,mul(p,D)))*best[1]<=W[i]*W[i]*best[0]*D*D);return z});
assert(o(...witness)===0n);
if(W.every(w=>w===W[0])){let cr=o(...P),d=pairs.map(([i,j])=>sq(sub(P[i],P[j]))).reduce(max);assert(eq(best,[cr*cr,4n*W[0]*W[0]*d]))}
return {radius2:best.map(String),hullSize:H.length,projDen:String(D),projection:witness.map(p=>p.map(String))}}
function crossingRadius(P,W){let corners=[[0,2],[0,3],[1,2],[1,3]],weights=corners.map(([i,j])=>W[i]+W[j]),den=weights.reduce((a,b)=>a*b,1n),K=corners.map(([i,j],u)=>mul(sub(P[i],P[j]),den/weights[u]));let best=null,closest=null;
for(let i=0;i<4;i++)for(let j=i;j<4;j++){let a=K[i],b=K[j],d=sub(b,a),ds=sq(d),num=ds?max(0n,min(ds,-dot(a,d))):0n,theta=ds||1n,V=add(mul(a,theta-num),mul(b,num)),val=[sq(V),den*den*theta*theta];if(!best||less(val,best)){best=val;closest={i,j,num,theta,V}}}
let {i,j,num,theta,V}=closest;assert(best[0]>0n);for(let p of K)assert(dot(V,sub(mul(p,theta),V))>=0n,"projection certificate");
let li=(theta-num)*weights[j],lj=num*weights[i],L=li+lj,alpha=li*BigInt(corners[i][0])+lj*BigInt(corners[j][0]),beta=li*BigInt(corners[i][1]-2)+lj*BigInt(corners[j][1]-2);
assert(L>0n&&alpha>=0n&&alpha<=L&&beta>=0n&&beta<=L);
let y=add(mul(P[0],L-alpha),mul(P[1],alpha)),z=add(mul(P[2],L-beta),mul(P[3],beta)),diff=sub(z,y),w=(L-alpha)*W[0]+alpha*W[1]+(L-beta)*W[2]+beta*W[3];assert(eq(best,[sq(diff),w*w]));
let witness=P.map((p,i)=>add(mul(p,w),mul(diff,(i<2?1n:-1n)*W[i])));for(let i=0;i<4;i++)assert(sq(sub(witness[i],mul(P[i],w)))*best[1]===W[i]*W[i]*best[0]*w*w);
let Y=add(mul(witness[0],L-alpha),mul(witness[1],alpha)),Z=add(mul(witness[2],L-beta),mul(witness[3],beta));assert(Y.every((a,i)=>a===Z[i]));
let interior=alpha>0n&&alpha<L&&beta>0n&&beta<L;if(interior)assert(cross(sub(witness[1],witness[0]),sub(witness[3],witness[2]))===0n,"threshold proper crossing");
return {radius2:best.map(String),params:[String(alpha),String(beta),String(L)],witnessDen:String(w),witness:witness.map(p=>p.map(String)),interior}}
let seed=913451;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function pts(n){let P=[];while(P.length<n){let p=[BigInt(rnd(101)-50),BigInt(rnd(103)-51)];if(!P.some(q=>p[0]===q[0]&&p[1]===q[1]))P.push(p)}return P}
function weights(n,b){return Array.from({length:n},()=>b%3===0?1n:BigInt(1+rnd(8)))}
let OR=[],CR=[];while(OR.length<600){let P=pts(3);if(!o(...P))continue;let W=weights(3,OR.length);OR.push({P:P.map(p=>p.map(String)),W:W.map(String),R:orderRadius(P,W)})}
while(CR.length<600){let P=pts(4),ok=true;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)if(!o(P[i],P[j],P[k]))ok=false;if(!ok||o(P[0],P[1],P[2])*o(P[0],P[1],P[3])<0n&&o(P[2],P[3],P[0])*o(P[2],P[3],P[1])<0n)continue;let W=weights(4,CR.length);CR.push({P:P.map(p=>p.map(String)),W:W.map(String),R:crossingRadius(P,W)})}
// Explicit proper-crossing threshold and navigation attainment controls.
let P0=[[-10n,0n],[10n,0n],[0n,1n],[0n,10n]],W0=[1n,1n,1n,1n],C0=crossingRadius(P0,W0);assert(eq(C0.radius2.map(BigInt),[1n,4n]));
for(let order of [[0,2,1,3],[0,3,1,2]])assert(less([1n,4n],crossingRadius(order.map(i=>P0[i]),W0).radius2.map(BigInt)));
let nearestSq=null;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let z=sq(sub(P0[i],P0[j]));nearestSq=nearestSq===null?z:min(nearestSq,z)}assert(nearestSq===81n);
let Q=[[ -100n,5n],[100n,5n],[0n,4n],[0n,100n]]; // scale 10, movements .5/.6
assert(o(Q[0],Q[1],Q[2])*o(Q[0],Q[1],Q[3])<0n&&o(Q[2],Q[3],Q[0])*o(Q[2],Q[3],Q[1])<0n);
// Row with s=-3, t=0, u=1, weights (2,1,1); first failure at epsilon 2/5.
let xp=[-11n,-2n,7n];assert(abs(xp[0]-xp[1])===abs(xp[2]-xp[1])&&abs(xp[0]+15n)===4n&&abs(xp[1])===2n&&abs(xp[2]-5n)===2n);
let P1=[[-2n,-1n],[2n,-2n],[-1n,3n],[1n,1n]],W1=[1n,2n,3n,1n],C1=crossingRadius(P1,W1);assert(eq(C1.radius2.map(BigInt),[1n,1n])); // midpoint parameters both interior, threshold adjusted segments collinear
let midY=add(P1[0],P1[1]),midZ=add(P1[2],P1[3]);assert(midY[0]===midZ[0]&&abs(midZ[1]-midY[1])===W1.reduce((a,b)=>a+b,0n));
let Q1=P1.map((p,i)=>[p[0],p[1]+(i<2?1n:-1n)*W1[i]]);assert(Q1.every(p=>p[1]===0n));
let result={order:OR,crossing:CR,weightedInteriorThreshold:{P:P1.map(p=>p.map(String)),W:W1.map(String),radius2:C1.radius2,midpointParameters:["1/2","1/2"],adjusted:Q1.map(p=>p.map(String))},completePlaneK4:{P:P0.map(p=>p.map(String)),navigationRadius:"9/2",crossingRadius2:C0.radius2,properAtRadius:"3/5",Q:Q.map(p=>p.map(String)),scale:"10"},weightedRow:{nominal:["-3","0","1"],weights:["2","1","1"],firstFailureRadius:"2/5",perturbedNumerators:xp.map(String),scale:"5"}};
function hash(x){let h=14695981039346656037n,s=JSON.stringify(x),mask=(1n<<64n)-1n;for(let i=0;i<s.length;i++){h^=BigInt(s.charCodeAt(i));h=h*1099511628211n&mask}return h.toString(16).padStart(16,"0")}
let summary={orderBanks:OR.length,crossingBanks:CR.length,constantWeightBanks:OR.filter(x=>x.W.every(w=>w==="1")).length,randomInteriorParameterWitnesses:CR.filter(x=>x.R.interior).length,orderHullSizes:[4,6].map(k=>[k,OR.filter(x=>x.R.hullSize===k).length]),orderHash:hash(OR),crossingHash:hash(CR),fullHash:hash(result),orderSamples:[0,1,199,599].map(i=>OR[i]),crossingSamples:[0,1,199,599].map(i=>CR[i]),weightedInteriorThreshold:result.weightedInteriorThreshold,completePlaneK4:result.completePlaneK4,weightedRow:result.weightedRow};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(process.argv.includes("--full")?result:summary,null,2));else{store("A3WeightedRadiusResult",result);store("A3WeightedRadiusSummary",summary);text(summary)}
