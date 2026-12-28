// Pure abstract proof controls for D(1), its three-flat modules, and independent two-column joins.
function parity(x){let p=0;while(x){x&=x-1;p^=1}return p}
function wt(x){let p=0;while(x){x&=x-1;p++}return p}
function bx(x){return 1n<<BigInt(x)}
function mul(p,q,d){let r=0n;for(let i=0;i<1<<d;i++)if(p&bx(i))for(let j=0;j<1<<d;j++)if(q&bx(j))r^=bx(i|j);return r}
function lin(a,c,d){let p=BigInt(c);for(let i=0;i<d;i++)if(a>>i&1)p^=bx(1<<i);return p}
function span(polys,d){
 const ord=Array.from({length:1<<d},(_,i)=>i).sort((a,b)=>wt(b)-wt(a)||b-a);
 const B=new Map();
 function red(p){for(const i of ord)if((p&bx(i))&&B.has(i))p^=B.get(i);return p}
 for(let p of polys){p=red(p);if(p){const i=ord.find(i=>p&bx(i));B.set(i,p)}}
 return {red,lowRank:[...B.keys()].filter(i=>wt(i)<=2).length}
}
function bank(ps,d,D){let g=[];for(const p of ps)for(let v=0;v<1<<d;v++)if(wt(v)<=D-2)g.push(mul(p,bx(v),d));return span(g,d)}
const D=new Set([1,2,3,5,10,15]),off=[...Array(16).keys()].filter(x=>(x&3)&&!D.has(x)),flats=[];
for(let a=1;a<16;a++)for(let b=a+1;b<16;b++)if((a^b)>b)for(let c=0;c<4;c++){
 let xs=[...Array(16).keys()].filter(x=>(parity(a&x)|(parity(b&x)<<1))===c);if(xs.some(x=>D.has(x)))continue;
 let p=mul(lin(a,1^(c&1),4),lin(b,1^(c>>1),4),4);flats.push({xs,p,proj:Math.log2(new Set(xs.map(x=>x&3)).size)});
}
const q0=bx(0)^bx(1)^bx(2)^bx(3),det=bx(9)^bx(6);
let hist={},L=[];
for(let i=0;i<flats.length;i++)for(let j=i+1;j<flats.length;j++)for(let k=j+1;k<flats.length;k++){
 const F=[flats[i],flats[j],flats[k]],U=new Set(F.flatMap(x=>x.xs));
 if(!off.every(x=>U.has(x)))continue;
 const left=[0,4,8,12].filter(x=>!U.has(x)).length,rank=bank(F.map(x=>x.p),4,3);
 if(rank.red(det)||(!rank.red(q0))!==(left===0))throw Error("single");
 const key=F.map(x=>x.proj).sort().join("")+":"+left+":"+rank.lowRank;hist[key]=(hist[key]||0)+1;L.push({ps:F.map(x=>x.p),left})
}
function lift(p){let z=0n;for(let m=0;m<16;m++)if(p&bx(m))z^=bx((m&3)|((m&12)<<2));return z}
let h3={},h4={};
for(const a of L.filter(x=>!x.left))for(const b of L){const ps=[...a.ps,...b.ps.map(lift)],r3=bank(ps,6,3),r4=bank(ps,6,4);
 if(r3.red(q0)||r3.red(det)||r3.red(lift(det))||r4.lowRank!==10)throw Error("pair");
 h3[r3.lowRank]=(h3[r3.lowRank]||0)+1;h4[r4.lowRank]=(h4[r4.lowRank]||0)+1;
}
console.log(JSON.stringify({flats:flats.length,offCoverTriples:L.length,exactTriples:L.filter(x=>!x.left).length,singleHistogram:hist,pairDegree3RankHistogram:h3,pairDegree4RankHistogram:h4},null,2));
