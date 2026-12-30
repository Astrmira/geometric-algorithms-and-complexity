'use strict';const assert=require('assert/strict'),crypto=require('crypto');
const t=5,C=[0,0,1,0,2,3,3,4,4],BANKS=["ffffffff","77777777","57575757","ff0000ff","53535353","7770777","55575557","99991111","55550303","17171717","13571357","55551313","1515153f","77000077","f000000f","3510351","5550333","55555557","11191119","55550003","15171517","55571113","55551113","50035003","70070007","99110011","43434141","55550103","81810101","55010003","11071107","55031103","55110003","1111000f","171717","3570357","15131513","135f1111","55071103","13511351","55131113","55110013","55051103","57000057","c00c3003","53000053","70000007","c0000003","51010003","11111119","15151517","55000003","10071007","19190011","11110109","1010181","15150003","11171117","13571111","11051107","171517","15150017","55000057","11130507","55570103","15151113","51135111","50035001","50010003","41410103","43430041","90091001","91010001","43410041","11110009","3410041","2410241","15150103","15150013","55110103","11110007","50000003","81010001","40034001","80010001","11010007","3510001","11051103","1f110011","5110013","51110003","17000017","71357","55130103","3510111","15051103","51110103","90000009","80000001","1110119","55570101","151517","11000007","41430101","3410001","100f1001","43410001","19110001","10091001","91110001","10000007","3550001","1170117","1071117","11110107","3570111","11150107","1051113","5110113","15000017","55030101","1111111f","57550001","13511111","51111113","90010001","51000013","50031001","10010009","10010007","40041003","81000001","1110007","13510001","55010103","11190001","1150117","1051117","11111117","2410001","10071001","1010017","71117","17150001","1110107","11010107","1000017","1110117","51117","1010117","10117"].map(x=>BigInt('0x'+x)),L=2*t,n=C.length,N=n+L,k=Math.max(...C)+1,rows=1<<t,M=(1n<<BigInt(rows))-1n,idx=Array.from({length:n},(_,i)=>i),rowBits=Array.from({length:rows},(_,i)=>1n<<BigInt(i)),mand=Array.from({length:k},(_,c)=>idx.filter(v=>C[v]===c).length===3),h=mand.filter(Boolean).length,usePivot=true;
assert(!usePivot||t-(k-1)===h);
let S={t,C,banks:0,traceWords:0,pivotPlans:0,pivotDuplicates:0,nodes:0,tracePrunes:0,geometryPrunes:0,essentialPrunes:0,sectorPrunes:0,fullContacts:0,hiddenCovers:0,planarStocks:0,regionTests:0,faceNodes:0,faceInsertions:0,crosscutTests:0,crosscutNodes:0,crosscutSteps:0,crosscutExcluded:0,crosscutUnresolved:0,positive:[]};
let lit=Array.from({length:L},(_,a)=>{let m=0n;for(let r=0;r<rows;r++)if((r>>(a>>1)&1)===(a&1))m|=rowBits[r];return m;}),clauses=[];for(let a=0;a<L;a++)for(let b=a+1;b<L;b++)if(a>>1!==b>>1)clauses.push({a,b,f:lit[a^1]&lit[b^1]});
let allW=[],wm=new Map;for(let w=0;w<1<<L;w++){if(Array.from({length:t},(_,i)=>(w>>(2*i)&3)===3).some(Boolean))continue;let m=M;for(let a=0;a<L;a++)if(w>>a&1)m&=lit[a];allW.push({w,m});wm.set(w,m);}
let gaps=Array.from({length:1<<n},(_,a)=>{let P=idx.filter(i=>a>>i&1);if(P.length<2)return[{closed:(1<<n)-1,open:(1<<n)-1,a:-1,b:-1}];return P.map((x,i)=>{let y=P[(i+1)%P.length],G=0;for(let v=x;;v=(v+1)%n){G|=1<<v;if(v===y)break;}return{closed:G,open:G^(1<<x)^(1<<y),a:x,b:y};});}),allow=Array.from({length:1<<n},()=>new Uint8Array(1<<n));
for(let a=0;a<1<<n;a++)for(let b=0;b<=a;b++){let ok=gaps[a].some(g=>!(b&~g.closed))&&gaps[b].some(g=>!(a&~g.closed));allow[a][b]=allow[b][a]=Number(ok);}
function covers(B,available){let missing=M^B,ans=[],seen=new Set;
 function rec(covered,chosen,mask){if(covered===missing){if(seen.has(mask))return;seen.add(mask);for(let i=0;i<chosen.length;i++){let c=0n;for(let j=0;j<chosen.length;j++)if(i!==j)c|=available[chosen[j]].f;if(c===missing)return;}ans.push(chosen.map(i=>[n+available[i].a,n+available[i].b]));return;}
 let best=null;for(let r=0;r<rows;r++)if((missing&~covered)&rowBits[r]){let Q=available.flatMap((x,i)=>(x.f&rowBits[r])&&!(mask>>BigInt(i)&1n)?[i]:[]);if(!Q.length)return;if(!best||Q.length<best.length)best=Q;}for(let i of best)rec(covered|available[i].f,chosen.concat(i),mask|(1n<<BigInt(i)));}
 rec(0n,[],0n);return ans;}
