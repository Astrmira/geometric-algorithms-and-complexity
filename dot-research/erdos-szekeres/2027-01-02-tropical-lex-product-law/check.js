'use strict';
const A=(b,m)=>{if(!b)throw Error(m||'assert')};
const sg=x=>x>0n?1:x<0n?-1:0;
function join(P,Q){if(!P.length)return Q;if(!Q.length)return P;let span=(P.at(-1)[1]>Q.at(-1)[1]?P.at(-1)[1]:Q.at(-1)[1])+1n,rise=BigInt(P.length+Q.length+1)*span;return P.concat(Q.map(([x,y])=>[x+BigInt(P.length),y+rise]));}
let memo=new Map;function block(a,b){let k=a+','+b;if(memo.has(k))return memo.get(k);let P=(!a||!b)?[[0n,0n]]:join(block(a-1,b),block(a,b-1));memo.set(k,P);return P;}
function XES(K){let P=[];for(let i=0;i<K;i++)P=join(P,block(i,K-1-i));return P;}

const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),abs=x=>x<0n?-x:x;
const det=(a,b,c)=>dot(cross(a,b),c);
function diff(a,b){return [b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]];}
function orient(a,b,c){let b0=diff(a,b),c0=diff(a,c);return b0[0]*c0[1]-b0[1]*c0[0];}
const O=orient; // redefine preamble below
function px(a,b){return sg(a[0]*b[2]-b[0]*a[2]);}
function canon(P,L){let idx=L.findIndex(x=>x!==0n),J=[0,1,2].filter(i=>i!==idx);let R=P.map(v=>{let w=dot(v,L),s=BigInt(sg(w));A(s!==0n);return [v[J[0]]*s,v[J[1]]*s,w*s];});
 outer:for(let t=0n;;t++){let Q=R.map(([x,y,w])=>[x+t*y,y,w]).sort(px);for(let i=1;i<Q.length;i++)if(!px(Q[i-1],Q[i]))continue outer;return Q;}}
function hull(P){let n=P.length,L=Array.from({length:n},(_,i)=>i);function chain(I){let S=[];for(let i of I){while(S.length>=2&&O(P[S.at(-2)],P[S.at(-1)],P[i])<=0n)S.pop();S.push(i);}return S.slice(0,-1);}return chain(L).concat(chain(L.reverse()));}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [x,y]=diff(P[i],P[j]);A(x>0n);E.push([i,j,x,y]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let [i,j]of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}

