function controls(){
 let rng=0x124b5678,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>rand()%n,chk=(b,w)=>{if(!b)throw Error(w)},stats={stockAttempts:0,stocks:0,infeasible:0,rows:0,levelAssignments:0,trueDesignMaskStates:0,allBundles:0,coverDPTransitions:0,prefixChecks:0,choiceDPChecks:0,greedyIterations:0,oneSided:0,twoSided:0,progressStarts:0,progressSteps:0,assertions:0,maxOneRatio:0,maxTwoRatio:0};
 function C(b,w){stats.assertions++;chk(b,w)}
 const raw=[[65,0],[63,16],[56,33],[39,52],[33,56],[16,63],[0,65]],pointMap=new Map();for(let [x,y] of raw)for(let a of [1,-1])for(let b of [1,-1])pointMap.set([a*x,b*y].join(','),[a*x,b*y]);let P=[...pointMap.values()],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],pop=x=>x.toString(2).split('1').length-1;
 for(let tt=0;tt<320&&stats.stocks<140;tt++){stats.stockAttempts++;
  let n=3+ri(2),nq=2+ri(2),X=[];while(X.length<n){let p=P[ri(P.length)];if(!X.includes(p))X.push(p)}let Q=[];while(Q.length<nq){let p=P[ri(P.length)];if(!Q.includes(p))Q.push(p)}
  let sc=Q.map(q=>X.map(x=>dot(q,x))),rows=[];for(let j=0;j<nq;j++){let mx=Math.max(...sc[j]);for(let i=0;i<n;i++)if(sc[j][i]<mx)rows.push({s:i,q:j})}
  let m=rows.length,full=(1<<m)-1;if(!m||m>10)continue;let E=[];for(let s=0;s<n;s++)for(let v=0;v<n;v++)if(s!==v&&ri(100)<72)E.push({s,v,c:ri(6)});
  let widths=Q.map(q=>X.map(x=>{let e=ri(1800);return [e,Math.floor(e/3),0]})),pc=Array.from({length:n},()=>{let a=1+ri(6);return [0,a,a+ri(7)]}),mask=(ed,k,l,one)=>{let z=0;for(let j=0;j<m;j++){let {s,q}=rows[j];if(s===ed.s&&sc[q][ed.v]-widths[q][ed.v][l]>sc[q][s]+(one?0:widths[q][s][k]))z|=1<<j}return z};
  let union=E.reduce((a,e)=>a|mask(e,2,2,true),0);if(union!==full){stats.infeasible++;continue}
  stats.stocks++;stats.rows+=m;C(X.every(x=>dot(x,x)===4225)&&Q.every(q=>dot(q,q)===4225),'actual unit stock and queries');
  let incoming=Array.from({length:n},(_,v)=>E.map((e,i)=>({e,i})).filter(z=>z.e.v===v));
  for(let one of [true,false]){
   function trueOpt(){let best=Infinity,lv=[];function rec(i){if(i<n){for(let k=0;k<3;k++){lv[i]=k;rec(i+1)}return}stats.levelAssignments++;let dp=Array(1<<m).fill(Infinity);dp[0]=0;for(let e of E){let z=mask(e,lv[e.s],lv[e.v],one);for(let t=0;t<=full;t++)if(dp[t]<Infinity){dp[t|z]=Math.min(dp[t|z],dp[t]+e.c);stats.trueDesignMaskStates++}}best=Math.min(best,dp[full]+lv.reduce((s,l,j)=>s+pc[j][l],0))}
    rec(0);return best;
   }
   let actualOpt=trueOpt(),bundles=[];
   function allBundles(v,l){let inc=incoming[v],choices=[];function rec(i,c,z){if(i===inc.length){if(z)bundles.push({v,l,c:c+pc[v][l],z,choices:choices.slice()});return}let {e,i:ei}=inc[i];rec(i+1,c,z);for(let k of one?[2]:[0,1,2]){let b=mask(e,k,l,one);if(!b)continue;choices.push({ei,k});rec(i+1,c+e.c+(one?0:pc[e.s][k]),z|b);choices.pop()}}
    rec(0,0,0)
   }for(let v=0;v<n;v++)for(let l=0;l<3;l++)allBundles(v,l);
   stats.allBundles+=bundles.length;let dp=Array(1<<m).fill(Infinity);dp[0]=0;for(let t=0;t<=full;t++)if(dp[t]<Infinity)for(let b of bundles){let z=t|b.z;if(z!==t){dp[z]=Math.min(dp[z],dp[t]+b.c);stats.coverDPTransitions++}}let bundleOpt=dp[full];C(actualOpt<Infinity&&bundleOpt<Infinity,'finite feasible opt');let D=Math.max(...Array.from({length:n},(_,s)=>E.filter(e=>e.s===s).length));
   if(one){C(actualOpt===bundleOpt,'exact one-sided equality');stats.oneSided++}else {C(actualOpt<=bundleOpt&&bundleOpt<=(D+1)*actualOpt,'two-sided duplicate sandwich');stats.twoSided++}
   function bestDensity(U){let best=null;function add(v,l,choices,c,z){let b=pop(z&U);if(!b)return;let a={v,l,choices:choices.slice(),c,z,b};if(!best||a.c*best.b<best.c*a.b)best=a}
   for(let v=0;v<n;v++)for(let l=0;l<3;l++){
    if(one){let opts=incoming[v].map(({e,i})=>({ei:i,k:2,z:mask(e,2,l,true),c:e.c})).map(o=>({...o,b:pop(o.z&U)})).filter(o=>o.b).sort((a,b)=>a.c*b.b-b.c*a.b||a.ei-b.ei);let c=pc[v][l],z=0,choice=[];for(let o of opts){c+=o.c;z|=o.z;choice.push({ei:o.ei,k:2});add(v,l,choice,c,z);stats.prefixChecks++}}
    else {let Dp=Array(m+1).fill(null);Dp[0]={c:0,z:0,choices:[]};for(let {e,i:ei} of incoming[v]){let newDp=Dp.slice();for(let b=0;b<=m;b++)if(Dp[b])for(let k=0;k<3;k++){let z=mask(e,k,l,false),bb=pop(z&U);if(!bb||b+bb>m)continue;let c=Dp[b].c+e.c+pc[e.s][k],a={c,z:Dp[b].z|z,choices:Dp[b].choices.concat({ei,k})};if(!newDp[b+bb]||c<newDp[b+bb].c)newDp[b+bb]=a;stats.choiceDPChecks++}Dp=newDp}
     for(let b=1;b<=m;b++)if(Dp[b]){C(pop(Dp[b].z&U)===b,'DP additive distinct sources');add(v,l,Dp[b].choices,Dp[b].c+pc[v][l],Dp[b].z)}
    }
   }return best
   }
   let uncovered=full,greedy=0,L=Array(n).fill(0),selected=new Set();
   while(uncovered){let b=bestDensity(uncovered),br=null;for(let z of bundles){let a=pop(z.z&uncovered);if(a&&(!br||z.c*br.b<br.c*a))br={c:z.c,b:a}}C(b&&br&&b.c*br.b===br.c*b.b,'oracle exact vs all bundles');greedy+=b.c;L[b.v]=Math.max(L[b.v],b.l);for(let ch of b.choices){selected.add(ch.ei);if(!one)L[E[ch.ei].s]=Math.max(L[E[ch.ei].s],ch.k)}uncovered&=~b.z;stats.greedyIterations++}
   let merged=L.reduce((s,l,i)=>s+pc[i][l],0)+[...selected].reduce((s,i)=>s+E[i].c,0),cov=[...selected].reduce((a,i)=>a|mask(E[i],L[E[i].s],L[E[i].v],one),0);C(cov===full&&merged<=greedy&&merged>=actualOpt,'merged true shared coverage and tariff');
   let hn=0,hd=1;for(let i=1;i<=m;i++){hn=hn*i+hd;hd*=i}C(greedy*hd<=bundleOpt*hn,'harmonic cover guarantee');
   if(one)stats.maxOneRatio=Math.max(stats.maxOneRatio,actualOpt?merged/actualOpt:1);else stats.maxTwoRatio=Math.max(stats.maxTwoRatio,actualOpt?merged/actualOpt:1);
   for(let q=0;q<nq;q++){let mx=Math.max(...sc[q]);for(let start=0;start<n;start++){let s=start,seen=0;stats.progressStarts++;while(sc[q][s]<mx){let choice=[...selected].find(i=>{let e=E[i];return e.s===s&&sc[q][e.v]-widths[q][e.v][L[e.v]]>sc[q][s]+(one?0:widths[q][s][L[s]])});C(choice!==undefined,'all bad source rows have witness');let v=E[choice].v;C(sc[q][v]>sc[q][s]&&!(seen>>v&1),'actual strict progress');seen|=1<<s;s=v;stats.progressSteps++}C(sc[q][s]===mx,'actual nearest reached')}} 
  }
 }
 let q=[5,0],s=[0,5],v=[3,4],ms=dot(q,s),mv=dot(q,v),lowS=mv,lowV=ms;C(dot(q,q)===25&&dot(s,s)===25&&dot(v,v)===25&&!(lowV>lowS)&&!(mv>lowS)&&!(lowV>ms)&&mv>ms,'actual unit two-sided complementarity non-submodular');

 let region={quantizedIntervals:0,ballCert:0,ellipsoidCert:0,contractionCert:0,contractionRegion:0,controls:0};
 function interval(x,q,l){let lo=-4225,hi=4225;for(let k=0;k<=l;k++){let step=[32,16,8,4,1][k],xx=x.map(p=>Math.round(p/step)*step),e=x.map((p,i)=>Math.abs(p-xx[i])),f=dot(q,xx),E=Math.abs(q[0])*e[0]+Math.abs(q[1])*e[1];lo=Math.max(lo,f-E);hi=Math.min(hi,f+E);C(lo<=dot(q,x)&&dot(q,x)<=hi,'decoded coordinate error true containment');region.quantizedIntervals++}return [lo,hi]}
 for(let t=0;t<16000;t++){let q0=P[ri(P.length)],q1=P[ri(P.length)],s=P[ri(P.length)],v=P[ri(P.length)];if(s===v)continue;let [Ls,Us]=interval(s,q0,ri(5)),[Lv,Uv]=interval(v,q0,ri(5)),gap=Lv-Us,dx=q1[0]-q0[0],dy=q1[1]-q0[1],sx=v[0]-s[0],sy=v[1]-s[1],q2=dx*dx+dy*dy,d2=sx*sx+sy*sy;
 if(gap>0&&gap*gap>q2*d2){C(dot(q1,v)>dot(q1,s),'true Euclidean region progress');region.ballCert++}
 if(gap>0&&4*gap*gap>(4*dx*dx+dy*dy)*(sx*sx+4*sy*sy)){C(dot(q1,v)>dot(q1,s),'true ellipsoid region progress');region.ellipsoidCert++}
 let contraction=4*Lv-3*Us-4225,wx=4*v[0]-3*s[0],wy=4*v[1]-3*s[1];
 if(contraction>=0){C(4*dot(q0,v)-3*dot(q0,s)>=4225,'actual squared distance contraction');region.contractionCert++}
 if(contraction>0&&contraction*contraction>q2*(wx*wx+wy*wy)){C(4*dot(q1,v)-3*dot(q1,s)>4225,'region contraction true');region.contractionRegion++}
 region.controls++;
 }
 stats.region=region;

 return stats;
}
console.log(JSON.stringify(controls(),null,2))