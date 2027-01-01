function popc(x){let n=0;while(x){x&=x-1;n++}return n}
const out={max_n:16,nondivisible_cases:0,feasible_start_banks:0,forcing_banks:0,periodic_orbits:0,equal_orbit_banks:0,balanced_controls:0,bound_fail:0,counts_by_n:[]};
for(let n=2;n<=out.max_n;n++){
 let row={n,cases:0,banks:0,forcing:0,orbits:0,equalities:0};
 for(let k=1;k<=n;k++){
  const r=Math.floor(n/k),s=n%k;if(s===0)continue;
  const p=Math.ceil(k/s),M=r*p+1,N=(1<<n),covered=Array.from({length:n},(_,h)=>{let m=0;for(let l=0;l<k;l++)m|=1<<((h-l+n)%n);return m});
  const can=new Uint8Array(N),cov=new Uint32Array(N);
  for(let holes=1;holes<N;holes++){const low=holes&-holes,idx=31-Math.clz32(low);cov[holes]=cov[holes^low]|covered[idx];if(popc(holes)===r)can[cov[holes]]=1;}
  for(let b=0;b<n;b++)for(let f=0;f<N;f++)if((f&(1<<b))===0&&can[f|(1<<b)])can[f]=1;
  row.cases++;out.nondivisible_cases++;row.banks+=N-1;out.feasible_start_banks+=N-1;
  for(let f=1;f<N;f++)if(!can[f]){
    row.forcing++;out.forcing_banks++;
    const starts=[];for(let i=0;i<n;i++)if(f&(1<<i))starts.push(i);
    const sz=starts.length;
    const adv=starts.map(i=>{for(let t=k;t<=n;t++)if(f&(1<<((i+t)%n)))return t;throw Error("advance")});
    const next=starts.map((i,j)=>starts.indexOf((i+adv[j])%n));
    for(let j=0;j<sz;j++){let x=j,tot=0;for(let t=0;t<r;t++){tot+=adv[x];x=next[x]}if(tot>=n)throw Error("greedy");}
    const state=new Uint8Array(sz);
    for(let j=0;j<sz;j++)if(!state[j]){
      let x=j;const seq=[],idx=new Map();
      while(!state[x]&&!idx.has(x)){idx.set(x,seq.length);seq.push(x);x=next[x]}
      if(idx.has(x)){
        const orb=seq.slice(idx.get(x)),m=orb.length,tot=orb.reduce((v,a)=>v+adv[a],0);
        if(tot%n!==0)throw Error("winding");const w=tot/n;
        if(r*w>=m||w*n<m*k||w<p||((w-1)*M<(p-1)*m))throw Error("orbit bound");
        row.orbits++;out.periodic_orbits++;
        if((w-1)*M===(p-1)*m){
          row.equalities++;out.equal_orbit_banks++;
          if(w!==p||m!==M)throw Error("equality ratio");
          const S=orb.map(a=>starts[a]).sort((a,b)=>a-b);
          const all_end=S.every((a,j)=>{const z=j+w-1;return S[z%m]+n*Math.floor(z/m)-a===k-1});
          if(all_end!==(s===1))throw Error("equality endpoint");
        }
      }
      for(const v of seq)state[v]=1;
    }
  }
  let bal=0;const B=Array.from({length:M},(_,j)=>Math.floor(j*n/M));for(const x of B)bal|=1<<x;
  if(can[bal])throw Error("balanced can hit");
  for(let j=0;j<M;j++){
    const gap=(q)=>B[(j+q)%M]+n*Math.floor((j+q)/M)-B[j];
    if(gap(p)<k||gap(p-1)>k-1)throw Error("balanced spacings");
  }
  out.balanced_controls++;
 }
 out.counts_by_n.push(row)
}
console.log(JSON.stringify(out));
