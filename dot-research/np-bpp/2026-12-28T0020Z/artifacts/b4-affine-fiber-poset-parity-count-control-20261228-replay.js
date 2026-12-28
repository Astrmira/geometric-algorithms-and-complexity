function run(){
  const bit=(x,i)=>(x>>i)&1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
  const pairs=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;};
  const unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0),menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0);
  function exact2(D,n){return all(n).filter(x=>allIndices(n).every(i=>(unary(D,i)>>bit(x,i))&1)&&pairs(n).every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;}
  const all=n=>Array.from({length:1<<n},(_,x)=>x),allIndices=n=>Array.from({length:n},(_,i)=>i);
  function lattice(D){const S=new Set(D);return D.every(a=>D.every(b=>S.has(a&b)&&S.has(a|b)));}
  const bad=[],posetStats=[];
  for(let n=1;n<=4;n++){
    const P=pairs(n);let posets=0,parityFibers=0,safeParity=0,countCells=0,safeCounts=0,cutTests=0;
    for(let t=0;t<3**P.length;t++){
      let a=t,M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));
      for(const [i,j] of P){let d=a%3;a=Math.floor(a/3);if(d===1)M[i][j]=true;if(d===2)M[j][i]=true;}
      if(!allIndices(n).every(i=>allIndices(n).every(j=>allIndices(n).every(k=>!(M[i][j]&&M[j][k])||M[i][k]))))continue;
      posets++;
      const D=all(n).filter(x=>allIndices(n).every(i=>allIndices(n).every(j=>!M[i][j]||!bit(x,i)||bit(x,j))));
      for(let S of all(n)){
        let pred=[true,true];
        for(const [u,v] of P)if(bit(S,u)&&bit(S,v)&&!M[u][v]&&!M[v][u]){
          const common=allIndices(n).some(w=>bit(S,w)&&!M[u][w]&&!M[w][u]&&!M[v][w]&&!M[w][v]);
          if(common){pred=[false,false];break;}
          const p=allIndices(n).filter(w=>bit(S,w)&&((u!==w&&M[u][w])||(v!==w&&M[v][w]))).length%2;
          pred[p^1]=false;
        }
        for(let b=0;b<2;b++){const F=D.filter(x=>pop(x&S)%2===b),act=lattice(F);parityFibers++;if(act)safeParity++;if(act!==pred[b]||(act&&F.length&&!exact2(F,n)))bad.push({kind:"parity lattice",n,M,S,b,F,pred:pred[b],act});}
        const proj=[...new Set(D.map(x=>x&S))],s=pop(S),levels=Array.from({length:s+1},(_,k)=>proj.filter(x=>pop(x)===k));
        for(let k=0;k<=s;k++){
          const ord=levels[k].filter(x=>allIndices(n).every(i=>!bit(x,i)||allIndices(n).every(j=>!bit(S,j)||bit(x,j)||M[j][i])));
          cutTests++;if((ord.length===1)!==(levels[k].length===1))bad.push({kind:"ordinal",n,M,S,k,ord,level:levels[k]});
        }
        for(let l=0;l<=s;l++)for(let u=l;u<=s;u++){
          const F=D.filter(x=>pop(x&S)>=l&&pop(x&S)<=u),act=lattice(F),pr=levels[l].length===1&&levels[u].length===1;
          countCells++;if(act)safeCounts++;
          if(act!==pr)bad.push({kind:"count lattice",n,M,S,l,u,F,act,pr});
          if(pr){const A=levels[l][0],B=levels[u][0],pins=D.filter(x=>(x&A)===A&&(x&S&~B)===0);if(pins.length!==F.length||pins.some(x=>!F.includes(x)))bad.push({kind:"count pins",n,M,S,l,u,A,B,F,pins});}
        }
      }
    }
    posetStats.push({n,posets,parityFibers,safeParity,countCells,safeCounts,cutTests});
  }
  function quotient(D,n){
    const reps=[],cls=Array(n).fill(-1),off=Array(n).fill(0),fixed=Array(n).fill(-1);
    for(let i=0;i<n;i++){const u=unary(D,i);if(u!==3){fixed[i]=u===1?0:1;continue;}for(let k=0;k<reps.length;k++){let r=reps[k],o=bit(D[0],i)^bit(D[0],r);if(D.every(x=>(bit(x,i)^bit(x,r))===o)){cls[i]=k;off[i]=o;break;}}if(cls[i]<0){cls[i]=reps.length;reps.push(i);}}
    return {reps,cls,off,fixed,R:[...new Set(D.map(x=>reps.reduce((a,i,j)=>a|(bit(x,i)<<j),0)))].sort((a,b)=>a-b)};
  }
  function option(D,n,S){
    if(!D.length)return 0;
    const q=quotient(D,n);let c=0,Q=0;
    for(let i=0;i<n;i++)if(bit(S,i)){if(q.fixed[i]>=0)c^=q.fixed[i];else{c^=q.off[i];Q^=1<<q.cls[i];}}
    return Q?3:1<<c;
  }
  function rankGF2(words,d){const B=Array(d).fill(0);let r=0;for(let x of words){for(let i=d-1;i>=0;i--)if(bit(x,i)){if(B[i])x^=B[i];else{B[i]=x;r++;break;}}}return r;}
  const hardStats=[];
  for(let n=1;n<=3;n++){
    let domains=0,rankTests=0,affineTests=0,assumptionQueries=0,fibers=0,empty=0,bijunctive=0;
    const A=[[]];for(let i=0;i<n;i++)for(let b=0;b<2;b++)A.push([[i,b]]);for(const [i,j] of pairs(n))for(let a=0;a<2;a++)for(let b=0;b<2;b++)A.push([[i,a],[j,b]]);
    for(let mask=1;mask<1<<(1<<n);mask++){
      const D=all(n).filter(x=>bit(mask,x));if(!exact2(D,n))continue;domains++;
      const q=quotient(D,n);rankTests++;if(rankGF2(q.R.map(x=>x^q.R[0]),q.reps.length)!==q.reps.length)bad.push({kind:"rank",n,D,q});
      for(let S of all(n)){
        affineTests++;
        const opts=A.map(L=>{const F=D.filter(x=>L.every(([i,b])=>bit(x,i)===b)),p=option(F,n,S),r=F.reduce((m,x)=>m|(1<<(pop(x&S)%2)),0);assumptionQueries++;if(p!==r)bad.push({kind:"parity option",n,D,S,L,p,r});return p;});
        for(let b=0;b<2;b++){
          fibers++;
          const F=D.filter(x=>pop(x&S)%2===b);
          if(!(opts[0]&(1<<b))){empty++;if(F.length)bad.push({kind:"empty",n,D,S,b});continue;}
          const H=all(n).filter(x=>A.every((L,j)=>!L.every(([i,v])=>bit(x,i)===v)||(opts[j]&(1<<b))));
          const pred=!(option(H,n,S)&(1<<(1-b))),actual=exact2(F,n);
          if(pred)bijunctive++;
          if(pred!==actual||H.some(x=>!D.includes(x))||F.some(x=>!H.includes(x))||(pred&&H.length!==F.length))bad.push({kind:"fiber",n,D,S,b,F,H,pred,actual});
        }
      }
    }
    hardStats.push({n,domains,rankTests,affineTests,assumptionQueries,fibers,empty,nonemptyBijunctive:bijunctive});
  }
  return {posetStats,hardStats,bad};
}
console.log(JSON.stringify(run(),null,2));
