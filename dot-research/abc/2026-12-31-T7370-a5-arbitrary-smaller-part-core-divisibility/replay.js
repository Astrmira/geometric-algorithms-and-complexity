
"use strict";
let stats={asserts:0,thresholdBanks:0,divisibleSharp:0,coincidentIntegerThreshold:0,nondivisibleGaps:0,coreSpanStocks:0,extraStocks:0,actualPoints:0,corePairs:0,crossPairs:0,smallPairs:0,realRankChecks:0};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=a=>a.reduce(add,R(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),neg=a=>R(-a[0],a[1]);
const O=R(1),Z=R(0),ids=n=>Array.from({length:n},(_,i)=>i);
function ass(x,s){stats.asserts++;if(!x)throw Error(s)}
function params(M,K){let a=R(M-1,2*M-1),b=R(M,2*M-1),T2=add(a,div(b,R(K)));return{a,b,T2}}
function diffGE(X,Y,z){let t=sub(sub(X,Y),sq(z));return cmp(t,Z)>=0&&cmp(sq(t),mul(R(4),mul(sq(z),Y)))>=0}
function fit(M,K,c,J){let {b,T2}=params(M,K);return diffGE(T2,div(b,R(K*c*J)),R(0))&&diffGE(mul(b,T2),div(sq(b),R(K*c*J)),b)}
function minC(M,K,J){let c=2;while(!fit(M,K,c,J)){c++;ass(c<100000,"finite threshold")}return c}
function rank(A){let B=A.map(r=>[...r]),n=B.length,m=B[0].length,t=0;for(let j=0;j<m&&t<n;j++){let k=B.findIndex((r,i)=>i>=t&&r[j][0]);if(k<0)continue;[B[k],B[t]]=[B[t],B[k]];let d=B[t][j];B[t]=B[t].map(x=>div(x,d));for(let i=t+1;i<n;i++)if(B[i][j][0]){let c=B[i][j];B[i]=B[i].map((x,u)=>sub(x,mul(c,B[t][u])))}t++}return t}
function actual(M,K,c,extra){let {a,b,T2}=params(M,K),J=K*Math.floor(M/K),d2=div(b,R(K*c*J)),P=ids(M).map(i=>ids(M).map(j=>sub(i===j?O:Z,R(1,M)))),Q=ids(K).map(i=>ids(M).map(j=>j>=J?Z:j%K===i?R(K-1):R(-1))),E=ids(K).map(i=>ids(K).map(j=>sub(i===j?O:Z,R(1,K)))),N0=c*M,N=N0+K,D0=1+c*(M-1);
 for(let p of Q)ass(!cmp(sum(p),Z)&&p.every(x=>cmp(x,R(-1))>=0),"actual score pattern");
 for(let i=0;i<K;i++)for(let j=0;j<K;j++)ass(!cmp(dot(Q[i],Q[j]),i===j?R(J*(K-1)):R(-J)),"actual group contrast dot");
 let mean=ids(M).map(i=>sum(Q.map(q=>q[i])));ass(mean.every(x=>!cmp(x,Z)),"exact small centroid");
 if(N<=140){let core=ids(N0).map(j=>{let w=Array(1+c*M+(extra?K:0)).fill(Z);w[0]=O;for(let i=0;i<M;i++)w[1+Math.floor(j/M)*M+i]=P[j%M][i];return w});let full=core.concat(ids(K).map(k=>{let w=Array(core[0].length).fill(Z);w[0]=O;if(extra){for(let i=0;i<K;i++)w[1+c*M+i]=E[k][i]}else for(let j=0;j<c;j++)for(let i=0;i<M;i++)w[1+j*M+i]=Q[k][i];return w}));
 ass(rank(core)===D0&&rank(full)===D0+(extra?K-1:0),"actual coefficient span");stats.realRankChecks++}
 for(let i=0;i<N0;i++)for(let j=i;j<N0;j++){let v=add(b,Math.floor(i/M)===Math.floor(j/M)?mul(b,dot(P[i%M],P[j%M])):Z);ass(!cmp(v,i===j?O:Math.floor(i/M)===Math.floor(j/M)?a:b),"core actual geometry");stats.corePairs++}
 for(let i=0;i<N0;i++)for(let j=0;j<K;j++){if(!extra){let q=dot(P[i%M],Q[j]);ass(cmp(q,R(-1))>=0,"cross normalized score");if(cmp(q,Z)<0)ass(diffGE(mul(b,T2),mul(mul(b,d2),sq(q)),b),"actual within core margin");else ass(cmp(mul(b,T2),sq(b))>=0,"positive cross");}stats.crossPairs++}
 for(let i=0;i<K;i++)for(let j=i;j<K;j++){let v=extra?add(b,mul(div(a,R(1-0)),div(dot(E[i],E[j]),R(K-1,K)))):add(T2,mul(R(c),mul(d2,dot(Q[i],Q[j]))));ass(i===j?cmp(v,O)===0:cmp(v,a)<=0,"actual small table");stats.smallPairs++}
 stats.actualPoints+=N;if(extra)stats.extraStocks++;else stats.coreSpanStocks++;return{M,K,c,extra,dimension:D0+(extra?K-1:0),sites:N}
}
let banks=[],thresholds=[];
for(let [M,K] of [[6,3],[8,4],[9,3],[10,5],[12,3],[12,4],[15,5],[20,4],[6,4],[7,3],[9,4],[11,5],[12,5],[14,4],[15,4],[16,8]]){let L=minC(M,K,M),U=minC(M,K,K*Math.floor(M/K));ass(L<=U,"necessary sufficient gap");if(M%K===0){ass(L===U,"divisible exact");stats.divisibleSharp++}else if(L===U)stats.coincidentIntegerThreshold++;else stats.nondivisibleGaps++;if(L>2){ass(!fit(M,K,L-1,M),"exact necessary lower");if((L-1)*M<130)banks.push(actual(M,K,L-1,true));}if(U*M<=260)banks.push(actual(M,K,U,false));thresholds.push({M,K,L,U});stats.thresholdBanks++}
console.log(JSON.stringify({stats,thresholds,banks},null,2));
