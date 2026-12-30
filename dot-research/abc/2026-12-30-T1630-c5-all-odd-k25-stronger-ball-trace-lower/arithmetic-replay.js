
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(x,n)=>(x%n+n)%n,flm=(a,b)=>Math.ceil(a/b)-1;
function Re(A,e){return 2*Math.floor((A+e)/(2*e))}
function Rd(B,d){let a=Math.floor(d/3),r=d%3;return 1+flm(B,d)-a-r+flm(B+r*d,3*d)-flm(B,3*d)}
function inv(a,m){if(m===1)return 0;let r0=a,r1=m,s0=1,s1=0;while(r1){let q=Math.floor(r0/r1);[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1]}return mod(s0,m)}

function R4(B,d){let t=Math.floor(B/d),r=((t%4)+4)%4;return t+(r===2?1:0)}
function families(D,E,L){let F=[];for(let d=2;d<=D;d+=4)for(let e=3;e<=E;e+=2){let g=gcd(2*(e-1),4*(d-1)),pa=4*(d-1)/g,pb=2*(e-1)/g,T=8*(d*e-1)/g;if(L%T)continue;let ai=inv(pb,pa),rs=new Set,ex={};
 for(let A=0;A<2*e;A+=2)for(let B=1;B<4*d;B+=2){let rr=Math.floor(B/d)%4;if(rr!==1&&rr!==2)continue;let x=A-Re(A,e)-B+R4(B,d);if(x%g)continue;let a=mod(-x/g*ai,pa),b=(x+2*(e-1)*a)/(4*(d-1)),k=A+2*e*a+R4(B,d)+4*b,res=mod(k,T);if(k%2!==0){rs.add(res);if(!ex[res])ex[res]={A,B,a,b};}}
 if(rs.size)F.push({d,e,T,pa,pb,rs:[...rs],ex})
}return F}
function coverage(F,L){let U=new Map;for(let f of F){let s=U.get(f.T)||new Set;for(let r of f.rs)s.add(r);U.set(f.T,s)}let cov=new Uint8Array(L);for(let [T,S] of U)for(let r of S)for(let k=r;k<L;k+=T)cov[k]=1;let count=0,u=[];for(let k=1;k<L;k+=2)if(cov[k])count++;else u.push(k);return {count,u,moduli:U.size}}

const assert=(x,m)=>{if(!x)throw Error(m)};
let L=810810,F=families(40,39,L),C=coverage(F,L);assert(F.length===17&&C.count===L/2-2&&C.u[0]===1&&C.u[1]===L-1,'residue coverage');
let P=[],maxStart=0,steps=0;
for(let f of F)for(let r of f.rs){let x=f.ex[r],A0=x.A+2*f.e*x.a,B0=x.B+4*f.d*x.b,DA=2*f.e*f.pa,DB=4*f.d*f.pb,t=Math.max(Math.ceil((f.e*f.e+1-A0)/DA),Math.ceil((f.d*f.d+1-B0)/DB)),A,B,R,S,k;
 while(true){A=A0+DA*t;B=B0+DB*t;R=Re(A,f.e);S=R4(B,f.d);k=A+S;steps++;
  if(R>1&&(R-1)**2>A&&S>1&&(S-1)**2>4*(B+5)&&A+S===B+R&&A>=4&&B>=29)break;t++;
 }
 assert(A%2===0&&B%2===1&&[1,2].includes(Math.floor(B/f.d)%4)&&A>f.e*f.e&&B>f.d*f.d&&k%f.T===r,'start');
 maxStart=Math.max(maxStart,k);P.push({d:f.d,e:f.e,T:f.T,r,k,A,B,DA,DB});
}
let c=new Uint8Array(maxStart+1);for(let x of P)for(let k=x.k;k<=maxStart;k+=x.T)c[k]=1;let miss=[];for(let k=3;k<=maxStart;k+=2)if(!c[k]&&k%L!==1&&k%L!==L-1)miss.push(k);
assert(maxStart===7653&&miss.length===35,'start scan');
let patch=[{k:181,A:154,B:159,d:6,e:7},{k:209,A:110,B:197,d:2,e:9},{k:259,A:138,B:243,d:2,e:9},{k:261,A:138,B:245,d:2,e:9},{k:1899,A:1006,B:1787,d:2,e:9}];
for(let x of patch){let {k,A,B,d,e}=x,R=Re(A,e),S=R4(B,d);assert(A%2===0&&B%2===1&&A>e*e&&B>d*d&&[1,2].includes(Math.floor(B/d)%4)&&A+S===k&&B+R===k&&(R-1)**2>A&&(S-1)**2>4*(B+5),'finite patch');}
let finalMiss=miss.filter(k=>!patch.some(x=>x.k===k));assert(finalMiss[finalMiss.length-1]===109,'last uncovered');
let offsetChecks=0,spikes=0;
// Check the active mixed/alternating spike ranks at every actual progression start.
// Base quartary mixed d even has no additional ties; d=1 has one tie resolved by perturbation order.
function weights(B){let L=BigInt(10*(B+2)),C=[1n,L,L**2n,L**3n];if(B%4===3)C.reverse();let den=100n*BigInt(B+2)*L**3n;return {den,w:[C[0],C[1],BigInt(B)*den+C[2],BigInt(B)*den+C[3]]};}
for(let x of P.concat(patch)){
 let todo=[{den:1n,w:[0n,BigInt(x.A)],d:x.e,p:0,r:x.k-x.B,W:x.A},{den:1n,w:[0n,BigInt(x.A)],d:x.e,p:1,r:x.k-x.B,W:x.A}];
 let {den,w}=weights(x.B);for(let p=0;p<4;p++)todo.push({den,w,d:x.d,p,r:x.k-x.A,W:x.B+1});for(let p of [1,3])todo.push({den,w,d:1,p,r:x.B,W:x.B+1});
 for(let z of todo){let {den,w,d,p,r,W}=z,a=w[p],b=w[(p+d)%w.length],rank=1,ties=0,H=Math.floor(W/d)+2,D=BigInt(d);
  for(let h=-H;h<=d+H;h++){let q=((p+h)%w.length+w.length)%w.length,I=BigInt(h),sg=den*D*I*(I-D)+D*(w[q]-a)-I*(b-a);if(sg<0n)rank++;else if(!sg)ties++;offsetChecks++}
  assert(ties===2&&rank===r,'exact perturbed spike');spikes++;
 }
}
let result={L,covered:C.count,oddResidues:L/2,excluded:C.u,families:F,progressions:P,patch,moduli:C.moduli,maxStart,steps,finalMiss,offsetChecks,spikes};

console.log(JSON.stringify(result,null,2));
