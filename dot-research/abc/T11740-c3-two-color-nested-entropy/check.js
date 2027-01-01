"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





let assertions=0,stocks=0,traces=0,nets=0,physicalWitnesses=0,physicalComparisons=0,insertionChecks=0,ternaryChecks=0;const ck=p=>{assertions++;if(!p)throw Error("failed")};
const pos=(n,i)=>i<n?n-i:i-n+1;
const param=(n,i)=>i<n?i-n:i-n+1;
function quadruples(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)a.push([i,j,k,l]);return a}
function tracks(n,S){let a=[],b=[];for(let i=0;i<2*n;i++)if(S>>i&1)(i<n?a:b).push(pos(n,i));a.sort((x,y)=>x-y);return [a,b]}
const dist4=(A,x)=>Math.min(...A.map(j=>Math.abs(4*j-x)));
const cnt=d=>Math.max(0,Math.ceil(d/2)-1);
function metric(n,R,B){let max=-1,at=4,Dmax=0;for(let x=4;x<=4*n;x++){const dl=dist4(R,x),dr=dist4(B,x),v=cnt(dl)+cnt(dr);Dmax=Math.max(Dmax,dl+dr);if(v>max){max=v;at=x}}return {max,at,Dmax}}
function mulpoly(p,q){let a=Array.from({length:p.length+q.length-1},()=>Z);for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)a[i+j]=add(a[i+j],mul(p[i],q[j]));return a}
for(let n=3;n<=7;n++){
 const N=2*n,all=(1<<N)-1,qs=quadruples(N).map(J=>({J,sg:Math.sign(J.reduce((s,j)=>s+param(n,j),0))}));
 const possible=new Uint8Array(1<<N);
 for(let m=0;m<=all;m++){let ok=qs.every(({J,sg})=>{const v=J.map(i=>m>>i&1);if(v[0]===v[1]||v[1]===v[2]||v[2]===v[3])return true;return sg===(v[3]?-1:1)});possible[m]=Number(ok);if(ok)traces++}
 const ends=1|(1<<(n-1))|(1<<n)|(1<<(N-1));
 for(let S=0;S<=all;S++)if((S&ends)===ends){
 const U=all^S;let max=0;for(let m=U;;m=(m-1)&U){if(possible[m]){let j=m,v=0;while(j){v+=j&1;j>>=1}max=Math.max(max,v)}if(!m)break}
 const [R,B]=tracks(n,S),{max:m,at,Dmax}=metric(n,R,B);ck(m===max);nets++;
 if(m){
 const dl=dist4(R,at),dr=dist4(B,at),roots=[F(-at-dl,4),F(-at+dl,4),F(at-dr,4),F(at+dr,4)];
 let poly=[O];for(const r of roots)poly=mulpoly(poly,[neg(r),O]);ck(poly[3][0]===0n&&eq(poly[4],O));
 const cx=div(neg(poly[1]),T),cy=div(sub(O,poly[2]),T),r2=add(neg(poly[0]),add(sq(cx),sq(cy)));ck(r2[0]>0n);
 let c=0;for(let i=0;i<N;i++){const t=F(param(n,i)),p=[t,sq(t)],power=sub(norm(minus(p,[cx,cy])),r2);let val=poly.reduce((acc,v,j)=>add(acc,mul(v,pow(t,j))),Z);ck(eq(power,val));if(power[0]<0n){ck(!(S>>i&1));c++}physicalComparisons++}ck(c===m);physicalWitnesses++;
 }
 for(let i=0;i<N;i++)if(!(S>>i&1)){
 const x=pos(n,i),own=i<n?R:B,other=i<n?B:R,union=[...new Set(R.concat(B))].sort((a,b)=>a-b);
 const d0=dist4(union,4*x),d1=dist4(own,4*x),d2=dist4(other,4*x);
 ck(d1+d2<=Dmax&&d1<=Dmax-d0);let left=own.filter(v=>v<x).at(-1),right=own.find(v=>v>x);
 ck(4*(right-left)<=2*Dmax);
 if(!union.includes(x)){left=union.filter(v=>v<x).at(-1);right=union.find(v=>v>x);ck(4*(right-left)<=Dmax&&2*d0<=Dmax)}
 insertionChecks++;
 }
 }
 stocks++;
}
for(let depth=2;depth<=5;depth++){
 let length=3**depth,n=length+1,R=new Set([1,n]),B=new Set([1,n]),G=[{l:1,r:n,col:0}];
 for(let j=0;j<=depth;j++){const h=3**(depth-j),M=metric(n,[...R],[...B]);ck(M.Dmax<=4*h);ternaryChecks++;if(j===depth)break;let next=[];
 for(const {l,r,col} of G){const a=l+(r-l)/3,b=l+2*(r-l)/3;ck(Number.isInteger(a)&&Number.isInteger(b));(col?R:B).add(a);(col?B:R).add(b);next.push({l,r:a,col},{l:a,r:b,col:1-col},{l:b,r,col});}G=next;
 }
}
process.stdout.write(JSON.stringify({assertions,stocks,traces,nets,physicalWitnesses,physicalComparisons,insertionChecks,ternaryChecks})+"\n");
