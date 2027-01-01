"use strict";
let assertions=0,banks=0,tupleChecks=0,noncoplanar=0,powerChecks=0,parentFacets=0,richFacets=0,pairChecks=0,richOverlapChecks=0,degreeSquareChecks=0,richnessChecks=0,capPowerChecks=0,pencilTriples=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function det(a){let n=a.length;if(n===1)return a[0][0];let s=0n;for(let j=0;j<n;j++){let b=a.slice(1).map(r=>r.filter((_,k)=>k!==j));s+=(j%2?-1n:1n)*a[0][j]*det(b)}return s}
function norm(p){return p.reduce((z,x)=>z+x*x,0n)}function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function points(a){return a.map(p=>p.map(BigInt))}
let Pbanks=[];
for(let n of [2,3]){let a=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)a.push([i,j,k]);Pbanks.push(points(a))}
Pbanks.push(points([[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1],[2,0,0],[2,1,0],[2,0,1],[2,1,1],[0,0,2],[1,1,2]]));
Pbanks.push(points(Array.from({length:12},(_,i)=>[i%4,(i*i+3*i)%11,(i*i*i+2*i)%17])));
Pbanks.push(points([[0,0,0],[1,0,0],[0,1,0],[0,0,1],[2,3,4],[-2,3,1],[1,-2,3],[-3,1,2],[4,1,0],[0,4,1],[1,0,4]]));
for(let P of Pbanks){banks++;let n=P.length,F=new Map();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
 tupleChecks++;let ids=[i,j,k,l],M=ids.map(t=>P[t].concat([1n])),d=det(M);if(!d)continue;noncoplanar++;
 let b=ids.map(t=>-norm(P[t])),a=[];for(let z=0;z<4;z++){a.push(det(M.map((row,t)=>row.map((x,u)=>u===z?b[t]:x))))}
 if(d<0n){d=-d;a=a.map(x=>-x)}
 let mask=0n,valid=true;for(let t=0;t<n;t++){let q=d*norm(P[t])+a[0]*P[t][0]+a[1]*P[t][1]+a[2]*P[t][2]+a[3];powerChecks++;if(q<0n){valid=false;break}if(!q)mask|=1n<<BigInt(t)}
 if(valid){let s=pop(mask);ok(s>=4);F.set(mask.toString(),{mask,s,d,a})}
 }
 let A=[...F.values()];parentFacets+=A.length;richFacets+=A.filter(e=>e.s>4).length;
 let I=A.reduce((s,e)=>s+e.s,0),M=A.length,deg=P.map((_,i)=>A.filter(e=>(e.mask>>BigInt(i))&1n).length),D2=deg.reduce((z,d)=>z+d*d,0),pairs=0;
 for(let f of A){let hi=0;for(let g of A)if(f!==g){let x=pop(f.mask&g.mask);pairChecks++;pairs+=x;if(x>=3){hi+=x;richOverlapChecks++}}ok(hi<=6*f.s);
 // Every actual ball power restricts to affine power on every contact label.
 for(let cx of [-3,0,2,5])for(let cy of [-2,1,4])for(let cz of [0,1,3])for(let r2 of [1,3,7,16,49]){
 let c=[cx,cy,cz].map(BigInt),b=norm(c)-BigInt(r2);
 for(let i=0;i<n;i++)if((f.mask>>BigInt(i))&1n){let x=P[i],q=norm(x)-2n*c.reduce((s,y,j)=>s+y*x[j],0n)+b,aff=f.d*b-f.a[3];for(let j=0;j<3;j++)aff+=(-2n*f.d*c[j]-f.a[j])*x[j];ok(f.d*q===aff);capPowerChecks++}
 }
 }
 ok(D2===I+pairs);ok(D2<=7*I+2*M*(M-1));ok(I*I<=n*D2);degreeSquareChecks+=3;
 for(let h=4;h<=n;h++){let R=A.filter(e=>e.s>=h),J=R.reduce((s,e)=>s+e.s,0),m=R.length;if(h*h>2*n){ok(J*(h*h-2*n)<=7*n*h*h);richnessChecks++}ok(J>=h*m)}
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++){
 pencilTriples++;let f=A[i],g=A[j],h=A[k],u=g.a.map((a,z)=>a*f.d-f.a[z]*g.d),v=h.a.map((a,z)=>a*f.d-f.a[z]*h.d);ok(u.some((a,z)=>v.some((b,w)=>a*b!==u[w]*v[z])));
 }
}
// Coaxial pencil exact: all three powers >=0 on stock implies middle zeros are exactly common-circle contacts.
for(let a of [1n,2n,4n,8n]){let t0=-3n,t1=1n,t2=5n;let bank=[[a,0n,0n],[0n,a,0n],[-a,0n,0n],[0n,-a,0n],[0n,0n,30n],[0n,0n,-30n],[a+10n,0n,2n]];
 const q=(p,t)=>norm(p)-2n*t*p[2]-a*a;
 for(let p of bank){let A=q(p,t0),B=q(p,t1),C=q(p,t2);ok(A>=0n&&B>=0n&&C>=0n);ok(A+C===2n*B);if(!B){ok(A===0n&&C===0n&&p[2]===0n)}}
}
console.log(JSON.stringify({assertions,banks,tupleChecks,noncoplanar,powerChecks,parentFacets,richFacets,pairChecks,richOverlapChecks,degreeSquareChecks,richnessChecks,capPowerChecks,pencilTriples},null,2));
