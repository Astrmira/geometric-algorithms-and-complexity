
"use strict";
let stats={asserts:0,thresholdBanks:0,sharpEven:0,oddBounds:0,actualStocks:0,actualPoints:0,coreGramChecks:0,fullPairChecks:0,rankChecks:0,strictBelowBanks:0,extraDimStocks:0};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),neg=a=>R(-a[0],a[1]),sum=a=>a.reduce(add,R(0)),str=a=>a.map(String);
function ass(x,s){stats.asserts++;if(!x)throw Error(s)}
const Z=R(0),O=R(1),ids=n=>Array.from({length:n},(_,i)=>i);
function diffSqrtGE(X,Y,z){ // sqrt X - sqrt Y >= z, z>=0
 ass(cmp(X,Z)>=0&&cmp(Y,Z)>=0&&cmp(z,Z)>=0,"sqrt domain");let t=sub(sub(X,Y),sq(z));return cmp(t,Z)>=0&&cmp(sq(t),mul(R(4),mul(sq(z),Y)))>=0}
function params(M){let a=R(M-1,2*M-1),b=R(M,2*M-1),T2=mul(R(1,2),add(O,a));return{a,b,T2}}
function fit(M,c,K){let {b,T2}=params(M),d2=div(b,R(2*c*K));return diffSqrtGE(T2,b,R(0))&&diffSqrtGE(mul(b,T2),mul(b,d2),b)}
function minC(M,K){for(let c=2;c<=1000;c++)if(fit(M,c,K))return c;throw Error("threshold")}
function rank(A){let B=A.map(r=>[...r]),n=B.length,m=B[0].length,t=0;for(let j=0;j<m&&t<n;j++){let k=B.findIndex((r,i)=>i>=t&&r[j][0]);if(k<0)continue;[B[k],B[t]]=[B[t],B[k]];let d=B[t][j];B[t]=B[t].map(x=>div(x,d));for(let i=t+1;i<n;i++)if(B[i][j][0]){let c=B[i][j];B[i]=B[i].map((x,u)=>sub(x,mul(c,B[t][u])))}t++}return t}
function actual(M,c,extra){let {a,b,T2}=params(M),K=M-M%2,d2=div(b,R(2*c*K)),D=1+c*M+(extra?1:0),P=[],groups=[];
 // Store coordinate as rational coefficient and exact squared radical scale for each shared class.
 for(let g=0;g<c;g++)for(let i=0;i<M;i++){let v=Array(D).fill(Z);v[0]=O;for(let j=0;j<M;j++)v[1+g*M+j]=sub(i===j?O:Z,R(1,M));P.push({v,kind:0,g});groups.push(g)}
 for(let q of [1,-1]){let v=Array(D).fill(Z);v[0]=O;if(extra)v[D-1]=R(q);else for(let g=0;g<c;g++)for(let j=0;j<M;j++)v[1+g*M+j]=R(j===K?0:q*(j%2?1:-1));P.push({v,kind:1,g:c});groups.push(c)}
 let dotR=(v,w,from,to)=>sum(v.slice(from,to).map((x,j)=>mul(x,w[from+j]))),core=P.slice(0,c*M).map(p=>p.v);
 if(c*M<=110){ass(rank(core)===1+c*(M-1),"actual core span rank");ass(rank(P.map(p=>p.v))===1+c*(M-1)+(extra?1:0),"actual augmented rank");stats.rankChecks++}
 for(let i=0;i<P.length;i++)for(let j=i;j<P.length;j++){let x=P[i],y=P[j],v=x.v,w=y.v;if(x.kind===0&&y.kind===0){let d=mul(b,dotR(v,w,0,D));ass(cmp(d,i===j?O:x.g===y.g?a:b)===0,"actual core dot");stats.coreGramChecks++}
 else if(x.kind===1&&y.kind===1){let d=extra?add(b,mul(a,dotR(v,w,D-1,D))):add(T2,mul(d2,dotR(v,w,1,D)));ass(i===j?cmp(d,O)===0:cmp(d,a)<=0,"actual small pair");}
 else{let intr=dotR(v,w,1,D);if(extra){ass(cmp(intr,Z)===0,"extra orthogonal");}else{ass(cmp(intr,R(-1))>=0&&cmp(intr,O)<=0,"balanced simplex score");ass(diffSqrtGE(mul(b,T2),mul(mul(b,d2),sq(intr)),b),"true cross dot");}}
 stats.fullPairChecks++;}
 stats.actualStocks++;stats.actualPoints+=P.length;if(extra)stats.extraDimStocks++;
}
let out=[];
for(let M=3;M<=25;M++){
 let lo=minC(M,M),hi=minC(M,M-M%2);if(M%2===0){ass(lo===hi,"even exact");stats.sharpEven++}else stats.oddBounds++;
 if(lo>2){ass(!fit(M,lo-1,M),"strict under necessary");actual(M,lo-1,true);stats.strictBelowBanks++}
 actual(M,hi,false);if(M<=12)actual(M,hi+1,false);
 out.push({M,necessary:lo,sufficient:hi,coreDimension:1+hi*(M-1),exact:lo===hi});stats.thresholdBanks++;
}
ass(out.find(x=>x.M===4).necessary===9,"M4 9");ass(out.find(x=>x.M===6).necessary===4,"M6 4");ass(out.find(x=>x.M===8).necessary===3,"M8 3");ass(out.filter(x=>x.M>=9).every(x=>x.sufficient===2),"M9+ suffice c2");
console.log(JSON.stringify({stats,thresholds:out},null,2));
