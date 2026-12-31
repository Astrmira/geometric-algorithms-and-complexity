"use strict";
let out={checks:0,finiteDepths:0,finiteRows:0,pathCells:0,abstractAvoidanceTests:0,unionMassChecks:0,rowOverlapChecks:0,digitalNetRowChecks:0,crossDepthM:0,crossDepthSubsets:0,crossDepthLabelSigns:0,paddedHeavyQueries:0,paddedLabelSigns:0};
const assert=(v,m)=>{out.checks++;if(!v)throw Error(m)};
let seed=9021;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
for(let d=1;d<=5;d++){
 let n=1<<d,N=n*n,rowMap=new Map(),rows=[],H=[],cells=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++){
   let v=0n,L=[];for(let i=0;i<=d;i++){let p=s>>i,q=t>>(d-i);if((p&1)||(q&1))continue;let k=i+":"+p+":"+q,j=rowMap.get(k);if(j===undefined){j=rows.length;rowMap.set(k,j);rows.push({i,p,q,ct:[]})}v|=1n<<BigInt(j);L.push(j);rows[j].ct.push(s*n+t)}
   H.push(v);cells.push(L)
 }
 out.finiteDepths++;out.finiteRows+=rows.length;out.pathCells+=N;assert(rows.length===(d+3)*n/4,"main parity row count");
 for(let z=0;z<N;z++){
   let L=cells[z],mask=H[z],nn=0;
   for(let w=0;w<N;w++)if(mask&H[w])nn++;
   assert(3*nn>=L.length*n,"actual union mass Cauchy bound");out.unionMassChecks++;
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let a=rows[L[i]],b=rows[L[j]],u=new Set(a.ct),ov=b.ct.reduce((s,w)=>s+u.has(w),0);assert(ov===n/(1<<Math.abs(a.i-b.i)),"actual row intersection");out.rowOverlapChecks++}
 }
 for(let k=0;k<30;k++){let cnt=Math.max(0,Math.floor(n/16)-1),S=0n,sel=[];
   for(let i=0;i<cnt;i++){let x=rand(N);sel.push(x);S|=H[x]}
   let best=-1;for(let z=0;z<N;z++)if(!(S&H[z])&&(best<0||cells[z].length>cells[best].length))best=z;
   assert(best>=0&&8*cells[best].length>=3*d,"true PT avoiding query size");
   assert(sel.every(w=>!(H[best]&H[w])),"selected whole paths avoided");out.abstractAvoidanceTests++
 }
}
function rev(x,D){let y=0;for(let i=0;i<D;i++)y=(y<<1)|((x>>i)&1);return y}
for(let D=1;D<=6;D++)for(let d=1;d<=D;d++){let n=1<<d,seen=new Set;
 for(let x=0;x<(1<<D);x++){let s=x>>(D-d),t=rev(x,D)>>(D-d);for(let i=0;i<=d;i++){let p=s>>i,q=t>>(d-i);if(!(p&1)&&!(q&1))seen.add(i+":"+p+":"+q)}}assert(seen.size===(d+3)*n/4,"one digital net hits all rows of each smaller depth");out.digitalNetRowChecks+=seen.size}
for(let m=1;m<=8;m++){
 let Q=1<<m,M=4*Q,L=16*M*Q,J=[],T=new Set;
 for(let q=1;q<=Q;q++){let S=q-1,a=L/2+M*q,b=L+q-a;assert(a>=L/4&&a<=3*L/4&&b>=L/4&&b<=3*L/4,"exclusive intervals");
  for(let i=1;i<=m;i++)if((S>>(i-1))&1){J.push((i-1)*L+a);T.add((m-i)*L+b)}
 }
 let K=3*(m*L+Q),JJ=J.map(j=>K+j);
 for(let q=1;q<=Q;q++){let S=q-1,d=m*L+q,found=0,dp=K+d;assert(4*(K+1)>=3*dp,"padded genuinely long query rows");out.paddedHeavyQueries++;
  for(let i=1;i<=m;i++){let lx=i*L,ly=(m+1-i)*L;assert(lx<d&&ly<d,"empty prefix cannot match");let hit=false;
   for(let j of J){let t=d-j;if(j<=lx&&t>0&&t<=ly&&T.has(t)){hit=true;break}}
   assert(hit===Boolean((S>>(i-1))&1),"exact cross-depth row trace shatters");out.crossDepthLabelSigns++;
   assert(dp-K>ly,"all horizontal padding rows miss every sample cutoff");let padHit=false;for(let j of JJ){let t=dp-j;if(j<=K+lx&&t>0&&t<=ly&&T.has(t)){padHit=true;break}}
   assert(padHit===hit,"padded heavy query retains exact trace");out.paddedLabelSigns++;if(hit)found|=1<<(i-1)
  }assert(found===S,"entire arbitrary subset recovered");out.crossDepthSubsets++
 }out.crossDepthM++
}
console.log(JSON.stringify(out));
