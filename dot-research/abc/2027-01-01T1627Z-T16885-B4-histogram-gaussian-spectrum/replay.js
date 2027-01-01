
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function assert(x,m){if(!x)throw Error(m)}
function poissonInfo(mu){let mode=Math.floor(mu),L=[[mode,1]],w=1;for(let k=mode;k>0;k--){w*=k/mu;if(w<1e-30)break;L.push([k-1,w])}w=1;for(let k=mode;;k++){w*=mu/(k+1);if(w<1e-30)break;L.push([k+1,w])}
 let Z=L.reduce((a,b)=>a+b[1],0),H=L.reduce((a,b)=>{let p=b[1]/Z;return a-p*Math.log(p)},0),V=0,M3=0;for(let [k,w]of L){let p=w/Z,d=-Math.log(p)-H;V+=p*d*d;M3+=p*Math.abs(d)**3}
 return{mu,terms:L.length,H,center:.5*Math.log(2*Math.PI*Math.E*mu),meanResidual:H-.5*Math.log(2*Math.PI*Math.E*mu),variance:V,thirdAbs:M3,scaledError:(H-.5*Math.log(2*Math.PI*Math.E*mu))*Math.sqrt(mu)}}
function spectrum(n,rep,seed){
 let R=rng(seed),t=12*n,lf=[0];for(let i=1;i<=t;i++)lf.push(lf.at(-1)+Math.log(i));
 let mu0=n*Math.exp(-12),A=0,J=0,logmu=Math.log(mu0);for(let j=0;;j++){if(j)logmu+=Math.log(12)-Math.log(j);if(logmu>=0){A+=.5*logmu;J++}if(j>12&&logmu<0)break}
 let norm=A-Math.log(n)+.5*Math.log(2*Math.PI*Math.E)*J,scale=Math.sqrt(J/2),cond=n*Math.log(n)-n-lf[n]+t*Math.log(t)-t-lf[t],X=[];
 for(let it=0;it<rep;it++){let D=new Int32Array(n);for(let k=0;k<t;k++)D[R(n)]++;let hist=[];for(let d of D)hist[d]=(hist[d]||0)+1;let I=0,logmu=Math.log(mu0);for(let j=0;j<hist.length+70;j++){if(j)logmu+=Math.log(12)-Math.log(j);let h=hist[j]||0;I+=Math.exp(logmu)-h*logmu+lf[h];if(j>=hist.length&&logmu< -180)break}X.push((I+cond-norm)/scale)}
 X.sort((a,b)=>a-b);let mean=X.reduce((a,b)=>a+b,0)/rep,varX=X.reduce((a,b)=>a+(b-mean)**2,0)/rep;return{n,rep,A,J,center:norm,scale,condition:cond,mean,var:varX,quantiles:[.05,.25,.5,.75,.95].map(q=>X[Math.floor(q*(rep-1))])}
}
function fac(n){let z=1n;for(let j=2;j<=n;j++)z*=BigInt(j);return z}
function finiteInfo(N,t){let h=[],D=Array(N).fill(0),G=new Map;function rec(i){if(i===t){let H=Array(t+1).fill(0);for(let x of D)H[x]++;let k=H.join(",");G.set(k,(G.get(k)||0n)+1n);return}for(let v=0;v<N;v++){D[v]++;rec(i+1);D[v]--}}rec(0);let total=BigInt(N)**BigInt(t),L=[...G.values()].sort((a,b)=>a>b?-1:a<b?1:0),sum=L.reduce((a,b)=>a+b,0n);assert(sum===total,"spectrum sum");
 let rows=[];for(let a of[1,10,25,50]){let c=0n,j=0;while(c*100n<total*BigInt(100-a))c+=L[j++];let info=-Math.log(Number(L[j-1])/Number(total));assert(Math.log(j)<=info+1e-12,"spectrum threshold");rows.push({error:a/100,menu:j,logMenu:Math.log(j),threshold:info,covered:Number(c)/Number(total)})}
 return{N,t,atoms:G.size,alloc:total.toString(),rows}}
function packet(mode){let small=mode==="small";return{poisson:[1,2,5,10,20,50,100,1000,10000,100000,1000000].map(poissonInfo),exact:Array.from({length:small?3:4},(_,i)=>finiteInfo(i+2,small?5:7)),spectrum:[1000,10000,...(small?[]:[100000])].map(n=>spectrum(n,small?20:120,0xa3de57+n*37))}}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
