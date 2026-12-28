// Fixed analytic controls only, no sampled stock. Run node file.js.
const t=5,n=12*t, rows=[];
for(let j=0;j<t;j++){let o=12*j;for(let i=1;i<=3;i++)rows.push([o+i,o+4,o+5]);for(let i=0;i<3;i++)rows.push([o,o+6+i,o+9+i]);for(let i=0;i<3;i++)for(let k=0;k<3;k++)if(i!==k)rows.push([o+i+1,o+6+i,o+9+k]);}
for(let j=0;j<t-1;j++){[rows[12*j][1],rows[12*(j+1)+1][1]]=[rows[12*(j+1)+1][1],rows[12*j][1]]}
let aa=[1,1,1,1,0,-1,0,0,0,-1,-1,-1],bb=[0,0,0,0,0,0,1,1,1,-1,-1,-1],ww=[2,2,2,2,-13,11,-1,-1,-1,-1,-1,-1];
let S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>ww[i%12]*ww[j%12]+(Math.floor(i/12)===Math.floor(j/12)?40*(6*aa[i%12]*aa[j%12]-3*(aa[i%12]*bb[j%12]+bb[i%12]*aa[j%12])+8*bb[i%12]*bb[j%12]):0)));
let deg=Array(n).fill(0);rows.forEach(rr=>rr.forEach(i=>deg[i]++));
let AM=rows.every(rr=>Array.from({length:n},(_,j)=>rr.reduce((s,i)=>s+S[i][j],0)).every(v=>v===0));
let idem=S.every((rr,i)=>rr.every((x,j)=>rr.reduce((s,v,k)=>s+v*S[k][j],0)===1560*x));
let trace=S.reduce((s,r,i)=>s+r[i],0);
let A=rows.map(rr=>Array.from({length:n},(_,j)=>rr.includes(j)?1:0));
function rk2(M){M=M.map(r=>r.slice());let r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];for(let k=r+1;k<M.length;k++)if(M[k][j])for(let q=j;q<M[0].length;q++)M[k][q]^=M[r][q];r++}return r}
let anchors=[0,12,24], maj=S.map((rr,i)=>{let q=anchors.map(a=>rr[a]);return q[0]===q[1]?q[0]:q[0]===q[2]?q[0]:q[1]===q[2]?q[1]:null});
let recover=maj.every((x,i)=>x===2*ww[i%12]);
let resid=S.map((rr,i)=>rr.map((v,j)=>v-ww[i%12]*ww[j%12]));
let seen=new Set(), comps=[];for(let i=0;i<n;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let k=0;k<q.length;k++)for(let j=0;j<n;j++)if(j!==q[k]&&!seen.has(j)&&resid[q[k]][j]!==0){seen.add(j);q.push(j)}comps.push({size:q.length,trace:q.reduce((s,j)=>s+resid[j][j],0)/1560})}
let a=[1,-1,0,1,-1,0,1,-1,0],b=[1,1,-2,1,1,-2,1,1,-2];
let Q=Array.from({length:9},(_,i)=>Array.from({length:9},(_,j)=>3*a[i]*a[j]+b[i]*b[j]+(Math.floor(i/3)===Math.floor(j/3)?6:0)));
let pairs=[[0,1],[3,4],[6,7]];
let estimates=Q.map(row=>pairs.map(([i,j])=>[4*row[i]+2*row[j],2*row[i]+4*row[j]]));
let maj2=estimates.map(ee=>{let z=ee.map(v=>v.join(","));return z[0]===z[1]?ee[0]:z[0]===z[2]?ee[0]:z[1]===z[2]?ee[1]:null});
let goal=[[12,0],[0,12],[-12,-12]];
let rank2rec=maj2.every((v,i)=>v&&v.join(",")===goal[i%3].join(","));
console.log(JSON.stringify({native:{rows:rows.length,distinct:new Set(rows.map(rr=>rr.slice().sort((a,b)=>a-b).join(","))).size,degree3:deg.every(x=>x===3),AM,idempotent:idem,trace,GF2rank:rk2(A),cross:anchors.map(i=>anchors.map(j=>S[i][j])),majorityRecovery:recover,components:comps},abstract:{cross:pairs[0].map(i=>pairs[1].map(j=>Q[i][j])),rank2rec}}));
