const text = x => console.log(JSON.stringify(x));

const pool=[];
for (let m=0;m<512;m++){
  const L=[0,0,0],R=[0,0,0];
  for(let a=0;a<3;a++)for(let c=0;c<3;c++)
    if(m>>>(3*a+c)&1)R[a]|=1<<c;else L[c]|=1<<a;
  if(L.includes(7)||R.includes(7))continue;
  const v=[m,0,0,0,0];
  for(let a=0;a<3;a++)for(let c=0;c<3;c++){
    const b=1<<(3*a+c);
    if((L[c]&(L[c]-1))===0){
      if(!L[c]||L[c]===(1<<a))v[1]|=b;
      if(!L[c]||L[c]!=(1<<a))v[4]|=b;
    }
    if((R[a]&(R[a]-1))===0){
      if(!R[a]||R[a]===(1<<c))v[3]|=b;
      if(!R[a]||R[a]!=(1<<c))v[2]|=b;
    }
  }
  pool.push(v);
}
const pc=Array.from({length:512},(_,i)=>i.toString(2).replaceAll("0","").length);
const score=(A,B,C)=>4*(pc[A[1]]+pc[A[3]])
  +pc[(A[1]^511)&(B[2]|C[2])]+pc[(A[3]^511)&(B[4]|C[4])];
let top=-1, count=0, mask, tested=0;
for(let i=0;i<pool.length;i++)for(let j=i;j<pool.length;j++)
for(let k=j;k<pool.length;k++){
 const A=pool[i],B=pool[j],C=pool[k],q=score(A,B,C)+score(B,C,A)+score(C,A,B);
 tested++;
 if(q>top){top=q;count=0;mask=[A[0],B[0],C[0]];}
 if(q===top)count++;
}
if(tested!==893200 || top!==72 || count!==1872)throw Error("unexpected routing totals");
text({legal:pool.length,tested,extra:top,maximizers:count,mask});
