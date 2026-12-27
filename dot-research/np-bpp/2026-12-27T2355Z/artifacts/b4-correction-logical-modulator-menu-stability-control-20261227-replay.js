function run(){
  const bit=(x,i)=>(x>>i)&1;
  const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
  const pairs=n=>{let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);return P;};
  const menu=(D,i,j)=>D.reduce((a,x)=>a|(1<<(2*bit(x,i)+bit(x,j))),0);
  const unary=(D,i)=>D.reduce((a,x)=>a|(1<<bit(x,i)),0);
  const fixed=(D,n)=>Array.from({length:n},(_,i)=>{const u=unary(D,i);return u===1?0:u===2?1:-1;});
  function quotient(D,n){
    const reps=[];
    for(let i=0;i<n;i++){
      if(unary(D,i)!==3)continue;
      if(!reps.some(r=>D.every(x=>(bit(x,i)^bit(x,r))===(bit(D[0],i)^bit(D[0],r)))))reps.push(i);
    }
    return {reps,R:[...new Set(D.map(x=>reps.reduce((a,i,h)=>a|(bit(x,i)<<h),0)))].sort((a,b)=>a-b)};
  }
  function exact2(D,n){
    const P=pairs(n);
    return Array.from({length:1<<n},(_,x)=>x).filter(x=>Array.from({length:n},(_,i)=>i).every(i=>(unary(D,i)>>bit(x,i))&1)&&P.every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;
  }
  const stats=[],bad=[];
  for(let n=1;n<=3;n++){
    let domains=0,partials=0,consistent=0,forceTests=0,pairTests=0;
    for(let S=1;S<1<<(1<<n);S++){
      const D=Array.from({length:1<<n},(_,x)=>x).filter(x=>(S>>x)&1);if(!exact2(D,n))continue;domains++;
      const {reps,R}=quotient(D,n), d=reps.length;
      for(let code=0;code<3**d;code++){
        let t=code, L=[];for(let i=0;i<d;i++){const v=t%3;t=Math.floor(t/3);if(v)L.push([i,v-1]);}
        partials++;
        const R1=R.filter(x=>L.every(([i,b])=>bit(x,i)===b));
        const pairwise=L.every(([i,b])=>R.some(x=>bit(x,i)===b))&&L.every(([i,b],j)=>L.slice(j+1).every(([k,c])=>(menu(R,i,k)>>(2*b+c))&1));
        if(pairwise!==(R1.length>0))bad.push({kind:"compatibility",n,D,L,R});
        if(!R1.length)continue;consistent++;
        const actual=fixed(R1,d),union=Array(d).fill(-1);
        for(const [i,b] of L){const F=fixed(R.filter(x=>bit(x,i)===b),d);for(let j=0;j<d;j++)if(F[j]>=0){if(union[j]>=0&&union[j]!==F[j])bad.push({kind:"conflicting force",n,D,L});union[j]=F[j];}}
        for(let j=0;j<d;j++){forceTests++;if(actual[j]!==union[j])bad.push({kind:"force",n,D,L,R,actual,union});}
        for(const [i,j] of pairs(d))if(actual[i]===-1&&actual[j]===-1){pairTests++;if(menu(R1,i,j)!==menu(R,i,j))bad.push({kind:"menu",n,D,L,R,i,j});}
      }
    }
    stats.push({n,domains,partials,consistent,forceTests,pairTests});
  }
  function switchCase(m){
    const n=1+3*m, a=i=>1+3*i,b=i=>2+3*i,c=i=>3+3*i, D=[];
    for(let x=0;x<1<<n;x++)if(Array.from({length:m},(_,i)=>i).every(i=>bit(x,0)<=bit(x,a(i))&&bit(x,0)+bit(x,b(i))>=1))D.push(x);
    const cost=x=>Array.from({length:m},(_,i)=>Math.abs(bit(x,a(i))+bit(x,b(i))-1)+Math.abs(bit(x,b(i))+bit(x,c(i))-1)+Math.abs(bit(x,c(i))+bit(x,a(i))-1)).reduce((s,v)=>s+v,0);
    const Q=new Set();for(let i=0;i<m;i++)for(const [u,v] of [[a(i),b(i)],[a(i),c(i)],[b(i),c(i)]])Q.add(u+","+v);
    function signGraph(F){
      const fx=fixed(F,n), E=[];
      for(const [i,j] of pairs(n))if(fx[i]===-1&&fx[j]===-1){const M=menu(F,i,j);if(pop(M)===3){let k=0;while((M>>k)&1)k++;E.push([i,j,1^(k>>1)^(k&1)]);}else if(M===15&&Q.has(i+","+j))E.push([i,j,1]);else if(M!==15)bad.push({kind:"unexpected alias",m,i,j,M});}
      let gauge=Array(n).fill(-1),balanced=true,comp=0;
      for(let i=0;i<n;i++)if(fx[i]===-1&&gauge[i]===-1){gauge[i]=0;comp++;let stack=[i];while(stack.length){const u=stack.pop();for(const [v,w,s] of E){const t=v===u?w:w===u?v:-1;if(t<0)continue;const r=gauge[u]^s;if(gauge[t]===-1){gauge[t]=r;stack.push(t);}else if(gauge[t]!==r)balanced=false;}}}
      return {fixed:fx,edges:E,balanced,components:comp};
    }
    const G=signGraph(D);
    let negativeTriangles=0;
    for(let i=0;i<m;i++){const ee=[[a(i),b(i)],[a(i),c(i)],[b(i),c(i)]].map(([u,v])=>G.edges.find(e=>e[0]===u&&e[1]===v));if(ee.every(e=>e)&&ee.reduce((s,e)=>s^e[2],0)===1)negativeTriangles++;}
    const branches=[0,1].map(v=>{const F=D.filter(x=>bit(x,0)===v),H=signGraph(F);return {pin:v,feasible:F.length,opt:Math.min(...F.map(cost)),fixedCount:H.fixed.filter(x=>x>=0).length,residualEdges:H.edges,balanced:H.balanced};});
    if(G.balanced||negativeTriangles!==m||branches.some(b=>!b.balanced||b.opt!==m))bad.push({kind:"switch",m});
    return {m,n,feasible:D.length,opt:Math.min(...D.map(cost)),rawParityEdgeCount:G.edges.length,rawBalanced:G.balanced,negativeDisjointTriangles:negativeTriangles,branches};
  }
  return {stats,bad,switch:Array.from({length:4},(_,i)=>switchCase(i+1))};
}
console.log(JSON.stringify(run(),null,2));
