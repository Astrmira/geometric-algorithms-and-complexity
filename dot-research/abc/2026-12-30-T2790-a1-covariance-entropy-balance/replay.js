function replay(){
  const assert=(v,m)=>{if(!v)throw Error(m)},abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},plus=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>Q(-x[0],x[1]),sub=(x,y)=>plus(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),sum=a=>a.reduce(plus,Q(0)),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},eq=(x,y)=>cmp(x,y)==0,sq=x=>mul(x,x),s=x=>x.map(String),dot=(u,v)=>sum(u.map((x,i)=>mul(x,v[i]))),diag=(u,v,L)=>sum(u.map((x,i)=>mul(mul(x,v[i]),L[i]))),scale=(v,c)=>v.map(x=>mul(x,c)),dist2=(u,v)=>sum(u.map((x,i)=>sq(sub(x,v[i]))));
  const record={dimensions:[],sharpBanks:[],counts:{physicalTests:0,correlations:0,derivativeChecks:0,weightedMatrixEntries:0,rotationChecks:0,entropyControls:0}};
  function physical(u,L,j){
    let q0=L.map((_,i)=>Q(i+1,1000*(L.length+1))),t=div(plus(Q(2),mul(Q(2),dot(q0,u))),dot(u,u)),p=scale(u,t),slack=sub(dist2(p,q0),dot(q0,q0));assert(cmp(slack,Q(0))>0&&eq(slack,mul(Q(2),t)),'positive true slack');assert(p.every((x,i)=>eq(div(mul(Q(2),x),slack),u[i])),'actual normalized normal');assert(!p.every((x,i)=>eq(x,q0[i])),'off-library');record.counts.physicalTests++;return p;
  }
  function rotate(v,i,j,t,sgn=1){
    let den=plus(Q(1),sq(t)),c=div(sub(Q(1),sq(t)),den),h=div(mul(Q(2*sgn),t),den),w=v.slice();w[i]=plus(mul(c,v[i]),mul(h,v[j]));w[j]=sub(mul(c,v[j]),mul(h,v[i]));return w;
  }
  function bank(d){
    let roots=Array.from({length:d},(_,i)=>BigInt(d-i)),L=roots.map(x=>Q(x*x)),vectors=[],weights=[],gradients=[],pairs=[],diagM=Array.from({length:d},()=>Q(0)),np=d*(d-1)/2;
    for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
      let id=pairs.length,u=Array.from({length:d},()=>Q(0)),v=u.slice();u[i]=Q(3,5n*roots[i]);u[j]=Q(4,5n*roots[j]);v[i]=Q(-5,13n*roots[i]);v[j]=Q(12,13n*roots[j]);let A=mul(mul(Q(2),sub(L[i],L[j])),mul(u[i],u[j])),B=neg(mul(mul(Q(2),sub(L[i],L[j])),mul(v[i],v[j])));assert(cmp(A,B)>0&&cmp(B,Q(0))>0,'asymmetric derivative pair');
      let p=div(B,plus(A,B)),q=div(A,plus(A,B));assert(eq(p,Q(125,294))&&eq(q,Q(169,294)),'exact Gibbs weights');
      assert(eq(plus(mul(p,sq(u[i])),mul(q,sq(v[i]))),div(Q(5,21),L[i])),'pair high-axis mass');assert(eq(plus(mul(p,sq(u[j])),mul(q,sq(v[j]))),div(Q(16,21),L[j])),'pair low-axis mass');
      let gu=Array.from({length:np},()=>Q(0)),gv=gu.slice();gu[id]=neg(A);gv[id]=B;
      vectors.push(u,v);weights.push(div(p,Q(np)),div(q,Q(np)));gradients.push(gu,gv);pairs.push({i,j,A:s(A),B:s(B),gibbsPlus:s(p),gibbsMinus:s(q)});
      for(let [w,g] of [[u,A],[v,neg(B)]]){
        for(let t of [Q(1,10),Q(1,100),Q(1,1000)]){
          let x=rotate(w,i,j,t),y=rotate(w,i,j,t,-1),num=div(sub(diag(x,x,L),diag(y,y,L)),mul(Q(4),t)),factor=div(sub(Q(1),sq(t)),sq(plus(Q(1),sq(t))));
          assert(eq(num,mul(g,factor)),'exact symmetric derivative');record.counts.derivativeChecks++;
        }
      }
    }
    assert(eq(sum(weights),Q(1)),'weights normalized');let points=vectors.map((u,i)=>{assert(eq(diag(u,u,L),Q(1)),'equal active variances');return physical(u,L,i)});
    for(let i=0;i<vectors.length;i++)for(let j=i+1;j<vectors.length;j++){let r=diag(vectors[i],vectors[j],L);assert(cmp(sq(r),Q(1))<0,'strict noncorrelation');assert(cmp(dist2(points[i],points[j]),Q(0))>0,'distinct actual sites');record.counts.correlations++}
    for(let i=0;i<d;i++)for(let j=0;j<d;j++){
      let e=sum(vectors.map((u,k)=>mul(weights[k],mul(u[i],u[j]))));if(i==j){let expected=div(Q(BigInt(d-1-i)*5n+BigInt(i)*16n,21n*BigInt(np)),L[i]);assert(eq(e,expected),'diagonal certificate');diagM[i]=e;if(i)assert(cmp(diagM[i-1],e)<0,'reverse distinct spectra')}
      else assert(eq(e,Q(0)),'diagonal mixed normal certificate');record.counts.weightedMatrixEntries++;
    }
    for(let k=0;k<np;k++){assert(eq(sum(gradients.map((g,j)=>mul(weights[j],g[k]))),Q(0)),'entropy zero moment');assert(cmp(sum(gradients.map(g=>g[k])),Q(0))<0,'uniform is not feasible');record.counts.entropyControls++}
    for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let t of [Q(1,3),Q(-2,5),Q(4,7)]){
      let vs=vectors.map(u=>{let v=rotate(u,i,j,t);return diag(v,v,L)}),max=vs.reduce((a,b)=>cmp(a,b)>=0?a:b);assert(cmp(max,Q(1))>0,'every witness nontrivial rotation loses robust margin');let mean=sum(vs.map((x,k)=>mul(x,weights[k])));assert(cmp(mean,Q(1))>0,'strict weighted trace gap');record.counts.rotationChecks++;
    }
    record.dimensions.push({dimension:d,spectrum:L.map(s),active:vectors.length,diagM:diagM.map(s),pairs});
  }
  for(let d=2;d<=8;d++)bank(d);
  function unit(t){let den=plus(Q(1),sq(t));return[div(mul(Q(2),t),den),div(sub(Q(1),sq(t)),den)]}
  for(let m of [2,3,5,10,20,40])for(let den of [1000,1000000,1000000000]){
    let L=[Q(4),Q(1)],us=[],vs=[],weights=[],vminus=unit(Q(-1,den));vminus[0]=div(vminus[0],Q(2));let B=neg(mul(Q(6),mul(vminus[0],vminus[1])));for(let h=1;h<m;h++){
      let u=unit(plus(Q(1,10),Q(h,20*m)));u[0]=div(u[0],Q(2));us.push(u);vs.push(mul(Q(6),mul(u[0],u[1])));
    }
    let avg=div(sum(vs),Q(m-1)),amin=vs.reduce((a,b)=>cmp(a,b)<0?a:b),total=div(B,plus(avg,B)),delta=div(B,plus(amin,B));assert(cmp(delta,Q(1,20))<0,'small positive mass');
    weights=Array(m-1).fill(div(total,Q(m-1)));weights.push(sub(Q(1),total));us.push(vminus);
    assert(eq(sum(vs.map((a,j)=>mul(a,weights[j])).concat([neg(mul(B,weights[m-1]))])),Q(0)),'strictly positive balancing distribution');assert(weights.every(x=>cmp(x,Q(0))>0),'positive');
    let M11=sum(us.map((u,k)=>mul(weights[k],sq(u[0])))),M22=sum(us.map((u,k)=>mul(weights[k],sq(u[1])))),M12=sum(us.map((u,k)=>mul(weights[k],mul(u[0],u[1]))));assert(eq(M12,Q(0))&&cmp(M11,M22)<0,'unique covariance maximargin certificate');
    us.forEach((u,j)=>{assert(eq(diag(u,u,L),Q(1)),'active');physical(u,L,j)});for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){assert(cmp(sq(diag(us[i],us[j],L)),Q(1))<0,'distinct facet');record.counts.correlations++}
    assert(cmp(mul(Q(den),B),Q(6))<0,'B vanishes with parameter');assert(cmp(amin,Q(1,4))>0,'uniform positive derivative lower bound');
    record.counts.entropyControls+=2;record.sharpBanks.push({active:m,denominator:den,B:s(B),Amin:s(amin),positiveEntropyMassUpper:s(delta),weightedCertificate:'strict reverse diagonal'});
  }
  return record;
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
