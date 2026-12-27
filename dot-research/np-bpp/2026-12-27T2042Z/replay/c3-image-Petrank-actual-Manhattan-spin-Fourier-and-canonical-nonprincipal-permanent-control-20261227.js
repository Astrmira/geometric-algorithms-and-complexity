// Fixed t2/t4 semantic truth weights vs squarefree Fourier DP;
// fixed t2 canonical pseudoforest skeleton grouping vs every residual permanent.
// No physical raw auxiliary partition count.
function grid(t){
  const n=t*t,adj=Array.from({length:n},()=>[]),id=(i,j)=>i*t+j;
  for(let i=0;i<t;i++)for(let j=0;j<t-1;j++){
    const a=id(i,j),b=id(i,j+1); if(i%2===0)adj[a].push(b);else adj[b].push(a);
  }
  for(let i=0;i<t-1;i++)for(let j=0;j<t;j++){
    const a=id(i,j),b=id(i+1,j);if(j%2===0)adj[b].push(a);else adj[a].push(b);
  }
  return adj;
}
const out=[];
for(const t of [2,4]){
  const adj=grid(t),n=t*t,lim=1<<n,f=adj.filter(a=>a.length===1).length;
  let Zs=0n,Fs=0n;
  const obs=[0,t-1,n-1],mask=obs.reduce((a,j)=>a|(1<<j),0);
  let powers=Array(lim).fill(0n);powers[0]=1n;
  for(let i=0;i<n;i++){
    const next=powers.map(x=>x*2n);
    for(let j of adj[i]){
      const m=(1<<i)|(1<<j);
      for(let q=0;q<lim;q++)if(powers[q])next[q^m]-=powers[q];
    }
    powers=next;
  }
  const query=[];
  for(let a=0;a<8;a++){
    let m=0;for(let j=0;j<3;j++)if((a>>j)&1)m|=1<<obs[j];
    query.push({mask:m,coeff:String(powers[m])});
  }
  for(let w=0;w<lim;w++){
    let W=1n;
    for(let i=0;i<n;i++){
      let d=0;for(let j of adj[i])d+=((w>>i)^(w>>j))&1;
      W*=BigInt(2*d+2-adj[i].length);
    }
    Zs+=W;if(!(w&mask))Fs+=W;
  }
  if(Zs!==powers[0]*BigInt(lim))throw Error('partition mismatch');
  const num=query.reduce((s,x)=>s+BigInt(x.coeff),0n);
  if(Fs*8n!==num*BigInt(lim))throw Error('false event mismatch');
  out.push({t,n,f,Z:String(Zs*(1n<<BigInt(f))/(1n<<BigInt(n))),
    F:String(Fs*(1n<<BigInt(f))/(1n<<BigInt(n))),query});
}
// Every selected monomial graph for the scaled t=2 directed cycle,
// not an enumeration of owner policies with external terminal options.
const n=4,arcs=[[0,1],[1,3],[3,2],[2,0]],groups=new Map();
for(let z=0;z<16;z++){
  const E=arcs.filter((_,i)=>(z>>i)&1),inD=Array(n).fill(0),outD=Array(n).fill(0);
  for(const [u,v] of E){outD[u]++;inD[v]++;}
  let S=0,H=0;
  for(let i=0;i<n;i++){
    if((inD[i]+outD[i])%2)S|=1<<i;
    if((inD[i]+outD[i])%2 || !((inD[i]===0&&outD[i]===0)||(inD[i]===1&&outD[i]===1)))H|=1<<i;
  }
  const F=E.filter(([u,v])=>((H>>u)&1)||((H>>v)&1)),key=JSON.stringify([S,H,F]);
  const g=groups.get(key)||{S,H,F,total:0n,count:0};
  g.total+=(-1n)**BigInt(E.length)*2n**BigInt(n-E.length);g.count++;groups.set(key,g);
}
const vals=[];
for(const g of groups.values()){
  const {S,H,F}=g,inD=Array(n).fill(0),outD=Array(n).fill(0);
  for(const [u,v] of F){outD[u]++;inD[v]++;}
  let pref=(-1n)**BigInt(F.length);const rows=[],cols=[];
  for(let i=0;i<n;i++)if((H>>i)&1){if(!outD[i])pref*=2n;}
  else {if(!outD[i])rows.push(i);if(!inD[i])cols.push(i);}
  function per(R,C){
    if(!R.length)return C.length?0n:1n;
    let a=0n;
    for(let j=0;j<C.length;j++){
      const u=R[0],v=C[j],w=u===v?2n:arcs.some(([x,y])=>x===u&&y===v)?-1n:0n;
      if(w)a+=w*per(R.slice(1),C.filter((_,i)=>i!==j));
    }
    return a;
  }
  const got=pref*per(rows,cols);if(got!==g.total)throw Error('skeleton mismatch');
  vals.push({S,H,F,rows,cols,got:String(got),terms:g.count});
}
const result={out,groups:groups.size,nonprincipal:vals.filter(v=>JSON.stringify(v.rows)!==JSON.stringify(v.cols)).length,
  multiterm:vals.filter(v=>v.terms>1).length,vals};
console.log(JSON.stringify(result,null,2));
