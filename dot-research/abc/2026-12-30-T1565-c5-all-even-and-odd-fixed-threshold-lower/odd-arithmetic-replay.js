
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(x,n)=>(x%n+n)%n,flm=(a,b)=>Math.ceil(a/b)-1,assert=(x,m)=>{if(!x)throw Error(m)};
function Re(A,e){return 2*Math.floor((A/e+1)/2)}
function Rd(B,d){let a=Math.floor(d/3),r=d%3;return 1+flm(B,d)-a-r+flm(B+r*d,3*d)-flm(B,3*d)}
let L=6486480,F=[];
for(let d=2;d<=14;d++)if(d%3)for(let e=3;e<=13;e+=2){let g=gcd(2*(e-1),6*(d-1)),pa=6*(d-1)/g,pb=2*(e-1)/g,T=12*(d*e-1)/g;if(L%T)continue;let rs=new Set,examples={};
 for(let A=0;A<2*e;A+=2)for(let B=3;B<6*d;B+=6){let x=A-Re(A,e)-B+Rd(B,d);for(let a=0;a<pa;a++){let n=x+2*(e-1)*a;if(n%(6*(d-1)))continue;let b=n/(6*(d-1)),k=A+2*e*a+Rd(B,d)+6*b,res=mod(k,T);if(k%2!==0){rs.add(res);if(!examples[res])examples[res]={A,B,a,b,T,pa,pb}}}}
 if(rs.size)F.push({d,e,T,rs:[...rs].sort((a,b)=>a-b),examples})
}
let cov=new Uint8Array(L),examples=[],minA=Infinity,minB=Infinity,checks=0;
for(let f of F){for(let r of f.rs){let E=f.examples[r],{A,B,a,b,T,pa,pb}=E,k0=A+2*f.e*a+Rd(B,f.d)+6*b,k=r+Math.ceil((100000-r)/T)*T,t=(k-k0)/T;
 let AA=A+2*f.e*(a+pa*t),BB=B+6*f.d*(b+pb*t);assert(Number.isInteger(t)&&AA%2===0&&BB%6===3&&AA+Rd(BB,f.d)===k&&BB+Re(AA,f.e)===k&&AA>=10000&&BB>=10000,'bad progression');
 minA=Math.min(minA,AA);minB=Math.min(minB,BB);let x={d:f.d,e:f.e,r,T,k,AA,BB};examples.push(x);for(let j=r;j<L;j+=T)cov[j]=1;
 let todo=[{W:AA,L:2,d:f.e,p:0},{W:AA,L:2,d:f.e,p:1},{W:BB,L:3,d:f.d,p:0},{W:BB,L:3,d:f.d,p:(3-f.d%3)%3}];
 for(let z of todo){let {W,L,d,p}=z,wa=p?W:0,wb=(p+d)%L?W:0,rr=1,tie=0,B=Math.floor(W/d)+1;
  for(let h=-B;h<=d+B;h++){let q=((p+h)%L+L)%L,s=d*h*(h-d)+d*((q?W:0)-wa)-h*(wb-wa);assert(Number.isSafeInteger(s),'precision');if(s<0)rr++;else if(!s)tie++;checks++;}
  let expected=L===2?k-BB:k-AA;assert(tie===2&&rr===expected,'actual aligned gap rank mismatch');
 }
}}
let count=0;for(let k=1;k<L;k+=2)count+=cov[k];assert(F.length===20&&count===3176305&&examples.length===154,'coverage');let result={L,count,oddResidues:L/2,minA,minB,checks,families:F,examples};

console.log(JSON.stringify(result,null,2));
