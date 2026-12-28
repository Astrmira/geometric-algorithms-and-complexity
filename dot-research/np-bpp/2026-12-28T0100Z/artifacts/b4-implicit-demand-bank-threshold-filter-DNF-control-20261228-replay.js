function run(){
 const bit=(x,i)=>(x>>i)&1,pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;},ids=n=>Array.from({length:n},(_,i)=>i),all=n=>Array.from({length:1<<n},(_,x)=>x);
 const pairs=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;},unary=(D,i)=>D.reduce((m,x)=>m|(1<<bit(x,i)),0),menu=(D,i,j)=>D.reduce((m,x)=>m|(1<<(2*bit(x,i)+bit(x,j))),0);
 const subset=(a,b)=>(a&~b)===0;
 function exact2(D,n){return all(n).filter(x=>ids(n).every(i=>bit(unary(D,i),bit(x,i)))&&pairs(n).every(([i,j])=>bit(menu(D,i,j),2*bit(x,i)+bit(x,j)))).length===D.length;}
 function lattice(D){const S=new Set(D);return D.every(a=>D.every(b=>S.has(a&b)&&S.has(a|b)));}
 const bad=[],filterStats=[];
 for(let n=1;n<=3;n++){
  let posets=0,costMaps=0,latticeFamilies=0,thresholdTests=0,safeThresholds=0,allSafe=0,gadgetTests=0,allSubmod=0;
  const P=pairs(n);
  for(let t=0;t<3**P.length;t++){
   let z=t,M=ids(n).map(i=>ids(n).map(j=>i===j));for(let [i,j] of P){let a=z%3;z=Math.floor(z/3);if(a===1)M[i][j]=true;if(a===2)M[j][i]=true;}
   if(!ids(n).every(i=>ids(n).every(j=>ids(n).every(k=>!(M[i][j]&&M[j][k])||M[i][k]))))continue;
   posets++;const D=all(n).filter(x=>ids(n).every(i=>ids(n).every(j=>!M[i][j]||!bit(x,i)||bit(x,j))));
   for(let t=1;t<4**D.length;t++){let z=t,K=[];for(let x of D){let c=z%4;z=Math.floor(z/4);if(c)K.push([x,c-1]);}
    costMaps++;let f=new Map(D.map(x=>[x,Math.min(...K.filter(([k,c])=>subset(k,x)).map(([k,c])=>c),999)])),F=D.filter(x=>f.get(x)<999);
    let least=K.some(([k,c])=>K.every(([p])=>subset(k,p))),lat=lattice(F);
    if(lat)latticeFamilies++;if(least!==lat)bad.push({kind:"filter",n,M,K,F});
    const times=[...new Set(K.map(([k,c])=>c))].sort((a,b)=>a-b),mins=[];let safe=true;
    for(let c of times){let C=K.filter(([k,w])=>w<=c),m=C.reduce((x,[k])=>x&k,(1<<n)-1),unique=C.some(([k])=>k===m),T=F.filter(x=>f.get(x)<=c);
      thresholdTests++;if(unique)safeThresholds++;else safe=false;if(unique!==lattice(T))bad.push({kind:"threshold",n,M,K,c,T,unique});
      mins.push(m);
    }
    const submod=lat&&F.every(a=>F.every(b=>f.get(a)+f.get(b)>=f.get(a&b)+f.get(a|b)));if(submod)allSubmod++;
    if(safe){allSafe++;if(!submod)bad.push({kind:"safe not submod",n,M,K});
      let Cmax=times[times.length-1],delta=times.slice(0,-1).map((c,i)=>times[i+1]-c);
      for(let U of D){
        if(subset(mins[mins.length-1],U)!==(f.get(U)<999))bad.push({kind:"hard",n,K,U});
        if(f.get(U)>=999)continue;let formula=Cmax-delta.reduce((s,d,j)=>s+(subset(mins[j],U)?d:0),0);
        let gadget=Math.min(...all(delta.length).filter(z=>delta.every((d,j)=>!bit(z,j)||subset(mins[j],U))).map(z=>Cmax-delta.reduce((s,d,j)=>s+(bit(z,j)?d:0),0)));
        gadgetTests++;if(formula!==f.get(U)||gadget!==f.get(U))bad.push({kind:"gadget",n,K,U,formula,gadget,f:f.get(U)});
      }
    }
   }
  }
  filterStats.push({n,posets,costMaps,latticeFamilies,thresholdTests,safeThresholds,allSafe,allSubmod,gadgetTests});
 }
 const dnfStats=[];
 function terms(n){const T=[{P:0,N:0}];for(let i=0;i<n;i++){T.push({P:1<<i,N:0},{P:0,N:1<<i});}for(let [i,j] of pairs(n))for(let a=0;a<2;a++)for(let b=0;b<2;b++)T.push({P:(a?1<<i:0)|(b?1<<j:0),N:(a?0:1<<i)|(b?0:1<<j)});return T;}
 function satTerm(x,t){return (x&t.P)===t.P&&(x&t.N)===0;}
 for(let n=1;n<=3;n++){
  const T=terms(n),banks=n<=2?all(T.length).map(m=>T.filter((_,i)=>bit(m,i))):Array.from({length:16},(_,b)=>b===0?[]:b===1?T:T.filter((_,i)=>(i*7+b*11)%17<b));
  let domains=0,cases=0,empty=0,bijunctive=0,pinChecks=0;
  for(let mask=1;mask<1<<(1<<n);mask++){
   const D=all(n).filter(x=>bit(mask,x));if(!exact2(D,n))continue;domains++;
   for(const K of banks){
    cases++;const F=D.filter(x=>K.some(k=>satTerm(x,k)));
    if(!F.length){empty++;continue;}
    function query(L){pinChecks++;return K.some(k=>D.some(x=>satTerm(x,k)&&L.every(([i,b])=>bit(x,i)===b)));}
    const U=ids(n).map(i=>[0,1].reduce((m,b)=>m|(query([[i,b]])?1<<b:0),0)),P=pairs(n),Q=P.map(([i,j])=>[0,1].reduce((m,a)=>m|[0,1].reduce((r,b)=>r|(query([[i,a],[j,b]])?1<<(2*a+b):0),0),0));
    const H=all(n).filter(x=>ids(n).every(i=>bit(U[i],bit(x,i)))&&P.every(([i,j],k)=>bit(Q[k],2*bit(x,i)+bit(x,j))));
    const fail=H.some(x=>K.every(k=>(x&k.P)!==k.P||(x&k.N)!==0)),pred=!fail,act=exact2(F,n);if(pred)bijunctive++;
    if(pred!==act||H.some(x=>!D.includes(x))||F.some(x=>!H.includes(x)))bad.push({kind:"DNF",n,D,K,F,H,pred,act});
   }
  }
  dnfStats.push({n,domains,banks:banks.length,cases,empty,bijunctive,pinChecks});
 }
 let cnfCases=0,unsat=0,width3Witnesses=0;
 for(let mask=0;mask<256;mask++){
   const K=all(3).filter(x=>bit(mask,x)).map(x=>({P:x,N:7^x}));K.push({P:8,N:0},{P:16,N:0},{P:32,N:0});
   const D=all(6).filter(x=>K.some(k=>satTerm(x,k))),F=all(3).filter(x=>!bit(mask,x)),isUnsat=F.length===0;cnfCases++;if(isUnsat)unsat++;
   if(!ids(6).every(i=>unary(D,i)===3)||!pairs(6).every(([i,j])=>menu(D,i,j)===15)||exact2(D,6)!==isUnsat)bad.push({kind:"width3",mask,D,F});
   for(let x of all(6)){const eligible=K.map((k,i)=>satTerm(x,k)?i:-1).filter(i=>i>=0);if(eligible.length){width3Witnesses++;let y=1<<eligible[0];if(pop(y)%2!==1||!K.every((k,i)=>!bit(y,i)||satTerm(x,k)))bad.push({kind:"selector",mask,x});}else if(D.includes(x))bad.push({kind:"selector false",mask,x});}
 }
 const K=[[7,1],[6,3],[4,5]],positive=all(3).map(x=>({x,cost:Math.min(...K.filter(([k])=>subset(k,x)).map(([k,c])=>c),999)}));
 return {filterStats,dnfStats,cnfCases,unsat,width3Witnesses,positive,badCount:bad.length,bad:bad.slice(0,10)};
}
console.log(JSON.stringify(run(),null,2));
