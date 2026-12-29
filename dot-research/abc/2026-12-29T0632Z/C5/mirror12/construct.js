function run(H=5){
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const det=A=>!A.length?1n:A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(row=>row.filter((_,i)=>i!==j))),0n);
const fit=(A,v)=>{let d=det(A);if(!d)return null;let co=A[0].map((_,j)=>det(A.map((row,i)=>row.map((x,k)=>k===j?v[i]:x))));return d<0n?{d:-d,c:co.map(v=>-v)}:{d,c:co}};
const pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
const ids=n=>[0,1,2,3,4,5].filter(i=>n>>i&1),P=[[-6,-4,5],[6,-4,9],[-1,7,3],[-2,-1,-4],[2,-1,-2],[0,2,-4]].map(row=>row.map(BigInt));
H=BigInt(H);const abs=q=>q<0n?-q:q;const U=P.map(([x,y,z])=>[x,y,z+H]),Z=[...U,...U.map(([x,y,z])=>[x,y,-z])],AA=P.map(p=>[1n,...p]);
const score=(p,c,d)=>dot([1n,...p],c)-d*dot(p,p);const fullMask=(c,d)=>{let m=0;for(let i=0;i<12;i++){let s=score(Z[i],c,d);if(!s)return -1;if(s>0n)m|=1<<i}return m};
let bank=new Map,local=new Set;
for(let f=0;f<64;f++)if(pc(f)===4){
 const I=ids(f),MM=I.map(i=>AA[i]),base=I.map(i=>dot(P[i],P[i])),F=fit(MM,base);if(!F)throw Error('not GP');
 let positives=0;for(let i=0;i<6;i++)if(!(f>>i&1)){let s=score(P[i],F.c,F.d);if(!s)throw Error('5 cosph');if(s>0n)positives|=1<<i}
 for(let sub=f;;sub=(sub-1)&f){let s=sub|positives;if(pc(s)===3)local.add(s);if(pc(s)===3&&!bank.has(s)){
 for(let den=1n;den<=1048576n;den*=2n){
 const v=base.map((v,j)=>den*v+(sub>>I[j]&1?1n:-1n)),Q=fit(MM,v),D=Q.d*den,cc=Q.c.slice();
 // Original L(p)-||p||² -> L(p-H e3)-||p-H e3||²
 cc[0]-=Q.c[3]*H+D*H*H;cc[3]+=2n*D*H;
 if(fullMask(cc,D)===s){bank.set(s,[cc,D]);let rr=[cc[0],cc[1],cc[2],-cc[3]];if(fullMask(rr,D)!==(s<<6))throw Error('mirror mismatch');bank.set(s<<6,[rr,D]);break}
 }
 }if(!sub)break}
}
const pure=bank.size;
const F2=U.map(([x,y])=>[1n,x,y]),W=U.map(p=>dot(p,p)),tri=[],adj=Array(6).fill(0);
for(let m=0;m<64;m++)if(pc(m)===3){let I=ids(m),MM=I.map(i=>F2[i]),base=I.map(i=>W[i]),F=fit(MM,base);if(!F)continue;
 if(ids(m^63).some(i=>dot(F2[i],F.c)-F.d*W[i]>=0n))continue;tri.push(m);
 for(let i of I)for(let j of I)if(i!==j){adj[i]|=1<<j;for(let sign of [-1n,1n]){
 let target=(1<<i)|(1<<(6+i))|(1<<(sign>0n?j:j+6));if(bank.has(target))continue;
 for(let den=1n;den<=1048576n;den*=2n){
 let v=base.map((w,k)=>den*w+(I[k]===i?2n:I[k]===j?0n:-2n));let Q=fit(MM,v),D=Q.d*den;
 let g=4n*U.reduce((s,p)=>p[2]>s?p[2]:s,0n);
 let cc=[g*Q.c[0],g*Q.c[1],g*Q.c[2],sign*Q.d],DD=D*g;if(fullMask(cc,DD)===target){bank.set(target,[cc,DD]);break}
 }
 } }
}
let uncovered=[],fiveSafeUpper=0;
for(let m=0;m<4096;m++)if((pc(m)===5||pc(m)===6)&&![...bank.keys()].some(w=>(w&m)===w)){if(pc(m)===6)uncovered.push(m);else fiveSafeUpper++}
const missing=[...Array(64).keys()].filter(m=>pc(m)===3&&!local.has(m));
return {height:Number(H),upperExactTripleCount:local.size,upperMissing:missing,pureWitnesses:pure,lowerTriangles:tri,midplaneAdjacency:adj,mixedWitnesses:bank.size-pure,sphereWitnesses:bank.size,coveredSix:924-uncovered.length,uncoveredSix:uncovered,possibleSafeFive:fiveSafeUpper,
coefficientPeak:Math.max(...[...bank.values()].flatMap(([c,d])=>[...c,d].map(x=>Number(abs(x))))),testSiteSigns:bank.size*12,
witnesses:[...bank.entries()].map(([m,[c,d]])=>[m,c.map(String),String(d)])}
}
if(typeof module!=='undefined'&&!module.parent){let result=run();delete result.witnesses;console.log(JSON.stringify(result,null,2));}