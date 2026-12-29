
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},sum=a=>a.reduce((s,x)=>s+x,0);
const abs=x=>x<0n?-x:x;
const key=(p)=>p.map(String).join(",");
function qgrid(K){
  let L=BigInt(K-1),D=L*L,S=10000n*D**4n,tol=100n*D*D;
  const q=Array.from({length:K},(_,g)=>[BigInt(g)*L*S,BigInt(g*g)*S]);
  // Each actual q is q/(D*S); the physical tolerance is tol/(D*S).
  // Exact triple determinant lower bound: at least 2*L*S^2.
  // If 3 points lie in a strip of halfwidth tol, determinant <=
  // 4 tol times maximum coordinate span's Euclidean diameter upper bound.
  assert(2n*L*S*S>8n*tol*D*S,"dispersion determinant");
  let minDet=null,triples=0;
  for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)for(let k=j+1;k<K;k++){
    // Simplified exact determinant of parabolic coordinates.
    const det=L*S*S*BigInt((j-i)*(k-i)*(k-j));
    if(minDet===null||det<minDet)minDet=det;triples++;
  }
  assert(minDet===2n*L*S*S);
  return {K,D,S,tol,q,triples};
}
function abstractCase(K,M,shared,extreme){
  const {q,D,S,tol,triples}=qgrid(K),SH=new Set(shared);
  // Enormously nonuniform real-height scale (all exact integers).
  const T=Array.from({length:M},(_,i)=>extreme?(1n<<BigInt(17+i*i*i)):(BigInt(i)*BigInt(i+3)+1n));
  const marks=T.map((t,i)=>q.map(([x,y],g)=>{
    let X=g===0&&!SH.has(i)?1n:x;return [X,y,t*X];
  }));
  let strictSep=0,basePairs=0,overlapChecks=0;
  const A=(i,j)=>{
    assert(i<j);
    let b=SH.has(i)!==SH.has(j)?(SH.has(i)?T[j]-T[i]:T[i]-T[j]):0n;
    return [2n*(T[i]+T[j]),0n,b]; // 4 times actual separator height
  };
  const belong=marks.map(P=>new Set(P.map(key)));
  for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
    const a=A(i,j);
    // Comparing at every exclusive mark is particularly independent of
    // the ordering used for the entropy predictor.
    for(const [u,sign] of [[i,-1],[j,1]]){
      let shared=0;
      for(const p of marks[u]){
        if(belong[u===i?j:i].has(key(p))){shared++;continue}
        const z=4n*p[2]-(a[0]*p[0]+a[1]*p[1]+a[2]);
        assert(sign===-1?z<0n:z>0n,"strict pairwise exclusive separator");strictSep++;
      }
      assert(shared<=1,"column overlap");overlapChecks++;
    }
    const oo=D*S/2n,az=a[0]*oo+a[2];assert(4n*T[i]*oo<az&&az<4n*T[j]*oo,"height order");
    basePairs++;
  }
  const result=rankReplay(q,tol,marks,belong,A,3);
  return {type:"abstract",M,K,shared,extreme,heightMaxBits:T.at(-1).toString(2).length,triples,basePairs,strictSep,overlapChecks,...result}
}
function rankReplay(q,tol,marks,belong,A,minLeaf){
  const M=marks.length,K=q.length;
  let diffChecks=0,lineChecks=0,constantDifferences=0,signTransfers=0,goodCandidates=0,badCandidates=0,sharedCrossings=0,sharedReferenceExcluded=0,sharedEndpointLineExcluded=0,sharedFixedLineExcluded=0,splitNodes=0,predictorErrors=0,maxBadRate=0;
  const D=(a,b)=>a.map((x,i)=>x-b[i]);
  function near(diff){
    let [a,b,c]=diff,ret=Array(K).fill(false);diffChecks++;
    if(a===0n&&b===0n){assert(c>0n,"positive constant");constantDifferences++;return ret}
    const R=tol*tol*(a*a+b*b);
    for(let g=0;g<K;g++){
      const f=a*q[g][0]+b*q[g][1]+c;
      ret[g]=f*f<=R;lineChecks++;
    }
    assert(sum(ret.map(Number))<=2,"strip dispersion");
    return ret;
  }
  function val(d,p){return d[0]*p[0]+d[1]*p[1]+d[2]}
  const member=(row,g,col)=>belong[col].has(key(marks[row][g]));
  function traverse(lo,hi){
    if(hi-lo<=minLeaf||hi-lo<6)return;
    const mid=(lo+hi)>>1,B=mid-2,C=mid-1,Dd=mid,E=mid+1;
    if(B<lo||E>=hi)return;
    splitNodes++;
    const m1=D(A(C,Dd),A(B,C)),m2=D(A(Dd,E),A(C,Dd)),r1=near(m1),r2=near(m2);
    const fixed=Array.from({length:K},(_,g)=>member(C,g,B)||member(C,g,Dd)||member(Dd,g,C)||member(Dd,g,E)||r1[g]||r2[g]);
    const record=[],good=new Map(),all=new Map(),why=new Map();
    let bad=0;
    for(let i=lo;i<hi;i++){
      const ref=i>=B&&i<=E;
      let end=null,endNear=null;
      if(!ref){end=i<B?D(A(B,C),A(i,B)):D(A(E,i),A(Dd,E));endNear=near(end)}
      for(let g=0;g<K;g++){
        let reasonRef=ref,reasonEnd=false,reasonEndLine=false,reasonFixed=fixed[g],side=i<mid?0:1;
        if(!ref){
          reasonEnd=i<B?(member(i,g,B)||member(B,g,i)||member(B,g,C)):(member(i,g,E)||member(E,g,Dd)||member(E,g,i));
          reasonEndLine=endNear[g];
        }
        const fail=reasonRef||reasonEnd||reasonEndLine||reasonFixed;
        const p=marks[i][g],tag=g+"|"+key(p);
        if(!all.has(tag))all.set(tag,[[],[]]);
        all.get(tag)[side].push(i);
        why.set(i+":"+g,{reasonRef,reasonEnd,reasonEndLine,reasonFixed,reasonFixedLine:r1[g]||r2[g]});
        if(fail){bad++;badCandidates++}
        else{
          goodCandidates++;
          for(const [dd,row] of [[m1,C],[m2,Dd],[end,i<B?B:E]]){
            assert(val(dd,marks[row][g])>0n&&val(dd,p)>0n,"literal scale-free sign transfer");signTransfers++;
          }
          if(good.has(tag))assert(good.get(tag)===side,"no cross-good collision");else good.set(tag,side);
        }
        record.push({tag,side,fail});
      }
    }
    for(const [tag,sets] of all){
      if(sets[0].length&&sets[1].length){
        const g=Number(tag.split("|",1)[0]);
        for(const i of sets[0])for(const j of sets[1]){
          const a=why.get(i+":"+g),b=why.get(j+":"+g);
          assert(a.reasonRef||a.reasonEnd||a.reasonEndLine||a.reasonFixed||b.reasonRef||b.reasonEnd||b.reasonEndLine||b.reasonFixed);
          sharedCrossings++;
          if(a.reasonRef||b.reasonRef)sharedReferenceExcluded++;
          if(a.reasonEndLine||b.reasonEndLine)sharedEndpointLineExcluded++;
          if(a.reasonFixedLine||b.reasonFixedLine)sharedFixedLineExcluded++;
        }
      }
    }
    let errs=0;for(const r of record){const pred=good.get(r.tag)??0;if(pred!==r.side){assert(r.fail);errs++;}}
    predictorErrors+=errs;maxBadRate=Math.max(maxBadRate,bad/((hi-lo)*K));
    traverse(lo,mid);traverse(mid,hi);
  }
  traverse(0,M);
  return {splitNodes,diffChecks,lineChecks,constantDifferences,signTransfers,goodCandidates,badCandidates,sharedCrossings,sharedReferenceExcluded,sharedEndpointLineExcluded,sharedFixedLineExcluded,predictorErrors,maxBadRate};
}
function sphereCase(K,M,pairs){
  const {q,D,S,tol,triples}=qgrid(K),U=D*S,partner=new Map();
  for(const [i,j] of pairs){assert(j===i+1);partner.set(i,j);partner.set(j,i)}
  const mark=Array.from({length:M},(_,i)=>q.map(([x,y],g)=>[x,y,g===0&&partner.has(i)?BigInt(2*(i+partner.get(i)))*U:BigInt(4*i)*U]));
  const P=new Map();for(const pp of mark)for(const p of pp)P.set(key(p),p);
  const belong=Array.from({length:M},()=>new Set());
  const R2=(41n*U)**2n;
  let power=0,inside=0;
  for(let i=0;i<M;i++)for(const [tag,[x,y,z]] of P){
    const a=20n*x,b=20n*y,c=20n*(z-BigInt(4*i)*U);
    const pow=a*a+b*b+c*c-R2;
    assert(pow!==0n,"strict literal sphere power");
    if(pow<0n){belong[i].add(tag);inside++}power++;
  }
  let overlapChecks=0,sepChecks=0;
  const A=(i,j)=>[0n,0n,BigInt(8*(i+j))*U]; // 4* midpoint
  for(let i=0;i<M;i++){
    assert(mark[i].every(p=>belong[i].has(key(p))),"all assigned marks hit");
    assert(belong[i].size===K,"actual sphere trace exactly chosen marks");
    for(let j=i+1;j<M;j++){
      assert(mark[i].filter(p=>belong[j].has(key(p))).length<=1&&mark[j].filter(p=>belong[i].has(key(p))).length<=1);overlapChecks+=2;
      const az=A(i,j)[2];
      for(const [u,v,sign] of [[i,j,-1],[j,i,1]])for(const p of mark[u])if(!belong[v].has(key(p))){assert(sign===-1?4n*p[2]<az:4n*p[2]>az,"actual sphere difference separator");sepChecks++}
    }
  }
  return {type:"literal spheres",K,M,pairs,triples,distinctPoints:P.size,power,inside,overlapChecks,sepChecks,...rankReplay(q,tol,mark,belong,A,3)};
}

