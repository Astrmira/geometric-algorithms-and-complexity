module.exports = function rechart(input){
const gs=input.gs.map(x=>BigInt("0x"+x)),norm=input.norm.map(x=>BigInt("0x"+x)),off=input.off.slice(),R=input.R,m=gs.length,idx=new Map(gs.map((x,i)=>[x,i])),orig=new Set(input.orig),eq=[];
for(const T of input.cand){if(!orig.has(T.join(",")))continue;let row=new Map();for(const v of T)row.set(v,(row.get(v)||0n)+1n);row.set(m,1n);eq.push(row)}
for(let i=0;i<m;i++){let g=gs[i];if((g>>1n)===0n){let e=new Map([[i,1n]]);if((g^1n)&1n)e.set(m,1n);eq.push(e)}if(g&1n){let j=idx.get(g^1n);if(j!==undefined)eq.push(new Map([[i,1n],[j,1n],[m,1n]]))}}
const MOD=65521,mod=x=>((x%MOD)+MOD)%MOD,inv=(x)=>{let a=x,e=MOD-2,z=1;while(e){if(e&1)z=z*a%MOD;a=a*a%MOD;e>>=1}return z};
let piv=new Map(),chosen=[];for(let i=0;i<eq.length;i++){let x=new Map([...eq[i]].map(([j,v])=>[j,mod(Number(v))]).filter(z=>z[1]!==0));while(x.size){let q=Math.min(...x.keys()),v=x.get(q);if(!piv.has(q)){let f=inv(v);piv.set(q,new Map([...x].map(([j,c])=>[j,c*f%MOD])));chosen.push(i);break}for(const [j,c] of piv.get(q)){let a=mod((x.get(j)||0)-v*c);if(a)x.set(j,a);else x.delete(j)}}}
let B=chosen.map(i=>new Map(eq[i]));const mask=row=>{let v=0n;for(const [j,a] of row)if(a&1n)v|=1n<<BigInt(j);return v};
function rank2(rows){let p=new Map;for(let x of rows.map(mask)){while(x){let j=x.toString(2).length-1;if(!p.has(j)){p.set(j,x);break}x^=p.get(j)}}return p.size}
function dep(){let ps=new Map();for(let i=0;i<B.length;i++){let x=mask(B[i]),comb=1n<<BigInt(i);while(x){let q=x.toString(2).length-1;if(!ps.has(q)){ps.set(q,[x,comb]);break}let [a,b]=ps.get(q);x^=a;comb^=b}if(x===0n)return comb}return 0n}
const init=rank2(B),trace=[];
for(let step=0;step<1000;step++){let comb=dep();if(!comb)break;let ids=[];for(let i=0;i<B.length;i++)if((comb>>BigInt(i))&1n)ids.push(i);let total=new Map();for(const i of ids)for(const [j,v] of B[i])total.set(j,(total.get(j)||0n)+v);if([...total.values()].some(v=>v%2n))throw Error("non-even");let newrow=new Map([...total].filter(x=>x[1]).map(([j,v])=>[j,v/2n]));const ri=ids[ids.length-1];B[ri]=newrow;trace.push([ri,ids])}if(dep())throw Error("cap");
let pins=[];for(const row of B){let a=0n,b=Number((row.get(m)||0n)&1n);for(const [j,v] of row)if(j<m&&(v&1n)){a^=gs[j]>>1n;b^=Number((gs[j]^1n)&1n)}if(a||b)pins.push([a,b])}
let E=[];for(let [a,b] of pins){for(const [p,x,rhs] of E)if((a>>BigInt(p))&1n){a^=x;b^=rhs}if(!a){if(b)throw Error("contradiction");continue}let p=a.toString(2).length-1;E.push([p,a,b])}
for(const [p,a,b] of E)for(let i=0;i<norm.length;i++)if((norm[i]>>BigInt(p))&1n){norm[i]^=a;off[i]^=b}
for(const row of R){if(row.reduce((s,i)=>s^norm[i],0n)!==0n||row.reduce((s,i)=>s^off[i],0)!==1)throw Error("rechart row")}
return {norm:norm.map(a=>a.toString(16)),off,R,chosen,trace,pins:pins.map(([a,b])=>["0x"+a.toString(16),b]),initialRank:init,finalRank:rank2(B),independentPins:E.length}
};
