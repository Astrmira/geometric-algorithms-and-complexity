'use strict';
// Pure unions of Boolean subcubes: exact majority closure and 2CNF recognition.
function satTerm(t,x){for(let i=0;i<t.length;i++)if(t[i]!==-1&&t[i]!== (x>>i&1))return false;return true}
function contained(C,T){
 let R=new Set([0]),m=T.length;
 for(let i=0;i<C.length;i++){const S=new Set;for(const q of R)for(const x of C[i]===-1?[0,1]:[C[i]]){let w=q;for(let j=0;j<m;j++)if(T[j][i]!==-1&&T[j][i]!==x)w|=1<<j;S.add(w)}R=S}
 return !R.has((1<<m)-1);
}
function majCube(a,b,c){return a.map((v,i)=>{const L=[v,b[i],c[i]];return L.filter(x=>x===0).length>=2?0:L.filter(x=>x===1).length>=2?1:-1})}
function recognize(T,n){if(!T.length)return true;for(const a of T)for(const b of T)for(const c of T)if(!contained(majCube(a,b,c),T))return false;return true}
function brute(T,n){const R=Array.from({length:1<<n},(_,x)=>x).filter(x=>T.some(t=>satTerm(t,x)));const S=new Set(R);for(const a of R)for(const b of R)for(const c of R)if(!S.has(a&b|a&c|b&c))return false;return true}
function test(T,n){const yes=recognize(T,n);if(yes!==brute(T,n))throw Error('majority closure');let checks=0;
 for(let x=0;x<1<<n;x++){let ok=true;for(let i=0;i<n;i++){const C=Array(n).fill(-1);C[i]=x>>i&1;if(!T.some(t=>t[i]===-1||t[i]===C[i]))ok=false;
  for(let j=i+1;j<n;j++){if(!T.some(t=>(t[i]===-1||t[i]===(x>>i&1))&&(t[j]===-1||t[j]===(x>>j&1))))ok=false}}
 if(yes&&ok!==T.some(t=>satTerm(t,x)))throw Error('2CNF truth');checks++}
 if(T.length){for(let i=0;i<n;i++)for(let v=0;v<2;v++){const force=T.every(t=>t[i]===v),actual=Array.from({length:1<<n},(_,x)=>x).filter(x=>T.some(t=>satTerm(t,x))).every(x=>(x>>i&1)===v);if(force!==actual)throw Error('forced bit')}}
 return{yes,checks}
}
function run(){const n=4,A=[];for(let k=0;k<3**n;k++){let z=k,t=[];for(let i=0;i<n;i++){t.push(z%3-1);z=Math.floor(z/3)}A.push(t)}
 let cases=0,yes=0,checks=0;for(let p=0;p<200;p++){const T=Array.from({length:1+p%4},(_,i)=>A[(p*13+i*31+(p>>i)*5)%A.length]),r=test(T,n);cases++;if(r.yes)yes++;checks+=r.checks}
 return{cases,yes,checks}
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
