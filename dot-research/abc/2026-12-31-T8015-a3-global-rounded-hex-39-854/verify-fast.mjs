function lengthBound(data,bnum=179n,bden=100n){
 const B=BigInt(data.B),R=BigInt(data.R),Q=data.miss.map(BigInt),ceil=(a,b)=>(a+b-1n)/b,N=1024n,levels=30n;let sum=0n;
 function miss(num,den){let j=ceil(R*num,den);if(j>R)j=R;return Q[Number(j)]}
 if(4n*miss(bden**4n,bnum**4n)>B)throw Error('tail threshold');
 for(let j=0n;j<N;j++){let p=bden*N+(bnum-bden)*j,q=bden*N,prod=B,z=B;
 for(let k=1n;k<=levels;k++){let m=miss(q,p);prod=ceil(prod*m,B); // Q(1/(t beta^{k-1}))
 let term=ceil((bnum-bden)*bnum**(k-1n)*prod,bden**k);z+=term;
 p*=bnum;q*=bden
 }sum+=z}
 let tail=ceil(B*(bnum-bden)*bnum**levels*(4n*bden),bden**(levels+1n)*4n**27n*(4n*bden-bnum));
 let integral=ceil((sum+N*tail)*(bnum-bden),N*bden);
 let log=0n,zn=bnum-bden,zd=bnum+bden;for(let j=0n;j<9n;j++){let k=2n*j+1n;log+=2n*B*zn**k/(k*zd**k)}
 let E=ceil(integral*B,log),coef=4n*B+ceil(4n*bnum*E,bnum-bden);
 return {integral:String(integral),log:String(log),E:String(E),coef:String(coef),coefReal:Number(coef)/Number(B),tail:String(tail),N:String(N),b:String(bnum)+'/'+String(bden)}
}
function finiteAngles(data){
 const B=BigInt(data.B),Q=data.miss.map(x=>{let y=BigInt(x)+(7n*B+65535n)/65536n;return String(y>B?B:y)}),d={...data,miss:Q},r=lengthBound(d),E=BigInt(r.E);
 if(100n*201n**128n<=179n*200n**128n)throw Error('phase factor');
 let det=(1001n*(4n*B*79n*200n+4n*179n*E*201n)+1000n*79n*200n-1n)/(1000n*79n*200n);
 if(det*1000n>=40083n*B)throw Error('det cap');
 return {bound:r,det:String(det),detReal:Number(det)/Number(B)}
}
import {readFileSync} from 'node:fs';let data=JSON.parse(readFileSync(new URL('./covariogram.json',import.meta.url),'utf8')),exact=lengthBound(data),det=finiteAngles(data);if(BigInt(exact.coef)*1000n>=39854n*BigInt(data.B))throw Error('expected cap');console.log(JSON.stringify({exact,det},null,2))