function wideRankCase(){
  const K=208,M=840,eta=1/104,{q,D,S,tol,triples}=qgrid(K);
  const shared=[0,99,739,839],SH=new Set(shared),T=Array.from({length:M},(_,i)=>BigInt(i+1));
  const marks=T.map((t,i)=>q.map(([x,y],g)=>{let X=g===0&&!SH.has(i)?1n:x;return [X,y,t*X]}));
  const belong=marks.map(P=>new Set(P.map(key)));
  const A=(i,j)=>[2n*(T[i]+T[j]),0n,SH.has(i)!==SH.has(j)?(SH.has(i)?T[j]-T[i]:T[i]-T[j]):0n];
  const o=D*S/2n;let basePairs=0,strictSep=0;
  for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
    const a=A(i,j);assert(4n*T[i]*o<a[0]*o+a[2]&&a[0]*o+a[2]<4n*T[j]*o);assert(belong[j].has(key(marks[i][0]))===(SH.has(i)&&SH.has(j))&&belong[i].has(key(marks[j][0]))===(SH.has(i)&&SH.has(j))&&T[i]!==T[j],"wide exact overlap");
    for(const [u,v,sign] of [[i,j,-1],[j,i,1]]){
      // Difference along a row is affine in x. Check first/last marks
      // and the shifted or shared zeroth mark, hence every intervening x.
      for(const g of [0,1,K-1]){
        const p=marks[u][g];if(belong[v].has(key(p)))continue;
        const z=4n*p[2]-(a[0]*p[0]+a[2]);assert(sign===-1?z<0n:z>0n,"wide rank exclusive endpoint");strictSep++;
      }
    }basePairs++;
  }
  const R=rankReplay(q,tol,marks,belong,A,Math.ceil(8/eta));
  assert(R.splitNodes===1&&R.maxBadRate<=11*eta,"actual entropy-node bad rate");
  return {type:"wide genuine rank node",M,K,eta,shared,triples,basePairs,strictSep,overlapChecks:2*basePairs,...R};
}

