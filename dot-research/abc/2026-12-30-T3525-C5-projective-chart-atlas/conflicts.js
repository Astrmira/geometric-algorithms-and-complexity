
function chartConflictAudit(P,masks){let n=P.length,H=new Set(masks),rows=fullPhysicalCircuits(P).rows,SIX=[...C(n,6)].map(J=>({J,M:mask(J),allowed:0n,parts:[...C(5,2)].map(j=>{let t=1|mask(j.map(i=>i+1)),T=mask(J.filter((_,i)=>t>>i&1)),U=mask(J)^T;return {t,key:Math.min(T,U)*65536+Math.max(T,U)};})})),sixChecks=0;function local(J,m){let q=0;for(let i=0;i<6;i++)if(m>>J[i]&1)q|=1<<i;return q;}
for(let S of SIX){let a=0n;for(let m of masks){a|=1n<<BigInt(local(S.J,m));sixChecks++;if(a===((1n<<64n)-1n))break;}S.allowed=a;}
let chart=[],pairChecks=0,cofactorChecks=0;
for(let m of masks){if(!(m&1))continue;let hull=Array.from({length:n},(_,i)=>i).filter(i=>H.has(m^(1<<i))),Q=new Set;
for(let r of rows){let pos=r.a^(r.M&(~m)),neg=r.M^pos;assert(pos&&neg,'chart acyclic circuit');let h=pc(pos);if(h!==2&&h!==3)continue;let T=h===2?pos:neg,U=h===2?neg:pos;for(let i=0;i<n;i++)if(!(r.M>>i&1)){let v=T|1<<i;Q.add(Math.min(v,U)*65536+Math.max(v,U));cofactorChecks++;}}
let conflicts=0;for(let S of SIX){let q=local(S.J,m);for(let a of S.parts){let t=a.t^(63^q),bad=!(S.allowed>>BigInt(t)&1n);pairChecks++;assert(bad===Q.has(a.key),'independent halfspace and affine-circuit chart conflicts');if(bad)conflicts++;}}
assert(conflicts===Q.size,'all chart conflict masks exact');chart.push({m,hull,conflicts});}return {chart,sixChecks,pairChecks,cofactorChecks};}