function planeLocal(B,E){
 S.regionTests++;const edgeKey=(a,b)=>a<b?a+','+b:b+','+a,bound=new Set(B.map((a,i)=>edgeKey(a,B[(i+1)%B.length]))),pending=E.filter(([a,b])=>!bound.has(edgeKey(a,b)));
 let seen=new Set(B),rest=pending.slice(),order=[];while(true){let i=rest.findIndex(([a,b])=>seen.has(a)!==seen.has(b));if(i<0)break;let [a,b]=rest.splice(i,1)[0];if(!seen.has(a))[a,b]=[b,a];seen.add(b);order.push([a,b]);}
 if(!rest.every(([a,b])=>seen.has(a)&&seen.has(b)))return false; // Every pivot stock connects to its local region boundary.
 function addNew(i,F){S.faceNodes++;if(i===order.length)return addOld(F,rest);
  let[a,b]=order[i];for(let j=0;j<F.length;j++){let L=F[j];for(let x=0;x<L.length;x++)if(L[x]===a){let Q=F.slice();Q[j]=L.slice(0,x).concat([a,b],L.slice(x));S.faceInsertions++;if(addNew(i+1,Q))return true;}}return false;
 }
 function places(F,a,b){let R=[];for(let j=0;j<F.length;j++){let L=F[j];for(let i=0;i<L.length;i++)if(L[i]===a)for(let z=0;z<L.length;z++)if(L[z]===b){let [u,v]=i<z?[i,z]:[z,i];if(v-u<2||L.length-v+u<2)continue;R.push([j,u,v]);}}return R;}
 function addOld(F,R){S.faceNodes++;if(!R.length)return true;
  let best=null,i=-1;for(let u=0;u<R.length;u++){let P=places(F,...R[u]);if(!P.length)return false;if(!best||P.length<best.length){best=P;i=u;}}
  let A=R.slice();A.splice(i,1);for(let[j,u,v]of best){let L=F[j],Q=F.slice();Q.splice(j,1,L.slice(u,v+1),L.slice(v).concat(L.slice(0,u+1)));S.faceInsertions++;if(addOld(Q,A))return true;}return false;
 }
 return addNew(0,[B.slice()]);
}



