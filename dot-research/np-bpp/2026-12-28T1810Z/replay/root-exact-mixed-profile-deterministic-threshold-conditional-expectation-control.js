function controls(){
 let st=0x4ae237;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
 function choices(qs){let a=[[]];for(let q of qs)a=a.flatMap(x=>Array.from({length:q},(_,i)=>x.concat(i)));return a}
 const root=(b,t)=>{let s=b?-1n:1n;t=mod(t,3);return t===0?[s,0n]:t===1?[0n,s]:[-s,-s]};
 const plus=(x,y)=>[x[0]+y[0],x[1]+y[1]],mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]-x[1]*y[1]];
 const dot=(x,y,p)=>mod(x.reduce((s,v,i)=>s+v*y[i],0),p);
 let tests=0,policies=0,profileCount=0,fourierChecks=0,positive=0,negative=0,ceChecks=0,actualGood=0,noiseTests=0;
 for(let t=0;t<48;t++){
  let n=4+rnd(3),q=Array.from({length:n},()=>2+rnd(2)),m2=1+rnd(2),m3=1+rnd(2),coords=[],group=[];
  for(let i=0;i<n;i++){coords.push([]);for(let j=1;j<q[i];j++){coords[i].push(group.length);group.push(i)}}
  let dim=group.length;
  function mk(p){let l=group.map(()=>rnd(p)),A=group.map((_,i)=>group.map((g,j)=>i<j&&g!==group[i]?rnd(p):0)),c=rnd(p);return x=>{let z=c+dot(l,x,p);for(let i=0;i<dim;i++)for(let j=i+1;j<dim;j++)z+=A[i][j]*x[i]*x[j];return mod(z,p)}}
  let B2=Array.from({length:m2},()=>mk(2)),B3=Array.from({length:m3},()=>mk(3));let P=choices(q),rows=P.map(a=>{let x=Array(dim).fill(0);for(let g=0;g<n;g++)if(a[g])x[coords[g][a[g]-1]]=1;return{a,s2:B2.map(f=>f(x)),s3:B3.map(f=>f(x))}});policies+=P.length;
  const qs=Array(m2).fill(2).concat(Array(m3).fill(3)),freq=choices(qs),T=freq.length;
  const sums=freq.map(f=>rows.reduce((z,r)=>plus(z,root(dot(f.slice(0,m2),r.s2,2),dot(f.slice(m2),r.s3,3))),[0n,0n]));
  // gamma=1/3^n (K clipped to ambient group count); tau=gamma/[8(n+1)].
  const tauDen=8n*BigInt(n+1)*3n**BigInt(n);
  let idx=0;
  for(let b of freq){let k=idx++;let a2=b.slice(0,m2),a3=b.slice(m2),good=r=>r.s2.every((z,i)=>z===a2[i])&&r.s3.every((z,i)=>z===a3[i]),num=rows.filter(good).length;
   let result=[0n,0n];for(let i=0;i<T;i++){let f=freq[i],w=root(dot(f.slice(0,m2),a2,2),-dot(f.slice(m2),a3,3));result=plus(result,mul(sums[i],w))}
   if(result[0]!==BigInt(T*num)||result[1]!==0n)throw Error("inverse char");fourierChecks++;profileCount++;
   // Use independently computed exact conditional numerators with adversarial +/-tau rational perturbation.
   const estimate=(prefix)=>{let A=rows.filter(r=>prefix.every((v,i)=>r.a[i]===v)),count=A.filter(good).length,den=BigInt(A.length),sign=(rnd(2)?1n:-1n);noiseTests++;return{z:BigInt(count)*tauDen+sign*den,d:den*tauDen,trueNum:count,trueDen:den}}
   let v=estimate([]),nonempty=v.z*2n*3n**BigInt(n)>v.d;if(nonempty!==Boolean(num))throw Error("threshold");
   if(!nonempty){negative++;continue}positive++;let pref=[];
   for(let g=0;g<n;g++){let best=null,mode=0;for(let a=0;a<q[g];a++){let z=estimate(pref.concat(a));if(!best||z.z*best.d>best.z*z.d){best=z;mode=a}}pref.push(mode);ceChecks++;if(!best.trueNum)throw Error("positive mass lost")}
   let r=rows.find(r=>r.a.every((x,i)=>x===pref[i]));if(!good(r))throw Error("witness");actualGood++;
  }
  tests++;
 }
 return{tests,policies,profileCount,fourierChecks,positive,negative,ceChecks,actualGood,noiseTests}
}if(typeof require!=="undefined")console.log(JSON.stringify(controls(),null,2));