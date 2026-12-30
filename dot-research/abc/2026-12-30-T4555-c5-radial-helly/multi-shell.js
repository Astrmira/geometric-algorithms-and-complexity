function coneStrictAny(rows){
 if(rows.some(r=>r.every(x=>x===0n)))return false;if(!rows.length)return true;let a=rows[0],b=rows.find(r=>cross(a,r).some(x=>x!==0n));
 if(!b)return rows.every(r=>dot(a,r)>0n);let n=cross(a,b);if(rows.some(r=>dot(n,r)!==0n))return coneRayCatalogue(rows).strict;
 let R=rows.map(r=>[dot(r,a),dot(r,b)]),all=(1n<<BigInt(R.length))-1n,covered=0n;for(let q of R){let x=[-q[1],q[0]];for(let s of [-1n,1n]){let v=x.map(a=>s*a),p=0n,ok=true;for(let [i,r]of R.entries()){let z=dot(r,v);if(z<0n){ok=false;break;}if(z>0n)p|=1n<<BigInt(i);}if(ok)covered|=p;}}
 return covered===all;
}
function shellStock(input){
 let layers=input.layers.map(L=>{let r=Q(...L.r),P=L.uv.map(([u,v,d])=>{u=BigInt(u);v=BigInt(v);d=BigInt(d);let D=u*u+v*v+d*d;return [Q(2n*u*d,D),Q(2n*v*d,D),Q(u*u+v*v-d*d,D)].map(x=>mul(x,r));});return {r,s:mul(r,r),P};});
 let P=layers.flatMap(L=>L.P),den=P.flat().reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),R=P.map(p=>p.map(x=>x[0]*(den/x[1]))),loc=0;
 for(let L of layers){L.labels=Array.from({length:L.P.length},()=>loc++);}
 assert(layers.every((L,i)=>!i||cmp(L.r,layers[i-1].r)>0)&&R.length===16&&new Set(R.map(p=>p.join())).size===16,'strict positive radii and distinct 16 sites');
 return {layers,P:R,den};
}
function shellRows(S,K){let m=mask(K),A=S.layers.map(L=>({s:L.s,I:L.labels.filter(i=>m>>i&1),E:L.labels.filter(i=>!(m>>i&1))})),P=S.P,R=[],plus=[],minus=[],stats={within:0,interpolation:0,positiveSlope:0,negativeSlope:0};
 function diff(i,j){return vsub(P[i],P[j]);}
 for(let L of A)for(let i of L.I)for(let j of L.E){R.push(diff(i,j));stats.within++;}
 for(let [i,j]of C(A.length,2)){for(let x of A[j].I)for(let y of A[i].E){plus.push(diff(x,y));stats.positiveSlope++;}for(let x of A[i].I)for(let y of A[j].E){minus.push(diff(x,y));stats.negativeSlope++;}}
 for(let [i,j,k]of C(A.length,3)){let l=div(sub(A[k].s,A[j].s),sub(A[k].s,A[i].s)),d=l[1],a=l[0],b=d-a;
 for(let x of A[i].I)for(let y of A[j].E)for(let z of A[k].I){R.push(P[x].map((p,h)=>a*p+b*P[z][h]-d*P[y][h]));stats.interpolation++;}
 for(let x of A[i].E)for(let y of A[j].I)for(let z of A[k].E){R.push(P[y].map((p,h)=>d*p-a*P[x][h]-b*P[z][h]));stats.interpolation++;}
 }
 return {R,plus,minus,stats};
}
function shellExact(input){let S=shellStock(input),T=[[],[],[]],stats={within:0,interpolation:0,positiveSlope:0,negativeSlope:0},classes={rank0:0,rank1:0,rank2:0,rank3:0,zero:0},n=S.P.length;
 function test(R){if(R.some(r=>r.every(x=>!x)))classes.zero++;else if(!R.length)classes.rank0++;else{let a=R[0],b=R.find(r=>cross(a,r).some(x=>!!x));if(!b)classes.rank1++;else if(R.some(r=>dot(cross(a,b),r)!==0n))classes.rank3++;else classes.rank2++;}return coneStrictAny(R);}
 for(let K of C(n,3)){let W=shellRows(S,K),m=mask(K);for(let k of Object.keys(stats))stats[k]+=W.stats[k];let V=[test(W.R.concat(W.plus)),test(W.R.concat(W.minus)),test(W.R)];assert(V[2]===(V[0]||V[1]),'generalized trace exactly union signed traces');for(let i=0;i<3;i++)if(V[i])T[i].push(m);}
 T=T.map(x=>x.sort((a,b)=>a-b));let R=twoSidedPhysical(S.P);assert(JSON.stringify(T[0])===JSON.stringify(R.inside)&&JSON.stringify(T[1])===JSON.stringify(R.outside)&&JSON.stringify(T[2])===JSON.stringify(R.union),'actual sphere powers agree with shell Helly elimination');
 let safe=[];for(let t of T){let U=new Set(t),A=[];for(let F of C(16,5))if([...C(5,3)].every(K=>!U.has(mask(K.map(i=>F[i])))))A.push(mask(F));safe.push(A);}
 return {T,safe,stats,classes,physical:R.stats};
}