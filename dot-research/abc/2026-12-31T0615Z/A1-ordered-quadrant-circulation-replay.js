
/* Symbolic polynomial of σ-degree≤3; vars a,b,c,p (equal coordinate parameters). */
const assert=x=>{if(!x)throw Error("assert")},zero=()=>new Map;
function mon(s,a=0,b=0,c=0,p=0,v=1){return new Map([[ [s,a,b,c,p].join(","),v]])}
function add(A,B,sg=1){let C=new Map(A);for(let [k,v] of B){let z=(C.get(k)||0)+sg*v;if(z)C.set(k,z);else C.delete(k)}return C}
function mul(A,B){let C=zero();for(let [k,v] of A)for(let [l,w] of B){let a=k.split(",").map(Number),b=l.split(",").map(Number),p=a.map((x,i)=>x+b[i]);if(p[0]>3)continue;let r=p.join(","),z=(C.get(r)||0)+v*w;if(z)C.set(r,z);else C.delete(r)}return C}
const eq=(A,B)=>add(A,B,-1).size===0,fmt=A=>[...A.entries()].sort().map(([k,v])=>({powers:k.split(",").map(Number),coefficient:v}));
const fplus=add(add(mon(1,1),mon(2,0,1)),mon(3,0,0,1)),fminus=add(add(mon(1,1),mon(2,0,1),-1),mon(3,0,0,1)),p=mon(0,0,0,0,1),one=mon(0);
function coord(a,b){if(a!==b)return a===1?fplus:fminus;return a===1?add(p,fplus,-1):add(add(one,p,-1),fminus,-1)}
const trans=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>mul(coord((i>>1)&1,(j>>1)&1),coord(i&1,j&1))));
const anti=trans.map((r,i)=>r.map((p,j)=>add(p,trans[j][i],-1)));
const ab3=mon(3,1,1),fourab3=mon(3,1,1,0,0,4),twoab3=mon(3,1,1,0,0,-2),b2p=mon(2,0,1,0,1,2),b2=mon(2,0,1,0,0,2);
assert(eq(anti[3][0],fourab3));
assert(eq(anti[3][1],add(b2p,twoab3))&&eq(anti[3][2],add(b2p,twoab3)));
assert(eq(anti[1][0],add(add(b2,b2p,-1),twoab3))&&eq(anti[2][0],add(add(b2,b2p,-1),twoab3)));
assert(anti[1][2].size===0);for(let i=0;i<4;i++){let sum=anti[i].reduce((a,b)=>add(a,b),zero());assert([...sum.keys()].every(k=>Number(k.split(",")[0])%2===0))}
const R={states:["--","-+","+-","++"],transition:trans.map(r=>r.map(fmt)),antisymmetric:anti.map(r=>r.map(fmt)),checkedOrderedPairs:12,checkedMarginalCubicCancellation:4,variables:["sigma","a","b","c","pPositive"]};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("orderedQuadrantResult",R);text({checkedOrderedPairs:R.checkedOrderedPairs,checkedMarginalCubicCancellation:R.checkedMarginalCubicCancellation,diag:R.antisymmetric[3][0]})}
