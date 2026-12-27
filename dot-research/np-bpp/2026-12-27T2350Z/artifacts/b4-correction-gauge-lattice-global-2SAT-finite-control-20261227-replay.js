function run() {
  function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
  function bit(x,i){return (x>>i)&1;}
  function pairs(n){const p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p;}
  function domainData(n,D){
    const all=Array.from({length:1<<n},(_,x)=>x), P=pairs(n);
    const U=Array(n).fill(0),T=P.map(()=>0);
    for(const x of D){for(let i=0;i<n;i++)U[i]|=1<<bit(x,i);for(let h=0;h<P.length;h++){const [i,j]=P[h];T[h]|=1<<(2*bit(x,i)+bit(x,j));}}
    const hull=all.filter(x=>U.every((u,i)=>(u>>bit(x,i))&1)&&P.every(([i,j],h)=>(T[h]>>(2*bit(x,i)+bit(x,j)))&1));
    if(hull.length!==D.length)return null;
    const reps=[], cls=Array(n).fill(-1),off=Array(n).fill(0);
    for(let i=0;i<n;i++){
      if(U[i]!==3)continue;
      let found=false;
      for(let k=0;k<reps.length;k++){
        const r=reps[k],o=bit(D[0],i)^bit(D[0],r);
        if(D.every(x=>(bit(x,i)^bit(x,r))===o)){cls[i]=k;off[i]=o;found=true;break;}
      }
      if(!found){cls[i]=reps.length;off[i]=0;reps.push(i);}
    }
    const RP=pairs(reps.length), Rmenu=RP.map(([i,j])=>D.reduce((M,x)=>M|(1<<(2*bit(x,reps[i])+bit(x,reps[j]))),0));
    if(Rmenu.some(m=>pop(m)<3))throw Error("bad quotient");
    return {P,U,reps,cls,off,RP,Rmenu};
  }
  function coeffs(t,k){let C=[];for(let j=0;j<k;j++){C.push((t%3)-1);t=Math.floor(t/3);}return C;}
  function agg(data,C){
    let Q=data.RP.map(()=>0);
    for(let h=0;h<data.P.length;h++){const [i,j]=data.P[h];let a=data.cls[i],b=data.cls[j];if(a<0||b<0||a===b)continue;if(a>b)[a,b]=[b,a];const t=data.RP.findIndex(([p,q])=>p===a&&q===b);Q[t]+=C[h]*((data.off[i]^data.off[j])?-1:1);}
    return Q;
  }
  function predicted(n,data,Q,g){
    for(let i=0;i<n;i++)if(data.cls[i]>=0&&((bit(g,i)^data.off[i])!==bit(g,data.reps[data.cls[i]])))return false;
    for(let h=0;h<data.RP.length;h++){
      const [i,j]=data.RP[h],s=bit(g,data.reps[i])^bit(g,data.reps[j]),m=data.Rmenu[h];
      if(pop(m)===3){let k=0;while((m>>k)&1)k++;const a=k>>1,b=k&1;if(s!==(1^a^b))return false;}
      else if(Q[h]!==0&&s!==(Q[h]>0?1:0))return false;
    }
    return true;
  }
  function direct(n,D,C,P,g){
    const Y=D.map(x=>x^g),SetY=new Set(Y);
    function cost(y){const x=y^g;return P.reduce((s,[i,j],h)=>s+C[h]*bit(x,i)*bit(x,j),0);}
    for(let a of Y)for(let b of Y){const m=a&b,k=a|b;if(!SetY.has(m)||!SetY.has(k)||cost(a)+cost(b)<cost(m)+cost(k))return false;}
    return true;
  }
  const stats=[],bad=[];
  for(let n=1;n<=3;n++){
    let domains=0,objectives=0,tested=0,yesGauges=0,coefWithGauge=0,noGauge=0,maxClasses=0;
    for(let s=1;s<1<<(1<<n);s++){
      const D=Array.from({length:1<<n},(_,x)=>x).filter(x=>(s>>x)&1),data=domainData(n,D);
      if(!data)continue;domains++;maxClasses=Math.max(maxClasses,data.reps.length);
      for(let t=0;t<3**data.P.length;t++){
        const C=coeffs(t,data.P.length),Q=agg(data,C);objectives++;
        let has=false;
        for(let g=0;g<1<<n;g++){
          const a=direct(n,D,C,data.P,g),b=predicted(n,data,Q,g);tested++;if(a){yesGauges++;has=true;}if(a!==b&&bad.length<10)bad.push({n,D,C,g,direct:a,predicted:b});
        }
        if(has)coefWithGauge++;else noGauge++;
      }
    }
    stats.push({n,domains,domainCoefficientCases:objectives,gaugeTests:tested,validGauges:yesGauges,casesWithGauge:coefWithGauge,casesWithoutGauge:noGauge,maxClasses});
  }
  const examples=[];
  function ex(name,n,D,cost,coef){
    const data=domainData(n,D),Q=agg(data,coef);
    let gauges=[];
    for(let g=0;g<1<<n;g++){
      const Y=D.map(x=>x^g),sy=new Set(Y);
      let good=true;
      for(let a of Y)for(let b of Y){let m=a&b,j=a|b;if(!sy.has(m)||!sy.has(j)||cost(a^g)+cost(b^g)<cost(m^g)+cost(j^g))good=false;}
      if(good)gauges.push(g);
      if(good!==predicted(n,data,Q,g))bad.push({name,g,direct:good,predicted:predicted(n,data,Q,g)});
    }
    const values=D.map(x=>[x,cost(x)]),opt=Math.min(...values.map(v=>v[1]));
    examples.push({name,feasible:D,values,opt,gauges,classes:data.cls,offsets:data.off,aggregateCoefficients:Q,pairMenus:data.Rmenu});
  }
  ex("soft triangle",3,[0,1,2,3,4,5,6,7],x=>pairs(3).reduce((s,[i,j])=>s+Math.abs(bit(x,i)+bit(x,j)-1),0),[2,2,2]);
  ex("hard triangle",3,[3,5,6,7],x=>pop(x),[0,0,0]);
  ex("alias cancellation",3,[0,3,4,7],x=>Math.abs(bit(x,0)+bit(x,2)-1)+Math.abs(bit(x,1)-bit(x,2)),[0,2,-2]);
  return {stats,bad,examples};
}
console.log(JSON.stringify(run(),null,2));
