
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,rat=(a,b)=>b<0n?[-a,-b]:[a,b],cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]);
function evaluate(lines,label,K=4){
 let P=lines.map(x=>x.map(BigInt)),n=P.length,events=Array.from({length:n},()=>[]),cross=[],rank=Array(K+1).fill(0),rankTests=0,pairTests=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let a=P[i],b=P[j];assert(a[0]!==b[0],'parallel');let x=rat(b[1]-a[1],a[0]-b[0]),[u,v]=x,y=a[0]*u+a[1]*v,lo=[],tie=[];
  for(let h=0;h<n;h++){let z=P[h][0]*u+P[h][1]*v-y;rankTests++;if(z<0n)lo.push(h);if(!z)tie.push(h)}
  if(tie.length!==2)return null;
  let r=lo.length+1,F={i,j,x,r,lo};cross.push(F);if(r<=K)rank[r]++;events[i].push({j,x,r,D:P[j][0]>P[i][0],F});events[j].push({j:i,x,r,D:P[i][0]>P[j][0],F});pairTests++;
 }
 cross.sort((a,b)=>cmp(a.x,b.x)||a.i-b.i||a.j-b.j);
 let as=Array(K).fill(0),gs=Array(K).fill(0),types={},charges=Array.from({length:K},()=>new Set),extraCharges=new Set,hull4Charges=new Set,FCharges=new Set,top1=[],vecs=[],localChecks=0,truncChecks=0,gapChecks=0,profileChecks=0;
 const key=F=>F.i+','+F.j;
 for(let i=0;i<n;i++){
  let E=events[i].sort((a,b)=>cmp(a.x,b.x));assert(E.every((e,k)=>!k||cmp(E[k-1].x,e.x)<0),'triple own tie');
  let A=E.filter(z=>z.D).length,depth=A,lo=new Set(E.filter(z=>z.D).map(e=>e.j)),v=Array.from({length:K},(_,j)=>depth<=j?1:0),g=Array(K).fill(0),gap=[],one=depth===1?{k:-1,j:[...lo][0]}:null,mins=depth;
  for(let k=0;k<E.length;k++){
   let e=E[k],before=depth;assert(e.D===lo.has(e.j),'wrong state');
   if(e.D){lo.delete(e.j);depth--;if(depth<K)v[depth]++;}else{lo.add(e.j);depth++;}
   localChecks++;assert(depth===lo.size&&e.r===Math.max(depth,before),'depth and crossing rank');
   if(depth===1)one={k,j:[...lo][0]};
   mins=Math.min(mins,depth);
   if(!e.D&&before>=1&&before<K&&k+1<E.length&&E[k+1].D){
    let z=E[k+1],r=before+1;g[before]++;
    let F=cross.find(F=>F.r===r-1&&cmp(e.x,F.x)<0&&cmp(F.x,z.x)<0&&P[i][0]*F.x[0]+P[i][1]*F.x[1]>P[F.i][0]*F.x[0]+P[F.i][1]*F.x[1]);
    // the witness crossing lies within a simple gap, so the owner has exactly r labels below and is the unique rank r+1.
    assert(F,'simple gap rank-cross witness');let val=P[i][0]*F.x[0]+P[i][1]*F.x[1],less=P.filter(p=>p[0]*F.x[0]+p[1]*F.x[1]<val).length;assert(less===r,'unique owner rank at charged crossing');
    assert(!charges[before].has(key(F)),'rank crossing charged twice');charges[before].add(key(F));gapChecks++;
    if(before===2)gap.push({k,e,z});
   }
  }
  assert(depth===n-1-A,'end depth');
  let down=E.filter(z=>z.D),up=E.filter(z=>!z.D),S=new Set([...down.slice(-K),...up.slice(0,K)]),seq='D'.repeat(Math.max(0,K-down.length))+E.filter(z=>S.has(z)).map(z=>z.D?'D':'U').join('')+'U'.repeat(Math.max(0,K-up.length));
  let dv=K,v2=Array(K).fill(0),g2=Array(K).fill(0);assert(seq.length===2*K,'truncated path length');
  for(let k=0;k<seq.length;k++){if(seq[k]==='D'){dv--;if(dv<K)v2[dv]++;if(k&&seq[k-1]==='U'&&dv<K)g2[dv]++;}else dv++;}
  assert(JSON.stringify(v)===JSON.stringify(v2)&&JSON.stringify(g)===JSON.stringify(g2),'truncated path mismatch');truncChecks++;
  if(v[0])top1.push(i);
  let ex=null;if(!v[0]&&v[1]===1&&v[2]===2){
   assert(gap.length===1&&one,'extra rank3 gap');let G=gap[0],j=one.j,F=one.k<G.k?G.z.F:G.e.F;assert(F.r===3&&(F.i===j||F.j===j),'wrong charged top1 boundary');
   assert(!extraCharges.has(key(F)),'extra charged crossing duplicated');extraCharges.add(key(F));ex=[{j,F:key(F)}];
  }
  if(v[2]===3){assert(!v[0]&&!v[1]&&gap.length===2,'triple third components');let F1=gap[0],F2=gap[1];let first=[F1.z.j,F2.z.j],last=[F1.e.j,F2.e.j],x=F1.e.x,y=F2.z.x;const at=(q,ps)=>ps.map(j=>({j,s:P[j][0]*q[0]+P[j][1]*q[1]})).sort((a,b)=>sg(a.s-b.s))[0].j;let a=at(x,first),b=at(y,last),Fa=[F1.z,F2.z].find(e=>e.j===a).F,Fb=[F1.e,F2.e].find(e=>e.j===b).F;assert(Fa.r===3&&Fb.r===3&&key(Fa)!==key(Fb),'triple hull charge rank');for(let F of [Fa,Fb]){assert(!extraCharges.has(key(F)),'triple hull crossing used twice');extraCharges.add(key(F));}ex=[{j:a,F:key(Fa)},{j:b,F:key(Fb)}];}
  let FH=null;const minStates=[];let Q=A;for(let k=-1;k<E.length;k++){if(k>=0)Q+=E[k].D?-1:1;if(Q===mins)minStates.push(k);}
  function hullAt(k){let x;if(k<0)x=[E[0].x[0]-E[0].x[1],E[0].x[1]];else if(k===E.length-1)x=[E[k].x[0]+E[k].x[1],E[k].x[1]];else {let a=E[k].x,b=E[k+1].x;x=[a[0]*b[1]+b[0]*a[1],2n*a[1]*b[1]];}return P.map((p,j)=>({j,s:p[0]*x[0]+p[1]*x[1]})).sort((a,b)=>sg(a.s-b.s))[0].j;}
  const Fcase=!v[0]&&!v[1]&&v[2]===2&&!g[2],Hcase=(!v[0]&&v[1]&&v[3]===2)||(!v[0]&&!v[1]&&v[2]&&v[3]===3)||v[3]===4;
  if(Fcase||Hcase){assert(!ex,'overlapping hull charges');let J=Fcase||v[3]===4?[hullAt(minStates[0]),hullAt(minStates[minStates.length-1])]:[hullAt(minStates[0])];assert(new Set(J).size===J.length&&J.every(j=>j!==i),'first/last hull distinct');FH=[];for(let j of J){let F=E.find(e=>e.j===j).F;assert(Fcase?(F.r===3||F.r===4):F.r===4,'new hull charge wrong rank');let z=key(F);assert(!extraCharges.has(z)&&!hull4Charges.has(z)&&!FCharges.has(z),'new hull crossing reused');(Fcase?FCharges:hull4Charges).add(z);FH.push({j,F:z});}}
  for(let j=0;j<K;j++){as[j]+=v[j];gs[j]+=g[j];}
  let typ=v.concat(g).join(',');types[typ]=(types[typ]||0)+1;vecs.push({i,v,g,mins,seq,ex,FH});
 }
 for(let row of vecs)for(let P of [row.ex,row.FH])if(P)for(let u of P)assert(top1.includes(u.j),'charged label not top1');
 for(let j of top1)assert(events[j].filter(x=>x.r===3).length<=2,'hull rank3 degree');
 for(let r=1;r<=K;r++){
  assert(as[r-1]===rank[r]+r,'rank/owner component equality');assert(as.slice(0,r).reduce((s,x)=>s+x,0)<=r*n,'cumulative bound');profileChecks++;
  if(r>=2){assert(gs[r-1]===charges[r-1].size&&gs[r-1]<=rank[r-1],'simple gap bound');profileChecks++;}
 }
 assert(extraCharges.size<=2*top1.length,'top1 side charge');assert(hull4Charges.size<=2*top1.length,'top1 rank4 side charge');assert(extraCharges.size+FCharges.size+hull4Charges.size<=4*top1.length,'combined hull charge');
 assert(as[0]<=as[1]&&as[1]<=Math.min(2*n-as[0],n+as[0]-1),'rank2 mixed bound');
 let c=rank.slice(1).map(x=>x+1),setsChecked=0;
 if(n<=24){
  let keys=[];for(let F of cross)if(!keys.length||cmp(keys[keys.length-1],F.x))keys.push(F.x);
  let xs=[ [keys[0][0]-keys[0][1],keys[0][1]],...keys.slice(1).map((x,i)=>[x[0]*keys[i][1]+keys[i][0]*x[1],2n*x[1]*keys[i][1]]),[keys[keys.length-1][0]+keys[keys.length-1][1],keys[keys.length-1][1]]];
  let banks=Array.from({length:K},()=>new Set);
  for(let [u,v] of xs){let S=P.map((p,i)=>({i,s:p[0]*u+p[1]*v})).sort((a,b)=>sg(a.s-b.s));assert(S.every((e,j)=>!j||e.s>S[j-1].s),'midpoint crossing');
   for(let r=1;r<=K;r++){let J=S.slice(0,r).map(x=>x.i).sort((a,b)=>a-b).join(',');banks[r-1].add(J);setsChecked+=n;}
  }
  assert(banks.every((b,i)=>b.size===c[i]),'independent strict rank inventory');
 }
 return {label,n,lines,c,as,gs,types,rankTests,pairTests,localChecks,truncChecks,gapChecks,profileChecks,extraCharges:extraCharges.size,FCharges:FCharges.size,hull4Charges:hull4Charges.size,setsChecked,top1:top1.length}
}
function stock(n,seed){let h=BigInt(seed),f=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number((h>>32n)%10000019n);};return Array.from({length:n},(_,i)=>[-2*i, f()-5000000]);}
let out=[];for(let n of [8,12,16,24,32,64])for(let b=0;b<4;b++){let X=null;for(let j=1;j<=100;j++){X=evaluate(stock(n,b*1000+j),n+'-random-'+(b*1000+j));if(X)break}assert(X,'no generic line sample');out.push(X);}
for(let n of [16,32,64]){for(let w of [[0,200],[0,300,300],[0,307,16,229,241]]){let lines=Array.from({length:n},(_,i)=>[-200*i,100*i*i+w[i%w.length]]),X=evaluate(lines,n+'-periodic-'+w.join(','));if(X)out.push(X);}}
for(let path of ['DDUUDDUU','DUDUDUDU','DDUUDUDU','DDDUUUDU']){let X=null;for(let seed=1;seed<1000;seed++){let h=BigInt(seed),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number((h>>32n)%100003n)+1;},U=new Set([0]),lines=[[0,0]];for(let i=0;i<path.length;i++){let a;do{a=rand()*(path[i]==='D'?1:-1)}while(U.has(a));U.add(a);lines.push([a,-a*(i+1)]);}X=evaluate(lines,'target-path-'+path+'-'+seed);if(X)break;}assert(X,'target generic path');out.push(X);}
let prodChecks=0;for(let A of out)for(let B of out){let s3=A.as.slice(0,3).reduce((s,x,i)=>s+x*B.as[2-i],0),s4=A.as.reduce((s,x,i)=>s+x*B.as[3-i],0);assert(4*s3<=13*A.n*B.n,'mixed rank4 upper');assert(5*s4<=22*A.n*B.n,'rank5 LP upper');let v=A.as.concat(5*A.n-A.as.reduce((s,x)=>s+x,0)),w=B.as.concat(5*B.n-B.as.reduce((s,x)=>s+x,0)),s5=v.reduce((s,x,i)=>s+x*w[4-i],0);assert(25*s5<=141*A.n*B.n,'rank6 LP upper');prodChecks+=3;}

console.log(JSON.stringify({out,prodChecks},null,2));