let crossWitness=null,digest=crypto.createHash('sha256'),certs=[];
function crosscutOracle(edges){
 S.crosscutTests++;crossWitness=null;let adj=Array(N).fill(0);for(let[a,b]of edges){if(b>=n)adj[a]|=1<<(b-n);if(a>=n)adj[b]|=1<<(a-n);}
 const all=(1<<(2*t))-1;
 function linked(a,b,mask){
  let Q=[],pred=Array(2*t).fill(-2),A=adj[a]&mask;while(A){let p=A&-A;A^=p;let j=Math.log2(p);Q.push(j);pred[j]=-1;}
  for(let h=0;h<Q.length;h++){let j=Q[h];if(adj[b]>>j&1){let L=[b];while(j>=0){L.push(n+j);j=pred[j];}L.push(a);return L.reverse();}
   let K=adj[n+j]&mask;while(K){let p=K&-K;K^=p;let z=Math.log2(p);if(pred[z]===-2){pred[z]=j;Q.push(z);}}
  }return null;
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  const visited=new Set;
  function dfs(u,M,L){S.crosscutNodes++;
   if((adj[c]>>(u-n))&1){let Q=linked(b,d,all^M);if(Q){crossWitness=[L.concat(c),Q];return true;}}
   let K=(u-n)*(1<<(2*t))+M;if(visited.has(K))return false;visited.add(K);
   let P=adj[u]&~M;while(P){let p=P&-P;P^=p;S.crosscutSteps++;let v=n+Math.log2(p);if(dfs(v,M|p,L.concat(v)))return true;}return false;
  }
  let R=adj[a];while(R){let p=R&-R;R^=p;let u=n+Math.log2(p);if(dfs(u,p,[a,u])){
   let [P,Q]=crossWitness;assert(P[0]===a&&P.at(-1)===c&&Q[0]===b&&Q.at(-1)===d);assert.equal(new Set(P.concat(Q)).size,P.length+Q.length);
   let key=(x,y)=>x<y?x+','+y:y+','+x,E=new Set(edges.map(e=>key(...e)));
   for(let L of [P,Q])for(let i=0;i<L.length-1;i++)assert(E.has(key(L[i],L[i+1]))&&(i===0||L[i]>=n));
   return false;
  }}
 }
 return true;
}

function symmetryRoots(B){let parent=Array.from({length:L},(_,i)=>i),find=a=>parent[a]===a?a:parent[a]=find(parent[a]),join=(a,b)=>{a=find(a);b=find(b);if(a!==b)parent[Math.max(a,b)]=Math.min(a,b);};function sym(p,flip){let BB=0n;for(let r=0;r<rows;r++)if(B&rowBits[r]){let rr=flip;for(let j=0;j<t;j++)rr^=((r>>j&1)<<p[j]);BB|=rowBits[rr];}if(BB===B)for(let a=0;a<L;a++){let j=p[a>>1],b=(j<<1)|((a&1)^(flip>>j&1));join(a,b);}}
 let I=Array.from({length:t},(_,i)=>i);for(let i=0;i<t;i++)sym(I,1<<i);for(let i=0;i<t;i++)for(let j=i+1;j<t;j++){let p=I.slice();[p[i],p[j]]=[p[j],p[i]];for(let a=0;a<2;a++)for(let b=0;b<2;b++)sym(p,(a<<i)|(b<<j));sym(I,(1<<i)|(1<<j));}return Array.from({length:L},(_,i)=>find(i));}
