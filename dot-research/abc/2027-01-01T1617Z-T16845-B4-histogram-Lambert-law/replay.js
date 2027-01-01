
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function fac(n){let r=1n;for(let j=2;j<=n;j++)r*=BigInt(j);return r}
function occupancy(N,t){let H=new Map,D=Array(N).fill(0);function rec(i){if(i===t){let h=Array(t+1).fill(0);for(let d of D)h[d]++;let k=h.join(",");H.set(k,(H.get(k)||0n)+1n);return}for(let v=0;v<N;v++){D[v]++;rec(i+1);D[v]--}}
 rec(0);let sum=0n,max=0n;for(let [key,count] of H){let h=key.split(",").map(Number),den=1n;for(let j=0;j<h.length;j++)den*=fac(h[j])*fac(j)**BigInt(h[j]);let num=fac(N)*fac(t);if(num%den!==0n||num/den!==count)throw Error("occupancy count");sum+=count;if(count>max)max=count}if(sum!==BigInt(N)**BigInt(t))throw Error("sum");return{N,t,atoms:H.size,mass:sum.toString(),max:max.toString(),H}}
function convolve(a,b){let G=new Map;for(let [k,x]of a.H)for(let [l,y]of b.H){let A=k.split(",").map(Number),B=l.split(",").map(Number),C=Array(Math.max(A.length,B.length)).fill(0).map((_,j)=>(A[j]||0)+(B[j]||0)),key=C.join(",");G.set(key,(G.get(key)||0n)+x*y)}let ma=[...a.H.values()].reduce((x,y)=>x>y?x:y),mb=[...b.H.values()].reduce((x,y)=>x>y?x:y),max=[...G.values()].reduce((x,y)=>x>y?x:y),sum=[...G.values()].reduce((x,y)=>x+y,0n),aN=BigInt(a.mass),bN=BigInt(b.mass);if(max>ma*bN||max>mb*aN||sum!==aN*bN)throw Error("convolution atom bound");return{n1:a.N,t1:a.t,n2:b.N,t2:b.t,atoms:G.size,max:max.toString(),mass:sum.toString()}}
function preciseA(L,lambda=12){let v=0,j=0,logmu=L-lambda,last=-1;for(j=0;j<1e8;j++){if(logmu>=0){v+=.5*logmu;last=j}if(j>lambda&&logmu<0)break;logmu+=Math.log(lambda)-Math.log(j+1)}let ell=Math.log(L),first=.25*L*L/ell,second=.25*(Math.log(ell)+Math.log(lambda)+1.5)*L*L/(ell*ell),z=L/(Math.E*lambda),w=z<1?z:Math.log1p(z);for(let i=0;i<30;i++)w-=(w*Math.exp(w)-z)/(Math.exp(w)*(1+w));let lambert=L*L/(4*w)+L*L/(8*w*w);return{L,lambda,J:last,A:v,first,second,lambert,lambertRemainderDivL:(v-lambert)/L,scaledRemainder:(v-first-second)/(L*L/(ell*ell)),relativeLeading:v/first}}
function actual(n,w,seed){let R=rng(seed),L=Array.from({length:n},()=>+(R(25)<13)),H=L.reduce((s,x)=>s+x,0),D=new Int32Array(n),W=[0,4225,325,3925],tH=0,m=4*n;
 for(let t=0;t<m;){let a=R(n),b=R(n),c=R(n);if(a===b||a===c||b===c)continue;let h=L[a]+L[b]+L[c];if(w&&R(4225)>=W[h])continue;D[a]++;D[b]++;D[c]++;tH+=h;t++}
 let hist=[[],[]],max=0;for(let v=0;v<n;v++){hist[L[v]][D[v]]=(hist[L[v]][D[v]]||0)+1;max=Math.max(max,D[v])}
 let lam=[(3*m-tH)/(n-H),tH/H],mu=[n-H,H],maxStd=0,maxClassRatio=0,logn=Math.log(n),J=(()=>{let j=Math.ceil(13*Math.E);while(j*Math.log(j/(13*Math.E))<3*logn)j++;return j})(),mu0=n*Math.exp(-12),vals=[];
 for(let x=0;x<2;x++)mu[x]*=Math.exp(-lam[x]);
 for(let j=0;j<=Math.max(J,max);j++){if(j)mu0*=12/j;for(let x=0;x<2;x++){if(j)mu[x]*=lam[x]/j;maxStd=Math.max(maxStd,Math.abs((hist[x][j]||0)-mu[x])/(logn*Math.sqrt(mu[x])+logn*logn));if(j<=J)maxClassRatio=Math.max(maxClassRatio,mu[x]/mu0)}if(j<=max)vals.push([j,hist[0][j]||0,hist[1][j]||0])}
 return{n,w,seed,H,tH,lambda:lam,max,J,maxStd,maxClassRatio,hist:vals}
}
function packet(mode){let A=[],rows=[],conv=[];for(let N=2;N<=5;N++)for(let t=0;t<=(mode==="small"?6:8);t++){let x=occupancy(N,t);A.push(x);let {H,...rest}=x;rows.push(rest)}
 for(let i=0;i<A.length;i+=3)for(let j=0;j<A.length;j+=4)conv.push(convolve(A[i],A[j]));let hist=[];for(let n of(mode==="small"?[5000,20000]:[5000,50000,200000]))for(let w of[false,true])for(let i=0;i<(mode==="small"?1:3);i++)hist.push(actual(n,w,(0x351ade+n*117+i*1009+Number(w)*7993)>>>0));return{occupancy:rows,convolution:conv,asymptotic:[10,30,100,300,1000,10000,100000,1000000].map(L=>preciseA(L)),actual:hist}}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
