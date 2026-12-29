const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])c[i+j]+=a[i]*b[j];while(c.length>1&&c[c.length-1]===0n)c.pop();return c},add=(a,b)=>{let c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]||0n)+(b[i]||0n);while(c.length>1&&c[c.length-1]===0n)c.pop();return c},sq=a=>mul(a,a);
const aa=[1n,2n,0n,-2n,-1n],bb=[0n,8n,12n,6n,1n],cc=[0n,2n,1n],dd=[1n,2n,1n],bd=mul(bb,sq(dd));
let A=bb,B=aa;
for(let h=1;h<=6;h++){let a=mul(bd,sq(add(A,B))),b=mul(aa,sq(add(mul(dd,A),mul(cc,B))));A=a;B=b}
let P=add(A,B),d=P.length-1;const Q=1000000000n,C=[9653504n,28480408n],gm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],ga=(a,b)=>[a[0]+b[0],a[1]+b[1]];
let R=[[P[d],0n]],qp=1n;for(let j=d-1;j>=0;j--){qp*=Q;let S=Array.from({length:R.length+1},()=>[0n,0n]);for(let k=0;k<R.length;k++){S[k]=ga(S[k],gm(R[k],C));S[k+1]=ga(S[k+1],R[k]);}S[0][0]+=P[j]*qp;R=S}
const abs=x=>x<0n?-x:x,l1=x=>abs(x[0])+abs(x[1]),mx=x=>abs(x[0])>abs(x[1])?abs(x[0]):abs(x[1]);let Rho=1000n,L=Rho*mx(R[1]),tail=l1(R[0]);for(let k=2;k<R.length;k++)tail+=l1(R[k])*Rho**BigInt(k);
let ratio=Number(tail*1000000000000n/L)/1e12;const out={height:6,degree:d,center:[String(C[0]),String(C[1])],centerDenominator:String(Q),radius:"1e-6",ratio,exactTailLessLine:tail<L,ratioBelowOnePercent:tail*100n<L,coeffMaxDigits:Math.max(...P.map(x=>abs(x).toString().length)),insideDiskCertificate:(Q-C[0])**2n+C[1]**2n<(Q-Rho)**2n,denominatorAvoids0:C[0]>Rho};
console.log(JSON.stringify(out,null,2));
