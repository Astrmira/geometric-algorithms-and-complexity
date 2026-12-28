function run(){
  const bit=(x,i)=>(x>>i)&1;
  const Pairs=n=>{let p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p;};
  const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
  const menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0),unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0);
  function exact2(D,n){return Array.from({length:1<<n},(_,x)=>x).filter(x=>Array.from({length:n},(_,i)=>i).every(i=>(unary(D,i)>>bit(x,i))&1)&&Pairs(n).every(([i,j])=>(menu(D,i,j)>>(2*bit(x,i)+bit(x,j)))&1)).length===D.length;}
  function gauges(D,n,cost){const ok=[];for(let g=0;g<1<<n;g++){const Y=D.map(x=>x^g),S=new Set(Y);let yes=true;outer:for(let a of Y)for(let b of Y){let m=a&b,j=a|b;if(!S.has(m)||!S.has(j)||cost(a^g)+cost(b^g)<cost(m^g)+cost(j^g)){yes=false;break outer;}}if(yes)ok.push(g);}return ok;}
  function quotient(D,n){
    const reps=[],cls=Array(n).fill(-1),off=Array(n).fill(0);
    for(let i=0;i<n;i++){if(unary(D,i)!==3)continue;for(let k=0;k<reps.length;k++){let r=reps[k],o=bit(D[0],i)^bit(D[0],r);if(D.every(x=>(bit(x,i)^bit(x,r))===o)){cls[i]=k;off[i]=o;break;}}if(cls[i]<0){cls[i]=reps.length;reps.push(i);}}
    return {reps,cls,off,R:[...new Set(D.map(x=>reps.reduce((a,i,j)=>a|(bit(x,i)<<j),0)))].sort((a,b)=>a-b)};
  }
  function agg(n,q,C){const P=Pairs(n),RP=Pairs(q.reps.length),Q=RP.map(()=>0);for(let h=0;h<P.length;h++){const [i,j]=P[h];let a=q.cls[i],b=q.cls[j];if(a<0||b<0||a===b)continue;if(a>b)[a,b]=[b,a];const t=RP.findIndex(([u,v])=>u===a&&v===b);Q[t]+=C[h]*((q.off[i]^q.off[j])?-1:1);}return Q;}
  function strong(D,d,cost,S){for(const a of new Set(D.map(x=>x&S))){if(!gauges(D.filter(x=>(x&S)===a),d,cost).length)return false;}return true;}
  const stats=[],bad=[];
  for(let n=1;n<=3;n++){
    let domains=0,readouts=0,readoutValid=0,chainReadouts=0,chainFibers=0,chainGaugeTests=0,parityFibers=0,strongTransitions=0;
    for(let mask=1;mask<1<<(1<<n);mask++){
      const D=Array.from({length:1<<n},(_,x)=>x).filter(x=>(mask>>x)&1);if(!exact2(D,n))continue;domains++;
      const hg=gauges(D,n,()=>0);
      for(let h=0;h<1<<D.length;h++){
        const E=D.map((x,i)=>x|(bit(h,i)<<n));
        const alias= h===0||h===(1<<D.length)-1||Array.from({length:n},(_,i)=>i).some(i=>[0,1].some(b=>D.every((x,j)=>bit(h,j)===(bit(x,i)^b))));
        const predicted=hg.length>0&&alias,actual=gauges(E,n+1,()=>0).length>0;readouts++;if(actual)readoutValid++;if(actual!==predicted)bad.push({kind:"readout",n,D,h,alias,actual,predicted});
      }
      const q=quotient(D,n),d=q.reps.length,R=q.R,hardG=gauges(R,d,()=>0);
      // Local chain readout tests for all subsets of free representatives; empty subset included.
      for(let S=0;S<1<<d;S++){
        const local=[...new Set(R.map(x=>x&S))],chain=Array.from({length:1<<d},(_,g)=>g).some(g=>{const Y=local.map(x=>(x^g)&S);return Y.every(a=>Y.every(b=>(a&b)===a||(a&b)===b));});
        if(!chain)continue;
        for(let h=0;h<1<<local.length;h++){
          chainReadouts++;
          for(let b=0;b<2;b++){
            const F=R.filter(x=>bit(h,local.indexOf(x&S))===b);if(!F.length)continue;chainFibers++;
            if(!exact2(F,d))bad.push({kind:"chain 2CNF",n,D,S,h,b,F});
            const ig=new Set(gauges(F,d,()=>0));for(const g of hardG){chainGaugeTests++;if(!ig.has(g))bad.push({kind:"chain gauge",n,D,S,h,b,g,F});}
          }
        }
      }
      const P=Pairs(n),RP=Pairs(d);
      for(let t=0;t<3**P.length;t++){
        let a=t,C=[];for(let i=0;i<P.length;i++){C.push(a%3-1);a=Math.floor(a/3);}const Q=agg(n,q,C),cost=x=>RP.reduce((s,[i,j],h)=>s+Q[h]*bit(x,i)*bit(x,j),0);
        const originals=Array.from({length:1<<d},(_,S)=>S).filter(S=>strong(R,d,cost,S));
        for(const [u,v] of RP)if(pop(menu(R,u,v))===3){
          for(let b=0;b<2;b++){const F=R.filter(x=>(bit(x,u)^bit(x,v))===b);if(!F.length)continue;parityFibers++;
            for(const S of originals){strongTransitions++;if(!strong(F,d,cost,S))bad.push({kind:"strong parity fiber",n,D,C,S,u,v,b});}
          }
        }
      }
    }
    stats.push({n,domains,readouts,readoutValid,chainReadouts,chainFibers,chainGaugeTests,parityFibers,strongTransitions});
  }
  const D4=[...Array(16).keys()];
  const F4=x=>Math.abs(bit(x,0)-bit(x,2))+Math.abs(bit(x,2)-bit(x,3))+Math.abs(bit(x,3)-bit(x,1))+Math.abs(bit(x,0)+bit(x,1)-1)+Math.abs(bit(x,0)-bit(x,1));
  const full={gauges:gauges(D4,4,F4),opt:Math.min(...D4.map(F4))};
  const branches=[0,1].map(b=>{const D=D4.filter(x=>(bit(x,0)^bit(x,1))===b);return {b,feasible:D,values:D.map(x=>F4(x)),opt:Math.min(...D.map(F4)),gauges:gauges(D,4,F4)};});
  if(!full.gauges.length||!branches[0].gauges.length||branches[1].gauges.length)bad.push({kind:"n4"});
  const chain=[0,2,3],ext=[0,6,3],chainCheck={chainGauge:gauges(chain,2,()=>0),augmented2CNF:exact2(ext,3),augmentedGauge:gauges(ext,3,()=>0),fibers:[0,1].map(b=>{const D=chain.filter(x=>(bit(x,0)^bit(x,1))===b);return {b,D,exact2:exact2(D,2),gauges:gauges(D,2,()=>0)};})};
  const other={arbitraryMajorityFiberGauge:gauges([3,5,6,7],3,()=>0),oddParityExact2:exact2([1,2,4,7],3)};
  return {stats,bad,examples:{n4:{full,branches},chainCheck,other}};
}
console.log(JSON.stringify(run(),null,2));
