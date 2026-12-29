// Independent exact Hermite-filter control for non-simple, complex, and simple roots.
// Node 18+, standalone. This validates the bounded-degree elimination, not the generic theorem by enumeration.
const ok=(x,m)=>{if(!x)throw Error(m)}, sg=x=>x<0n?-1:x>0n?1:0;
const I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]], Z=[[0n,0n,0n],[0n,0n,0n],[0n,0n,0n]];
const mm=(a,b)=>a.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0n)));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const sc=(A,c)=>A.map(r=>r.map(x=>x*c));
const tr=A=>A[0][0]+A[1][1]+A[2][2];
const evalm=(p,A)=>p.reduce((s,c)=>add(mm(s,A),sc(I,c)),Z);
const mulp=(p,q)=>{let a=Array(p.length+q.length-1).fill(0n);p.forEach((x,i)=>q.forEach((y,j)=>a[i+j]+=x*y));return a;}
const ev=(p,t)=>p.reduce((r,c)=>r*t+c,0n);
function sig(H){const [a,b,c,d,e,f,g,h,i]=H.flat();const B=-(a+e+i),C=a*e+a*i+e*i-b*d-c*g-f*h,D=-(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g));function v(p){p=p.map(sg).filter(x=>x);return p.slice(1).filter((x,i)=>x!==p[i]).length;}return v([1n,B,C,D])-v([-1n,B,-C,D]);}
let r=14641;function next(){r=(Math.imul(r,1664525)+1013904223)>>>0;return r}
let total=0,queries=0,passed=0,repeat=0,complex=0,zeroQ=0,quadraticCases=0;const histogram=[0,0,0,0];
for(let k=0;k<1500;k++){const rand=()=>BigInt(next()%9)-4n;let roots=[rand(),rand(),rand()],P;const mode=k%5;
 if(mode===0){P=mulp([1n,-roots[0]],[1n,0n,1n]);roots=roots.slice(0,1);complex++;}
 else if(mode===4){P=mulp([1n,-roots[0]],[1n,0n,-2n]);roots=roots.slice(0,1);quadraticCases++;}
 else {if(mode===1)roots[1]=roots[0];P=roots.map(x=>[1n,-x]).reduce(mulp);if(new Set(roots).size<3)repeat++;}
 roots=[...new Set(roots)];const Q=k%6===0?[0n]:(k%6===1?P:(k%6===2?[1n,0n,-2n]:(k%6===3?[1n,-roots[0]]:[rand(),rand(),rand(),rand()])));if(Q.every(x=>x===0n))zeroQ++;
 const L=1n+BigInt(next()%7),R=[rand(),rand(),rand(),rand()];const M=[[0n,0n,-P[3]],[1n,0n,-P[2]],[0n,1n,-P[1]]];let POW=[I];for(let j=1;j<=4;j++)POW.push(mm(POW.at(-1),M));
 const arr=[Q,[1n,0n],[-1n,L],R].map(p=>evalm(p,M));const choices=arr.map((U,i)=>i?[[1,U],[1,mm(U,U)]]:[[1,I],[-1,mm(U,U)]]);
 let eightCount=0;for(const [s0,T0] of choices[0])for(const [s1,T1] of choices[1])for(const [s2,T2] of choices[2])for(const [s3,T3] of choices[3]){
 const T=mm(mm(T0,T1),mm(T2,T3));const H=I.map((row,i)=>row.map((_,j)=>tr(mm(T,POW[i+j]))));eightCount+=s0*s1*s2*s3*sig(H);queries++;}
 let want=roots.filter(t=>ev(Q,t)===0n&&t>0n&&t<L&&ev(R,t)>0n).length;
 if(mode===4){function atPlusSqrt2(p){let a=0n,b=0n;for(const c of p)[a,b]=[2n*b+c,a];if(a===0n||b===0n||sg(a)===sg(b))return sg(a)||sg(b);return sg(a)*(sg(a*a-2n*b*b));}if(L>=2n&&atPlusSqrt2(Q)===0&&atPlusSqrt2(R)>0)want++;}
 ok(eightCount===8*want,"disagreement");histogram[want]++;total++;passed++;}
console.log(JSON.stringify({total,passed,queries,repeat,complex,quadraticCases,zeroQ,histogram,entryDegreeBound:24,signPolynomialDegreeBound:72,packingConstant:6+10*Math.log2(72)},null,2));