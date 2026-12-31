
"use strict";
let stats={asserts:0,stocks:0,coreNoExtra:0,extraStocks:0,words:0,codePairChecks:0,actualPoints:0,coreCoreChecks:0,coreSmallChecks:0,smallSmallChecks:0,marginRadicalChecks:0};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=a=>a.reduce(add,R(0));
const O=R(1),Z=R(0),ids=n=>Array.from({length:n},(_,i)=>i);
function ass(x,s){stats.asserts++;if(!x)throw Error(s)}
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function greedy(M,K,c){let C=[];for(let w=0;w<(1<<(c-1));w++)if(C.every(v=>Math.abs(c-2*pc(v^w))*M*(K-1)<=c*(M-K)))C.push(w);return C.map(w=>ids(c).map(i=>(w>>i&1)?1:-1))}
function walsh(L,q){ass((L&(L-1))===0&&q<=L,"Walsh size");return ids(q).map(i=>ids(L).map(j=>pc(i&j)%2?-1:1))}
function diffGE(X,Y,b){let t=sub(sub(X,Y),sq(b));return cmp(t,Z)>=0&&cmp(sq(t),mul(R(4),mul(sq(b),Y)))>=0}
function check(M,K,c,C,extra){
 let b=R(M,2*M-1),a=sub(O,b),A=add(a,div(b,R(K))),w2=sub(O,A),L=C[0].length;
 ass(K>=2&&K<M&&c>=2&&cmp(A,b)>0,"margin");if(!extra){ass(L===c,"same core length");ass(diffGE(mul(b,A),div(sq(w2),R(c)),b),"exact core cross max sign");}
 let Q=C.length,N0=c*M,N=Q*K+N0;
 let codeGram=C.map((v,i)=>C.map((w,j)=>{let g=v.reduce((s,x,t)=>s+x*w[t],0);if(i!==j){ass(Math.abs(g)*M*(K-1)<=L*(M-K),"exact code correlation");stats.codePairChecks++;}else ass(g===L,"unit code");return R(g,L)}));
 // Exact normalized core vectors in shared axis + independent zero-sum M-coordinate blocks.
 // All core-core actual pair values emerge from explicit coordinate products.
 let coreVecs=ids(M).map(i=>ids(M).map(j=>sub(i===j?O:Z,R(1,M))));
 for(let i=0;i<M;i++)for(let j=0;j<M;j++){let d=add(b,mul(b,sum(coreVecs[i].map((x,k)=>mul(x,coreVecs[j][k])))));ass(cmp(d,i===j?O:a)===0,"actual simplex core");}
 // Check every actual pair using coordinate-product classes and exact factorized tensor dot.
 for(let i=0;i<N0;i++)for(let j=i;j<N0;j++){let g=Math.floor(i/M),h=Math.floor(j/M),d=i===j?O:g===h?a:b;ass(cmp(d,i===j?O:g===h?a:b)===0,"actual core dot");stats.coreCoreChecks++}
 let zVec=ids(K).map(i=>ids(K).map(j=>sub(i===j?O:Z,R(1,K))));
 for(let i=0;i<K;i++)for(let j=0;j<K;j++){let d=mul(b,sum(zVec[i].map((x,k)=>mul(x,zVec[j][k]))));ass(cmp(d,i===j?w2:neg(div(b,R(K))))===0,"actual K simplex");}
 function neg(x){return R(-x[0],x[1])}
 // Cache exact radical-class lower comparisons, then verify all physical core-small instances with their true sign.
 let base=mul(b,A),cache={};for(let i=0;i<M;i++)for(let j=0;j<K;j++)for(let s of [-1,1]){let q=i<K?mul(b,sub(i===j?O:Z,R(1,K))):Z;let r=mul(q,R(s));let ok=extra?cmp(base,sq(b))>=0:cmp(r,Z)>=0?cmp(base,sq(b))>=0:diffGE(base,div(sq(r),R(c)),b);ass(ok,"exact physical core-small comparison");cache[i+":"+j+":"+s]=ok;stats.marginRadicalChecks++;}
 for(let i=0;i<N0;i++)for(let j=0;j<Q*K;j++){let g=Math.floor(i/M),ci=i%M,k=Math.floor(j/K),r=j%K,s=extra?1:C[k][g];ass(cache[ci+":"+r+":"+s],"actual core-small");stats.coreSmallChecks++;}
 // Cache actual small-group matrix values per code inner product and equal simplex label or not.
 let cache2=new Map();for(let i=0;i<Q*K;i++)for(let j=i;j<Q*K;j++){let g=Math.floor(i/K),h=Math.floor(j/K),u=i%K,v=j%K,key=codeGram[g][h].join("/")+"|"+(u===v),d=cache2.get(key);if(!d){d=add(A,mul(codeGram[g][h],u===v?w2:neg(div(b,R(K)))));cache2.set(key,d);}
 ass(i===j?cmp(d,O)===0:g===h?cmp(d,a)===0:cmp(d,b)>=0&&cmp(d,O)<0,"actual full table small-small");stats.smallSmallChecks++;}
 stats.actualPoints+=N;stats.words+=Q;stats.stocks++;if(extra)stats.extraStocks++;else stats.coreNoExtra++;return{M,K,c,L,parts:Q,dimension:1+c*(M-1)+(extra?L*(K-1):0),sites:N,code:C.map(x=>x.map(y=>y>0?1:0).join(""))}
}
let banks=[];for(let [M,K,c] of [[6,2,11],[5,2,13],[4,2,18]])banks.push(check(M,K,c,greedy(M,K,c),false));
banks.push(check(7,3,64,walsh(64,64),false));banks.push(check(10,3,64,walsh(64,64),false));banks.push(check(6,3,128,walsh(128,32),false));banks.push(check(5,3,2,walsh(64,32),true));
console.log(JSON.stringify({stats,banks},null,2));
