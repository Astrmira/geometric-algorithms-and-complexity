function inventory(Praw){
let P=Praw.map(p=>p.map(BigInt)),n=P.length,Z=P.map(p=>p[0]*p[0]+p[1]*p[1]),R=(a,b)=>b<0n?[-a,-b]:[a,b],cp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,E=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1],dz=Z[j]-Z[i],D=dx*dx+dy*dy,events=[],M=0;
 for(let k=0;k<n;k++)if(k!==i&&k!==j){let x=P[k][0]-P[i][0],y=P[k][1]-P[i][1],a=(Z[k]-Z[i])*D-dz*(dx*x+dy*y),b=D*(dy*x-dx*y);if(!b){if(a<=0n)M|=1<<k;continue}events.push({t:R(-a,b),k,b});if(b>0n)M|=1<<k}
 events.sort((a,b)=>cp(a.t,b.t));let masks=[M];
 for(let k=0;k<events.length;){let l=k+1;while(l<events.length&&!cp(events[l].t,events[k].t))l++;for(let r=k;r<l;r++){let {k,b}=events[r];if(b>0n)M&=~(1<<k);else M|=1<<k}masks.push(M);k=l}
 E.push({i,j,masks:[...new Set(masks)]})
}return E;
}
function main(){
 const P=[["-43541078421308","73755248213092"],["-5968358377008","23899163415198"],["-5968475847095","23898762358671"],["-5968096105183","23900058846718"],["-65455933408249","3234461616877"],["-65455275321073","3234009382199"],["-65455134472388","3233912600158"],["-5688953286781","24862766121693"],["-5689281680236","24861599126288"],["-5689543505350","24860668702641"],["126911682523964","-136385416994996"],["126911706262116","-136385445365977"],["126911817559414","-136385578384303"],["123542157536189","-132394276422612"],["123540861150661","-132392749470942"],["123542030042455","-132394126253617"],["-29741226526550","-14067115485000"],["-29741309229663","-14065846231360"],["-29741210829441","-14067356335637"],["-29534668687474","-16333863678967"],["-29534887171270","-16332037303774"],["-29534610561068","-16334349567602"],["-59168471584685","140738966607051"],["-59168144055706","140737946295714"],["-59168661005917","140739556636561"],["-11356070835532","32692337730257"],["-11355893082812","32692115314032"],["-11356540064489","32692924859856"]],E=inventory(P),N=P.length,stats={asserts:0,substocks:0,pairsChecked:0,intervalMasks:0};
 function ass(s,m){stats.asserts++;if(!s)throw Error(m)}
 function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
 let arithmetic=[];
 for(let n=5;n<=75;n++){
  let candidates=[];
  for(let h=1;2*h<=n-2;h++){
   let F=3*h*(n-h-1),all=n*(n-1)/2;
   if(F>=all&&75*h<16*n)candidates.push({h,twoU:2*h,hardMax:0});
   if(F>=all-(n-1)&&75*(2*h+1)<32*n)candidates.push({h,twoU:2*h+1,hardMax:n-1});
  }
  if(candidates.length)arithmetic.push({n,candidates})
 }
 ass(arithmetic[0].n===26&&arithmetic[0].candidates[0].h===5&&arithmetic[0].candidates[0].twoU===11,"wrong first candidate");
 for(let e of E)stats.intervalMasks+=e.masks.length;
 let hist={},eligible=[],all=[];
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){
  stats.substocks++;let R=(1<<a)|(1<<b),hard=[],maxPaid=0;
  for(let e of E)if(!((R>>e.i&1)||(R>>e.j&1))){stats.pairsChecked++;let d=Math.min(...e.masks.map(m=>pop(m&~R)));maxPaid=Math.max(maxPaid,d);if(d>=5)hard.push([e.i,e.j,d]);}
  hist[hard.length]=(hist[hard.length]??0)+1;ass(hard.length>=25,"unexpected stronger pair count");ass(maxPaid<=5,"unexpected max depth");
  if(hard.length===25){let adj=Array.from({length:N},()=>[]),cycle=null,forest=0;
   function path(i,j,prev=-1){if(i===j)return[i];for(let k of adj[i])if(k!==prev){let p=path(k,j,i);if(p)return[i,...p]}return null}
   for(let [i,j,d] of hard){let p=path(i,j);if(p){if(!cycle)cycle=[...p,i]}else{adj[i].push(j);adj[j].push(i);forest++}}
   ass(cycle!==null,"forest candidate!");eligible.push({a,b,cycle,components:26-forest,hard})}
  all.push({a,b,hard:hard.length,maxPaid})
 }
 ass(eligible.length===9&&eligible.every(x=>x.a===0),"bad eligible count");
 return {stats,arithmetic,hist,eligible,all}
}
console.log(JSON.stringify(main(),null,2));