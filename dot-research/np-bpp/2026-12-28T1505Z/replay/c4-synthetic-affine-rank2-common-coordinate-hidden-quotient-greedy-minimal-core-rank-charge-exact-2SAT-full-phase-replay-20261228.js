
// Pure rank2 coordinate-compatible quotient tests, no physical input.
function run(){
 const dot=(a,b)=>{let x=a&b,t=0;while(x){x&=x-1;t^=1}return t}
 const span=xs=>{let S=new Set([0]);for(const x of xs)for(const y of [...S])S.add(x^y);return [...S].sort((a,b)=>a-b)}
 const Basis=xs=>{let b=[],S=[0];for(const x of xs)if(!S.includes(x)){b.push(x);S=span(b)}return b}
 const rank=xs=>Basis(xs).length,all=n=>Array.from({length:1<<n},(_,i)=>i),sub=(A,B)=>A.every(x=>B.includes(x))
 function repr(B,v){for(let x of all(B.length)){let y=0;for(let j=0;j<B.length;j++)if(x>>j&1)y^=B[j];if(y===v)return x}throw Error("bad repr")}
 const inter=(H,K)=>rank(H)+rank(K)-rank([...H,...K]);
 function event(B,vals){let P=span(B);if(B.length!==rank(B)||B.length>2)throw Error("bad event basis");return {B,P,vals}}
 const good=(a,Es)=>Es.every(E=>!E.B.every((v,i)=>dot(a,v)===E.vals[i]))
 function project(T,Es,H){
   const hb=Basis(H),B=Basis([...hb,...T]),zb=B.slice(hb.length),q=v=>repr(B,v)>>hb.length;
   const seen=new Map();for(const E of Es){let P=span(E.B.map(q));if(P.length>1&&!seen.has(P.join(",")))seen.set(P.join(","),{P,E})}
   return {hb,zb,items:[...seen.values()]}
 }
 function recognize(items){
   const P=items.map(i=>i.P),lines=new Map(),L=new Set();
   for(let A of P){if(A.length===2)L.add(A[1]);else for(let a of A.filter(a=>a))lines.set(a,(lines.get(a)||0)+1)}
   for(let [a,k] of lines)if(k>=2)L.add(a);
   const S=new Set(L);
   for(let A of P.filter(x=>x.length===4)){
     let Fc=A.filter(a=>L.has(a));if(Fc.length>2)return {ok:false};
     let choose=[...Fc];for(let a of A.filter(a=>a&&!choose.includes(a)))if(choose.length<2)choose.push(a);
     choose.forEach(a=>S.add(a));
   }
   return {ok:rank([...S])===S.size,basis:[...S]}
 }
 function minimal(items){let R=[...items];for(let j=0;j<R.length;){let X=R.filter((_,i)=>i!==j);if(!recognize(X).ok)R=X;else j++}if(recognize(R).ok)throw Error("not incompatible");if(R.some((_,i)=>!recognize(R.filter((_,j)=>i!==j)).ok))throw Error("not minimal");return R}
 // Exact SCC feasibility and model by repeated prefix pins, independent from brute comparison.
 function sat(n,C){
   const A=Array.from({length:2*n},()=>[]),B=Array.from({length:2*n},()=>[]);function add(a,b){A[a].push(b);B[b].push(a)}
   for(let x of C){if(!x.length)return false;let a=2*x[0][0]+x[0][1];if(x.length===1)add(a,a^1);else{let b=2*x[1][0]+x[1][1];add(a,b^1);add(b,a^1)}}
   let seen=new Set(),ord=[];function f(i){if(seen.has(i))return;seen.add(i);for(let j of A[i])f(j);ord.push(i)}
   for(let i=0;i<2*n;i++)f(i);let c=Array(2*n).fill(-1),k=0;function g(i){if(c[i]>=0)return;c[i]=k;for(let j of B[i])g(j)}
   for(let i of ord.reverse())if(c[i]<0){g(i);k++}
   for(let i=0;i<n;i++)if(c[2*i]===c[2*i+1])return false;return true
 }
 function model(n,C){if(!sat(n,C))return null;let x=0,R=[...C];for(let i=0;i<n;i++){let a=[[i,1]];if(sat(n,[...R,a]))R.push(a);else{R.push([[i,0]]);x|=1<<i}}return x}
 let controls=0,starts=0,incompatible=0,reductions=0,cores=0,maxRatio=0,termProfiles=0,solved=0,no=0,coreMax=0,rankChecks=0;
 function solve(n,Es,Hstar,H0){
   const T=[...new Set(Es.flatMap(E=>E.P.filter(a=>a)))],V=span(T);if(!recognize(project(T,Es,span(Hstar.filter(v=>V.includes(v)))).items).ok)throw Error("hidden not coordinate");
   // Hstar may not lie entirely in active V; use exact intersection.
   let K0=V.filter(v=>Hstar.includes(v)),H=H0,old=rank(H),k=rank(K0),i0=inter(H,K0),tsum=0,rsum=0;
   starts++;if(!sub(H,K0))incompatible++;
   while(true){
     const Q=project(T,Es,H),R=recognize(Q.items);
     // Check arbitrary further quotient common-axis theorem literally at H+H*.
     if(!recognize(project(T,Es,span([...H,...K0])).items).ok)throw Error("quotient closure");
     if(R.ok){
       const axes=R.basis.map(a=>Q.zb.reduce((s,v,i)=>s^((a>>i&1)?v:0),0)),B=[...Q.hb,...axes];
       if(rank(B)!==rank(V)||B.length!==rank(V))throw Error("terminal basis");
       const k0=Q.hb.length,m=axes.length,fac=Es.map(E=>({mat:E.B.map(v=>repr(B,v)),vals:E.vals}));
       let found=null;
       for(let h of all(k0)){
         let C=[];for(const E of fac){
           let support=[];for(let row of E.mat)for(let i=0;i<m;i++)if(row>>(k0+i)&1&&!support.includes(i))support.push(i);
           if(support.length>2)throw Error("not rank2 clause");
           let c=0;
           for(let z of all(support.length)){
             let v=h;for(let j=0;j<support.length;j++)if(z>>j&1)v|=1<<(k0+support[j]);
             if(E.mat.every((r,j)=>dot(r,v)===E.vals[j])){C.push(support.map((i,j)=>[i,z>>j&1]));c++}
           }
           if(c>1)throw Error("not single affine bad profile");
         }
         const x=model(m,C);termProfiles++;
         if(x!==null){
           let phase=h+(x<<k0);let a=all(n).find(a=>B.every((v,i)=>dot(a,v)===(phase>>i&1)));if(a===undefined||!good(a,Es))throw Error("wrong actual backfill");
           found=a;break
         }
       }
       if((found!==null)!==all(n).some(a=>good(a,Es)))throw Error("wrong exact decision");
       if(found!==null)solved++;else no++;
       if(rank(H)>old+32*(k-i0)**2||tsum>k-i0||rank(H)-old!==rsum)throw Error("global amortized bound");rankChecks++;
       return
     }
     const M=minimal(Q.items),U=span(M.flatMap(i=>i.P)),h1=span([...H,...M.flatMap(i=>i.E.B)]),t=inter(h1,K0)-inter(H,K0),r=rank(U);
     if(!t||rank(h1)-rank(H)!==r||r>32*t*t)throw Error("core rank/intersection bound");
     maxRatio=Math.max(maxRatio,r/(t*t));coreMax=Math.max(coreMax,r);cores++;reductions++;tsum+=t;rsum+=r;H=h1;
   }
 }
 let seed=731939,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 for(let k=1;k<=3;k++)for(let d=3;d<=5;d++)for(let j=0;j<40;j++){
   let n=d+k,Hstar=span(Array.from({length:k},(_,i)=>1<<(d+i))),Es=[],truth=rand()%(1<<n),pl=6+(rand()%10);
   for(let p=0;p<pl;p++){
     let i=rand()%d,l=(i+1+rand()%(d-1))%d;
     let a=(1<<i)|((rand()%(1<<k))<<d),b=(1<<l)|((rand()%(1<<k))<<d);
     let B=[a,b];
     if(p%7===0){if(k>0&&rand()%2){let z=(1+(rand()%((1<<k)-1)))<<d;B=[a,z]}else B=[a]}
     let vals=B.map(x=>rand()%2);if(j%2===0){vals=B.map(x=>dot(truth,x));vals[0]^=1}
     Es.push(event(B,vals))
   }
   const T=[...new Set(Es.flatMap(E=>E.P.filter(x=>x)))],V=span(T),K=V.filter(x=>Hstar.includes(x));solve(n,Es,K,[0]);if(j%7===0)solve(n,Es,K,span([T[rand()%T.length]]));controls++;
 }
 return {controls,starts,incompatible,reductions,cores,maxRatio,coreMax,termProfiles,solved,no,rankChecks}
}

console.log(JSON.stringify(run()));
