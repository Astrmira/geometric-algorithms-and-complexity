let seed=314159265;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function perm(n){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
let cases=0,steps=0,checks=0,maxRatio=0;
for(let g=0;g<36;g++){
 let k=3+g%9,n=3*k,rows=[];
 for(let j=0;j<3;j++){let a=perm(k),b=perm(k),c=perm(k);for(let i=0;i<k;i++)rows.push([a[i],k+b[i],2*k+c[i]])}
 if(new Set(rows.map(r=>r.join(","))).size!==n)continue;
 for(let rep=0;rep<12;rep++){
  const den=60,p=rnd(den+1),q=rnd(den-p+1),v=[p,q,den-p-q];
  let x=Array.from({length:n},(_,i)=>v[Math.floor(i/k)]);
  const E=x.reduce((s,z)=>s+z*(den-z),0);
  function U(y){let s=0;for(let [a,b,c] of rows)s+=y[a]*y[b]+y[a]*y[c]+y[b]*y[c];return s}
  if(2*U(x)!==3*E)throw Error("energy");
  for(;;){let a=x.findIndex(z=>z>0&&z<den);if(a<0)break;let b=x.findIndex((z,i)=>i!==a&&z>0&&z<den);if(b<0)throw Error("sum");
   let lo=Math.max(-x[a],x[b]-den),hi=Math.min(den-x[a],x[b]),A=x.slice(),B=x.slice();A[a]+=lo;A[b]-=lo;B[a]+=hi;B[b]-=hi;
   let old=U(x);x=U(A)<=U(B)?A:B;if(U(x)>old)throw Error("increase");steps++}
  let counts=[0,0,0,0];for(let r of rows){counts[r.reduce((s,z)=>s+x[z]/den,0)]++;checks++}
  if(x.reduce((s,z)=>s+z,0)!==k*den||counts[0]!==counts[2]+2*counts[3]||2*U(x)>3*E||den*den*(counts[0]+counts[2]+counts[3])>3*E)throw Error("bad");
  let D=counts[0]+counts[2]+counts[3];if(E)maxRatio=Math.max(maxRatio,D*den*den/E);cases++
 }
}
console.log({cases,steps,checks,maxRatio,scope:"three-partite cubic logical control, no high-girth or generic acquisition"});