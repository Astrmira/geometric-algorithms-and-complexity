// Exact integer controls; small-coordinate determinants fit the safe integer range.
function run(){
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const dist=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0);
const pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
const P=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1],[0,0,0]],up=P.map(([x,y,z])=>[x,y,z+10]),M=[...up,...up.map(([x,y,z])=>[x,y,-z])];
let witnesses=new Set,siteSigns=0;
for(let h=0;h<32;h++)if(pc(h)===3){
 let ids=[0,1,2,3,4].filter(i=>h>>i&1),c,R2;
 if(h&16){let [i,j]=ids;c=P[i].map((x,k)=>x+P[j][k]);R2=10}
 else{let k=[0,1,2,3].find(i=>!(h>>i&1));c=P[k].map(t=>-2*t);R2=23}
 for(const refl of [0,1]){const C=[c[0],c[1],(10+c[2])*(refl?-1:1)],w=M.reduce((m,p,i)=>{let v=2*dist(C,p)-R2;if(v===0)throw Error('contact');siteSigns++;return m|(v<0?1<<i:0)},0);
 if(w!==(h<<(5*refl)))throw Error('five pair witness');witnesses.add(w)}
}
let fiveChecked=0;for(let s=0;s<1024;s++)if(pc(s)===5){if(![...witnesses].some(m=>(m&s)===m))throw Error('safe five');fiveChecked++}
const q4=[[1,1,10],[1,-1,10],[-1,-1,10],[-1,1,10]],q=[...q4,...q4.map(([x,y,z])=>[x,y,-z])];
let quadBank=new Set,quadFive=0;
for(let j=0;j<4;j++)for(let k=0;k<=1;k++){let c=[-q[j][0],-q[j][1],(k?-1:1)*10];let m=q.reduce((m,p,i)=>m|(dist(c,p)<5?1<<i:0),0);if(m!==((15^(1<<j))<<(k*4)))throw Error('square witness');quadBank.add(m)}
for(let s=0;s<256;s++)if(pc(s)===5){if(![...quadBank].some(m=>(m&s)===m))throw Error('safe five square');quadFive++}
function det(A){if(!A.length)return 1;let d=0;for(let j=0;j<A.length;j++){let B=A.slice(1).map(row=>row.filter((_,k)=>k!==j));d+=(j%2?-1:1)*A[0][j]*det(B)}if(!Number.isSafeInteger(d))throw Error('overflow');return d}
let seed=478130917;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>4)%15-7};
let trials=0,balanced=0,unbalanced=0,checks=0,examples={};
while(balanced+unbalanced<160){
trials++;
let U=Array.from({length:6},()=>[rnd(),rnd(),rnd()]), A=U.map(p=>[1,...p]),V=U.map(p=>[1,...p,dot(p,p)]);
let circ=V.map((_,i)=>(i%2?-1:1)*det(V.filter((_,j)=>i!==j)));
if(circ.some(x=>!x))continue;let pos=circ.reduce((s,x,i)=>s|(x>0?1<<i:0),0);
let bank=new Set,ok=true;
for(let m=0;m<64;m++)if(pc(m)===4){
 let rows=A.filter((_,i)=>m>>i&1), rr=V.filter((_,i)=>m>>i&1).map(v=>v[4]),D=det(rows);if(!D){ok=false;break}
 let co=[0,1,2,3].map(j=>det(rows.map((v,i)=>v.map((x,k)=>k===j?rr[i]:x))));
 let fixed=0;for(let i=0;i<6;i++)if(!(m>>i&1)){let d=(dot(co,A[i])-D*V[i][4])*Math.sign(D);if(!d)throw Error('five tie');if(d>0)fixed|=1<<i}
 for(let sub=m;;sub=(sub-1)&m){bank.add(fixed|sub);if(!sub)break}
}
if(!ok)continue;
let found=[];for(let m=0;m<64;m++)if(pc(m)===3){checks++;if(!bank.has(m)&&!bank.has(m^63))found.push(m)}
if((pc(pos)===3)!==(found.length===2) || (found.length>0&&(!found.includes(pos)||!found.includes(pos^63))) || (pc(pos)!==3&&found.length!==0))throw Error('Radon comparison');
if(pc(pos)===3)balanced++;else unbalanced++;
const typ=pc(pos)===3?'three_three':'two_four';if(!examples[typ])examples[typ]={points:U,radonPositiveMask:pos,pairedMissing:found};
}
return {fiveMirrorPairsWitnesses:witnesses.size,siteSigns,fiveChecked,squareLayerWitnesses:quadBank.size,squareFiveChecked:quadFive,
sixSiteGeneralPositionTrials:trials,balanced,unbalanced,allTripleSideChecks:checks,examples}
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(run(),null,2));