const banks=[wideRankCase(),abstractCase(80,16,[0,15],true),abstractCase(80,17,[0,4,12,16],false),abstractCase(80,18,[2,9,15],true),sphereCase(80,18,[[0,1],[7,8],[13,14]])];
const result={banks,totals:{banks:banks.length,parabolicTriples:sum(banks.map(b=>b.triples)),abstractExclusiveSignChecks:sum(banks.map(b=>b.strictSep||0)),physicalPowerSigns:sum(banks.map(b=>b.power||0)),physicalExclusiveSeparatorSigns:sum(banks.map(b=>b.sepChecks||0)),overlapChecks:sum(banks.map(b=>b.overlapChecks)),rankSplitNodes:sum(banks.map(b=>b.splitNodes)),affineDiffs:sum(banks.map(b=>b.diffChecks)),nearLineTests:sum(banks.map(b=>b.lineChecks)),exactSignTransfers:sum(banks.map(b=>b.signTransfers)),sharedCrossings:sum(banks.map(b=>b.sharedCrossings)),sharedEndpointLineExcluded:sum(banks.map(b=>b.sharedEndpointLineExcluded)),sharedReferenceExcluded:sum(banks.map(b=>b.sharedReferenceExcluded)),predictionErrors:sum(banks.map(b=>b.predictorErrors))}};
console.log(JSON.stringify(result,null,2));