function countBits(x){let n=0;while(x){x&=x-1n;n++;}return n;}
for(let B of BANKS){S.banks++;let available=clauses.filter(c=>!(B&c.f)),words=allW.filter(x=>x.w).map(x=>({...x,tr:x.m&B})).filter(x=>x.tr&&Array.from({length:L},(_,a)=>!(x.w>>a&1)||(wm.get(x.w^(1<<a))&B)!==x.tr).every(Boolean));S.traceWords+=words.length;
 let W=words.length,wb=words.map((_,i)=>1n<<BigInt(i)),wIndex=new Map(wb.map((b,i)=>[b,i])),all=(1n<<BigInt(W))-1n,compat=words.map(w=>words.reduce((m,v,i)=>w.tr&v.tr?m:m|wb[i],0n)),remTr=words.map(w=>Array.from({length:L},(_,a)=>w.w>>a&1?wm.get(w.w^(1<<a))&B:0n)),witness=remTr.map(A=>A.map(r=>r?words.reduce((m,v,j)=>r&v.tr?m|wb[j]:m,0n):0n)),ownCache=new Map,litWords=Array.from({length:L},(_,a)=>words.reduce((m,w,i)=>w.w>>a&1?m|wb[i]:m,0n)),coordWords=Array.from({length:t},(_,a)=>litWords[2*a]|litWords[2*a+1]);
 function own(tr){if(!ownCache.has(tr))ownCache.set(tr,words.reduce((m,v,j)=>tr&v.tr?m|wb[j]:m,0n));return ownCache.get(tr);}
 let force=Array.from({length:L},(_,a)=>words.reduce((s,w,i)=>(w.tr&~lit[a])?s:s|wb[i],0n)),plans=[],sym=symmetryRoots(B);
 for(let a=0;a<L;a++){if(sym[a]!==a)continue;let Q=B&lit[a^1],fix=0;for(let j=0;j<t;j++)if(!(Q&lit[2*j])||!(Q&lit[2*j+1]))fix++;if(fix===1||fix===2)for(let c=0;c<k;c++){let G=idx.filter(i=>C[i]===c),allG=G.reduce((m,v)=>m|(1<<v),0);if(!mand[c]&&fix===1||mand[c]&&fix===2)plans.push({a,g:allG});if(mand[c]&&fix===1)for(let m=1;m<(1<<G.length)-1;m++)plans.push({a,g:G.reduce((s,v,i)=>s|((m>>i&1)<<v),0)});}}
 S.pivotPlans+=plans.length;
 let mask=Array(L).fill(0),cp=Array(t).fill(0),chosen=Array(n).fill(-1),common=Array(k).fill(B),HC=null,planIndex=0;
 function geometryDomain(u,D){let bit=1<<u,forbid=0n;for(let a=0;a<L;a++)if(!allow[mask[a]|bit][mask[a^1]])forbid|=litWords[a];
 for(let a=0;a<t;a++){let bad=false;for(let b=0;b<t;b++)if(a!==b&&!allow[cp[a]|bit][cp[b]]){bad=true;break;}if(bad)forbid|=coordWords[a];}
 for(let a=0;a<t;a++)for(let b=a+1;b<t;b++)if(!allow[cp[a]|bit][cp[b]|bit])forbid|=coordWords[a]&coordWords[b];
 return D&~forbid;}
 function lost(v,a,u,D){return C[u]!==C[v]&&Boolean(witness[chosen[v]][a]&D[u]);}
 function checkSector(D){for(let a=0;a<L;a++){let P=mask[a];if(!P||!(P&(P-1)))continue;let Q=mask[a^1],poles=idx.filter(v=>P>>v&1),ok=false;
 for(let g of gaps[P]){if(Q&~g.open)continue;let roots=idx.filter(v=>g.open>>v&1);if(poles.every(v=>roots.some(u=>lost(v,a,u,D)))){ok=true;break;}}if(!ok)return false;}return true;}
 function finish(D){for(let j=0;j<planIndex;j++){let{a,g}=plans[j];if(idx.every(v=>Boolean(force[a]&wb[chosen[v]])===Boolean(g>>v&1))){S.pivotDuplicates++;return false;}}
 // Final star-gap witnesses; assigned same-pole contacts >=3 require two same-color sector anchors.
 for(let a=0;a<L;a++){let P=mask[a];if(!P||!(P&(P-1)))continue;let Q=mask[a^1],poles=idx.filter(v=>P>>v&1);if(!gaps[P].some(g=>!(Q&~g.open)&&(poles.length<3||C[g.a]===C[g.b])&&poles.every(v=>idx.some(u=>(g.open>>u&1)&&lost(v,a,u,D)))))return false;}
 S.fullContacts++;if(!HC)HC=covers(B,available);let E=[];for(let a=0;a<t;a++)E.push([n+2*a,n+2*a+1]);for(let v=0;v<n;v++)for(let a=0;a<L;a++)if(words[chosen[v]].w>>a&1)E.push([v,n+a]);for(let H of HC){S.hiddenCovers++;let P=planeLocal(idx,E.concat(H)),Q=crosscutOracle(E.concat(H));if(!Q){assert(!P);S.crosscutExcluded++;let R={B:B.toString(16),words:chosen.map(i=>words[i].w),H,crossWitness};digest.update(JSON.stringify(R));certs.push(R);}else S.crosscutUnresolved++;if(P){S.planarStocks++;S.positive.push({B:B.toString(16),words:chosen.map(i=>words[i].w),H});return true;}}return false;
 }
 function go(D,left){S.nodes++;if(!left)return finish(D);let v=-1,size=Infinity;for(let u=0;u<n;u++)if(chosen[u]<0){let z=countBits(D[u]);if(z<size){size=z;v=u;if(z===1)break;}}assert(v>=0&&size>0);let c=C[v],bit=1<<v,prev=common[c],A=D[v];
 while(A){let b=A&-A;A^=b;let wi=wIndex.get(b),w=words[wi],tr=prev&w.tr;assert(tr);let D1=D.slice(),ok=true;D1[v]=b;chosen[v]=wi;common[c]=tr;for(let u=0;u<n;u++)if(chosen[u]<0){D1[u]&=C[u]===c?own(tr):compat[wi];if(!D1[u]){ok=false;break;}}
  if(!ok){S.tracePrunes++;chosen[v]=-1;common[c]=prev;continue;}
  let change=[];for(let a=0;a<L;a++)if(w.w>>a&1){mask[a]|=bit;cp[a>>1]|=bit;change.push(a);}for(let u=0;u<n&&ok;u++)if(chosen[u]<0){D1[u]=geometryDomain(u,D1[u]);if(!D1[u])ok=false;}
  if(!ok)S.geometryPrunes++;else{
   for(let u=0;u<n&&ok;u++)if(chosen[u]>=0)for(let a=0;a<L;a++)if(words[chosen[u]].w>>a&1&&!idx.some(z=>lost(u,a,z,D1))){ok=false;break;}
   if(!ok)S.essentialPrunes++;else if(!checkSector(D1)){ok=false;S.sectorPrunes++;}
   // Cheap trace arc propagation when a domain has become singleton.
   if(ok){let changed=true;while(changed&&ok){changed=false;for(let u=0;u<n&&ok;u++)if(chosen[u]<0&&!(D1[u]&(D1[u]-1n))){let wu=wIndex.get(D1[u]);for(let z=0;z<n;z++)if(z!==u&&chosen[z]<0){let val=D1[z]&(C[z]===C[u]?own(words[wu].tr):compat[wu]);if(!val){ok=false;break;}if(val!==D1[z]){D1[z]=val;changed=true;}}}}}
   if(ok&&go(D1,left-1))return true;
  }
  for(let a of change){mask[a]^=bit;cp[a>>1]^=bit;}chosen[v]=-1;common[c]=prev;
 }return false;}
 let pos=false;for(planIndex=0;planIndex<plans.length;planIndex++){let{a,g}=plans[planIndex],D=idx.map(v=>(g>>v&1)?force[a]:all^force[a]);if(D.every(Boolean)&&go(D,n)){pos=true;break;}}if(pos)break;
 if(S.banks%10===0)console.error(JSON.stringify({progress:S.banks,total:BANKS.length,nodes:S.nodes,candidates:S.fullContacts}));
}
S.digest=digest.digest('hex');console.log(JSON.stringify(S));if(S.positive.length)console.log(JSON.stringify(S.positive));else if(certs.length<1000||process.argv.includes('--emit-records'))console.log('records '+JSON.stringify(certs));