
function run(){
const mod=(x,m)=>((x%m)+m)%m,assert=(p,m)=>{if(!p)throw Error(m)};
let latin=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)latin.push([i,3+j,6+(i+j)%3]);
let affine=0,liftable=0,common=0,decoded=0;
for(let n=0;n<3**9;n++){let t=n,y=[];for(let i=0;i<9;i++){y.push(t%3);t=Math.floor(t/3)}if(latin.some(r=>mod(r.reduce((s,v)=>s+y[v],0),3)!==1))continue;affine++;
 let lifts=[0,1,2].every(j=>y[3*j]===y[3*j+1]&&y[3*j]===y[3*j+2]);if(lifts)liftable++;
 let S=latin.map(r=>mod(r.reduce((s,v)=>s+y[v]**2,0),3)),same=S.every(x=>x===S[0]);if(same){common++;let x=y.map(v=>mod(v+S[0]-1,3));assert(x.every(v=>v===0||v===1)&&latin.every(r=>r.reduce((s,v)=>s+x[v],0)===1),"decode");decoded++}
 assert(same===lifts,"Latin exact integer-image vs common S");
}
let base=[];for(let t=0;t<3;t++)base.push([t,3+t,6+t]);let G=[[0,1,2],[3,4,5],[0,1,3],[2,4,5],[6,7,8],[6,7,8]];for(let i=0;i<6;i++)for(let v of G[i])base.push([v,9+2*i,10+2*i]);
let x=Array(21).fill(0);for(let i=6;i<9;i++)x[i]=1;for(let i=0;i<4;i++)x[9+2*i]=1;
let controls=[];
for(let k of [0,1,3]){
 let y=x.slice();y[9]+=k;y[10]-=k;let z=y.map(v=>3*v-1);assert(base.every(r=>r.reduce((s,v)=>s+y[v],0)===1&&r.reduce((s,v)=>s+z[v],0)===0),"integer affine");
 let norm=base.map(r=>r.reduce((s,v)=>s+z[v]**2,0)),S=base.map(r=>mod(r.reduce((s,v)=>s+y[v]**2,0),3));
 assert(norm.every((m,i)=>mod(m,9)===6&&mod(m+3,27)===9*S[i]),"3-adic norm");
 let same=norm.every(m=>mod(m-norm[0],27)===0);assert(same===S.every(t=>t===S[0]),"common norm");
 if(same){let x1=y.map(v=>mod(v+S[0]-1,3));assert(base.every(r=>r.reduce((s,v)=>s+x1[v],0)===1),"decode")}
 controls.push({shift:k,rowNorms:[...new Set(norm)].sort((a,b)=>a-b),mod27:[...new Set(norm.map(v=>mod(v,27)))].sort((a,b)=>a-b),commonS:same})
}
assert(affine===27&&liftable===9&&common===9,"Latin dimension");
return {status:"PASS",scope:"fixed abstract exact integer and GF3 controls only",latin:{N:9,affine,liftable,common,decoded},forced21:controls}
}

console.log(JSON.stringify(run(),null,2));
