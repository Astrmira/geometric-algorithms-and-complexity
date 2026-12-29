"use strict";
let rootMaxResidual=0; const T=8,pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function graphFamilies(k){
 let out=[],P=[],C=[];function cycles(rem,min){if(!rem){let E=[],v=0;for(let n of P){for(let j=0;j<n-1;j++)E.push([v+j,v+j+1]);v+=n;}for(let n of C){for(let j=0;j<n;j++)E.push([v+j,v+(j+1)%n]);v+=n;}out.push({P:P.slice(),C:C.slice(),E});return;}for(let i=min;i<=rem;i++){C.push(i);cycles(rem-i,i);C.pop();}}
 function paths(rem,min){if(P.length===k){cycles(rem,2);return;}for(let i=min;i<=rem-(k-P.length-1);i++){P.push(i);paths(rem-i,i);P.pop();}}paths(8,1);return out;
}
let HP=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)HP.push([a,b]);
function supportOK(E,U,V){let S=E.map(([a,b])=>[2*a+1,2*b]).concat([[2*U[0],2*U[1]],[2*V[0]+1,2*V[1]+1]]),A=Array.from({length:16},()=>[]);for(let[a,b]of S){A[a].push(b);A[b].push(a);}
 for(let a=0;a<16;a++){let d=Array(16).fill(99),Q=[a];d[a]=0;for(let i=0;i<Q.length;i++)for(let b of A[Q[i]])if(d[b]===99){d[b]=d[Q[i]]+1;Q.push(b);}if(d[a^1]<=3)return false;}
 let seen=new Set(),mu=0;for(let a=0;a<16;a++)if(A[a].length&&!seen.has(a)){let Q=[a],d=0;seen.add(a);for(let i=0;i<Q.length;i++){d+=A[Q[i]].length;for(let b of A[Q[i]])if(!seen.has(b)){seen.add(b);Q.push(b);}}let n=Q.length;if(d===2*n&&(n===3||n===5))return false;mu+=Math.floor(n/2);}
 return mu<=6;
}
function words(E,U,V){return E.map(([a,b])=>({one:1<<a,zero:1<<b})).concat([{one:0,zero:(1<<U[0])|(1<<U[1])},{one:(1<<V[0])|(1<<V[1]),zero:0}]);}
function solve(E,U,VV,mode){
 let V=VV,abstractWitness=null;
 let W=words(E,U,V),M=W.length,r=17-M,forb=E.concat([[U[0],U[1]],[U[1],U[0]],[V[0],V[1]],[V[1],V[0]]]),clauses=[];
 const code=(a,b)=>a*8+b;
 for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){
  let A=W[i],B=W[j],L=[];for(let a=0;a<8;a++)for(let b=0;b<8;b++)if((A.one>>a&1)&&(B.zero>>b&1)||(B.one>>a&1)&&(A.zero>>b&1))L.push(code(a,b));
  if(L.some(k=>Math.floor(k/8)===k%8))continue;clauses.push([...new Set(L)]);
 }
 let all=Array.from({length:256},(_,i)=>i),res=all.filter(x=>W.every(q=>!((x&q.one)===q.one&&!(x&q.zero)))),trace=W.map(q=>all.filter(x=>(x&q.one)===q.one&&!(x&q.zero)));
 let N=0,leaf=0,seen=new Set(),limits=false,maxR=0,first=null;
 function add(R,k){let[a,b]=[k>>3,k&7];if(R[a]>>b&1)return R;let A=R.slice(),q=R[b];for(let i=0;i<8;i++)if(R[i]>>a&1)A[i]|=q;if(forb.some(([u,v])=>A[u]>>v&1))return null;return A;}
 
 function privateCapacity(R,Z){
   let n=Z.length; rootMaxResidual=Math.max(rootMaxResidual,n);if(n>32)throw Error("Residual bitmask overflow: "+n);if(n<r)return false;
   let masks=[[],[]],terms=[],size=(1<<8)-1;
   function subsets(d,cb){function f(a,left,M){if(!left){cb(M);return;}for(let i=a;i<=8-left;i++)f(i+1,left-1,M|1<<i);}f(0,d,0);}
   for(let d of M===8?[3,4]:[3]){
    let C=new Set();
    subsets(d,U=>{for(let P=U;P;P=(P-1)&U){let Q=U^P;if(!Q)continue;
      if(d===3){let bad=false;for(let a=0;a<8;a++)if(P>>a&1)for(let b=0;b<8;b++)if(a!==b&&(P>>b&1)&&R[a]>>b&1)bad=true;for(let a=0;a<8;a++)if(Q>>a&1)for(let b=0;b<8;b++)if(a!==b&&(Q>>b&1)&&R[a]>>b&1)bad=true;if(bad)continue;}
      let mask=0;for(let i=0;i<n;i++)if((Z[i]&P)===P&&!(Z[i]&Q))mask|=1<<i;if(mask){C.add(mask);terms.push({P,Q,d,mask});}
    }});
    masks[d-3]=[...C];
   }
   let by=Array.from({length:n},(_,i)=>masks.map(L=>L.filter(z=>z>>i&1)));
   function good(V){let four=0;for(let i=0;i<n;i++)if(V>>i&1){if(by[i][0].some(z=>(V&z)===(1<<i)))continue;if(M===8&&four===0&&by[i][1].some(z=>(V&z)===(1<<i))){four++;continue;}return false;}return true;}
   // Existence of r distinct private witnesses for degree-three words,
   // optionally one degree-four word in the m=8 profile.
   

   function maximalBank(V){
     let sel=Z.filter((_,i)=>V>>i&1),A=Array(8).fill(255),seenA=new Set();
     function weak(A,x){return A.map((q,i)=>x>>i&1?q&x:q);}
     for(let x of sel)A=weak(A,x);
     let allowed=all.filter(x=>R.every((q,i)=>!(x>>i&1)||(x&q)===q));
     let patterns=W.map(q=>allowed.filter(x=>(x&q.one)===q.one&&!(x&q.zero)));
     // Both homogeneous words must have incomparable distinct variables
     // in the genuine normalized bank, hence each orientation has a witness.
     for(let [a,b] of [U,VV])for(let [u,v]of [[a,b],[b,a]])patterns.push(allowed.filter(x=>(x>>u&1)&&!(x>>v&1)));
     let candidates=patterns.map(P=>new Set(P));
     function bank(A){
      let B=allowed.filter(x=>A.every((q,i)=>!(x>>i&1)||(x&q)===q)),stateMask=[];
      for(let i=0;i<8;i++){let Q=0n;for(let j=0;j<B.length;j++)if(B[j]>>i&1)Q|=1n<<BigInt(j);stateMask.push(Q);}
      let ALL=(1n<<BigInt(B.length))-1n,forbid=0n;
      for(let q of W){let L=ALL;for(let i=0;i<8;i++){if(q.one>>i&1)L&=stateMask[i];if(q.zero>>i&1)L&=ALL^stateMask[i];}forbid|=L;}
      let by=Array(n).fill(null).map(()=>[]);
      for(let term of terms){let x=term.mask&V;if(pop(x)!==1)continue;let L=ALL;for(let i=0;i<8;i++){if(term.P>>i&1)L&=stateMask[i];if(term.Q>>i&1)L&=ALL^stateMask[i];}if(!L||L&forbid)continue;let p=31-Math.clz32(x);
        if(!by[p].some(a=>a.L===L&&a.d<=term.d))by[p].push({L,d:term.d,term});
      }
      let answer=null;
      function rec(rem,used,four,L){if(!rem){answer=L.slice();return true;}let best=null,p=-1;for(let i=0;i<n;i++)if(rem>>i&1){let A=by[i].filter(q=>!(q.L&used)&&(!four||q.d===3));if(!A.length)return false;if(!best||A.length<best.length){best=A;p=i;}}
        for(let a of best){L.push(a.term);if(rec(rem^(1<<p),used|a.L,four||a.d===4,L))return true;L.pop();}return false;}
      if(!rec(V,0n,false,[]))return null;
      return {B,answer};
     }
     if(mode===2)return !!bank(A);
     let nodes=0;
     function rec(A){
      if(++nodes>100000){limits=true;return false;}
      let key=A.join(",");if(seenA.has(key))return false;seenA.add(key);
      let q=bank(A);if(!q)return false;
      let best=null;
      for(let i=0;i<patterns.length;i++)if(!q.B.some(x=>candidates[i].has(x))){
       let P=[];for(let x of patterns[i]){let B=weak(A,x);if(!P.some(C=>C.join(",")===B.join(",")))P.push(B);}
       P=P.filter((Q,j)=>!P.some((B,k)=>j!==k&&Q.every((x,l)=>(x&B[l])===x)));
       if(!P.length)return false;if(!best||P.length<best.length){best=P;if(P.length===1)break;}
      }
      if(!best){abstractWitness={A,B:q.B,high:q.answer};return true;}
      for(let B of best){if(rec(B))return true;if(limits)return false;}return false;
     }
     return rec(A);
   }
   let ok=false;
   function gen(a,q,V){if(ok)return;if(!q){if(good(V)&&maximalBank(V))ok=true;return;}for(let j=a;j<=n-q;j++)gen(j+1,q-1,V|1<<j);}
   gen(0,r,0);return ok;
 }

 function rec(R,Z,T){
  if(++N>200000){limits=true;return null;}
  if(Z.length<r)return null;if(T.some(a=>!a.length))return null;
  // every sign forced by at least three actual old traces
  for(let i=0;i<8;i++)for(let b of [0,1])if(T.filter(a=>a.some(x=>(x>>i&1)===b)).length+Z.filter(x=>(x>>i&1)===b).length<3)return null;
  let key=R.join(",");if(seen.has(key))return null;seen.add(key);let best=null;
  for(let L of clauses){if(L.some(k=>R[k>>3]>>(k&7)&1))continue;let A=[];for(let k of L){let Q=add(R,k);if(Q&&!A.some(x=>x.join(",")===Q.join(",")))A.push(Q);}
   if(!A.length)return null;
   A=A.filter((Q,i)=>!A.some((P,j)=>i!==j&&Q.every((x,k)=>(x&P[k])===P[k])));
   if(!best||A.length<best.length){best=A;if(A.length===1)break;}
  }
  if(!best){leaf++;maxR=Math.max(maxR,Z.length);return privateCapacity(R,Z)?{R,Z,T,abstractWitness}:null;}
  for(let Q of best){let ok=x=>Q.every((q,i)=>!(x>>i&1)||(x&q)===q);let z=rec(Q,Z.filter(ok),T.map(L=>L.filter(ok)));if(z)return z;if(limits)return null;}return null;
 }
 let q=rec([...Array(8).keys()].map(i=>1<<i),res,trace);
 return {kind:q?"surv":limits?"inconclusive":"excluded",N,leaf,witness:q?{R:q.R,Z:q.Z,abstract:q.abstractWitness}:null};
}

