'use strict';
const ok=x=>{if(!x)throw Error('check');},dot=(a,b)=>a.reduce((r,v,i)=>r+v*b[i],0);
function run(){
 const pts=[],seen=new Set,add=p=>{let id=p.join(',');if(!seen.has(id)){seen.add(id);pts.push(p);}};
 let rand=2894,rng=m=>{rand=(Math.imul(1664525,rand)+1013904223)>>>0;return rand%m;};
 const RR=1105,C=[];
 for(let h=-RR;h<=RR;h++){let v=Math.floor(Math.sqrt(RR*RR-h*h));if(v*v+h*h===RR*RR)for(let w of v?[v,-v]:[0])C.push([h,w]);}
 const coords=[[0,0,0],[1800,90,0],[-1200,-1300,0],[200,1700,200]];
 for(let i=0;i<coords.length;i++){let O=coords[i],M=[2048,2304,2560,2816][i];
  for(let t=0;t<C.length;t++)for(let j=0;j<2;j++){let [y,z]=C[t],dx=j?9:-5,gap=(t%2?1:-1)*(j+1);
   let v=[M/4+dx,y+(Math.abs(y)>Math.abs(z)?gap*Math.sign(y):0),z+(Math.abs(y)<=Math.abs(z)?gap*Math.sign(z):0)];
   add(v.map((a,d)=>a+O[d]));}}
 for(let j=0;j<650;j++)add([rng(7501)-3750,rng(6601)-3300,rng(3801)-1900]);
 let lib=coords.map((O,i)=>{let M=[2048,2304,2560,2816][i],P=pts.flatMap((p,id)=>{let x=p.map((v,j)=>v-O[j]);if(Math.max(...x.map(Math.abs))>M)return[];
  let sq=dot(x,x);return[{id,x,sq,Y4:Math.floor(sq/M)}];});return{O,M,P};});
 let maxMembership=0;for(let id=0;id<pts.length;id++)maxMembership=Math.max(maxMembership,lib.filter(j=>j.P.some(x=>x.id===id)).length);
 const D=5,k=75,H=6;let rows=0,good=0,positive=0,miss=0,pairs=0,allCheck=0,marks=0,nearMax=0,lr=0,robust=0,levels=0,mixed=0,maxL=0,maxE=0,proper=0,fullTotals=[];
 for(let j of lib){let {O,M,P}=j;for(let q of [2,4]){let a=[q/2,0,0];for(let w of [[1,-1,1],[0,0,0],[-1,1,-2],[1,2,-2]]){
  for(let shift=-4;shift<=4;shift++){rows++;
   let num=(q*RR*RR-q*(M/4)**2),B=Math.round(num/M)+shift;let Ls=new Map(),N=[],wide=0;
   let coeff=a.map((x,d)=>M*x+w[d]);
   let full=pts.filter(p=>{let x=p.map((v,d)=>v-O[d]);let g=B*M+dot(coeff,x)-q*dot(x,x);return g>0;}).length;
   for(let p of P){let G=B*M+dot(coeff,p.x)-q*p.sq,L=dot(a,p.x)-q*p.Y4;
    let dif=Math.abs(M*(B+L)-G);ok(dif<=3*D*M);maxE=Math.max(maxE,dif/M);pairs++;
    if(Math.abs(G)<=7*D*q*M)wide++;
    if(!Ls.has(L))Ls.set(L,{ids:[],pos:0,neg:0,fine:0,min:Infinity,max:-Infinity});let t=Ls.get(L);
    t.ids.push(p.id);t.min=Math.min(t.min,G);t.max=Math.max(t.max,G);if(G>0)t.pos++;else t.neg++;
    if(G>0&&G<=q*M){N.push([p.id,L,G]);t.fine++;ok(Math.abs(B+L)<=4*D);}
   }
   let s=new Set(N.map(v=>v[1]));ok(s.size<=8*D+1);maxL=Math.max(maxL,s.size);nearMax=Math.max(nearMax,N.length);
   if(N.length<12||wide>H*k||full<k){miss++;continue;}good++;fullTotals.push(full);if(w.some(x=>x))proper++;
   let best=0;for(let x of s){let t=Ls.get(x);ok(t.min>=-7*D*q*M&&t.max<=7*D*q*M&&t.ids.length<=H*k);allCheck+=t.ids.length;best=Math.max(best,t.fine);if(t.pos&&t.neg)mixed++;levels++;}
   ok(best*s.size>=N.length);marks+=N.length;robust+=best;
  }}}}
 return {physicalSites:pts.length,chartStocks:lib.map(x=>x.P.length),maxPhysicalChartMultiplicity:maxMembership,fixedDenominatorCap:D,k,totalQueryChartTests:rows,admitted:good,nonexactCenterWithinPitch:proper,filtered:miss,integerRoundingInequalities:pairs,maxNormalizedRoundingError:maxE,largestNumberIntegerShellLevels:maxL,maxNearHits:nearMax,actualNearHitsInAdmitted:marks,sumBestLevelTrueHits:robust,occupiedLevelFootprintsChecked:levels,allPhysicalLevelLabelsTested:allCheck,levelsContainingBothTrueHitsAndMisses:mixed,minimumAndMaximumFullAdmittedRow:[Math.min(...fullTotals),Math.max(...fullTotals)]};
}
console.log(JSON.stringify(run(),null,2));