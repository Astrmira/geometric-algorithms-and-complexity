function stabilityControls(){
 const sq=x=>x*x,chk=(b,m)=>{if(!b)throw Error(m)};
 let stats={pointwise:0,parts:0,coordinates:0,physicalParts:0,physicalCoords:0,checks:0};
 for(let D=1n;D<=20n;D++)for(let a=0n;a<=5n*D;a++)for(let b=0n;b<=5n*D;b++){let u=a>=b?1n:0n,r=a<b?a:b,err=sq(a-2n*D*u)+sq(b-2n*D*(1n-u));chk(err<=2n*sq(a+b-2n*D)+3n*sq(r),'pointwise rounding');chk(sq(r)<=a*b,'nonnegative product');stats.pointwise++;stats.checks+=2}
 let rng=0x14577325,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng};
 for(let t=0;t<2000;t++){let M=2+rand()%100,m=BigInt(M),a=Array.from({length:M},()=>BigInt(rand()%1000)),b=Array.from({length:M},()=>BigInt(rand()%1000));if(t%4===0)for(let j=0;j<M-1;j++)a[j]=0n;if(t%5===0)for(let j=1;j<M;j++)b[j]=0n;if(t%7===0)for(let j=0;j<M;j++)if(j%2)a[j]=0n;else b[j]=0n;let sa=a.reduce((x,y)=>x+y,0n),sb=b.reduce((x,y)=>x+y,0n);if(!sa){a[M-1]=1n;sa=1n}if(!sb){b[0]=1n;sb=1n}
 let den=sa*sb,A=a.map(x=>m*x*sb),B=b.map(x=>m*x*sa),U=A.map((x,i)=>x>=B[i]?1n:0n),sum=x=>x.reduce((u,v)=>u+v,0n);
 chk(sum(A)===m*den&&sum(B)===m*den,'true part means');
 let err=sum(A.map((x,i)=>sq(x-2n*den*U[i])+sq(B[i]-2n*den*(1n-U[i])))),gap=sum(A.map((x,i)=>sq(x+B[i]-2n*den))),prod=sum(A.map((x,i)=>x*B[i]));chk(err<=2n*gap+3n*prod,'averaged pattern');
 let aerr=sum(A.map((x,i)=>sq(x-2n*den*U[i])));chk(sq((2n*sum(U)-m)*den)<=m*aerr,'partwise imbalance Cauchy');
 let varA=sum(A.map(x=>sq(x-den))),varB=sum(B.map(x=>sq(x-den)));chk(gap===varA+varB+2n*(prod-m*den*den),'sum defect exact identity');
 stats.parts++;stats.coordinates+=M;stats.checks+=4;
 }
 for(let m=2n;m<=256n;m++){let r=m/2n,rp=m-r,D=r*rp,A=[],B=[];for(let j=0n;j<m;j++){A.push(j<r?m*rp:0n);B.push(j<r?0n:m*r)}let sum=x=>x.reduce((u,v)=>u+v,0n);
 chk(sum(A)===m*D&&sum(B)===m*D,'physical score means');chk(sum(A.map((x,j)=>x*B[j]))===0n,'zero complementary score product');let W1=sum(A.map(x=>sq(x-D))),W2=sum(B.map(x=>sq(x-D))),dot=sum(A.map((x,j)=>(x-D)*(B[j]-D)));chk(W1*r===m*rp*D*D&&W2*rp===m*r*D*D&&dot===-m*D*D,'actual normalized frame norm and dot');
 let err=sum(A.map((x,j)=>sq(x-2n*D*(j<r?1n:0n))+sq(B[j]-2n*D*(j<r?0n:1n))));chk(err*r*rp===m*sq(r-rp)*D*D,'physical rounding error exact');
 stats.physicalParts++;stats.physicalCoords+=Number(m);stats.checks+=4
 }
 return stats;
}
console.log(JSON.stringify(stabilityControls(),null,2))
