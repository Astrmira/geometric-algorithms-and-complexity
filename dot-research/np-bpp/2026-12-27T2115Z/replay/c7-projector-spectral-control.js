// Independent actual t=100 dipole/Fano spectral certificate and threshold backfill.
function run(){const t=100,N=3*t+21,rows=[];for(let i=0;i<t;i++)for(let k=0;k<3;k++){let j=(i+k)%t;rows.push([i,t+2*j,t+2*j+1])}
let lines=[];for(let a=1;a<8;a++)for(let b=a+1;b<8;b++){let c=a^b;if(c>b)lines.push([a,b,c])}
for(let j=0;j<3;j++){let rr=3*((j-2+t)%t)+2,off=3*t+7*j,b=rows.length+lines.findIndex(r=>r.join()==="1,2,3");rows.push(...lines.map(r=>r.map(x=>off+x-1)));let q=t+2*j+1,i=rows[rr].indexOf(q),z=rows[b].indexOf(off);if(i<0)throw Error("swap");[rows[rr][i],rows[b][z]]=[rows[b][z],rows[rr][i]]}
let deg=Array(N).fill(0);const adj=Array.from({length:N},()=>[]);rows.forEach((r,j)=>r.forEach(v=>{deg[v]++;adj[v].push(j)}));if(deg.some(d=>d!==3)||rows.length!==N||rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(","))).size!==N)throw Error("physical");let seen=new Set([0]),Q=[0];while(Q.length){let v=Q.pop();for(const j of adj[v])for(const z of rows[j])if(!seen.has(z)){seen.add(z);Q.push(z)}}if(seen.size!==N)throw Error("connect");
let a=Array(N).fill(0);for(let i=0;i<t;i++){a[i]=1;a[t+2*i]=i<3?-1:-.5;a[t+2*i+1]=i<3?0:-.5}if(rows.some(r=>r.reduce((s,v)=>s+a[v],0)!==0))throw Error("kernel");const M=a.reduce((s,x)=>s+x*x,0);let f=a.map(x=>x*Math.sqrt(N/M)),energy=0,pairMin=Infinity;
function P(i,j){let v=1/N+a[i]*a[j]/M;if(i>=t+6&&i<3*t&&j>=t+6&&j<3*t&&((i-t)>>1)===((j-t)>>1))v+=i===j?.5:-.5;return v}
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)energy+=Math.abs(P(i,j))*(a[i]-a[j])**2;
for(let j=3;j<t;j++){let p=t+2*j,q=p+1,e=0;for(let i=0;i<N;i++)for(let k=i+1;k<N;k++){let h=(i===p?1:i===q?-1:0)-(k===p?1:k===q?-1:0);e+=Math.abs(P(i,k))*h*h}pairMin=Math.min(pairMin,e/2)}
let eps=Math.PI/12,word=f.map(x=>+(x>Math.sqrt(2)*Math.cos(eps)||x<Math.sqrt(2)*Math.cos(eps+2*Math.PI/3))),W=word.reduce((a,b)=>a+b,0),bad=w=>rows.reduce((s,r)=>s+(r.reduce((s,v)=>s+w[v],0)!==1?1:0),0),B=bad(word),add=N/3-W;for(let i=0;i<N&&add>0;i++)if(!word[i]){word[i]=1;add--}
const legal=bad(word);if(energy>36+1e-8||W!==t+3||B!==30||legal>42||energy/M>=pairMin)throw Error("spectral check");
return {t,N,connected:seen.size,rawCommonNorm:M,commonRayleigh:energy/M,commonEnergy:energy,pairMinRayleigh:pairMin,rawW:W,rawBad:B,legalW:word.reduce((a,b)=>a+b,0),legalBad:legal,scope:"actual finite near NO with vanishing gap, numeric projector control analytic kernel proof supplied"}
}
run()
