// Finite exact abstract weighted parity/circuit capacity controls.
const result = (()=>{
function parity(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;x&=15;return(0x6996>>x)&1}
function represent(a,W){const bs=[],bt=new Map;const labels=[...W.keys()].filter(x=>W.get(x)>0).sort((x,y)=>W.get(y)-W.get(x)||x-y);
for(const x of labels){let z=x,m=0;while(z){const h=31-Math.clz32(z),t=bt.get(h);if(t){z^=t.z;m^=t.m}else{const k=bs.length;bs.push(x);bt.set(h,{z,m:m^(1<<k)});break}}}
let z=a,m=0;while(z){const h=31-Math.clz32(z),t=bt.get(h);if(!t)return null;z^=t.z;m^=t.m}
return bs.filter((_,i)=>m>>i&1)}
function greedy(a,W){const R=new Map([...W].filter(([x])=>x!==a)),bank=[];let v=W.get(a);for(;;){const s=represent(a,R);if(!s)break;if(!s.length)throw Error("zero target");const d=Math.min(...s.map(x=>R.get(x)));if(d<=0)throw Error("empty capacity");for(const x of s)R.set(x,R.get(x)-d);v+=d;bank.push([s,d])}
return{v,bank}}
let z=11235813;function rng(n){z=(z*48271)%2147483647;return z%n}
let res={instances:0,labels:0,banks:0,capacityChecks:0,assignmentChecks:0,pinChecks:0,actualPins:0,constantTargetChecks:0,maxRepresentationSize:0};
for(let t=0;t<256;t++){const d=2+t%5,F=1<<(d+1),W=new Map;for(let x=1;x<F;x++)if(rng(3)!==0)W.set(x,1+rng(9));if(!W.size)continue;res.instances++;
let vals=Array.from({length:1<<d},(_,x)=>{let v=x|(1<<d),c=0;for(const[a,w]of W)c+=w*parity(a&v);return c});let B=Math.min(...vals)+rng(7);
for(const[a,w]of W){res.labels++;const cert=greedy(a,W),used=new Map;for(const[s,v]of cert.bank){res.banks++;if(s.includes(a)||new Set(s).size!==s.length||s.reduce((x,b)=>x^b,0)!==a)throw Error("bank");res.maxRepresentationSize=Math.max(res.maxRepresentationSize,s.length);for(const b of s)used.set(b,(used.get(b)??0)+v)}for(const[b,v]of used){if(v>W.get(b))throw Error("capacity");res.capacityChecks++}
if(a===(1<<d))res.constantTargetChecks++;
for(let x=0;x<vals.length;x++){const y=x|(1<<d);if(parity(y&a)){res.assignmentChecks++;if(vals[x]<cert.v)throw Error("unsafe lower")}if(cert.v>B&&vals[x]<=B){res.pinChecks++;if(parity(y&a))throw Error("unsafe pin")}}
if(cert.v>B)res.actualPins++}
}
// Tiny exact fractional-only example: independent a,x12,x13,x23, six unit-cost other labels.
const a=1,x=2,y=4,z0=8,u=a^x^y,v=a^x^z0,w=a^y^z0,E=[x,y,z0,u,v,w];
const all=[];for(let t=1;t<(1<<6);t++){let s=E.filter((_,i)=>t>>i&1);if(s.reduce((q,b)=>q^b,0)===a)all.push(s)}
let disjoint=0;for(let s=0;s<(1<<all.length);s++){let used=new Set,ok=true,k=0;for(let i=0;i<all.length;i++)if(s>>i&1){k++;for(const b of all[i]){if(used.has(b))ok=false;used.add(b)}}if(ok)disjoint=Math.max(disjoint,k)}
const occ=new Map;for(const r of all)for(const b of r)occ.set(b,(occ.get(b)??0)+1);if(all.length!==4||disjoint!==1||[...occ.values()].some(v=>v!==2))throw Error("fractional fixture");
let min=Infinity;for(let y0=0;y0<16;y0++)if(parity(y0&a))min=Math.min(min,[a,...E].reduce((v,b)=>v+parity(y0&b),0));if(min!==3)throw Error("true lower");
return{...res,fractionalExample:{representations:all,disjoint,eachHalfPacking:all.length/2,trueMinIfTargetOne:min}}
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
