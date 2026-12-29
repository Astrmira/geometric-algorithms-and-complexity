function legalMixedSchurAudit(seed=0xe5a64c91,tests=120){
 let st=seed>>>0;function rng(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const mod=(a,p)=>(a%p+p)%p,rank=(A,p)=>{let B=A.map(r=>r.slice()),r=0,n=B[0]?.length??0;for(let j=0;j<n;j++){let k=B.findIndex((x,i)=>i>=r&&x[j]);if(k<0)continue;[B[r],B[k]]=[B[k],B[r]];let c=B[r][j];for(let i=r+1;i<B.length;i++)if(B[i][j]){let t=B[i][j];B[i]=B[i].map((x,k)=>mod(c*x-t*B[r][k],p))}r++}return r};
 function mk(d,p){let B=Array.from({length:d},()=>Array(d).fill(0));for(let i=0;i<d;i++)for(let j=0;j<i;j++)B[i][j]=B[j][i]=rng(p);return {B,l:Array.from({length:d},()=>rng(p)),c:rng(p)}}
 function value(q,v,p){let z=q.c;for(let i=0;i<v.length;i++){z+=q.l[i]*v[i];for(let j=0;j<i;j++)z+=q.B[i][j]*v[i]*v[j]}return mod(z,p)}
 const dot=(a,b,p)=>mod(a.reduce((s,v,i)=>s+v*b[i],0),p);
 function sumUpdate(a,b,t){const s=b?-1n:1n;if(t===0)a[0]+=s;else if(t===1)a[1]+=s;else{a[0]-=s;a[1]-=s}}
 const norm=a=>a[0]*a[0]-a[0]*a[1]+a[1]*a[1];
 let out={tests,policies:0,fullNormChecks:0,rankAtomChecks:0,rankAtomDomainChecks:0,maxCut2:0,maxCut3:0,localChecks:0};
 // Full legal pair coordinate embeddings in BOTH fields.
 for(let p of [2,3])for(let legal of [2,3]){let d=legal-1;for(let j=1;j<p**d;j++)for(let k=0;k<(5-p)**d;k++){let x=j,y=k,a=[],b=[];for(let l=0;l<d;l++){a.push(x%p);x=Math.floor(x/p);b.push(y%(5-p));y=Math.floor(y/(5-p))}let s=[0n,0n];for(let z=0;z<legal;z++){let u=z?a[z-1]:0,v=z?b[z-1]:0;sumUpdate(s,p===2?u:v,p===2?v:u)}if(100n*norm(s)>81n*BigInt(legal)**2n)throw Error("local .9 bound");out.localChecks++}}
 for(let t=0;t<tests;t++){
 const a=1+rng(4),b=1+rng(3),G=a+b,n2=a+2*b,n3=n2,group2=Array.from({length:n2},(_,i)=>i<a?i:a+Math.floor((i-a)/2)),mask=1+rng((1<<G)-2),U2=group2.map((g,i)=>mask>>g&1?i:-1).filter(x=>x>=0),V2=group2.map((g,i)=>mask>>g&1?-1:i).filter(x=>x>=0),U3=U2.slice(),V3=V2.slice();
 const q2=mk(n2,2),q3=mk(n3,3),A2=U2.map(i=>V2.map(j=>q2.B[i][j])),A3=U3.map(i=>V3.map(j=>q3.B[i][j])),r2=rank(A2,2),r3=rank(A3,3);out.maxCut2=Math.max(out.maxCut2,r2);out.maxCut3=Math.max(out.maxCut3,r3);
 let X=2**a,Z=3**b,L=X*Z,S=[0n,0n],P2=[],P3=[];for(let i=0;i<X;i++){let x=Array.from({length:a},(_,j)=>i>>j&1);for(let k=0;k<Z;k++){let v=k,z=Array.from({length:b},()=>{let r=v%3;v=Math.floor(v/3);return r}),y=z.flatMap(r=>[Number(r===1),Number(r===2)]),u=x.concat(y),w=x.concat(y);P2.push(u);P3.push(w);sumUpdate(S,value(q2,u,2),value(q3,w,3));out.policies++}}
 for(let r of [r2,r3]){if(norm(S)*200n**BigInt(2*r)>BigInt(L)**2n*199n**BigInt(2*r))throw Error("legal mixed Schur norm");out.fullNormChecks++}
 for(let [p,n,domain]of [[2,n2,P2],[3,n3,P3]]){let constraints=[],max=Math.min(n,5);for(let k=0;k<max*3&&constraints.length<max;k++){let row=Array.from({length:n},()=>rng(p));if(rank(constraints.concat([row]),p)>constraints.length)constraints.push(row)}
 for(let i=1;i<1<<constraints.length;i++){let R=constraints.filter((_,j)=>i>>j&1),s=R.length,counts=new Map();for(let v of domain){let z=R.map(a=>dot(a,v,p)).join("");counts.set(z,(counts.get(z)||0)+1);out.rankAtomDomainChecks++}let k=Math.max(...counts.values());if(BigInt(k)*3n**BigInt(s)>BigInt(L)*2n**BigInt(s))throw Error("constraint atom");out.rankAtomChecks++}}
 }
 return out;
}
if(typeof require!=="undefined")console.log(JSON.stringify(legalMixedSchurAudit(),null,2));