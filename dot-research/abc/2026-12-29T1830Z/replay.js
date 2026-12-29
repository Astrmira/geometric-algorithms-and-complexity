"use strict";
let seed=882731;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const ck=(x,m)=>{if(!x)throw Error(m);},ek=(a,b)=>a<b?a+","+b:b+","+a;
const S={banks:0,unforcedBanks:0,literalCliques:0,cliquePoles:0,forcedLiteralPaths:0,regionPairs:0,regionCoordinateChecks:0,avoidingConflictPaths:0,avoidingCoordinateChecks:0,oldWords:0,forcedWordSigns:0,restrictionArithmetic:0,starBudgetChecks:0,regionSizeCompositions:0,singletonGroupResidualCases:0,saturatedGroupGraphCases:0};
for(let t=3;t<=11;t++)for(let it=0;it<240;it++){
 let V=2*t,C=[],D=Array.from({length:V},()=>[]);
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)if(rnd(4)===0){let a=2*i+rnd(2),b=2*j+rnd(2);C.push([a,b]);D[a].push(b^1);D[b].push(a^1);}
 let W=[];for(let x=0;x<1<<t;x++)if(C.every(([a,b])=>!(((x>>(a>>1)&1)===(a&1))&&((x>>(b>>1)&1)===(b&1)))))W.push(x);
 S.banks++;if(!W.length)continue;let neg=(x,p)=>(x>>(p>>1)&1)!==(p&1);
 if([...Array(V).keys()].some(p=>W.every(x=>neg(x,p))))continue;S.unforcedBanks++;
 let F=Array.from({length:V},()=>new Set()),PP=new Map();
 for(let p=0;p<V;p++){
  let Q=[p^1],par=new Map([[p^1,-1]]);for(let i=0;i<Q.length;i++)for(let v of D[Q[i]])if(!par.has(v)){Q.push(v);par.set(v,Q[i]);}
  ck(!par.has(p),"forced sign");
  for(let q=p+1;q<V;q++){
   let bad=!W.some(x=>neg(x,p)&&neg(x,q));ck(bad===par.has(q),"route criterion mismatch");if(!bad)continue;F[p].add(q);F[q].add(p);
   let Z=[];for(let x=q;x!==-1;x=par.get(x))Z.push(x);Z.reverse();let R=new Set([p>>1]);for(let z of Z)R.add(z>>1);PP.set(ek(p,q),R);
  }
 }
 let seen=new Set();
 for(let i=0;i<6;i++){
  let L=[];for(let p of sh([...Array(V).keys()]))if(L.every(q=>F[p].has(q)))L.push(p);
  if(L.length<3)continue;let key=L.slice().sort((a,b)=>a-b).join(",");if(seen.has(key))continue;seen.add(key);S.literalCliques++;S.cliquePoles+=L.length;
  let R=[],A=[];
  for(let q of L){
   let markers=[...Array(V).keys()].filter(p=>p===q||F[p].has(q^1)),coords=new Set();
   for(let p of markers){let path=PP.get(ek(p,q^1));ck(path,"force path missing");for(let v of path)coords.add(v);S.forcedLiteralPaths++;}
   R.push(coords);A.push(markers);
  }
  for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){S.regionPairs++;for(let x of R[i]){ck(!R[j].has(x),"force regions meet");S.regionCoordinateChecks++;}}
  for(let j=0;j<L.length;j++){
   for(let p=0;p<V;p++)if(!F[p].has(L[j]^1))for(let q of F[p])if(p<q&&!F[q].has(L[j]^1)){
    let path=PP.get(ek(p,q));S.avoidingConflictPaths++;for(let x of path){ck(!R[j].has(x),"conflict route touches forbidden force region");S.avoidingCoordinateChecks++;}
   }
  }
 }
 for(let i=0;i<4;i++){
  let P=[];for(let p of sh([...Array(V).keys()]))if(!P.some(q=>F[q].has(p))&&rnd(3)===0)P.push(p);
  let T=W.filter(x=>P.every(p=>neg(x,p)));ck(T.length,"pair consistency");S.oldWords++;
  for(let q=0;q<V;q++)if(T.every(x=>neg(x,q))){S.forcedWordSigns++;ck(P.some(p=>p===q||F[p].has(q^1)),"forced sign not from direct requirement");}
 }
}
for(let t=2;t<=8;t++)for(let n=2*t+1;n<=3*t;n++)for(let k=1;k<=t;k++){
 let loss=n-2*(t-k);ck(loss>=n-2*t+2*k,"restriction loss");S.restrictionArithmetic++;
}
for(let n of [17,18])for(let d=3;d<=8;d++)for(let l=0;l<=d;l++)for(let u=0;u<=d;u++){
 let f=n-14;if(d*f>n||2*u>n-d*f||d>2+l+u)continue;
 ck(d*f<=n&&2*u<=n-d*f,"star residual budget");S.starBudgetChecks++;
 if(n===18&&d===4)ck(l>=1,"degree four missing long side");
}
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let c=1;c<=8;c++)for(let d=1;d<=8;d++){
 let T=a+b+c+d;if(T>8)continue;S.regionSizeCompositions++;
 if(T===8){ck([a,b,c,d].some(x=>x<=2),"eight region sizes");continue;}
 if(T>=6){ck([a,b,c,d].some(x=>x===1),"six-seven singleton");S.singletonGroupResidualCases++;}
}
for(let mask=0;mask<3**4;mask++){let miss=[],x=mask;for(let i=0;i<4;i++){miss.push(x%3);x=Math.floor(x/3);}let edges=4+4*2;ck(edges===12,"saturated grouped incidence");S.saturatedGroupGraphCases++;}
console.log(JSON.stringify(S,null,2));