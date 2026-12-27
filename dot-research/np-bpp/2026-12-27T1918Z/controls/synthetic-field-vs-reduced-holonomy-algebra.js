'use strict';
// Synthetic 4-dimensional holonomy algebra controls: proper field vs reduced nonfield.
const k=4,I=Array.from({length:k},(_,i)=>1<<i),pack=A=>A.reduce((s,x,i)=>s|(x<<(k*i)),0),unpack=w=>Array.from({length:k},(_,i)=>(w>>(k*i))&15),apply=(A,x)=>A.reduce((s,a,i)=>s^((x&(1<<i))?a:0),0),mm=(A,B)=>B.map(x=>apply(A,x));
function mul16(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&16)a^=19}return c}
const omega=Array.from({length:15},(_,i)=>i+1).find(a=>a!==1&&mul16(mul16(a,a),a)===1),T=I.map(x=>mul16(omega,x)),U=[1,2,8,12];
function alg(name,G){let basis=[],lead=new Map();function insert(x){while(x){const p=31-Math.clz32(x);if(!lead.has(p)){lead.set(p,x);basis.push(x);return true}x^=lead.get(p)}return false}
 insert(pack(I));for(let i=0;i<basis.length;i++)for(const g of G)insert(pack(mm(unpack(basis[i]),g)));
 const elems=Array.from({length:1<<basis.length},(_,z)=>basis.reduce((s,x,i)=>s^((z&(1<<i))?x:0),0)),sq=elems.map(x=>pack(mm(unpack(x),unpack(x)))),idem=elems.filter((x,i)=>x===sq[i]);
 const comm=elems.every(x=>elems.every(y=>pack(mm(unpack(x),unpack(y)))===pack(mm(unpack(y),unpack(x))))),inj=new Set(sq).size===elems.length;
 return {name,algebraDimension:basis.length,cardinality:elems.length,commutative:comm,FrobeniusInjective:inj,idempotents:idem.length,fixedDimension:Math.log2(idem.length),isField:comm&&inj&&idem.length===2}}
const out={omega,controls:[alg("GF4 proper field in GF16",[T]),alg("F2 × GF4 reduced nonfield",[U])],allPass:true};if(!out.controls[0].isField||out.controls[1].isField||out.controls[1].idempotents!==4)throw Error("classification");if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
