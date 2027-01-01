"use strict";
const A=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a},lcm=(a,b)=>a/gcd(a,b)*b;
function det(M){let a=M.map(r=>r.slice()),n=a.length,prev=1n,sgn=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];sgn=-sgn;}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let x=a[j][k]*p-a[j][i]*a[i][k];A(x%prev===0n,"Bareiss");a[j][k]=x/prev;}for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p;}return sgn*a[n-1][n-1];}
function comb(n,k){let out=[];function rec(i,q){if(q.length===k){out.push(q.slice());return;}for(let j=i;j+k-q.length<=n;j++){q.push(j);rec(j+1,q);q.pop();}}rec(0,[]);return out;}
const key=a=>a.slice().sort((a,b)=>a-b).join(","),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((m,x,i)=>m+x*b[i],0n),sum=a=>a.reduce((m,x)=>m+x,0n);
function old(k){let q=BigInt(k+1);return Array.from({length:k},(_,i)=>{let p=BigInt(i+1),D=q**4n+p*p*q*q+p**4n;return{u:[2n*p*q**3n,2n*p*p*q*q,q**4n-p*p*q*q-p**4n],D,H:p**3n*q};});}
function oldScaled(B){let D=B.map(x=>x.D).reduce(lcm,1n);return{S:D,P:B.map(({u,D:d})=>u.map(x=>x*(D/d)))}}
function target(k){let out=[];for(let i=0;i<k-3;i++)for(let j=i+2;j<k-1;j++)out.push([i,i+1,j,j+1]);return out;}
let stats={oldGP:0,sharpBanks:0,sharpHullSets:0,sharpSupportSigns:0,sphereNorms:0,pairSAT:0,volumeTests:0,boundaryTests:0,actualArbitraryBanks:0,actualFacetSets:0,actualSupportSigns:0,actualParents:0,nonsimplicialBanks:0,coarseCells:0,sharp:[],arb:[]};
function oldGP(B){for(let q of comb(B.length,4)){A(det(q.map(i=>B[i].u.concat(B[i].D)))!==0n,"old GP");stats.oldGP++;}for(let b of B)A(dot(b.u,b.u)===b.D*b.D,"old sphere");}
function chart(B,K){return B.map(({u,D,H})=>{let a=2n*K*D,b=H,s=a*a-b*b,z=a*a+b*b,P=u.map(x=>x*s).concat(2n*a*b*D,D*z);A(dot(P.slice(0,4),P.slice(0,4))===P[4]*P[4],"new sphere");stats.sphereNorms++;return P;}).concat([[0n,0n,0n,-1n,1n]]);}
function facets(P,cache=null){let out=new Map();for(let I of comb(P.length,4)){let sg=0,ok=true,close=I.slice();for(let j=0;j<P.length;j++)if(!I.includes(j)){let d=det(I.concat(j).map(i=>P[i]));if(cache)cache();if(d){let s=d>0n?1:-1;if(sg&&sg!==s){ok=false;break;}sg=s;}else close.push(j);}if(ok&&sg)out.set(key(close),close.sort((a,b)=>a-b));}return [...out.values()];}
function sat(P,S,T){let axes=[];for(let G of [S,T])for(let q of comb(4,3)){let[a,b,c]=q.map(i=>P[G[i]]);axes.push(cross(sub(b,a),sub(c,a)));}for(let e of comb(4,2))for(let f of comb(4,2))axes.push(cross(sub(P[S[e[1]]],P[S[e[0]]]),sub(P[T[f[1]]],P[T[f[0]]])));
for(let n of axes){if(n.every(x=>!x))continue;let a=S.map(i=>dot(n,P[i])).sort((a,b)=>a<b?-1:a>b?1:0),b=T.map(i=>dot(n,P[i])).sort((a,b)=>a<b?-1:a>b?1:0);if(a.at(-1)<=b[0]||b.at(-1)<=a[0])return true;}return false;}
function vol(P,I){return abs(det(I.map(i=>P[i].concat(1n))));}
function triangCheck(B,TT){let k=B.length,{P}=oldScaled(B),V=target(k).reduce((a,I)=>a+vol(P,I),0n),w=TT.reduce((a,I)=>a+vol(P,I),0n);A(w===V&&new Set(TT.map(key)).size===TT.length,"exact volume cover");stats.volumeTests++;
for(let i=0;i<TT.length;i++)for(let j=0;j<i;j++){A(sat(P,TT[i],TT[j]),"parent interior overlap");stats.pairSAT++;}
let mp=new Map();for(let I of TT)for(let q of comb(4,3)){let f=key(q.map(i=>I[i]));mp.set(f,(mp.get(f)||0)+1);}
let boundary=new Set();for(let I of comb(k,3)){let sg=0,ok=true;for(let j=0;j<k;j++)if(!I.includes(j)){let d=det(I.concat(j).map(i=>P[i].concat(1n)));A(d!==0n,"GP boundary");let s=d>0n?1:-1;if(sg&&s!==sg){ok=false;break;}sg=s;}if(ok)boundary.add(key(I));}
A(boundary.size===2*k-4&&[...mp].every(([f,m])=>m===(boundary.has(f)?1:2))&&[...boundary].every(f=>mp.get(f)===1),"face-to-face incidence");stats.boundaryTests++;
let edges=new Set(TT.flatMap(I=>comb(4,2).map(q=>key(q.map(i=>I[i]))))),ei=edges.size-(3*k-6);A(TT.length===ei+k-3&&TT.length<=(k-2)*(k-3)/2,"Euler sharp count");return{t:TT.length,ei,edgeCount:edges.size};
}
for(let k of [4,5,6,7,8,10,12,16,20]){let B=old(k);oldGP(B);let T=target(k),want=new Set(T.map(key)),K=10000n,F,got,attempt=0;for(;;){let P=chart(B,K);let out=[];for(let I of comb(k,4)){let sg=0,ok=true;stats.sharpHullSets++;for(let j=0;j<=k;j++)if(!I.includes(j)){let d=det(I.concat(j).map(i=>P[i]));stats.sharpSupportSigns++;if(!d){ok=false;break;}let s=d>0n?1:-1;if(sg&&s!==sg){ok=false;break;}sg=s;}if(ok)out.push(I);}
if(out.length===want.size&&out.every(I=>want.has(key(I)))){got=out;break;}K*=10n;attempt++;A(attempt<12,"strict sharp chart");}
let t=triangCheck(B,got);A(t.t===(k-2)*(k-3)/2&&t.edgeCount===k*(k-1)/2,"neighborly triang");stats.sharpBanks++;stats.sharp.push({k,K:String(K),attempt,...t});}
let seed=1250967;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m;}
for(let k of [5,6,7,8,9]){let B=old(k);oldGP(B);let {S,P}=oldScaled(B);for(let bank=0;bank<4;bank++){let offsets=B.map((_,i)=>Array.from({length:1+(i+bank)%2},()=>Array.from({length:4},()=>BigInt(rnd(17)-8)))),K=100000n,full=false;for(let tries=0;tries<7;tries++){let X=[],lab=[];for(let i=0;i<k;i++)for(let off of offsets[i]){let u=P[i].map(x=>x*K).concat(0n);X.push(u.map((x,j)=>x+off[j]).concat(S*K));lab.push(i);}
X.push([0n,0n,0n,-S*K,S*K]);lab.push(k);
let all=facets(X,()=>stats.actualSupportSigns++),C=[],ok=true;for(let f of all){let I=[...new Set(f.map(v=>lab[v]))];if(I.filter(i=>i<k).length>=4){if(I.includes(k)||I.length!==4||f.length!==4){ok=false;break;}C.push(I);}}
if(ok){try{let t=triangCheck(B,C);stats.actualArbitraryBanks++;stats.actualFacetSets+=all.length;stats.actualParents+=C.length;stats.arb.push({k,bank,K:String(K),facets:all.length,...t});full=true;break;}catch(e){}}
K*=10n;}A(full,"cluster parent tiling");}
let Q=P.map(x=>x.concat(0n,S)).concat([[0n,0n,0n,-S,S]]),FF=facets(Q),parent=FF.filter(f=>f.filter(i=>i<k).length>=4);A(parent.length===1&&parent[0].length===k,"nonsimplex parent cell");stats.nonsimplicialBanks++;stats.coarseCells+=parent.length;
}
console.log(JSON.stringify(stats,null,2));
