function replay(){
 function pop(x){let n=0;while(x){x&=x-1;n++}return n}
 function coeff(t,d,p){let n=1<<d,c=Array.from({length:n},(_,i)=>(t>>>i)&1);for(let i=0;i<d;i++)for(let m=0;m<n;m++)if(m&(1<<i)){c[m]-=c[m^(1<<i)];if(p)c[m]=((c[m]%p)+p)%p}return c}
 function degree(c){let r=0;for(let m=0;m<c.length;m++)if(c[m])r=Math.max(r,pop(m));return r}
 function relevance(c){let u=0;for(let m=1;m<c.length;m++)if(c[m])u|=m;return pop(u)}
 let cases=0,tests=0,records=[],strict=0,first=null,a=[];
 for(let d=0;d<=4;d++){
  let n=1<<d,nTruth=1<<n,realQuad=0,crossQuad=0,fullRelevantQuad=0,hist=Array(d+1).fill(0);
  for(let t=0;t<nTruth;t++){
   let cR=coeff(t,d,0),dr=degree(cR),d2=degree(coeff(t,d,2)),d3=degree(coeff(t,d,3)),d5=degree(coeff(t,d,5));
   cases++;hist[dr]++;
   if(dr<=2){realQuad++;if(relevance(cR)===d)fullRelevantQuad++}
   if(d2<=2&&d3<=2)crossQuad++;
   if((d2<=2&&d3<=2)!==(dr<=2))throw Error("cross quadratic mismatch");
   if(d2<=1&&d3<=1&&dr>1)throw Error("linear CRT");
   if(d2<=3&&d5<=3&&dr>3)throw Error("cubic CRT");
   if(d2<=3&&d3<=3&&dr>3){strict++;if(first===null)first={d,t,fullCoefficient:cR[n-1]};}
   if(dr>0&&relevance(cR)>dr*(2**(dr-1)))throw Error("relevance bound");
   tests+=4;
  }
  a.push(fullRelevantQuad);records.push({d,realQuad,crossQuad,fullRelevantQuad,realDegreeHistogram:hist});
 }
 // Six selected even points produce full degree4 coefficient +6, vanish mod2 and3.
 let evens=[];for(let m=0;m<16;m++)if(pop(m)%2===0)evens.push(m);let t=0;for(let m of evens.slice(0,6))t|=1<<m;
 let ex={truth:t,selected:evens.slice(0,6),realDegree:degree(coeff(t,4,0)),degree2:degree(coeff(t,4,2)),degree3:degree(coeff(t,4,3)),fullRealCoefficient:coeff(t,4,0)[15]};
 if(ex.realDegree!==4||ex.degree2>3||ex.degree3>3||ex.fullRealCoefficient!==6)throw Error("strict threshold");
 return {scope:"fixed abstract Boolean cubes only",cases,tests,records,exactRelevantQuadraticCounts:a,strictBelowProductThreshold:strict,firstStrict:first,explicitStrict:ex,status:"all exact checks passed"};
}
console.log(JSON.stringify(replay(),null,2));
