let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
let seed=0x11bc589a;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function model(X,Y,D){const m=X.length,n=Y.length,N=m+n,P=X.map(y=>[0,y]).concat(Y.map(y=>[D,y])),dist=P.map(a=>P.map(b=>(a[0]-b[0])**2+(a[1]-b[1])**2)),E=[],Eid=new Map();const key=(a,b)=>a<b?a+','+b:b+','+a;
 function push(a,b,type){const i=E.length;E.push({a,b,type,id:i,cost:1,status:0});Eid.set(key(a,b),i)}
 for(let i=0;i<m-1;i++)push(i,i+1,'A');for(let j=0;j<n-1;j++)push(m+j,m+j+1,'B');for(let i=0;i<m;i++)for(let j=0;j<n;j++)push(i,m+j,'C');
 const which=i=>i<m?0:1,other=i=>Array.from({length:which(i)?m:n},(_,j)=>which(i)?j:m+j),near=i=>[i===0||i===m?-1:i-1,i===m-1||i===N-1?-1:i+1];
 const empty=i=>[near(i)[0]<0?1:0,near(i)[1]<0?1:0,0,0];
 const contrib=P.map((_,i)=>P.map((_,j)=>{
  if(i===j)return empty(i);const improves=t=>t<0||dist[j][t]<dist[i][t],T=other(i),bits=T.map(improves);let p=0,s=0;while(p<T.length&&bits[p])p++;while(s<T.length&&bits[T.length-1-s])s++;
  A(bits.every((v,k)=>v===(k<p||k>=T.length-s)),'cross-line strict ray summary');
  return[improves(near(i)[0])?1:0,improves(near(i)[1])?1:0,p,s]
 }));
 const merge=(x,y)=>x.map((v,i)=>Math.max(v,y[i])),ok=(i,s)=>s[0]&&s[1]&&s[2]+s[3]>=other(i).length;
 function strict(F){return P.every((_,i)=>P.every((_,t)=>i===t||F.some(e=>e.a===i?dist[e.b][t]<dist[i][t]:e.b===i?dist[e.a][t]<dist[i][t]:false)))}
 function summaryValid(F){return P.every((_,i)=>ok(i,F.reduce((s,e)=>e.a===i?merge(s,contrib[i][e.b]):e.b===i?merge(s,contrib[i][e.a]):s,empty(i))))}
 function planar(F){const C=F.filter(e=>e.type==='C');return !C.some(e=>C.some(f=>e.a<f.a&&e.b>f.b))}
 return{m,n,N,P,E,Eid,key,dist,empty,contrib,merge,ok,strict,summaryValid,planar}
}
function dp(M){
 const {m,n,E,Eid,key,empty,contrib,merge,ok}=M,forced=E.filter(e=>e.type==='C'&&e.status===1).sort((a,b)=>a.a-b.a||a.b-b.b);
 if(forced.some((e,i)=>i&&e.b<forced[i-1].b))return null;
 const F=Array.from({length:m},()=>Array.from({length:n},()=>new Map()));
 function set(i,j,sa,sb,k,cost,mask){let k0=[...sa,...sb,k].join(','),old=F[i][j].get(k0);if(!old||cost<old.cost)F[i][j].set(k0,{sa,sb,k,cost,mask})}
 set(0,0,empty(0),empty(m),0,0,0);let best=null,states=0,trans=0;
 const choices=e=>e.status===1?[1]:e.status===-1?[0]:[0,1];
 for(let i=0;i<m;i++)for(let j=0;j<n;j++)for(const st of F[i][j].values()){
  states++;let f=forced[st.k];if(f&&(f.a<i||f.b<m+j))continue;
  const e=E[Eid.get(key(i,m+j))];for(let take of choices(e)){
   let k=st.k;if(f&&f.id===e.id){if(!take)continue;k++}
   let sa=take?merge(st.sa,contrib[i][m+j]):st.sa,sb=take?merge(st.sb,contrib[m+j][i]):st.sb,c=st.cost+(take?e.cost:0),mask=st.mask|(take?(1<<e.id):0);
   if(i===m-1&&j===n-1){if(k===forced.length&&ok(i,sa)&&ok(m+j,sb)&&(!best||c<best.cost))best={cost:c,mask};continue}
   if(i+1<m){const a=E[Eid.get(key(i,i+1))];for(let z of choices(a)){let cur=z?merge(sa,contrib[i][i+1]):sa;if(!ok(i,cur))continue;let next=z?merge(empty(i+1),contrib[i+1][i]):empty(i+1);set(i+1,j,next,sb,k,c+(z?a.cost:0),mask|(z?(1<<a.id):0));trans++}}
   if(j+1<n){const a=E[Eid.get(key(m+j,m+j+1))];for(let z of choices(a)){let cur=z?merge(sb,contrib[m+j][m+j+1]):sb;if(!ok(m+j,cur))continue;let next=z?merge(empty(m+j+1),contrib[m+j+1][m+j]):empty(m+j+1);set(i,j+1,sa,next,k,c+(z?a.cost:0),mask|(z?(1<<a.id):0));trans++}}
  }
 }
 return best?{...best,states,trans}:{cost:null,states,trans}
}
let controls={banks:0,smallD:0,strictTies:0,signed:0,forcedBanks:0,forbiddenBanks:0,feasible:0,infeasible:0,forcedCrossing:0,states:0,transitions:0,masks:0,summaryMatches:0,actualOutputs:0,unitCrossingLoss:[]};
for(let bank=0;bank<170;bank++){
 let m=1+rand(4),n=1+rand(4);if(m+n>7)n--;let Xs=new Set(),Ys=new Set();while(Xs.size<m)Xs.add(rand(16)-8);while(Ys.size<n)Ys.add(rand(16)-8);let X=[...Xs].sort((a,b)=>a-b),Y=[...Ys].sort((a,b)=>a-b),D=1+rand(10),M=model(X,Y,D);
 if(D<Math.max(X.at(-1)-X[0],Y.at(-1)-Y[0]))controls.smallD++;
 if(M.P.some((_,i)=>{let d=M.dist[i].filter((_,j)=>i!==j);return new Set(d).size<d.length}))controls.strictTies++;
 if(bank%3!==0){for(const e of M.E)e.cost=rand(13)-5;controls.signed++}
 if(bank%4!==0){for(const e of M.E){let k=rand(9);if(k===0)e.status=1;if(k===1)e.status=-1}}
 if(M.E.some(e=>e.status===1))controls.forcedBanks++;if(M.E.some(e=>e.status===-1))controls.forbiddenBanks++;
 const R=dp(M);if(R===null)controls.forcedCrossing++;else{controls.states+=R.states;controls.transitions+=R.trans}
 let opt=null,uncross=null,maskbest=0;
 for(let mask=0;mask<2**M.E.length;mask++){
  const F=M.E.filter(e=>(mask>>>e.id)&1);if(M.E.some(e=>e.status===1&&!((mask>>>e.id)&1)||e.status===-1&&((mask>>>e.id)&1)))continue;
  const cost=F.reduce((s,e)=>s+e.cost,0);const valid=M.strict(F),v2=M.summaryValid(F);A(valid===v2,'all masks local summary iff actual rows');controls.summaryMatches++;
  if(valid){if(uncross===null||cost<uncross)uncross=cost;if(M.planar(F)&&(opt===null||cost<opt)){opt=cost;maskbest=mask}}
  controls.masks++
 }
 A((R===null?null:R.cost)===opt,'DP optimum equals exhaustive');
 if(opt!==null){const F=M.E.filter(e=>(R.mask>>>e.id)&1);A(M.strict(F)&&M.planar(F)&&F.reduce((s,e)=>s+e.cost,0)===opt);A(M.E.every(e=>e.status===0||((R.mask>>>e.id)&1)===(e.status===1?1:0)));controls.feasible++;controls.actualOutputs++}
 else controls.infeasible++;
 if(bank%3===0&&M.E.every(e=>e.status===0)&&opt!==null&&uncross!==null&&opt>uncross)controls.unitCrossingLoss.push({X,Y,D,opt,uncross});
 controls.banks++;
}
// Additional deliberate no-force unit search for crossing-only losses.
for(let bank=0;bank<200;bank++){
 let m=3,n=3+(bank%2),X=new Set(),Y=new Set();while(X.size<m)X.add(rand(13)-6);while(Y.size<n)Y.add(rand(13)-6);
 let x=[...X].sort((a,b)=>a-b),y=[...Y].sort((a,b)=>a-b),D=1+rand(5),M=model(x,y,D),R=dp(M);if(R.cost===null)continue;
 let min=R.cost;for(let mask=0;mask<2**M.E.length;mask++){let F=M.E.filter(e=>(mask>>>e.id)&1);if(F.length>=min)continue;if(M.strict(F))min=F.length}
 if(min<R.cost)controls.unitCrossingLoss.push({X:x,Y:y,D,opt:R.cost,uncross:min});
}
console.log(JSON.stringify({assertions,controls},null,2));
