"use strict";
let assertions=0,banks=0,labels=0,queries=0,incidenceChecks=0,marginChecks=0,centerChecks=0,stockBounds=0,diameterChecks=0,rootBisections=0,maxDenomBits=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function bit(x){return x.toString(2).length}
function abs(x){return x<0n?-x:x}
function divider(a,b){ok(a%b===0n);return a/b}
function dist(a,b){return a.reduce((s,x,i)=>s+(x-b[i])**2n,0n)}
function isqrtRatio(n,d){let lo=0n,hi=1n<<BigInt(Math.ceil(bit(n)/2)+1);while(hi-lo>1n){let m=(hi+lo)/2n;if(m*m*d<=n)lo=m;else hi=m;rootBisections++}return lo}
for(let [k,K,sa,sb] of [[1,1n,1n,4n],[2,1n,1n,4n],[3,5n,1n,4n],[4,1n<<40n,1n,4n],[4,1024n,1n,1024n],[5,3n,1n,1n<<20n],[4,1n<<35n,3n,1n<<12n]]){
 banks++;let N=1<<k,D=K*8n**BigInt(k),B=4096n*D*D,Bk=B**BigInt(k),L=1n<<BigInt(bit(128n*D*D)),U=Array.from({length:k},(_,j)=>K*8n**BigInt(j+1)),H=U.reduce((s,u)=>s*(u*u+1n),1n),den=2n*sb*sb*Bk*Bk*H*L;
 maxDenomBits=Math.max(maxDenomBits,bit(den));
 let addr=Array.from({length:N},(_,s)=>{let z=0n;for(let j=k-1;j>=0;j--)z=z*B+BigInt((s>>j)&1);return z});
 let v=Array.from({length:N},(_,t)=>{let x=1n,y=0n;for(let j=0;j<k;j++){let u=U[j],a=u*u+1n,b=0n;if(t>>(k-1-j)&1){a=u*u-1n;b=2n*u}let z=x*a-y*b,w=x*b+y*a;x=z;y=w}ok(x*x+y*y===H*H);return [x,y]});
 let C=addr.flatMap((a,s)=>v.map((vv,t)=>({s,t,p:[divider(16n*sa*a*den,sb*Bk),divider(vv[0]*den,H),divider(vv[1]*den,H)]})));queries+=C.length;
 for(let {p} of C){ok(dist(p,[0n,den,0n])*9n*K*K<den*den);ok(p[1]*p[1]+p[2]*p[2]===den*den);centerChecks+=2}
 let A=[],zero0=null,zerok=null;
 for(let i=0;i<=k;i++){
 let bi=B**BigInt(i),hn=K*8n**BigInt(i),mnum=4n*hn*hn-1n,mden=4n*hn*hn,tn=sa*bi,td=sb*Bk;
 // Radicand m² - theta²/4.
 let rn=4n*td*td*mnum*mnum-tn*tn*mden*mden,rd=4n*td*td*mden*mden;ok(rn>0n);
 let mp=isqrtRatio(rn*L*L,rd);ok(mp*mp*rd<=rn*L*L&&(mp+1n)**2n*rd>rn*L*L);
 // Residual follows 0 <= radicand-mp²/L² <= h²/64, check exactly.
 let rem=rn*L*L-mp*mp*rd;ok(64n*hn*hn*rem<=rd*L*L);
 let Y=divider(tn*tn*den,2n*td*td*H);
 for(let u=0;u<N;u+=1<<i)for(let w=0;w<N;w+=1<<(k-i)){
 let p=[divider(16n*sa*addr[u]*den,sb*Bk)+divider(tn*mp*den,td*L),Y*v[w][0],Y*v[w][1]];
 A.push({i,u,w,p,tn,td,hn});labels++;
 ok(p[0]>=0n&&p[0]*sb<=2n*sa*den);ok(p[1]>0n&&2n*sb*sb*p[1]<=sa*sa*den);ok(7n*K*sb*sb*abs(p[2])<=sa*sa*den);stockBounds+=3;
 if(u===0&&w===0){if(i===0)zero0=p;if(i===k)zerok=p}
 }
 }
 ok(new Set(A.map(a=>a.p.join(","))).size===A.length);ok(zero0&&zerok);ok(10n*sb*abs(zerok[0]-zero0[0])>=6n*sa*den);diameterChecks++;
 for(let {i,u,w,p,tn,td,hn} of A)for(let c of C){
 let yes=c.s>=u&&c.s<u+(1<<i)&&c.t>=w&&c.t<w+(1<<(k-i)),q=den*den-dist(p,c.p);ok(yes?q>0n:q<0n);incidenceChecks++;
 ok(3n*abs(q)*td*td*hn*hn>tn*tn*den*den);marginChecks++;
 }
}
console.log(JSON.stringify({assertions,banks,labels,queries,incidenceChecks,marginChecks,centerChecks,stockBounds,diameterChecks,rootBisections,maxDenomBits},null,2));