const pc=x=>{let r=0;while(x){r++;x&=x-1;}return r;};
function digits(ts){let P=[[]];for(let t of ts)P=P.flatMap(a=>Array.from({length:t},(_,i)=>a.concat(i)));return P;}
const pairs=[[0,1],[0,2],[1,2]];
function clas(a,b,ds){let l=a.findIndex((x,i)=>x!==b[i]);A(l>=0);return b[l]>a[l]?pairs[ds[l]][0]:pairs[ds[l]][1];}
function recur(ts,ds){let F=Array.from({length:8},(_,B)=>B<7?1:0);for(let l=ts.length-1;l>=0;l--){let [i,j]=pairs[ds[l]],t=ts[l],T=[];for(let B=0;B<8;B++)T[B]=Math.max(F[B],F[B|1<<i]+F[B|1<<j]+(t-2)*F[B|1<<i|1<<j]);F=T;}return F;}
function closed(ts,ds){let w=[1,1,1];for(let l=0;l<ts.length;l++){let k=3-pairs[ds[l]][0]-pairs[ds[l]][1];w[k]*=ts[l];}let u=w.filter(x=>x===1).length,F=Array.from({length:8},(_,B)=>w.reduce((s,x,i)=>s+((B>>i&1)?0:x),0)-(B===0?Math.min(2,u):pc(B)===1&&w[Math.log2(B)]===1?1:0));return {F,w,K:Math.max(...F.map((x,B)=>x+pc(B)))};}
function brute(ts,ds){let P=digits(ts),n=P.length,A0=P.map((a,i)=>{let C=[0,0,0];for(let j=0;j<n;j++)if(i!==j)C[clas(a,P[j],ds)]|=1<<j;return C;});let F=Array(8).fill(0);for(let M=1;M<1<<n;M++){let k=pc(M);for(let B=0;B<7;B++)if(k>F[B]){let ok=true;for(let i=0;i<n;i++)if(M>>i&1){let mask=B;for(let c=0;c<3;c++)if(M&A0[i][c])mask|=1<<c;if(mask===7){ok=false;break;}}if(ok)F[B]=k;}}return F;}
let seed=0x49e51ac7;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
let R={abstractBanks:0,bruteBanks:0,bruteSubsets:0,physicalBanks:0,physicalRoots:0,physicalGP:0,physicalClassComparisons:0,physicalTriples:0,stocks:[]};
function physical(ts,ds){let D=digits(ts),n=D.length,L=BigInt(4*Math.max(...ts)+1),z=D.map(a=>{let v=[0n,0n,0n],p=1n;for(let k=ts.length-1;k>=0;k--){let [i,j]=pairs[ds[k]],x=BigInt(a[k])*p;v[i]+=x;v[j]-=x;p*=L;}let m=v.reduce((s,x)=>x<s?x:s,v[0]);return v.map(x=>x-m);});
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let d=z[j].map((x,k)=>x-z[i][k]),c=[0,1,2].sort((a,b)=>sg(d[b]-d[a]));A(d[c[0]]>d[c[1]]&&d[c[1]]>d[c[2]]&&c[0]===clas(D[i],D[j],ds),'lex class');R.physicalClassComparisons++;}
 let base=z.map(v=>v.map(x=>32n**x)),P0=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],P;
 for(let it=0;;it++){P=P0.concat(base.map(v=>v.map(x=>x*BigInt(1000+rand(1000)))));let bad=false;for(let i=0;i<P.length&&!bad;i++)for(let j=i+1;j<P.length&&!bad;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){bad=true;break;}if(!bad)break;A(it<1000);}
 R.physicalGP+=P.length*(P.length-1)*(P.length-2)/6;
 // For every inner root verify actual three ratio classes and all rooted triples.
 for(let i=3;i<P.length;i++){let x=P[i],C=[];for(let j=0;j<P.length;j++)if(i!==j){let y=P[j],c=[0,1,2].sort((a,b)=>sg(y[b]*x[a]-y[a]*x[b]));A(y[c[0]]*x[c[1]]>y[c[1]]*x[c[0]]);A(c[0]===(j<3?j:clas(D[i-3],D[j-3],ds)));for(let k=1;k<3;k++)A(4n*y[c[k]]*x[c[0]]<y[c[0]]*x[c[k]],'dominant margin');C[j]=c[0];}
 for(let a=0;a<P.length;a++)if(a!==i)for(let b=a+1;b<P.length;b++)if(b!==i)for(let c=b+1;c<P.length;c++)if(c!==i){let d=sg(det(P[a],P[b],P[c])),inside=sg(det(P[i],P[b],P[c]))===d&&sg(det(P[a],P[i],P[c]))===d&&sg(det(P[a],P[b],P[i]))===d;A(inside===(new Set([C[a],C[b],C[c]]).size===3),'rooted triangle');R.physicalTriples++;}}
 let Q=P.map(v=>[v[1],v[2],v[0]+v[1]+v[2]]),S;
 for(let t=0n;;t++){S=Q.map(([x,y,w])=>[x+t*y,y,w]).sort(px);if(S.every((v,i)=>i===0||px(S[i-1],v)!==0))break;}
 let f=closed(ts,ds);A(hull(S).length===3&&Kcalc(S)===f.K,'true K');R.physicalBanks++;R.physicalRoots+=n;R.stocks.push({ts,ds,n,w:f.w,K:f.K,F:f.F});}
function test(ts,ds){let f=closed(ts,ds),r=recur(ts,ds);A(f.F.every((x,i)=>x===r[i]),'closed');R.abstractBanks++;let n=ts.reduce((a,b)=>a*b,1);if(n<=17){let b=brute(ts,ds);A(b.every((x,i)=>x===r[i]),'brute');R.bruteBanks++;R.bruteSubsets+=(1<<n)-1;}}
for(let l=0;l<=5;l++)for(let it=0;it<120;it++){let ts=Array.from({length:l},()=>2+rand(5)),ds=ts.map(()=>rand(3));test(ts,ds);}
for(let l=1;l<=3;l++)for(let it=0;it<12;it++){let ts=Array.from({length:l},()=>2+rand(2)),ds=ts.map(()=>rand(3));physical(ts,ds);}
for(let ds of [[0,1,2],[0,0,1,2],[2,0,1,2]])physical(ds.map(()=>2),ds);
console.log(JSON.stringify(R,null,2));