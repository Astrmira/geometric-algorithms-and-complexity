
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(x,n)=>(x%n+n)%n,flm=(a,b)=>Math.floor((a-1)/b);
function Re(A,e){return 2*Math.floor((A+e)/(2*e))}
function Rd(B,d){let a=Math.floor(d/3),r=d%3;return 1+flm(B,d)-a-r+flm(B+r*d,3*d)-flm(B,3*d)}
function inv(a,m){if(m===1)return 0;let r0=a,r1=m,s0=1,s1=0;while(r1){let q=Math.floor(r0/r1);[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1]}return mod(s0,m)}
function families(D,E,L){let F=[];for(let d=2;d<=D;d++)if(d%3)for(let e=3;e<=E;e+=2){let g=gcd(2*(e-1),6*(d-1)),pa=6*(d-1)/g,pb=2*(e-1)/g,T=12*(d*e-1)/g;if(L%T)continue;let ai=inv(pb,pa),rs=new Set,ex={};
 for(let A=0;A<2*e;A+=2)for(let B=3;B<6*d;B+=6){let x=A-Re(A,e)-B+Rd(B,d);if(x%g)continue;let a=mod(-x/g*ai,pa),b=(x+2*(e-1)*a)/(6*(d-1)),k=A+2*e*a+Rd(B,d)+6*b,res=mod(k,T);if(k%2!==0){rs.add(res);if(!ex[res])ex[res]={A,B,a,b};}}
 if(rs.size)F.push({d,e,T,pa,pb,rs:[...rs],ex})
}return F}
function coverage(F,L){let U=new Map;for(let f of F){let s=U.get(f.T)||new Set;for(let r of f.rs)s.add(r);U.set(f.T,s)}let cov=new Uint8Array(L);for(let [T,S] of U)for(let r of S)for(let k=r;k<L;k+=T)cov[k]=1;let count=0,u=[];for(let k=1;k<L;k+=2)if(cov[k])count++;else u.push(k);return {count,u,moduli:U.size}}

const assert=(x,m)=>{if(!x)throw Error(m)};
let L=6486480,F=families(40,39,L),C=coverage(F,L);
assert(F.length===83&&C.count===L/2&&!C.u.length,'full residue cover failed');
let P=[],maxStart=0,steps=0;
for(let f of F)for(let r of f.rs){
 let x=f.ex[r],A0=x.A+2*f.e*x.a,B0=x.B+6*f.d*x.b,DA=2*f.e*f.pa,DB=6*f.d*f.pb,t=Math.max(Math.ceil((f.e*f.e+1-A0)/DA),Math.ceil((f.d*f.d+1-B0)/DB)),A,B,R,S,k;
 while(true){A=A0+DA*t;B=B0+DB*t;R=Re(A,f.e);S=Rd(B,f.d);k=A+S;steps++;
  if(R<=A&&R>1&&(R-1)**2>A&&S>1&&9*(S-1)**2>4*(B+1)&&A+S===B+R&&A>=16&&B>=27)break;t++;
 }
 assert(A%2===0&&B%6===3&&A>f.e*f.e&&B>f.d*f.d&&mod(k,f.T)===r&&k%2===1,'start conditions');
 maxStart=Math.max(maxStart,k);P.push({d:f.d,e:f.e,T:f.T,r,k,A,B,DA,DB});
}
let cov=new Uint8Array(maxStart+1);for(let x of P)for(let k=x.k;k<=maxStart;k+=x.T)cov[k]=1;let misses=[];for(let k=1;k<=maxStart;k+=2)if(!cov[k])misses.push(k);
assert(maxStart===3613&&misses[misses.length-1]===351,'unexpected finite start coverage');
let small=[],smallMiss=[],tests=0;for(let k=9;k<=351;k+=2){let ex=null;outer:for(let A=4;A<k;A+=2){for(let e=3;e*e<A;e+=2){let R=Re(A,e),B=k-R;if(B<3||B%6!==3||R<=1||(R-1)**2<=A)continue;let S=k-A;if(S<=1||9*(S-1)**2<=4*(B+1))continue;
 for(let d=2;d*d<B;d++)if(d%3){tests++;if(Rd(B,d)===S){ex={k,A,B,d,e};break outer;}}
 }}if(ex)small.push(ex);else smallMiss.push(k);}
assert(smallMiss[smallMiss.length-1]===87&&small.filter(x=>x.k>=89).length===132,'low finite scan');
let offsetChecks=0,spikeTested=0;
for(let x of P.concat(small)){
 for(let [W,L0,d,p] of [[x.A,2,x.e,0],[x.A,2,x.e,1],[x.B,3,x.d,0],[x.B,3,x.d,(3-x.d%3)%3]]){
  let a=p?W:0,b=(p+d)%L0?W:0,r=1,tie=0,H=Math.floor(W/d)+1;for(let h=-H;h<=d+H;h++){let q=((p+h)%L0+L0)%L0,z=d*h*(h-d)+d*((q?W:0)-a)-h*(b-a);assert(Number.isSafeInteger(z),'precision');if(z<0)r++;else if(!z)tie++;offsetChecks++;}
  assert(tie===2&&r===(L0===2?x.k-x.B:x.k-x.A),'exact spike mismatch');spikeTested++;
 }
}
let result={L,coveredResidues:C.count,totalOddResidues:L/2,families:F.length,moduli:C.moduli,progressions:P.length,maxStart,steps,misses,smallMiss,smallCases:small.length,smallSearchTests:tests,offsetChecks,spikeTested,familyCatalog:F,progressionStarts:P,small};

console.log(JSON.stringify(result,null,2));
