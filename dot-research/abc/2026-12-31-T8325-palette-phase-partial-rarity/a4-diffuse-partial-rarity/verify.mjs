function verify(){
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sq=a=>dot(a,a),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],ori=(a,b,c)=>cross(sub(b,a),sub(c,a)),sgn=x=>x<0n?-1:x>0n?1:0;
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)};
 let seed=0x413f9181;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 function empty(P,i,j){let a=P[i],b=P[j],v=sub(b,a);v=[-v[1],v[0]];let lo=null,hi=null;for(let k=0;k<P.length;k++)if(k!==i&&k!==j){let x=P[k],B=dot(sub(x,a),sub(x,b)),S=2n*dot(sub(x,a),v);if(!S){if(B<=0n)return false;continue}if(S>0n){let h=[B,S];if(!hi||h[0]*hi[1]<hi[0]*h[1])hi=h}else{let l=[-B,-S];if(!lo||l[0]*lo[1]>lo[0]*l[1])lo=l}}
 return !lo||!hi||lo[0]*hi[1]<hi[0]*lo[1]}
 function on(a,b,x){return ori(a,b,x)===0n&&dot(sub(x,a),sub(x,b))<=0n}
 function intersect(a,b,c,d){let ac=sgn(ori(a,b,c)),ad=sgn(ori(a,b,d)),ca=sgn(ori(c,d,a)),cb=sgn(ori(c,d,b));return (ac*ad<0&&ca*cb<0)||(!ac&&on(a,b,c))||(!ad&&on(a,b,d))||(!ca&&on(c,d,a))||(!cb&&on(c,d,b))}
 let phys=0,collinear=0,totalEdges=0,emptyBipartite=0,allEdgeChecks=0,crossEdgeChecks=0,largestBipartite=0,bipHist={};
 for(let D of [12n,100n,10000n,1000000000000n])for(let b=0;b<600;b++){
   let P=[],used=new Set();for(let i=0;i<6;i++){let offset=i<3?0n:D,p;
     do{p=b%10===0?[offset+BigInt(rng(11)-5),0n]:[offset+BigInt(rng(11)-5),BigInt(rng(11)-5)]}while(used.has(p.join(',')));used.add(p.join(','));P.push(p)
   }
   if(b%10===0)collinear++;
   let E=[],B=0;
   for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(empty(P,i,j)){E.push([i,j]);if(i<3&&j>=3)B++}
   chk(B<=8,'strict-empty physical K3,3 impossible');largestBipartite=Math.max(largestBipartite,B);bipHist[B]=(bipHist[B]||0)+1;emptyBipartite+=B;
   for(let [i,j] of E)for(let k=0;k<6;k++)if(k!==i&&k!==j){chk(!on(P[i],P[j],P[k]),'empty segment excludes other vertex');allEdgeChecks++}
   for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++){let [i,j]=E[a],[k,l]=E[b];if(new Set([i,j,k,l]).size===4){chk(!intersect(P[i],P[j],P[k],P[l]),'actual strict-empty edges noncrossing');crossEdgeChecks++}}
   totalEdges+=E.length;phys++;
 }
 // Actual disks with multiple rare tail copies and strict excluded-copy support.
 let supportBanks=0,nonSingletonBanks=0,supportCases=0,maxPart=0;
 for(let z=0;z<1200;z++){
   let P=[],used=new Set();while(P.length<30){let p=[BigInt(rng(61)-30),BigInt(rng(61)-30)];if(used.has(p.join(',')))continue;used.add(p.join(','));P.push(p)}
   let p=P[rng(P.length)],w=[BigInt(100+rng(500)),BigInt(rng(401)-200)],c=[p[0]+w[0],p[1]+w[1]],r=sq(w)+BigInt(rng(1500)),part=P.filter(q=>sq(sub(q,c))<=r),outside=P.filter(q=>sq(sub(q,c))>r);
   if(part.length===P.length||!part.length)continue;
   let h=[p[0]+2n*w[0],p[1]+2n*w[1]];chk(sq(sub(h,c))<=r&&sq(sub(p,c))<=r,'actual included head-tail pair');
   for(let q of outside){let d=sub(q,p);chk(2n*dot(w,d)<sq(d),'strict support external copy');supportCases++}
   nonSingletonBanks+=Number(part.length>1);maxPart=Math.max(maxPart,part.length);supportBanks++;
 }
 // Weighted bin inequalities: tournaments covering each distinct unordered pair, arbitrary positive integral masses.
 // E_p represented by all outgoing arcs in a randomly generated oriented complete graph, with optional reciprocal arcs.
 let massBanks=0,selectionBanks=0,rareBoundBanks=0,pairMeasureChecks=0;
 for(let z=0;z<2000;z++){
   let n=3+rng(23),W=Array.from({length:n},()=>BigInt(1+rng(100))),b=W.reduce((a,x)=>a+x,0n),eta=W.reduce((a,x)=>a>x?a:x,0n),E=Array.from({length:n},()=>Array(n).fill(false));
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let t=rng(3);E[i][j]=t!==0;E[j][i]=t!==1}
   let out=E.map(r=>r.reduce((a,x,j)=>a+(x?W[j]:0n),0n)),cap=out.reduce((a,x)=>a>x?a:x,0n),duplicate=W.reduce((a,x)=>a+x*x,0n),exception=W.reduce((a,x,i)=>a+x*out[i],0n);
   chk(b*b-duplicate<=2n*exception&&duplicate<=eta*b&&exception<=cap*b,'exact directed exception union');chk(b<=eta+2n*cap,'weighted bin bound');massBanks++;
   // Delete random arcs, then verify the existence guarantee with arbitrary, altered exception relations.
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(rng(4)!==0)E[i][j]=false;
   out=E.map(r=>r.reduce((a,x,j)=>a+(x?W[j]:0n),0n));cap=out.reduce((a,x)=>a>x?a:x,0n);
   let found=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(!E[i][j]&&!E[j][i])found=true;pairMeasureChecks++}
   if(b>eta+2n*cap){chk(found,'mutually nonexceptional pair');selectionBanks++}
   // Direct rational form of rarity union bound. Each u side exceeds 100(ε+η).
   let e1=BigInt(rng(20)),a1=BigInt(1+rng(20)),e2=BigInt(rng(20)),a2=BigInt(1+rng(20)),u1=100n*(e1+a1)+BigInt(1+rng(500)),u2=100n*(e2+a2)+BigInt(1+rng(500));
   chk(100n*((3n*a1+18n*e1)*u2+(3n*a2+18n*e2)*u1)<36n*u1*u2,'weighted rarity K3,3 union below .36');rareBoundBanks++;
 }
 return {status:'MATCH',physicalSixPointBanks:phys,collinearBanks:collinear,totalStrictEmptyEdges:totalEdges,totalStrictEmptyBipartiteEdges:emptyBipartite,largestBipartite,bipHist,exactSegmentVertexExclusionChecks:allEdgeChecks,exactNonincidentEdgeIntersectionChecks:crossEdgeChecks,actualDiskSupportBanks:supportBanks,actualNonSingletonPartBanks:nonSingletonBanks,largestPartialCount:maxPart,exactExcludedCopySupportChecks:supportCases,weightedCompleteExceptionBanks:massBanks,weightedMutualSelectionGuaranteeBanks:selectionBanks,pairMeasureChecks,rarityUnionBanks:rareBoundBanks,assertions}
}
console.log(JSON.stringify(verify(),null,2));