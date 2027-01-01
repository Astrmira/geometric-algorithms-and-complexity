let seed=0x7731bd0c>>>0,assertions=0,rowCases=0,open=0,closed=0,polyCases=0,skipped=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function ri(a,b){return BigInt(a+rng()%(b-a+1));}
function norm(a){return a.reduce((s,x)=>s+x*x,0n);}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n);}
function abs(a){return a<0n?-a:a;}
function L1(a){return a.reduce((s,x)=>s+abs(x),0n);}
function ok(x){assertions++;if(!x)throw Error("check "+assertions);}
for(let t=0;t<12000;t++){
 let a=Array.from({length:3},()=>ri(-10000,10000)),b=Array.from({length:3},()=>ri(-50,50));
 let B=norm(b);if(B===0n)continue;
 let x=ri(-10000,10000),P=a.map((v,i)=>v+x*b[i]),orth=[b[1],-b[0],0n],m=ri(-5,5);
 let c=P.map((v,i)=>v+m*orth[i]+ri(-3,3));
 let dist=z=>norm(a.map((v,i)=>v+z*b[i]-c[i]));
 let r2=dist(x)+ri(0,50),d0=dist(x),d1=dist(x-1n),d2=dist(x+1n);
 let op=d0<r2&&d1>=r2&&d2>=r2,cl=d0<=r2&&d1>r2&&d2>r2;if(!op&&!cl){skipped++;continue;}
 if(op)open++;if(cl)closed++;rowCases++;
 let ca=c.map((v,i)=>v-a[i]),mu=dot(ca,b),E=mu-x*B;
 ok(2n*abs(E)<=B);
 let siB=(r2-norm(ca))*B+mu*mu;ok(siB>=0n&&siB<=B*B);
 let s=norm(c)-r2;
 ok((2n*dot(a,c)-s)*B===norm(a)*B-mu*mu+siB);
 let en=(2n*dot(a,c)-s)*B-norm(a)*B+x*x*B*B;
 ok(4n*abs(en)<=(4n*abs(x)+5n)*B*B);
}
for(let t=0;t<15000;t++){
 let M=ri(100,100000),a=ri(-100000,100000),b=ri(-100000,100000),al=[2n*a-b,a,b],be=Array.from({length:3},()=>ri(-100000,100000)),C=ri(-1000000,1000000);
 if(L1(al)+L1(be)===0n)continue;polyCases++;
 let Q=(u,v)=>C+al.reduce((s,a,i)=>s+a*(u+BigInt(i)*v),0n)-be.reduce((s,b,i)=>s+b*(u+BigInt(i)*v)**2n,0n);
 let f=[Q(0n,0n),Q(M,0n),Q(2n*M,0n),Q(0n,M),Q(0n,2n*M),Q(M,M)],E=f.map(abs).reduce((x,y)=>x>y?x:y);
 let A0=al.reduce((s,v)=>s+v,0n),A1=al[1]+2n*al[2],B0=be.reduce((s,v)=>s+v,0n),B1=be[1]+2n*be[2],B2=be[1]+4n*be[2];
 ok(abs(A0)*M<=4n*E&&abs(A1)*M<=4n*E);
 ok(abs(B0)*M*M<=2n*E&&abs(B1)*M*M<=2n*E&&abs(B2)*M*M<=2n*E);
 ok(L1(al)*M<=12n*E&&L1(be)*M*M<=18n*E);
 let budget2=L1(al)+(8n*M+4n)*L1(be);ok(2n*E>budget2);
}
console.log(JSON.stringify({rowCases,open,closed,polyCases,skipped,assertions},null,2));
