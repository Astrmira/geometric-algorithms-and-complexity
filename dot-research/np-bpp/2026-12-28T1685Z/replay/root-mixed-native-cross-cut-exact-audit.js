function crossCutAudit(tests=60,seed=0xe20b9d31){
 let st=seed>>>0;function rng(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const mod=(a,p)=>(a%p+p)%p,rank=(A,p)=>{let B=A.map(r=>r.slice()),r=0,n=B[0]?.length??0;for(let j=0;j<n;j++){let k=B.findIndex((x,i)=>i>=r&&x[j]);if(k<0)continue;[B[r],B[k]]=[B[k],B[r]];let c=B[r][j];for(let i=r+1;i<B.length;i++)if(B[i][j]){let t=B[i][j];B[i]=B[i].map((x,k)=>mod(c*x-t*B[r][k],p))}r++}return r};
 const mk=(d,p)=>({c:rng(p),l:Array.from({length:d},()=>rng(p)),Q:Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>j<i?rng(p):0))});
 function value(q,v,p){let z=q.c;for(let i=0;i<v.length;i++){z+=q.l[i]*v[i];for(let j=0;j<i;j++)z+=q.Q[i][j]*v[i]*v[j]}return mod(z,p)}
 function exactSumUpdate(a,b,t){const s=b?-1n:1n;if(t===0)a[0]+=s;else if(t===1)a[1]+=s;else{a[0]-=s;a[1]-=s}}
 const norm=a=>a[0]*a[0]-a[0]*a[1]+a[1]*a[1],bound=(a,L,r,bn,bd)=>norm(a)*BigInt(bd)**BigInt(r)<=BigInt(L)**2n*BigInt(bn)**BigInt(r);
 let totals={tests,policies:0,fixedMarginals:0,boundChecks:0,strictNonzero:0,positiveRank2:0,positiveRank3:0,maxRank2:0,maxRank3:0,completeControls:[]};
 for(let t=0;t<tests;t++){
 const a=4+rng(4),b=2+rng(3),q2=mk(a+2*b,2),q3=mk(a+b,3),cut2=Math.floor(a/2),cut3=Math.floor(b/2),A2=Array.from({length:a-cut2},(_,i)=>q2.Q[cut2+i].slice(0,cut2)),A3=Array.from({length:b-cut3},(_,i)=>q3.Q[a+cut3+i].slice(a,a+cut3)),r2=rank(A2,2),r3=rank(A3,3);
 totals.positiveRank2+=Number(r2>0);totals.positiveRank3+=Number(r3>0);totals.maxRank2=Math.max(totals.maxRank2,r2);totals.maxRank3=Math.max(totals.maxRank3,r3);
 const X=2**a,Z=3**b,S=[0n,0n],sX=Array.from({length:X},()=>[0n,0n]),sZ=Array.from({length:Z},()=>[0n,0n]);
 for(let i=0;i<X;i++){let x=Array.from({length:a},(_,j)=>i>>j&1);for(let k=0;k<Z;k++){let v=k,z=Array.from({length:b},()=>{let r=v%3;v=Math.floor(v/3);return r}),y=z.flatMap(r=>[Number(r===1),Number(r===2)]);let n2=value(q2,x.concat(y),2),n3=value(q3,x.concat(z),3);for(let A of [S,sX[i],sZ[k]])exactSumUpdate(A,n2,n3);totals.policies++;}}
 // binary row norm: ((1+sqrt3/2)/2)^r2 < (14/15)^r2; ternary (7/9)^r3.
 if(!bound(S,X*Z,r2,14,15)||!bound(S,X*Z,r3,7,9))throw Error("mixed bound");
 totals.boundChecks+=2;for(let a0 of sX){if(!bound(a0,Z,r3,7,9))throw Error("ternary conditional");totals.boundChecks++;totals.fixedMarginals++}for(let a0 of sZ){if(!bound(a0,X,r2,14,15))throw Error("binary conditional");totals.boundChecks++;totals.fixedMarginals++}if(norm(S)>0)totals.strictNonzero++;
 }
 for(const d of [4,6,8,10,12]){let B=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>Number(i!==j)));let max=0;for(let m=1;m<(1<<d)-1;m++){let U=Array.from({length:d},(_,i)=>i).filter(i=>m>>i&1),V=Array.from({length:d},(_,i)=>i).filter(i=>!(m>>i&1));max=Math.max(max,rank(U.map(i=>V.map(j=>B[i][j])),2))}if(rank(B,2)!==d||max!==1)throw Error("complete control");totals.completeControls.push({d,fullRank:rank(B,2),maxCutRank:max})}
 return totals;
}
if(typeof require!=="undefined")console.log(JSON.stringify(crossCutAudit(),null,2));