let stage1={},surv=[];
for(let k of [2,3]){
 let F=graphFamilies(k),C={fam:F.length,raw:0,invalid:0,excluded:0,surv:0,inconclusive:0,nodes:0,leaves:0};
 for(let G of F)for(let U of HP)for(let V of HP){C.raw++;if(!supportOK(G.E,U,V)){C.invalid++;continue;}let z=solve(G.E,U,V,2);C[z.kind]++;C.nodes+=z.N;C.leaves+=z.leaf;if(z.kind==="surv")surv.push({G,U,V});}
 stage1[k]=C;
}
const ck=(x,msg)=>{if(!x)throw Error(msg)};
ck(Object.values(stage1).every(a=>!a.inconclusive),"stage1 incomplete");
let perms=[];function gen(L,A){if(!A.length){perms.push(L);return;}for(let i=0;i<A.length;i++)gen(L.concat(A[i]),A.slice(0,i).concat(A.slice(i+1)));}gen([],Array.from({length:8},(_,i)=>i));
let cache=new Map();
function canon(a){
 let E=a.G.E,base=E.map(([u,v])=>u*8+v).sort((a,b)=>a-b).join(","),P=cache.get(base);
 if(!P){P=[];for(let k=0;k<2;k++)for(let p of perms){let f=E.map(([u,v])=>(k?p[v]*8+p[u]:p[u]*8+p[v])).sort((a,b)=>a-b).join(",");if(f===base)P.push([k,p]);}cache.set(base,P);}
 let best=null;for(let[k,p]of P){let U=(k?a.V:a.U).map(x=>p[x]).sort((a,b)=>a-b),V=(k?a.U:a.V).map(x=>p[x]).sort((a,b)=>a-b);let s=base+"|"+U.join(",")+"|"+V.join(",");if(best===null||s<best)best=s;}return best;
}
let reps=new Map();for(let a of surv){let k=canon(a);if(!reps.has(k))reps.set(k,a);}
let final={},bad=[];
for(let a of reps.values()){
 let m=a.G.E.length+2,C=final[m]??{families:0,excluded:0,surv:0,inconclusive:0,nodes:0,leaves:0};C.families++;
 let z=solve(a.G.E,a.U,a.V,3);C[z.kind]++;C.nodes+=z.N;C.leaves+=z.leaf;
 if(z.kind!=="excluded")bad.push({a,z});final[m]=C;
}
ck(!bad.length,"full pure K17 relaxation survived or incomplete");
console.log(JSON.stringify({stage1,canonicalFamilies:reps.size,final,bad,rootMaxResidual},null,2));
