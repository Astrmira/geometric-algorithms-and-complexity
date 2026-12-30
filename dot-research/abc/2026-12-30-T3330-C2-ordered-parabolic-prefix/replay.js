
"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},B=BigInt;
function isqrt(n){if(n<2n)return n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function encode(s,base){let a=0n,b=1n;while(s){if(s&1n)a+=b;s>>=1n;b*=base}return a}
function stock(d){
 let N=1n<<B(d),K=N+1n,M=4096n*K*K;
 let stock=[],templates=new Map;
 for(let i=0;i<=d;i++){
  let W=1n<<B(i),V=1n<<B(d-i),P=M**B(i),factor=32768n*K*K*P*P;
  for(let u=0n;u<N;u+=W)for(let w=0n;w<N;w+=V){
   let U=w+V,root=isqrt((256n*K)**2n*(K-U)),T=encode(u,M)*M+P*root;
   stock.push({i,u,w,W,V,U,T,factor,Qnum:P*P,Qden:256n*K*K});
  }
 }
 stock.sort((a,b)=>a.w<b.w?-1:a.w>b.w?1:a.i-b.i||(a.u<b.u?-1:a.u>b.u?1:0));
 return {d,N,K,M,stock}
}
const out={banks:[],strictBaseSignChecks:0,prefixChecks:0,strictWholeTableChecks:0,parityChecks:0,normalizedMarginChecks:0,highDepthChecks:0,highDepthBanks:[]};
function verifyPoint(p,s,t,As,N,K,M,metric){
 let dT=p.T-As*M;
 const g=(2n*K-2n*t-1n)*p.factor-dT*dT; // actual score multiplied by M^2
 const expectedBase=s>=p.u&&s<p.u+p.W&&t<p.U;
 A((g>0n)===expectedBase&&g!==0n,"exact parabolic epigraph base signs");
 A((g>0n&&p.w<=t)===(s>=p.u&&s<p.u+p.W&&t>=p.w&&t<p.U),"actual ordered prefix gives original dyadic rectangle incidence");
 const signMargin=g<0n?-g:g;
 // theta_i^2*M^2 = 2*factor. Normalized margin of >1/4 iff 2*|g|>factor.
 A(2n*signMargin>p.factor,"strict normalized margin >1/4");
 metric.strictBaseSignChecks++;metric.strictWholeTableChecks++;metric.normalizedMarginChecks++;
 if((p.u/p.W)%2n===0n&&(p.w/p.V)%2n===0n)metric.parityChecks++;
}
for(let d=1;d<=6;d++){
 const st=stock(d),{N,K,M}=st,nn=Number(N),As=Array.from({length:nn},(_,i)=>encode(B(i),M));
 let prev=-1n,seen=new Set(),bit=0;
 for(let p of st.stock){
  A(p.w>=prev,"fixed prefix order by identical vertical lower endpoint");prev=p.w;
  let key=p.T+"/"+p.Qnum;A(!seen.has(key),"all physical planar bases distinct");seen.add(key);
  bit=Math.max(bit,p.T.toString(2).length,p.Qnum.toString(2).length,p.Qden.toString(2).length);
 }
 let local={strictBaseSignChecks:0,strictWholeTableChecks:0,normalizedMarginChecks:0,parityChecks:0,prefixChecks:0};
 for(let ti=0;ti<nn;ti++){
  let t=B(ti),cut=st.stock.findIndex(p=>p.w>t);if(cut<0)cut=st.stock.length;
  for(let j=0;j<st.stock.length;j++){A((j<cut)===(st.stock[j].w<=t),"actual prefix cut");local.prefixChecks++}
  for(let si=0;si<nn;si++)for(let p of st.stock)verifyPoint(p,B(si),t,As[si],N,K,M,local);
 }
 for(let k in local)out[k]+=local[k];
 out.banks.push({depth:d,gridSide:nn,baseLabels:st.stock.length,queries:nn*nn,strictTests:local.strictWholeTableChecks,parityRestrictedTests:local.parityChecks,largestCoordinateBits:bit});
}
let seed=3456789;
function rnd64(d){let z=0n;for(let j=0;j<Math.ceil(d/32);j++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;z=(z<<32n)|B(seed>>>0)}return z&((1n<<B(d))-1n)}
for(let d of [12,24,64]){
 let N=1n<<B(d),K=N+1n,M=4096n*K*K,local={strictBaseSignChecks:0,strictWholeTableChecks:0,normalizedMarginChecks:0,parityChecks:0,prefixChecks:0},maxBits=0;
 for(let i of [0,1,2,Math.floor(d/2),d-1,d]){
  let W=1n<<B(i),V=1n<<B(d-i),P=M**B(i),factor=32768n*K*K*P*P;
  for(let rep=0;rep<6;rep++){
   let u=rnd64(d)/W*W,w=rnd64(d)/V*V,U=w+V,root=isqrt((256n*K)**2n*(K-U)),T=encode(u,M)*M+P*root;
   let p={i,u,w,W,V,U,T,factor,Qnum:P*P,Qden:256n*K*K};
   maxBits=Math.max(maxBits,T.toString(2).length,p.Qnum.toString(2).length);
   let ss=[u,u+W-1n,rnd64(d)];if(u>0n)ss.push(u-1n);if(u+W<N)ss.push(u+W);
   let ts=[w,U-1n,rnd64(d)];if(w>0n)ts.push(w-1n);if(U<N)ts.push(U);
   for(let s of ss)for(let t of ts)verifyPoint(p,s,t,encode(s,M),N,K,M,local);
  }
 }
 out.highDepthChecks+=local.strictWholeTableChecks;
 out.highDepthBanks.push({depth:d,tests:local.strictWholeTableChecks,largestNumeratorBits:maxBits,parityRestrictedTests:local.parityChecks});
}

out.pathBanks=[];out.pathPartitionChecks=0;out.pathLabelChecks=0;
function key(i,a,b){return i+","+a+","+b}
for(let d=1;d<=7;d++){
 const N=1<<d,eligible=[],keys=new Map;
 for(let i=0;i<=d;i++)for(let a=0;a<(1<<(d-i));a+=2)for(let b=0;b<(1<<i);b+=2){keys.set(key(i,a,b),eligible.length);eligible.push({i,a,b})}
 A(eligible.length===(d+3)*N/4,"exact eligible parity stock size");
 let choices=d<=3?(1<<eligible.length):200,localPaths=0,localLabels=0;
 for(let z=0;z<choices;z++){
  let sel=new Set;
  for(let j=0;j<eligible.length;j++)if(d<=3?(z>>j&1):(rnd64(8)<B(2+z%252)))sel.add(j);
  const selected=(i,a,b)=>sel.has(keys.get(key(i,a,b)));
  let active=new Map;
  for(let g=0;g<N/2;g++){let a=2*g+(selected(0,2*g,0)?1:0);active.set(a+",0",{s:a,t:0})}
  for(let i=0;i<d;i++){
   let next=new Map,vert=1<<i,cols=1<<(d-i-1);
   function route(a,b,e){
    let path=active.get((2*a)+","+b)??active.get((2*a+1)+","+b);
    A(path!==undefined,"one active path per old horizontal pair");
    A(!next.has(a+","+(2*b+e)),"distinct next nodes");
    next.set(a+","+(2*b+e),{s:path.s,t:2*path.t+e});
   }
   for(let b=0;b<vert;b++)if(i===d-1){route(0,b,selected(d,0,2*b)?1:0)}
   else for(let g=0;g<cols/2;g++){
    let a=2*g,e=selected(i+1,a,2*b)?1:0;
    route(a,b,e);route(a+1,b,1-e);
   }
   A(next.size===N/2,"path number invariant");active=next;
   if(i<d-1){for(let a=0;a<cols;a+=2)for(let b=0;b<2*vert;b++)A(Number(active.has(a+","+b))+Number(active.has((a+1)+","+b))===1,"one path per new horizontal pair")}
  }
  let coverage=new Uint8Array(eligible.length);
  for(let {s,t}of active.values()){
   for(let i=0;i<=d;i++){let a=s>>i,b=t>>(d-i),j=keys.get(key(i,a,b));if(j!==undefined){A(!sel.has(j),"every actual final grid query avoids selected labels");coverage[j]++}}
   localPaths++;
  }
  for(let j=0;j<eligible.length;j++){A(coverage[j]===(sel.has(j)?0:1),"actual final queries partition all unselected eligible labels");localLabels++}
 }
 out.pathPartitionChecks+=localPaths;out.pathLabelChecks+=localLabels;
 out.pathBanks.push({depth:d,eligibleLabels:eligible.length,selectedSubsets:choices,gridPaths:localPaths,partitionLabelChecks:localLabels,exhaustive:d<=3});
}
console.log(JSON.stringify(out,null,2))