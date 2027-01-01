"use strict";
// Finite exact controls, not experimental inference of the asymptotic switch lemma.
function pop(x){let n=0;while(x){x&=x-1;++n}return n}
let projection=0, extension=0, bound=0, exactLift=0, profiles=0;
function optimum(traces,n,k){
  const heavy=traces.filter(t=>pop(t)>=k);
  let b=n;
  for(let S=0;S<(1<<n);++S)if(pop(S)<b&&heavy.every(t=>S&t))b=pop(S);
  return b
}
function traceLift(t,seq){let u=0;for(let i=0;i<seq.length;++i)if(t>>seq[i]&1)u|=1<<i;return u}
function assert(v){if(!v)throw Error("control failed")}
// Exhaust all ordered repeated-sample stocks on 3 cells, lengths 1..5.
// All 128 families of nonempty cell traces; all prefixes and thresholds.
for(let n=1;n<=5;++n){
  const powers=3**n;
  for(let code=0;code<powers;++code){
    let ticks=code,seq=[];for(let i=0;i<n;++i){seq.push(ticks%3);ticks=Math.floor(ticks/3)}
    let L=Array.from({length:7},(_,i)=>traceLift(i+1,seq));
    for(let S=0;S<(1<<n);++S){
      let picked=0,occ=0;
      for(let i=0;i<n;++i){occ|=1<<seq[i];if(S>>i&1)picked|=1<<seq[i]}
      for(let t=1;t<=7;++t){
        assert(Boolean(picked&t)===Boolean(S&L[t-1]));++projection;
        assert(pop(t&occ)<=pop(L[t-1]));++exactLift;
      }
      assert(pop(picked)<=pop(S))
    }
    for(let family=0;family<128;++family){
      const F=L.filter((_,i)=>family>>i&1);
      for(let q=1;q<=n;++q){
        const prefixMask=(1<<q)-1, Fq=F.map(t=>t&prefixMask), extras=((1<<n)-1)^prefixMask;
        for(let k=1;k<=q+1;++k){
          let small=optimum(Fq,q,k),large=optimum(F,n,k);
          assert(small>=large-(n-q));++extension;
          // Every small-prefix cover extends by simply selecting all extras
          // at SAME heavy threshold.
          for(let S=0;S<=prefixMask;++S)
            if(Fq.every(t=>pop(t)<k||(S&t))){
              assert(F.every(t=>pop(t)<k||((S|extras)&t)));++bound
            }
        }
      }
    }
  }
}
// Exact rational sign of the affine tangent margin. Write p=P/D,
// s=S/D, v=V/D, xi=X/D; multiply by positive D^3*S.
for(let D=2;D<=12;++D)for(let S=1;S<D;++S)
for(let P=S;P<=D;++P)for(let V=1;V<=2*D;++V)
for(let X=1;X<=D;++X){
  const lhs=(P-S)*V*V*S+(2*P-S)*X*D*D;
  assert(lhs>0);++profiles
}
const result={projection,exactLift,extension,bound,affineTangentChecks:profiles};
console.log(JSON.stringify(result));