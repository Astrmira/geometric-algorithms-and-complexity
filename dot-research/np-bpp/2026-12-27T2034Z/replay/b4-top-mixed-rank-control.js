// Independent mixed TOP/STAR augmented rank identity over GF2, deterministic finite matrix controls.
function run(){
let seed=1;const rand=(n)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};function rank(v,bits){let a=v.slice(),k=0;for(let j=0;j<bits;j++){let p=k;while(p<a.length&&!((a[p]>>j)&1))p++;if(p===a.length)continue;[a[k],a[p]]=[a[p],a[k]];for(let q=k+1;q<a.length;q++)if((a[q]>>j)&1)a[q]^=a[k];k++}return k};const parity=x=>{let z=0;while(x){z^=1;x&=x-1}return z},kernel=(p)=>[1,2,3,4,5,6,7].filter(v=>!parity(v&p));
let checks=0;for(let t=0;t<100;t++){const d=5+t%3;const L=Array.from({length:6},()=>rand(1<<d)),repA=Array.from({length:3},()=>rand(1<<d)),repB=Array.from({length:2},()=>rand(1<<d)),phiA=[1,3,7],phiB=[2,5];let choices=0;
for(const a of phiA)for(const b of phiB)for(const u of repA)for(const v of repB){const images=[];for(const x of kernel(a))images.push(L.slice(0,3).reduce((s,l,j)=>s^((x>>j)&1?l:0),0));for(const x of kernel(b))images.push(L.slice(3).reduce((s,l,j)=>s^((x>>j)&1?l:0),0));images.push(u,v);const actual=rank(images,d);
const aug=[...L.map((l,j)=>l|((j<3?((a>>j)&1):0)<<d)|((j>=3?((b>>(j-3))&1):0)<<(d+1))),u,v];if(rank(aug,d+2)-2!==actual)throw Error("rank identity");checks++;choices++}}
return {instances:100,checks,scope:"generic finite GF2 mixed rank identity only; not actual symbolic PIT or raw source replay"}
}
run()
