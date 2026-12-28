'use strict';
// Pure compressed DNF proper-prime-implicate pair oracle and renamable Horn solve.
const lit=(i,b)=>2*i+b;
function termsFrom(p,n){const A=[];for(let k=0;k<3**n;k++){let z=k,R=[];for(let i=0;i<n;i++){const b=z%3-1;z=Math.floor(z/3);if(b>=0)R.push(lit(i,b))}A.push(R)}
 return Array.from({length:1+p%4},(_,i)=>A[(p*17+i*31+(p>>i)*11)%A.length])}
const sat=(T,x)=>T.some(t=>t.every(l=>(x>>(l>>1)&1)===(l&1)));
function primeOracle(T,J,n){
 if(new Set(J.map(l=>l>>1)).size!==J.length)return false;
 const choices=J.map(l=>T.map((t,i)=>t.includes(l)&&J.every(k=>k===l||!t.includes(k))?i:-1).filter(i=>i>=0));
 const covers=Array.from({length:2*n},(_,l)=>T.reduce((s,t,i)=>t.includes(l)?s|1<<i:s,0)),full=(1<<T.length)-1;
 function test(W){const bad=new Set(W.flatMap(i=>T[i])),used=new Set(J.map(l=>l>>1));let R=new Set([J.reduce((s,l)=>s|covers[l],0)]);
  for(let i=0;i<n;i++){if(used.has(i))continue;const S=new Set(R);for(const a of R)for(const l of [lit(i,0),lit(i,1)])if(!bad.has(l))S.add(a|covers[l]);R=S}
  return R.has(full)
 }
 function rec(i,W){if(i===J.length)return test(W);return choices[i].some(j=>rec(i+1,[...W,j]))}
 return rec(0,[])
}
function brutePrime(T,n){const R=[];for(let k=1;k<3**n;k++){let z=k,C=[];for(let i=0;i<n;i++){const b=z%3-1;z=Math.floor(z/3);if(b>=0)C.push(lit(i,b))}
 const hit=t=>C.some(l=>t.includes(l));if(!T.every(hit))continue;if(C.some(l=>T.every(t=>C.some(q=>q!==l&&t.includes(q)))))continue;R.push(C)}
 return R
}
function pairBank(T,n){const Q=[],P=brutePrime(T,n);let checks=0;for(let a=0;a<2*n;a++)for(let b=a+1;b<2*n;b++)if((a>>1)!==(b>>1)){const y=primeOracle(T,[a,b],n),z=P.some(C=>C.includes(a)&&C.includes(b));if(y!==z)throw Error('prime pair oracle');if(y)Q.push([a,b]);checks++}return{Q,checks}}
function hornAt(T,n,g){const R=Array.from({length:1<<n},(_,x)=>x).filter(x=>sat(T,x^g)),S=new Set(R);return R.every(a=>R.every(b=>S.has(a&b)))}
function gaugeOK(Q,g){return Q.every(([a,b])=>!(((a&1)^(g>>(a>>1)&1))&&((b&1)^(g>>(b>>1)&1))))}
function solve(T,g,n){const L=T.map(R=>R.map(t=>t.map(l=>l^(g>>(l>>1)&1))));let s=0;
 for(let iter=0;iter<=n;iter++){let z=s;for(const R of L){const M=[];for(const t of R){let ok=true,a=s;for(const l of t){const i=l>>1,b=l&1;if(!b&&(s>>i&1))ok=false;if(b)a|=1<<i}if(ok)M.push(a)}
   if(!M.length)return null;z|=M.reduce((a,b)=>a&b)}
  if(z===s){const x=s^g;if(!T.every(R=>sat(R,x)))throw Error('fixed point');return x}s=z
 }throw Error('nontermination')
}
function run(){let pairChecks=0,gaugeChecks=0,networks=0,gauges=0,solves=0;
 const n=4;for(let p=0;p<120;p++){const A=termsFrom(p,n),B=termsFrom(p+73,n),a=pairBank(A,n),b=pairBank(B,n);pairChecks+=a.checks+b.checks;
  for(let g=0;g<1<<n;g++){if(gaugeOK(a.Q,g)!==hornAt(A,n,g)||gaugeOK(b.Q,g)!==hornAt(B,n,g))throw Error('Horn gauge equivalence');gaugeChecks+=2}
  const Q=[...a.Q,...b.Q],g=Array.from({length:1<<n},(_,i)=>i).find(v=>gaugeOK(Q,v));networks++;if(g!==undefined){gauges++;const x=solve([A,B],g,n),truth=Array.from({length:1<<n},(_,i)=>i).some(v=>sat(A,v)&&sat(B,v));if((x!==null)!==truth)throw Error('Horn propagation');if(x!==null)solves++}
 }return{networks,pairChecks,gaugeChecks,gauges,solves}
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
