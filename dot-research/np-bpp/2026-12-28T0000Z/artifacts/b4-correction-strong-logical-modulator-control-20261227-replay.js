function run(){
  const bit=(x,i)=>(x>>i)&1, pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
  const Pairs=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;};
  const menu=(D,i,j)=>D.reduce((a,x)=>a|(1<<(2*bit(x,i)+bit(x,j))),0);
  const unary=(D,i)=>D.reduce((a,x)=>a|(1<<bit(x,i)),0);
  const fixedMask=(D,n)=>Array.from({length:n},(_,i)=>i).reduce((m,i)=>m|(unary(D,i)!==3?1<<i:0),0);
  const forceMasks=(D,n)=>Array.from({length:n},(_,i)=>[0,1].map(b=>fixedMask(D.filter(x=>bit(x,i)===b),n)));
  function exact2(D,n){return Array.from({length:1<<n},(_,x)=>x).filter(x=>Array.from({length:n},(_,i)=>i).every(i=>(unary(D,i)>>bit(x,i))&1)&&Pairs(n).every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;}
  function quotient(D,n){
    const reps=[],cls=Array(n).fill(-1),off=Array(n).fill(0);
    for(let i=0;i<n;i++){
      if(unary(D,i)!==3)continue;
      for(let k=0;k<reps.length;k++){let r=reps[k],o=bit(D[0],i)^bit(D[0],r);if(D.every(x=>(bit(x,i)^bit(x,r))===o)){cls[i]=k;off[i]=o;break;}}
      if(cls[i]<0){cls[i]=reps.length;reps.push(i);}
    }
    const R=[...new Set(D.map(x=>reps.reduce((a,i,j)=>a|(bit(x,i)<<j),0)))].sort((a,b)=>a-b);
    return {reps,cls,off,R};
  }
  function aggregate(n,q,C){
    const P=Pairs(n),R=Pairs(q.reps.length),Q=R.map(()=>0);
    for(let h=0;h<P.length;h++){
      const [i,j]=P[h];let a=q.cls[i],b=q.cls[j];if(a<0||b<0||a===b)continue;if(a>b)[a,b]=[b,a];const t=R.findIndex(([u,v])=>u===a&&v===b);Q[t]+=C[h]*((q.off[i]^q.off[j])?-1:1);
    }return Q;
  }
  function graph(D,n,Q){
    const P=Pairs(n),E=[];
    for(let h=0;h<P.length;h++){const [i,j]=P[h],M=menu(D,i,j);if(pop(M)===3){let z=0;while((M>>z)&1)z++;E.push([i,j,1^(z>>1)^(z&1)]);}else if(M===15&&Q[h])E.push([i,j,Q[h]>0?1:0]);else if(M!==15)throw Error("not free quotient");}
    return E;
  }
  function triangles(E,n){
    const cyc=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){const T=[[a,b],[a,c],[b,c]].map(([u,v])=>E.find(e=>e[0]===u&&e[1]===v));if(T.every(e=>e)&&T.reduce((s,e)=>s^e[2],0)===1)cyc.push((1<<a)|(1<<b)|(1<<c));}return cyc;
  }
  function residualBad(E,n,F){
    const g=Array(n).fill(-1);
    for(let i=0;i<n;i++)if(!bit(F,i)&&g[i]===-1){g[i]=0;let st=[i];while(st.length){let u=st.pop();for(const [a,b,s] of E){let v=a===u?b:b===u?a:-1;if(v<0||bit(F,v))continue;let t=g[u]^s;if(g[v]<0){g[v]=t;st.push(v);}else if(g[v]!==t)return true;}}}
    return false;
  }
  function directStrong(D,n,E,S){
    const pat=[...new Set(D.map(x=>x&S))];
    for(const a of pat){const F=fixedMask(D.filter(x=>(x&S)===a),n);if(residualBad(E,n,F))return false;}
    return true;
  }
  function bothMask(R,C){
    return R.reduce((s,[a,b],i)=>s|((a&C)&&(b&C)?1<<i:0),0);
  }
  const stats=[],bad=[];
  for(let n=1;n<=3;n++){
    let caseCount=0,subsetTests=0,strongCount=0,unbalanced=0,acqTests=0;
    for(let mask=1;mask<1<<(1<<n);mask++){
      const D=Array.from({length:1<<n},(_,x)=>x).filter(x=>(mask>>x)&1);if(!exact2(D,n))continue;
      const q=quotient(D,n),d=q.reps.length,R=forceMasks(q.R,d),p=Pairs(n);
      for(let t=0;t<3**p.length;t++){
        let a=t,C=[];for(let h=0;h<p.length;h++){C.push(a%3-1);a=Math.floor(a/3);}
        const Q=aggregate(n,q,C),E=graph(q.R,d,Q),cycle=triangles(E,d);caseCount++;if(cycle.length)unbalanced++;
        const B=cycle.map(C=>bothMask(R,C));let truth=[];
        for(let S=0;S<1<<d;S++){
          const x=directStrong(q.R,d,E,S),y=B.every(M=>M&S);
          subsetTests++;if(x){truth.push(S);strongCount++;}if(x!==y)bad.push({kind:"criterion",n,D,C,S,x,y});
        }
        function find(S,k){
          const patterns=[...new Set(q.R.map(x=>x&S))];let witness=0;
          for(const a of patterns){const F=fixedMask(q.R.filter(x=>(x&S)===a),d);if(residualBad(E,d,F)){witness=cycle.find(C=>(C&F)===0)||0;if(!witness)throw Error("missing witness");break;}}
          if(!witness)return true;if(pop(S)===k)return false;
          const choices=bothMask(R,witness)&~S;
          for(let v=0;v<d;v++)if(bit(choices,v)&&find(S|1<<v,k))return true;
          return false;
        }
        for(let k=0;k<=d;k++){const a=truth.some(S=>pop(S)<=k),b=find(0,k);acqTests++;if(a!==b)bad.push({kind:"search",n,D,C,k,a,b});}
      }
    }
    stats.push({n,caseCount,subsetTests,strongCount,unbalanced,acqTests});
  }
  function example(m,strong){
    const n=1+3*m,a=i=>1+3*i,b=i=>2+3*i,c=i=>3+3*i,D=[];
    for(let x=0;x<1<<n;x++)if(Array.from({length:m},(_,i)=>i).every(i=>bit(x,0)<=bit(x,a(i))&&(!strong||bit(x,0)+bit(x,b(i))>=1)))D.push(x);
    const tp=new Set();for(let i=0;i<m;i++)for(const [u,v] of [[a(i),b(i)],[a(i),c(i)],[b(i),c(i)]])tp.add(u+","+v);
    const Q=Pairs(n).map(([i,j])=>tp.has(i+","+j)?2:0),E=graph(D,n,Q),R=forceMasks(D,n);
    const tri=Array.from({length:m},(_,i)=>(1<<a(i))|(1<<b(i))|(1<<c(i)));
    const sets=tri.map(C=>Array.from({length:n},(_,v)=>v).filter(v=>bit(bothMask(R,C),v)));
    const branchBalanced=[0,1].map(b=>!residualBad(E,n,R[0][b]));
    if(strong&&(!sets.every(S=>S.includes(0))||!branchBalanced.every(Boolean)))bad.push({kind:"strongExample",m});
    if(!strong&&(!sets.every((S,i)=>S.join(",")===[a(i),b(i),c(i)].join(","))||branchBalanced[0]||!branchBalanced[1]))bad.push({kind:"weakExample",m});
    return {m,strong,n,feasible:D.length,pin0Balanced:branchBalanced[0],pin1Balanced:branchBalanced[1],bothHitVarsPerDisjointTriangle:sets};
  }
  return {stats,bad,examples:[...Array.from({length:4},(_,i)=>example(i+1,true)),...Array.from({length:4},(_,i)=>example(i+1,false))]};
}
console.log(JSON.stringify(run(),null,2));
