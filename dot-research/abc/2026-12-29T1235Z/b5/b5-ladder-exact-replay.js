"use strict";
function ck(x,m){if(!x)throw Error(m);}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function bank(N){let p=(l,i,s)=>2*(l*N+i)+s, E=[],ty=new Map(),C=[],S=[],M=[];
 let add=(a,b,v)=>{ck(!ty.has(key(a,b)),"dup edge");ty.set(key(a,b),v);E.push([a,b]);if(v==="H")C.push([a>>1,b>>1]);else if(v==="S")S.push([a,b]);else M.push([a,b]);};
 for(let l=0;l<2;l++)for(let i=0;i<N;i++){
  add(p(l,i,0),p(l,i,1),"M");
  if(i+1<N)add(p(l,i,0),p(l,i+1,1),"S");
  for(let k of [1,2])if(i+k<N)add(p(l,i,1),p(1-l,i+k,0),"H");
 }
 let F=[];for(let l=0;l<2;l++)for(let i=0;i+2<N;i++){
  F.push([p(l,i,1),p(1-l,i+2,0),p(l,i+1,1),p(l,i,0)]);
  F.push([p(l,i+2,1),p(l,i+2,0),p(1-l,i,1),p(l,i+1,0)]);
 }
 F.push([p(0,0,1),p(0,0,0),p(0,1,1),p(0,1,0),p(1,0,1),p(1,0,0),p(1,1,1),p(1,1,0)]);
 F.push([p(0,N-2,0),p(0,N-2,1),p(1,N-1,0),p(1,N-1,1),p(1,N-2,0),p(1,N-2,1),p(0,N-1,0),p(0,N-1,1)]);
 return {p,E,ty,C,S,M,F};
}
const stats={banks:0,facePatterns:0,validTraceIdentities:0,endQuadTraces:0,interiorEmptyQuads:0,octTraceIdentities:0,singletonAlternationChecks:0,positiveSphereBanks:0,positiveFaceDarts:0,positiveVertexLinks:0,positiveSingletonChecks:0,positiveOrderedDisjointChecks:0,rows:[]};
const state=(N,k,l)=>{let a=[];for(let i=0;i<N;i++)a.push(+(i>=k));for(let i=0;i<N;i++)a.push(+(i>=l));return a;};
const cutsOf=(a,N)=>[a.slice(0,N).filter(v=>v===0).length,a.slice(N).filter(v=>v===0).length];
const trace=(W,w)=>W.flatMap((x,i)=>w.every(a=>x[a>>1]!==(a&1))?[i]:[]);
function star(F,fi,contacts,v){
 let f=F[fi],ds=f.map((a,i)=>contacts.includes(a)?i:-1).filter(i=>i>=0);
 ck(ds.length===contacts.length&&new Set(contacts).size===contacts.length,"star distinct boundary");
 let A=[];for(let j=0;j<ds.length;j++){let s=ds[j],e=ds[(j+1)%ds.length],q=[f[s]];for(let k=(s+1)%f.length;k!==e;k=(k+1)%f.length)q.push(f[k]);q.push(f[e],v);A.push(q);}
 F.splice(fi,1,...A);
}
function sphere(V,E,F){
 let em=new Set(E.map(([a,b])=>key(a,b))),darts=new Set(),links=Array.from({length:V},()=>new Map());
 ck(em.size===E.length,"duplicate physical edge");
 for(let f of F)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],p=f[(i+f.length-1)%f.length];ck(em.has(key(a,b))&&!darts.has(a+">"+b),"dart");darts.add(a+">"+b);ck(!links[a].has(p),"duplicate link");links[a].set(p,b);stats.positiveFaceDarts++;}
 ck(darts.size===2*E.length&&V-E.length+F.length===2,"Euler");
 for(let x=0;x<V;x++){let l=links[x],a=l.keys().next().value,start=a,s=new Set();do{ck(l.has(a)&&!s.has(a),"rotation");s.add(a);a=l.get(a);}while(a!==start);ck(s.size===l.size,"single vertex link");stats.positiveVertexLinks++;}
}
for(let N=4;N<=32;N++){
 stats.banks++;let {p,E,F,S,M,ty,C}=bank(N),W0=[],Ds=[];
 for(let k=0;k<=N;k++)for(let l=Math.max(0,k-1);l<=Math.min(N,k+1);l++)W0.push(state(N,k,l));
 for(let l=0;l<2;l++)for(let i=0;i<N-1;i++){let x=state(N,i+1,i+1);x[l*N+i]^=1;x[l*N+i+1]^=1;Ds.push(x);}
 let W=W0.concat(Ds),endQuad=0,oct=[];
 F.forEach((f,fi)=>{
  let sets=new Map();
  for(let m=1;m<1<<f.length;m++){
   let w=f.filter((a,i)=>m>>i&1);if(w.some(a=>w.includes(a^1)))continue;stats.facePatterns++;
   let tr=trace(W,w);if(!tr.length||tr.some(j=>j>=W0.length))continue;
   let k=tr.join(",");sets.set(k,tr);
  }
  stats.validTraceIdentities+=sets.size;
  if(f.length===4){
   if(sets.size===0){stats.interiorEmptyQuads++;return;}
   ck(sets.size===1,"end quad more than one trace");endQuad++;stats.endQuadTraces++;
   let tr=[...sets.values()][0].map(j=>cutsOf(W0[j],N));
   ck(tr.length===3,"end quad must have triple");
   let left=tr.filter(([k,l])=>k<=1&&l<=1).length,right=tr.filter(([k,l])=>k>=N-1&&l>=N-1).length;
   ck((left===2&&right===0)||(right===2&&left===0),"quad boundary charge");
  }else{
   ck(f.length===8&&sets.size===9,"oct trace identities");stats.octTraceIdentities+=sets.size;
   let first=fi===F.length-2;for(let tr of sets.values())for(let j of tr){let [k,l]=cutsOf(W0[j],N);ck(first?k<=1&&l<=1:k>=N-1&&l>=N-1,"oct out-of-block");}
  }
 });
 ck(endQuad===4,"four end quads");
 // Construct six extra old singleton words, 3 per end, with explicit facial star insertion.
 let oldWords=S.map(e=>e.slice()),n0=4*N,E1=E.filter(([a,b])=>ty.get(key(a,b))!=="S"),F1=F.map(f=>f.flatMap((a,i)=>{
  let b=f[(i+1)%f.length];if(ty.get(key(a,b))!=="S")return [a];let j=S.findIndex(e=>key(...e)===key(a,b));return [a,n0+j];
 }));
 for(let j=0;j<S.length;j++)for(let a of S[j])E1.push([a,n0+j]);
 let leftWords=[[p(0,0,0),p(1,0,0)],[p(0,0,0),p(0,1,0),p(1,0,1)],[p(1,0,0),p(1,1,0),p(0,0,1)]];
 const rev=a=>p((a>>1)>=N?1:0,N-1-((a>>1)%N),1-(a&1));
 let rightWords=leftWords.map(w=>w.map(rev));
 for(let side of [leftWords,rightWords])for(let w of side){
  let fi=F1.findIndex(f=>w.every(a=>f.includes(a)));
  ck(fi>=0,"missing face for positive old star");
  let v=n0+oldWords.length;star(F1,fi,w,v);for(let a of w)E1.push([a,v]);oldWords.push(w);
 }
 ck(oldWords.length===2*N+4,"positive old count");
 sphere(n0+oldWords.length,E1,F1);stats.positiveSphereBanks++;
 let tr=oldWords.map(w=>trace(W,w));
 for(let i=0;i<tr.length;i++){
  ck(tr[i].length===1,"positive singleton");stats.positiveSingletonChecks++;
  for(let j=0;j<tr.length;j++){ck((tr[i][0]===tr[j][0])===(i===j),"disjoint");stats.positiveOrderedDisjointChecks++;}
 }
 let f=F[F.length-2],o00=[p(0,0,0),p(1,0,0)],o11=[p(0,0,1),p(0,1,0),p(1,0,1),p(1,1,0)];
 let i=f.indexOf(o00[0]),j=f.indexOf(o00[1]);ck(i<j,"left oct order");ck(o11.some(a=>i<f.indexOf(a)&&f.indexOf(a)<j)&&o11.some(a=>f.indexOf(a)<i||f.indexOf(a)>j),"alternating o00/o11 contacts");stats.singletonAlternationChecks++;
 stats.rows.push({N,signBank:W.length,old:oldWords.length,quadCount:F.filter(f=>f.length===4).length,endQuad});
}
console.log(JSON.stringify(stats,null,2));