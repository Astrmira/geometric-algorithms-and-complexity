// Fixed logical rank-core controls, no raw inventory.
const P=[(x,y,z)=>x&y&z,(x,y,z)=>x|y|z,(x,y,z)=>(x&y)|(x&z)|(y&z), (x,y,z)=>x^y^z];
const all=Array.from({length:8},(_,i)=>i);
const bit=(x,i)=>(x>>i)&1;
function pres(R,p){for(let a of R)for(let b of R)for(let c of R){let y=0;for(let i=0;i<p.length;i++)y|=P[p[i]](bit(a,i),bit(b,i),bit(c,i))<<i;if(!R.includes(y))return false;}return true}
function rank(R){let B=[0,0,0];for(let u of R){let x=u^R[0];for(let i=2;i>=0;i--)if(bit(x,i)){if(B[i])x^=B[i];else{B[i]=x;break;}}}return B.filter(Boolean).length}
// g,u,v
const S1=all.filter(x=>!(bit(x,0)===0&&bit(x,1)===0));
const S2=all.filter(x=>!(bit(x,0)===1&&bit(x,2)===0));
if(!pres(S1,[0,1,3])||!pres(S2,[0,1,3]))throw Error("tag-core branch failed");
if(rank(S1.filter(x=>S2.includes(x)))!==3)throw Error("unexpected affine restriction");
// g1,g2,u, projection coordinate alpha2(u) must be 0 and1.
const L1=all.filter(x=>!(bit(x,0)===1&&bit(x,2)===1));
const L2=all.filter(x=>!(bit(x,0)===1&&(bit(x,1)^bit(x,2))===1));
if(!pres(L1,[0,3,3])||!pres(L2,[0,3,3]))throw Error("linear-core branch failed");
const piOK=[0,1].filter(a=>a===0&&(a^1)===0);
if(piOK.length)throw Error("linear core unexpectedly consistent");
// g,h,k. Original parity support pair h+k; all A preserves allowed equality.
// Restricted normal plane H axes g,h+k, with X on new difference normal.
const R=all.filter(x=>!(bit(x,0)===1&&(bit(x,1)^bit(x,2))===1));
if(!pres(R,[0,0,0])||!pres(R,[0,3,3]))throw Error("restriction control failed");
console.log(JSON.stringify({tagCoreCommon:S1.filter(x=>S2.includes(x)),tagCoreRank:3,linearPiSolutions:piOK,linearBranch:"AXX",restriction:"g=A,h+k=X",checks:"PASS"}));