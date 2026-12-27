const result=(function replayPort(){
 const F=1000003,seed=2026122702,mod=x=>{x%=F;return x<0?x+F:x};let rng=seed>>>0;
 function rnd(){while(true){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;rng>>>=0;let m=Math.floor(4294967296/F)*F;if(rng<m)return rng%F;}}
 const assert=(b,s)=>{if(!b)throw Error(s)};
 const names=["v","a","b","w","c","d","u","z","h"],ids=Object.fromEntries(names.map((x,i)=>[x,i])),rows=[],priceOwner=[];
 const id=n=>{if(!(n in ids)){ids[n]=names.length;names.push(n);}return ids[n];};
 const row=(R,p=null)=>{rows.push(R.map(([v,b])=>[id(v),b]));priceOwner.push(p===null?null:id(p));};
 for(const [v,a,b]of [["v","a","b"],["v","w","c"],["w","h","d"],["u","v","z"]])row([[v,0],[a,1],[b,1]]);
 const d0=Array(9).fill(0);for(const R of rows)for(const [v,b]of R)d0[v]++;
 const fillers=[];let np=0;for(let v=0;v<9;v++)for(let j=0;j<5-d0[v];j++){let a=`f${np}a`,b=`f${np}b`;np++;row([[names[v],0],[a,0],[b,0]],(v===0||v===3)&&j===0?names[v]:a);fillers.push(a,b);}
 for(let j=0;j<fillers.length;j+=3){let[a,b,c]=fillers.slice(j,j+3);row([[a,0],[b,0],[c,0]],a);row([[a,1],[b,0],[c,0]],b);row([[a,0],[b,1],[c,0]],a);row([[a,0],[b,0],[c,1]],a);}
 const N=names.length;assert(N===75&&rows.length===125&&np===33,"raw counts");
 const degree=Array(N).fill(0),pos=Array(N).fill(0),c=Array(N).fill(0),owned=Array(N).fill(0),old=[],adj=Array.from({length:N},()=>[]),sig=new Set();
 for(let r=0;r<rows.length;r++){let R=rows[r],vs=R.map(x=>x[0]),key=R.map(([v,b])=>2*v+b).sort((a,b)=>a-b).join(",");assert(new Set(vs).size===3&&!sig.has(key),"proper distinct");sig.add(key);
   for(const [v,b]of R){degree[v]++;pos[v]+=b;}for(let j=1;j<3;j++){adj[vs[0]].push(vs[j]);adj[vs[j]].push(vs[0]);}
   let T=R.filter(x=>x[1]===0),A=R.filter(x=>x[1]===1);assert(T.length>0,"baseline true");if(T.length===1){let v=T[0][0];owned[v]++;old.push({r,v,hs:A.map(x=>x[0])});}else{assert(T.some(x=>x[0]===priceOwner[r]),"actual unary owner");c[priceOwner[r]]++;}
 }
 assert(degree.every(x=>x===5)&&pos.every(x=>x<=2),"exact5 majority");
 let seen=new Set([0]),queue=[0];for(let j=0;j<queue.length;j++)for(const v of adj[queue[j]])if(!seen.has(v)){seen.add(v);queue.push(v);}assert(seen.size===N,"connected");
 const R=[0,1,2,3,4,5],rs=new Set(R),owners=old.filter(o=>rs.has(o.v)),mark=R.filter(v=>owned[v]>=2),ordinary=R.filter(v=>!mark.includes(v)),cr=[];
 for(const o of old)for(const h of o.hs)if(rs.has(o.v)!==rs.has(h))cr.push({r:o.r,v:o.v,h,in:rs.has(h)});
 const ip=cr.find(x=>x.in),op=cr.find(x=>!x.in);assert(cr.length===2&&ip.v===6&&ip.h===0&&op.v===3&&op.h===8&&mark.join()==="0"&&c.slice(0,6).join()==="1,0,0,1,0,0","raw port/prices");
 // Independent exact physical support+service enumeration, including boundary ingress and output usage.
 function brute(i,o){let best=Infinity,witness=null,feasible=0,choices=0;
   for(let s=0;s<64;s++){let active=v=>Boolean(s&(1<<v));if((i&&!active(ip.h))||(o&&!active(op.v)))continue;const cnt=Array(6).fill(0);if(i)cnt[ip.h]++;
     let rr=owners.filter(r=>active(r.v)),service=[],ok=false;
     function rec(k){if(k===rr.length){choices++;ok=true;const cost=R.reduce((q,v)=>q+(active(v)?c[v]:0),0);if(cost<best){best=cost;witness={support:R.filter(active),service:service.map(x=>x.slice()),incoming:[...cnt]};}return;}
       let q=rr[k];for(const h of q.hs){if(q.r===op.r&&o&&h!==op.h)continue;if(!rs.has(h)){if(!(q.r===op.r&&h===op.h&&o))continue;service.push([q.r,h]);rec(k+1);service.pop();continue;}
         if(!active(h)||cnt[h])continue;cnt[h]++;service.push([q.r,h]);rec(k+1);service.pop();cnt[h]--;}
     }rec(0);if(ok)feasible++;
   }return {cost:best,witness,feasibleSupports:feasible,serviceChoices:choices};
 }
 const zero=[],one=[1];const val=a=>{for(let j=0;j<a.length;j++)if(a[j])return j;return Infinity;};
 function norm(a){while(a.length&&a[a.length-1]===0)a.pop();return a;}
 function add(a,b,sg=1){let z=Array(Math.max(a.length,b.length)).fill(0);for(let j=0;j<z.length;j++)z[j]=mod((a[j]||0)+sg*(b[j]||0));return norm(z);}
 function mul(a,b){if(!a.length||!b.length)return zero;let z=Array(a.length+b.length-1).fill(0);for(let j=0;j<a.length;j++)if(a[j])for(let k=0;k<b.length;k++)if(b[k])z[j+k]=mod(z[j+k]+a[j]*b[k]);return norm(z);}
 const mono=(a,w)=>{let z=Array(w+1).fill(0);z[w]=mod(a);return norm(z);};
 function pc(x){let n=0;while(x){x&=x-1;n++;}return n;}
 function choose(A,k){if(k<0||k>A.length)return [];let out=[];for(let s=0;s<(1<<A.length);s++)if(pc(s)===k)out.push(A.filter((_,i)=>s&(1<<i)));return out;}
 function det(M,rr,cc){let n=rr.length;assert(n===cc.length,"square minor");let dp=Array(1<<n).fill(zero);dp[0]=one;
   for(let m=0;m<(1<<n);m++){if(!dp[m].length)continue;let i=pc(m);if(i===n)continue;for(let j=0;j<n;j++)if(!(m&(1<<j))&&M[rr[i]][cc[j]].length){let sg=pc(m>>>(j+1))%2?-1:1;dp[m|(1<<j)]=add(dp[m|(1<<j)],mul(dp[m],M[rr[i]][cc[j]]),sg);}}
   return dp[(1<<n)-1];
 }
 // Unit node-capacity maxflow, exact tiny directed multigraph.
 function linkage(L,A,S,T){let sn=2*L,tn=sn+1,n=tn+1,C=Array.from({length:n},()=>Array(n).fill(0));for(let v=0;v<L;v++)C[2*v][2*v+1]=1;for(const a of A)C[2*a.u+1][2*a.v]+=1;for(const s of S)C[sn][2*s]=1;for(const t of T)C[2*t+1][tn]=1;let f=0;
   while(true){let pred=Array(n).fill(-1),q=[sn];pred[sn]=sn;for(let j=0;j<q.length&&pred[tn]<0;j++)for(let v=0;v<n;v++)if(C[q[j]][v]>0&&pred[v]<0){pred[v]=q[j];q.push(v);}
     if(pred[tn]<0)return f;for(let v=tn;v!==sn;v=pred[v]){C[pred[v]][v]--;C[v][pred[v]]++;}f++;}
 }
 function profile(i,o){
   let labels=ordinary.map(x=>`ord:${x}`),ordIndex=new Map(ordinary.map((x,k)=>[x,k]));
   let token=[labels.length,labels.length+1];labels.push("actual-token0","actual-token1");
   let slot=labels.length;labels.push("v-slot");
   let inNode=null,outNode=null,eta=null;if(i){inNode=labels.length;labels.push("compulsory-IN");}if(o){outNode=labels.length;labels.push("mandatory-OUT");eta=labels.length;labels.push("eta-start");}
   const L=labels.length,TOrd=ordinary.filter(v=>owned[v]===0).map(v=>ordIndex.get(v)),all=Array.from({length:L},(_,j)=>j),A=[];
   const edge=(u,v,w,tag)=>A.push({u,v,w,tag,z:rnd()});
   for(let j=0;j<owners.length;j++){const r=owners[j],from=r.v===0?token[j]:ordIndex.get(r.v);
     for(const h of r.hs){if(rs.has(h)){edge(from,ordIndex.get(h),c[h],`actual:${r.r}:${h}`);}else if(o&&r.r===op.r&&h===op.h)edge(from,outNode,0,`actual-OUT:${r.r}:${h}`);}
   }
   if(i)edge(inNode,slot,0,`actual-IN:${ip.r}:${ip.h}`);
   if(o){for(const t of TOrd)edge(t,ordIndex.get(op.v),c[op.v],`reset:${t}:${op.v}`);edge(eta,ordIndex.get(op.v),c[op.v],`eta:${op.v}`);}
   let H=Array.from({length:L},(_,u)=>Array.from({length:L},(_,v)=>u===v?one:zero));
   for(const a of A)H[a.u][a.v]=add(H[a.u][a.v],mono(-a.z,a.w));
   let D=det(H,all,all),dval=val(D);assert(Number.isFinite(dval),"field det zero");
   const tokAll=token.concat(i?[inNode]:[],o?[eta]:[]),specT=[slot].concat(o?[outNode]:[]);
   const maxLink=linkage(L,A,tokAll,specT);let rank=0,rankMinors=0;
   for(let k=1;k<=Math.min(tokAll.length,specT.length);k++)for(const ss of choose(tokAll,k))for(const tt of choose(specT,k)){let n=det(H,all.filter(v=>!tt.includes(v)),all.filter(v=>!ss.includes(v)));rankMinors++;if(n.length)rank=Math.max(rank,k);}
   assert(rank===maxLink,"specialized rank vs actual linkage");
   // h_dir uses only actual internal edges, local actual tokens to local marked slot.
   const hdir=linkage(L,A.filter(a=>a.tag.startsWith("actual:")),token,[slot]);assert(hdir===0,"real local rank");
   let best=Infinity,broken=Infinity,bestWitness=null,minorTests=0,nonzero=0,optionValues=[];
   for(let act=0;act<=1;act++)for(let b=0;b<=act;b++)for(let e=0;e<=Math.min(o?1:0,b+o);e++){
     let ss=(act?token:[]).concat(i?[inNode]:[],e?[eta]:[]),bb=(b?[slot]:[]).concat(o?[outNode]:[]),k=ss.length-bb.length,ob=Infinity;
     for(const tt0 of choose(TOrd,k)){let tt=bb.concat(tt0),rr=all.filter(v=>!tt.includes(v)),cc=all.filter(v=>!ss.includes(v)),n=det(H,rr,cc);minorTests++;let v=val(n);if(!Number.isFinite(v))continue;nonzero++;
       let z=v+act*c[0];ob=Math.min(ob,z);if(e<=b)broken=Math.min(broken,z);if(z<best){best=z;bestWitness={act,b,e,ss,tt,rr,cc,minor:n};}
     }
     optionValues.push({act,b,e,min:Number.isFinite(ob)?ob:null});
   }
   assert(bestWitness,"minor profile feasible");
   // Recover a minimum-weight term independently of polynomial cancellation by assignment DP.
   const {rr,cc,act,b,e,ss,tt,minor}=bestWitness,n=rr.length,dp=Array(1<<n).fill(Infinity),pred=Array(1<<n).fill(null);dp[0]=0;
   for(let m=0;m<(1<<n);m++)if(Number.isFinite(dp[m])){let k=pc(m);if(k===n)continue;let u=rr[k];for(let j=0;j<n;j++)if(!(m&(1<<j))){let v=cc[j],opts=A.filter(a=>a.u===u&&a.v===v);if(u===v)opts=[{u,v,w:0,tag:"identity"}].concat(opts);for(const x of opts){let nm=m|(1<<j),z=dp[m]+x.w;if(z<dp[nm]){dp[nm]=z;pred[nm]={m,arc:x};}}}}
   assert(dp[(1<<n)-1]===val(minor),"minimum term valuation preserved");
   let term=[];for(let m=(1<<n)-1;m;m=pred[m].m)if(pred[m].arc.tag!=="identity")term.push(pred[m].arc);term.reverse();
   const supp=new Set(act?[0]:[]);for(const a of term)for(const [v,j]of ordIndex)if(a.v===j)supp.add(v);
   const rowsChosen=term.filter(a=>a.tag.startsWith("actual")).map(a=>a.tag),cost=[...supp].reduce((s,v)=>s+c[v],0);
   assert(cost===best&&rowsChosen.includes(`actual-IN:${ip.r}:${ip.h}`)===Boolean(i)&&rowsChosen.includes(`actual-OUT:${op.r}:${op.h}`)===Boolean(o),"physical decode port/price");
   const br=brute(i,o);assert(br.cost===best,"all profile optimum compare");
   return {profile:[i,o],nodes:L,arcs:A.length,hdir,rank,maxLink,rankMinors,detVal:dval,minorTests,nonzero,optionValues,algebraCost:best,wrongEtaCap:e===undefined?null:(Number.isFinite(broken)?broken:null),best:{act,b,e,sourceLabels:ss.map(x=>labels[x]),endpointLabels:tt.map(x=>labels[x]),term:term.map(a=>[labels[a.u],labels[a.v],a.w,a.tag]),support:[...supp].sort((a,b)=>a-b),cost},brute:br};
 }
 const profiles=[profile(0,0),profile(1,0),profile(0,1),profile(1,1)],table=profiles.map(x=>x.algebraCost);
 assert(table.join()==="0,1,1,2"&&profiles[2].best.e===1&&profiles[2].best.b===0&&profiles[2].wrongEtaCap===2,"predeclared table/strict eta");
 return {raw:{N,rows,priceOwner},result:{seed,prime:F,N,clauses:rows.length,strict_majority:true,connected:seen.size,actualRegion:R,IN:ip,OUT:op,localMarks:mark,localPrices:R.map(v=>c[v]),profiles,table,mixedMonge:table[0]+table[3]<=table[1]+table[2],allProfilesAgree:true,totalPhysicalSupportChecks:256}};
})();
console.log(JSON.stringify(result));
