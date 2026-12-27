'use strict';
// Synthetic GF4 central modular flag with nonflat multiplier transport, one/two blocks.
const add=(a,b)=>a^b,mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c},inv=a=>[1,2,3].find(b=>mul(a,b)===1),sum=(a,b)=>a.map((x,i)=>x^b[i]),scale=(a,s)=>a.map(x=>mul(x,s)),key=a=>a.join(","),norm=a=>scale(a,inv(a.find(x=>x!==0)));
function test(B){const n=3*B,e=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),L=[];for(let b=0;b<B;b++){const i=3*b,fs=[e[i]];if(b)fs.push(sum(e[i],e[i-1]));L.push(fs);L.push([e[i+1],sum(e[i+1],e[i]),sum(e[i+1],scale(e[i],2))]);const a=sum(e[i+1],e[i]);L.push([e[i+2],sum(e[i+2],a),sum(e[i+2],scale(a,2))])}
 const earlier=new Set();let pairs=0;for(const l of L){for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const z=norm(sum(l[i],l[j]));if(!earlier.has(key(z)))throw Error("flag pair property");pairs++}for(const a of l)earlier.add(key(norm(a)))}
 const evalf=(x,a)=>a.reduce((s,v,i)=>s^mul(v,x[i]),0);let count=0;for(let k=0;k<4**n;k++){let w=k,x=Array.from({length:n},()=>{const a=w%4;w=Math.floor(w/4);return a});if(L.flat().every(a=>evalf(x,a)!==0))count++}
 const expected=L.reduce((p,l)=>p*(4-l.length),1),z=[];for(let j=0;j<L.length;j++){const x=[0,1,2,3].find(s=>L[j].every(a=>evalf([...z,s],a.slice(0,j+1))!==0));if(x===undefined)throw Error("greedy");z.push(x)}if(count!==expected||!L.flat().every(a=>evalf(z,a)!==0))throw Error("flag count");
 return {blocks:B,rank:n,layers:L.map(l=>l.length),pairPropertyChecks:pairs,allFunctionals:4**n,exactNonzeroCount:count,expected,greedy:z,allPass:true}}
const out=[test(1),test(2)];if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
