// Fixed finite tag operations, no raw native input.
// A/O/M/X encoded 0/3/2/1; wildcard 4.
const P=[0,3,2,1],D=[...P,4],star=4,op=(p,a,b,c)=>{let s=a+b+c;return s===0?0:s===3?1:s===1?p&1:(p>>1)&1};
function phi(p,q,r,s){return 2*op(p,op(q,1,1,0),op(r,1,1,0),op(s,1,1,0))+op(p,op(q,1,0,0),op(r,1,0,0),op(s,1,0,0))}
const F=(p,q)=>phi(p,p,q,q),G=(p,q)=>phi(p,p,p,q),H=(p,q)=>F(G(p,q),q),K=(x,y,z)=>phi(x,phi(x,z,z,y),phi(x,y,y,z),H(y,z)),L=(x,y,z)=>F(G(x,y),G(F(x,y),z));
const S=(a,b,c,d)=>{let q=phi(b,a,c,d);return phi(K(a,b,c),K(b,a,d),q,q)},U=(a,b,c,d)=>L(S(a,b,c,d),S(b,c,d,a),S(c,d,a,b));
function W(z){if(!z.includes(star))return U(...z);for(let p of P)if(z.filter(x=>x===p).length>=3)return p;return star}
function all(D,n){let out=[[]];for(let j=0;j<n;j++)out=out.flatMap(z=>D.map(x=>[...z,x]));return out}
let con4=0,con5=0,nu4=0,nu5=0,extend=0;
for(let z of all(P,4)){if(!z.includes(U(...z)))throw Error("P4 conservative");con4++}
for(let z of all(D,4)){let w=W(z);if(!z.includes(w))throw Error("wildcard conservative");con5++;
  let ext=[[]];for(let i=0;i<4;i++)ext=ext.flatMap(a=>(z[i]===star?P:[z[i]]).map(x=>[...a,x]));
  for(let q of ext){if(w!==star&&U(...q)!==w)throw Error("partial extension compatibility");extend++}
}
for(let p of P)for(let q of P)for(let j=0;j<4;j++){let z=Array(4).fill(p);z[j]=q;if(U(...z)!==p)throw Error("NU4");nu4++}
for(let p of D)for(let q of D)for(let j=0;j<4;j++){let z=Array(4).fill(p);z[j]=q;if(W(z)!==p)throw Error("wildcard NU4");nu5++}
console.log(JSON.stringify({con4,con5,nu4,nu5,extend}));
