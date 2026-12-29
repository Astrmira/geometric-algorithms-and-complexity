// Node 18+: exact Sylvester resultants and local common-root branch classification.
const ok=(x,s)=>{if(!x)throw Error(s)};
const det=A=>{A=A.map(r=>r.slice());let n=A.length,p=1n,s=1n;for(let i=0;i<n-1;i++){let j=A.findIndex((r,k)=>k>=i&&r[i]);if(j<0)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let q=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let v=A[j][k]*q-A[j][i]*A[i][k];ok(v%p===0n,"Bareiss");A[j][k]=v/p}for(let j=i+1;j<n;j++)A[j][i]=0n;p=q}return s*A.at(-1).at(-1)};
const res=(P,Q)=>det(Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>{let p=i<3?P:Q,k=j-i%3;return k>=0&&k<4?p[k]:0n})));
const mul=(P,Q)=>{let a=Array(P.length+Q.length-1).fill(0n);P.forEach((x,i)=>Q.forEach((y,j)=>a[i+j]+=x*y));return a};
const ev=(P,h)=>P.reduce((s,x)=>s*h+x,0n);
const coefficients=(P,Q)=>{let A=Q[1]-P[1],B=Q[2]-P[2],C=Q[3]-P[3],r=B*B-C*A-P[1]*B*A+P[2]*A*A,s=B*C-P[1]*C*A+P[3]*A*A;return{A,B,C,r,s}};
const formula=(P,Q)=>{let {A,B,C,r,s}=coefficients(P,Q);if(A){if(r)return A*s*s-B*s*r+C*r*r===0n;return s===0n;}if(B)return -(C**3n)+P[1]*C*C*B-P[2]*C*B*B+P[3]*B**3n===0n;return C===0n};
let seed=5734;const next=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0,rand=()=>BigInt(next()%19)-9n;
let total=0,randomTie=0,modeCounts={},degR=0,degS=0,degResultant=0,degLinearSubstitution=0;
for(let i=0;i<4500;i++){
 let P=[1n,rand(),rand(),rand()],Q=[1n,rand(),rand(),rand()];
 if(i%7===0)Q[1]=P[1];if(i%7===1){Q[1]=P[1];Q[2]=P[2];}
 if(i%11===0){let h=rand();P=[1n,rand(),rand(),0n];P[3]=-ev(P,h);Q[3]=-ev([1n,Q[1],Q[2],0n],h);randomTie++}
 ok(formula(P,Q)===(res(P,Q)===0n),"resultant equivalence");total++;
}
function tag(s){modeCounts[s]=(modeCounts[s]||0)+1;}
for(let i=0;i<1200;i++){let h=BigInt(1+next()%8),x=rand(),y=rand(),P=mul(mul([1n,-h],[1n,-x]),[1n,-y]),Q;
 switch(i%6){
 case 0:{let m=x-h+2n,n=y+h+3n;Q=mul(mul([1n,-h],[1n,-m]),[1n,-n]);break;}
 case 1:Q=P.map((v,k)=>k?v+([1n,-h-x,h*x][k-1]):v);break;
 case 2:{let U=[1n,-2n*h,h*h];P=mul(U,[1n,-y]);Q=P.map((v,k)=>k?v+U[k-1]:v);break;}
 case 3:Q=[...P];Q[2]+=3n;Q[3]-=3n*h;break;
 case 4:Q=[...P];break;
 case 5:P=mul([1n,-h],mul([1n,-h],[1n,-h]));Q=[...P];break;}
 ok(ev(P,h)===0n&&ev(Q,h)===0n&&res(P,Q)===0n&&formula(P,Q),"actual common root");
 let{A,B,C,r,s}=coefficients(P,Q);
 if(A&&r){ok(-s===r*h&&A*s*s-B*s*r+C*r*r===0n,"rational branch");tag("quadraticDifferentUnique")}
 else if(A){ok(s===0n&&A*h*h+B*h+C===0n,"common quadratic");let D=B*B-4n*A*C;if(!D){ok(-B===2n*A*h,"double quadratic");tag("quadraticDifferentDouble")}else{ok(D>0n,"real simple quadratic");tag("quadraticDifferentSimple")}}
 else if(B){ok(-C===B*h&&ev(P,h)===0n,"linear difference");tag("linearDifference")}
 else {ok(C===0n,"identical");let pp=3n*h*h+2n*P[1]*h+P[2];if(pp===0n){ok((3n*h+P[1])**2n===P[1]**2n-3n*P[2],"critical square");tag("identicalMultiple")}else tag("identicalSimple")}
}
for(let i=0;i<120;i++){let h=rand(),U=[1n,-2n*h,h*h-2n],P=mul(U,[1n,rand()]),Q=P.map((x,k)=>k?x+3n*U[k-1]:x);let {A,B,C,r,s}=coefficients(P,Q);ok(A&&r===0n&&s===0n&&B*B-4n*A*C>0n&&res(P,Q)===0n,"irrational real quadratic roots");tag("irrationalQuadratic")}
function degree(v){let i=0;while(v.length>1){let w=v.slice(1).map((x,j)=>x-v[j]);if(w.every(x=>x===0n))return i;i++;v=w}return i}
for(let i=0;i<100;i++){let p=rand(),q=rand(),p0=rand(),p1=rand(),A=rand()||1n,B=rand()||1n,C0=rand(),C1=rand(),R=[],S=[],E=[],L=[];
 for(let k=0n;k<10n;k++){let P=[1n,p,q,p0+p1*k],C=C0+C1*k,Q=[1n,p+A,q+B,P[3]+C];let {r,s}=coefficients(P,Q);R.push(r);S.push(s);E.push(A*s*s-B*s*r+C*r*r);L.push(-(C**3n)+p*C*C*B-q*C*B*B+P[3]*B**3n);}
 let d=[degree(R),degree(S),degree(E),degree(L)];ok(d[0]<=1&&d[1]<=1&&d[2]<=3&&d[3]<=3,"degree three");degR=Math.max(degR,d[0]);degS=Math.max(degS,d[1]);degResultant=Math.max(degResultant,d[2]);degLinearSubstitution=Math.max(degLinearSubstitution,d[3]);}
console.log(JSON.stringify({arbitrarySylvesterChecks:total,randomInsertedTies:randomTie,exactBranchCases:1320,modeCounts,integerLineDegreeChecks:400,maxDegrees:{r:degR,s:degS,quadraticRemainderEquality:degResultant,linearDifferenceEquality:degLinearSubstitution},coefficient:3*Math.log(29)/Math.log(3)},null,2));