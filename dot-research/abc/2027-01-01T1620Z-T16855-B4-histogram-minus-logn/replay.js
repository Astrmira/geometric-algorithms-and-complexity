
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function fac(n){let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r}
function bin(n,k){if(k<0||k>n)return 0n;return fac(n)/(fac(k)*fac(n-k))}
function assert(x,m){if(!x)throw Error(m)}
function subCount(hist,H,t){let list=[];for(let j=0;j<hist.length;j++)for(let k=0;k<hist[j];k++)list.push(j);let n=list.length,ways=0n;for(let z=0;z<(1<<n);z++){let h=0,u=0;for(let i=0;i<n;i++)if((z>>i)&1){h++;u+=list[i]}if(h===H&&u===t)ways++}return ways}
function classIdentity(N,t,H){
 let D=Array(N).fill(0),hist=new Map,by=Array(t+1).fill(0n),joint=new Map;
 function rec(i){if(i===t){let h=Array(t+1).fill(0);for(let d of D)h[d]++;let k=h.join(","),s=D.slice(0,H).reduce((a,b)=>a+b,0);hist.set(k,(hist.get(k)||0n)+1n);by[s]++;let l=k+"|"+s;joint.set(l,(joint.get(l)||0n)+1n);return}for(let v=0;v<N;v++){D[v]++;rec(i+1);D[v]--}}
 rec(0);let checks=0;for(let s=0;s<=t;s++)assert(by[s]===bin(t,s)*BigInt(H)**BigInt(s)*BigInt(N-H)**BigInt(t-s),"binomial incidence");
 for(let [key,z]of hist){let h=key.split(",").map(Number);for(let s=0;s<=t;s++){let w=joint.get(key+"|"+s)||0n,V=subCount(h,H,s);assert(w*bin(N,H)===z*V,"class split law");checks++}}
 return{N,t,H,atoms:hist.size,allocations:(BigInt(N)**BigInt(t)).toString(),checks}
}
function hypergeom(N,K,s){let lo=Math.max(0,s-(N-K)),hi=Math.min(K,s),mode=Math.min(hi,Math.max(lo,Math.floor((s+1)*(K+1)/(N+2)))),v=bin(K,mode)*bin(N-K,s-mode),den=bin(N,s),max=0n,where=[];for(let k=lo;k<=hi;k++){let a=bin(K,k)*bin(N-K,s-k);if(a>max){max=a;where=[k]}else if(a===max)where.push(k)}assert(v===max,"hypergeom mode");return{N,K,s,mode,where,max:Number(max*1000000000000n/den)/1e12,scaled:Number(max*1000000000000n/den)/1e12*Math.sqrt(N)}}
function info(n,w,seed){let R=rng(seed),L=Array.from({length:n},()=>+(R(25)<13)),D=new Int32Array(n),H=L.reduce((s,x)=>s+x,0),tH=0,m=4*n,W=[0,4225,325,3925];for(let t=0;t<m;){let a=R(n),b=R(n),c=R(n);if(a===b||a===c||b===c)continue;let h=L[a]+L[b]+L[c];if(w&&R(4225)>=W[h])continue;D[a]++;D[b]++;D[c]++;tH+=h;t++}
 let hist=[],max=0;for(let x of D){hist[x]=(hist[x]||0)+1;max=Math.max(max,x)}let Lg=Math.log(n),logmu=Lg-12,A=0,I=0,Q=0,tail=0,J=0,variance=0;
 const lf=k=>{let s=0;for(let i=2;i<=k;i++)s+=Math.log(i);return s};
 for(let j=0;j<=max+80;j++){if(j)logmu+=Math.log(12)-Math.log(j);let mu=Math.exp(logmu),h=hist[j]||0,term=mu-h*logmu+lf(h);I+=term;if(logmu>=0){A+=.5*logmu;J++;variance+=(h-mu)**2/mu}else tail+=term;if(j>max&&mu<1e-80)break}
 let logCondition=(Lg*n-n-lf(n))+(Math.log(12*n)*12*n-12*n-lf(12*n));
 return{n,w,seed,H,tH,lambda:[(12*n-tH)/(n-H),tH/H],max,muPositive:J,A,I,tail,variance,logCondition,IminusAoverL:(I-A)/Lg,nullRelaxedSurprise:I+logCondition,correctionDifference:(I+logCondition-A+Lg)/Lg,h0:hist[0]||0,h1:hist[1]||0}
}
function packet(mode){let id=[],hg=[],stock=[];for(let N=2;N<=5;N++)for(let t=1;t<=(mode==="small"?5:7);t++)for(let H=1;H<N;H++)id.push(classIdentity(N,t,H));
 for(let N of(mode==="small"?[50,100]:[50,100,200,500,1000]))for(let f of [.2,.4,.6])for(let g of [.25,.5,.75])hg.push(hypergeom(N,Math.floor(f*N),Math.floor(g*N)));
 for(let n of(mode==="small"?[5000,20000]:[5000,50000,200000]))for(let w of[false,true])for(let i=0;i<(mode==="small"?1:3);i++)stock.push(info(n,w,(0x351ade+n*117+i*1009+Number(w)*7993)>>>0));return{id,hg,stock}
}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
