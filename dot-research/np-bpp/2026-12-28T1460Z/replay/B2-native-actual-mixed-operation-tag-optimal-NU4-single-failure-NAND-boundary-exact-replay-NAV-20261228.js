// Fixed tag-domain algebra + NAND relation truth replay; no raw native inventory.
const P=[0,3,2,1],op=(p,a,b,c)=>{let s=a+b+c;return s===0?0:s===3?1:s===1?p&1:(p>>1)&1};
function phi(p,q,r,s){return 2*op(p,op(q,1,1,0),op(r,1,1,0),op(s,1,1,0))+op(p,op(q,1,0,0),op(r,1,0,0),op(s,1,0,0))}
const F=(p,q)=>phi(p,p,q,q),G=(p,q)=>phi(p,p,p,q),H=(p,q)=>F(G(p,q),q);
const K=(x,y,z)=>phi(x,phi(x,z,z,y),phi(x,y,y,z),H(y,z)),L=(x,y,z)=>F(G(x,y),G(F(x,y),z));
const S=(a,b,c,d)=>{let Q=phi(b,a,c,d);return phi(K(a,b,c),K(b,a,d),Q,Q)};
const U=(a,b,c,d)=>L(S(a,b,c,d),S(b,c,d,a),S(c,d,a,b));
let bad=[],checks=0,eq=0;
for(let p of P){if(U(p,p,p,p)!==p)throw Error("idempotence");eq++;for(let q of P)if(p!==q)for(let j=0;j<4;j++){let x=Array(4).fill(p);x[j]=q;let r=S(...x);if(r!==p)bad.push([p,q,j,r]);if(U(...x)!==p)throw Error("NU4");checks++}}
if(JSON.stringify(bad)!==JSON.stringify([[1,2,0,2]]))throw Error("single failure");
const R=Array.from({length:7},(_,v)=>Array.from({length:3},(_,i)=>(v>>i)&1));let nand=0;
for(let mask=0;mask<8;mask++){let tags=Array.from({length:3},(_,i)=>mask>>i&1?2:0),ok=true;for(let a of R)for(let b of R)for(let c of R){let w=tags.map((p,i)=>op(p,a[i],b[i],c[i]));if(w.every(x=>x===1))ok=false;nand++}if(ok!==(mask!==7))throw Error("NAND")}
console.log(JSON.stringify({bad,checks,eq,nand}));
