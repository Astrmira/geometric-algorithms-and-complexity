// Independent actual neutral-to-gain balanced-five physical carrier.
function run(){
let rows=[[[0,1],[1,1],[2,1]]];for(let i=0;i<3;i++)for(let j=0;j<2;j++)rows.push([[i,0],[i+3,1],[6+2*i+j,1]]);
let n=12;let cnt=Array.from({length:12},()=>[0,0]);for(const r of rows)for(const [v,b] of r)cnt[v][b]++;
let pads=0;for(let v=0;v<12;v++)for(let b=0;b<2;b++)for(let z=cnt[v][b];z<(b?2:3);z++){rows.push([[v,b],[n++,0],[n++,0]]);pads++}
for(let a=12;a<n;a+=3)for(const s of [3,6,1,4])rows.push([0,1,2].map(j=>[a+j,(s>>j)&1]));
const deg=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const [v,b] of r)deg[v][b]++;
if(n!==90||rows.length!==150||deg.some(d=>d[0]!==3||d[1]!==2)||rows.some(r=>new Set(r.map(z=>z[0])).size!==3)||new Set(rows.map(r=>r.map(z=>z.join(":")).join(","))).size!==150)throw Error("physical structure");
function defects(word){return rows.map((r,i)=>r.some(([v,b])=>word[v]===b)?-1:i).filter(i=>i>=0)}
const zero=Array(n).fill(0),first=zero.slice();[3,4,5].forEach(v=>first[v]=1);
let max=-1,best=0,flips=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){const k=[a,b,c];const score=-k.filter(v=>v===0).length;if(score>max){best=0;max=score;flips=[]}if(score===max){best++;flips.push(k.map((v,i)=>v?i+3:-1).filter(x=>x>=0))}}
const after=[0,1,2].map(i=>{const w=first.slice();w[i]=1;return defects(w).length});
if(defects(zero).join()!=="0"||defects(first).join()!=="0"||after.some(x=>x)||max!==0||best!==8||flips.some(f=>f.join()!=="3,4,5"))throw Error("neutral control");
return {n,m:rows.length,pads,firstDefect:defects(zero).length,neutralDefect:defects(first).length,afterDefects:after,roleCases:27,optima:best,allOptimaFlip:[3,4,5],physicalChecks:5*rows.length,scope:"actual balanced exact-five strict neutral-to-gain; no highgirth/general improvement"};
}
run()
