
function rayPlaneCircuitBank(u,v,q1,q2){
 let R=u.map(x=>[1n,BigInt(x),0n,-BigInt(q1)*BigInt(x)*BigInt(x)]).concat(v.map(x=>[1n,0n,BigInt(x),-BigInt(q2)*BigInt(x)*BigInt(x)]),[[0n,0n,0n,1n]]),rows=[];
 for(let k=2;k<=5;k++)for(let J of C(9,k)){let q=null;for(let I of C(4,k-1)){let a=J.map((_,j)=>BigInt(j%2?-1:1)*determinant(J.filter((_,i)=>i!==j).map(i=>I.map(k=>R[i][k]))));if(a.some(x=>!x))continue;if(![0,1,2,3].every(k=>a.reduce((z,x,i)=>z+x*R[J[i]][k],0n)===0n))continue;if(a[0]<0n)a=a.map(x=>-x);let d=a.reduce(gcd,0n);q=a.map(x=>x/d);break;}if(q){let pos=mask(J.filter((_,i)=>q[i]>0n)),neg=mask(J.filter((_,i)=>q[i]<0n));rows.push({J,q:q.map(String),pos,neg,M:pos|neg});}}
 let targets=[...C(8,3)].map(J=>({m:mask(J),constraints:rows.map((r,i)=>{let a=(mask(J)|256)&r.M;return a===r.pos?[i,1]:a===r.neg?[i,-1]:null;}).filter(x=>x)}));return {rows,targets,R:R.map(r=>r.map(String))};
}
function exposedRayBank(input,base){
 let d=input.d.map((r,i)=>r.map(x=>x*Math.sign(input.t[i][0]))),u=input.t.map(a=>a.map(Math.abs)),q=d.map(r=>r.reduce((s,x)=>s+x*x,0)),planes=[];
 for(let[i,j]of C(4,2)){let n=[d[i][1]*d[j][2]-d[i][2]*d[j][1],d[i][2]*d[j][0]-d[i][0]*d[j][2],d[i][0]*d[j][1]-d[i][1]*d[j][0]],other=d.map((r,k)=>k===i||k===j?null:r.reduce((s,x,k)=>s+x*n[k],0)).filter(x=>x!==null);if(other[0]*other[1]<=0)continue;if(other[0]>0)n=n.map(x=>-x);
 let B=rayPlaneCircuitBank(u[i],u[j],q[i],q[j]),lab=Array.from({length:8},(_,k)=>k<4?4*i+k:4*j+k-4);planes.push({i,j,n,lab,rows:B.rows,targets:B.targets.map(t=>({m:t.m,actual:mask(Array.from({length:8},(_,k)=>k).filter(k=>t.m>>k&1).map(k=>lab[k])),constraints:t.constraints})),R:B.R});}
 let T=new Set(base),fives=[...C(16,5)].map(J=>({m:mask(J),ts:[...C(5,3)].map(K=>mask(K.map(i=>J[i])))})),holes=fives.filter(f=>f.ts.every(t=>!T.has(t))),U=new Map;
 for(let [p,F]of planes.entries())for(let t of F.targets)if(!T.has(t.actual)){if(!U.has(t.actual))U.set(t.actual,[]);U.get(t.actual).push(p);}
 return {planes,base,holes,U:[...U],d,u,q};
}
