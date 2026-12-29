"use strict";
const result=((report)=>{
"use strict";
const ck=(q,s)=>{if(!q)throw Error(s)};
let seed=0x47abc19;
function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;}
function shuf(A){A=A.slice();for(let i=A.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[A[i],A[j]]=[A[j],A[i]];}return A;}
let pc=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4];function pop(x){let n=0;for(let c of x.toString(16))n+=pc[parseInt(c,16)];return n;}
function make({g,M=0,S=0,high=0}){
 // The polygon is the actual expanded Q-face boundary, with all old-contact sides and optional one physical M side.
 let seq=[],boundary=[],old=[],V=[],pairs=[],base=[],words=[],gate=[],sold=[];
 function add(type,th,r){let p={id:V.length,type,th,x:Math.round(r*Math.cos(th)),y:Math.round(r*Math.sin(th))};V.push(p);return p.id}
 let n=2*g+M;
 // g boundary olds including S words; M=1 adds the consecutive hidden gate pair.
 let roles=[];if(M){roles.push("h","h");for(let i=0;i<g;i++){roles.push("o");if(i+1<g)roles.push("h");}}else for(let i=0;i<g;i++)roles.push("h","o");
 ck(roles.length===n,"boundary length");
 for(let i=0;i<n;i++){let th=2*Math.PI*i/n,z=add(roles[i],th,1000);seq.push(z);(roles[i]==="h"?boundary:old).push(z);}
 for(let i=0;i<n;i++){let a=seq[i],b=seq[(i+1)%n];base.push([a,b]);}
 if(M){gate=[seq[0],seq[1]];pairs.push(gate);}
 for(let h of boundary)if(!gate.includes(h)){let z=add("h",V[h].th,1450);pairs.push([h,z]);base.push([h,z]);}
 if(S){sold.push(old[0]);if(S===2)sold.push(old.at(-1));}
 for(let i=0;i<old.length;i++){
  let a=old[i],k=seq.indexOf(a),word=[seq[(k+n-1)%n],seq[(k+1)%n]];
  if(!sold.includes(a)){
   let N=1+(i<high?1:0);
   for(let j=0;j<N;j++){
    let th=V[a].th+(j?0.15:0),p=add("h",th,2100),q=add("h",th,3650);pairs.push([p,q]);base.push([a,p],[p,q]);word.push(p);
   }
  }
  words.push(word);
 }
 let Mates=new Map(),coord=new Map(),neg=[];
 for(let i=0;i<pairs.length;i++){let[a,b]=pairs[i];Mates.set(a,b);Mates.set(b,a);coord.set(a,i);coord.set(b,i);}
 let t=pairs.length,states=1<<t,all=(1n<<BigInt(states))-1n;
 for(let i=0;i<t;i++){let[a,b]=pairs[i],mask=0n;for(let y=0;y<states;y++)if(y>>i&1)mask|=1n<<BigInt(y);neg[a]=mask;neg[b]=all^mask;}
 let WMs=words.map(P=>P.reduce((m,p)=>m&neg[p],all)),hidden=[...coord.keys()];
 const ori=(a,b,c)=>{let A=V[a],B=V[b],C=V[c];return (B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x);};
 const on=(a,b,c)=>{let A=V[a],B=V[b],C=V[c];return ori(a,b,c)===0&&Math.min(A.x,B.x)<=C.x&&C.x<=Math.max(A.x,B.x)&&Math.min(A.y,B.y)<=C.y&&C.y<=Math.max(A.y,B.y);};
 function clash([a,b],[c,d]){
  if(a===c&&b===d||a===d&&b===c)return true;
  let O=[ori(a,b,c),ori(a,b,d),ori(c,d,a),ori(c,d,b)];let common=[a,b].filter(p=>p===c||p===d);
  if(common.length){if(O.every(x=>x===0)){let q=[a,b].find(x=>x!==common[0]),r=[c,d].find(x=>x!==common[0]);return on(common[0],q,r)||on(common[0],r,q);}return false;}
  return O[0]*O[1]<0&&O[2]*O[3]<0||O[0]===0&&on(a,b,c)||O[1]===0&&on(a,b,d)||O[2]===0&&on(c,d,a)||O[3]===0&&on(c,d,b);
 }
 for(let i=0;i<base.length;i++)for(let j=i+1;j<base.length;j++)ck(!clash(base[i],base[j]),"bad base "+JSON.stringify({case:{g,M,S,high},edges:[base[i],base[j]]}));
 let cand=[];
 for(let i=0;i<hidden.length;i++)for(let j=i+1;j<hidden.length;j++){
  let a=hidden[i],b=hidden[j],e=[a,b];
  if(Mates.get(a)===b||base.some(f=>clash(e,f))||V.some(p=>p.id!==a&&p.id!==b&&on(a,b,p.id)))continue;
  cand.push({e,mask:neg[a]|neg[b]});
 }
 function overlap(W){let sum=0;for(let i=0;i<g;i++)for(let j=0;j<i;j++)sum+=pop(W&WMs[i]&WMs[j]);return sum;}
 function valid(W){return WMs.every(m=>!!(W&m))&&hidden.every(v=>!!(W&neg[v]));}
 
 let Qrot=Array.from({length:V.length},()=>[]);for(let[a,b]of base){Qrot[a].push(b);Qrot[b].push(a);}for(let a=0;a<V.length;a++)Qrot[a].sort((b,c)=>Math.atan2(V[b].y-V[a].y,V[b].x-V[a].x)-Math.atan2(V[c].y-V[a].y,V[c].x-V[a].x));
 let occ=[],left=new Set(base.flatMap(([a,b])=>[a+":"+b,b+":"+a]));while(left.size){let z=left.values().next().value,[a,b]=z.split(":").map(Number),F=[];while(left.delete(a+":"+b)){F.push(a);let L=Qrot[b],c=L[(L.indexOf(a)-1+L.length)%L.length];a=b;b=c;}occ.push(F);}
 let OI=new Map(old.map((v,i)=>[v,i])),tested=0,eligibleSum=0,highTested=0,localTurns=0,nonSimpleTurns=0,localS=0;
 function eligible(W){
  let counts=Array(old.length).fill(0);
  for(let F of occ)for(let j=0;j<F.length;j++)if(OI.has(F[j])){
   let n=F.length,o=OI.get(F[j]),h=F[(j+n-1)%n],k=F[(j+1)%n],U=F[(j+n-2)%n],T=F[(j+2)%n],i=OI.get(U),l=OI.get(T),L=i!==undefined&&i!==o,R=l!==undefined&&l!==o;
   let okL=L&&!!(W&WMs[i]&neg[k]),okR=R&&!!(W&WMs[l]&neg[h]);
   if(L&&R){localTurns++;if(new Set(F).size!==F.length)nonSimpleTurns++;if(words[o].length===2)localS++;if(!okL&&!okR)return{reason:"direct Jordan counter",o,h,k,i,l,W:W.toString(),occ:F};if(words[o].length===2)return{reason:"double-ordinary S",o,h,k,W:W.toString(),occ:F};counts[o]++;}
  }
  for(let o=0;o<words.length;o++)if(words[o].length>=3){
   let req=words[o],irr=req.every(h=>!!(req.filter(x=>x!==h).reduce((m,x)=>m&neg[x],W)&~neg[h]));
   if(!irr)continue;
   tested++;eligibleSum+=counts[o];if(req.length>3)highTested++;
   if(counts[o]>req.length-2)return {reason:"eligible capacity fails",o,counts,req,occ,W:W.toString()};
  }
  return null;
 }
let ordinary=boundary.filter(h=>!gate.includes(h));
 function properties(W,A){let bad=eligible(W);if(bad)return bad;
  for(let h of ordinary){for(let u of boundary)if(!(W&neg[h]&neg[u]))return {reason:"ordinary boundary incompatible",h,u,W:W.toString(),edges:A.map(i=>cand[i].e)};
   for(let i=0;i<words.length;i++)if(!(W&neg[h]&WMs[i]))return {reason:"ordinary full word incompatible",h,i,W:W.toString(),edges:A.map(i=>cand[i].e)};}
  if(!M&&S)return {reason:"simple noM face containing S",edges:A.map(i=>cand[i].e)};
  if(M&&S===2&&g>2)return {reason:"one M with two S and high old",edges:A.map(i=>cand[i].e)};
  if(M&&S===1){let q=gate[1],wrong=neg[q];for(let i=1;i<words.length;i++)if(W&WMs[i]&wrong)return {reason:"word fails forced sign",i,edges:A.map(i=>cand[i].e)};}
  return null;
 }
 return {spec:{g,M,S,high,t,states,vertices:V.length,candidates:cand.length},V,pairs,words,base,cand,all,overlap,valid,properties,clash,control:()=>({tested,eligibleSum,highTested,localTurns,nonSimpleTurns,localS})};
}
let cases=[
 {g:3,high:0},{g:3,high:1},{g:3,high:2},{g:4,high:0},{g:4,high:1},{g:5,high:0},
 {g:3,S:1},{g:4,S:1},{g:3,M:1},{g:4,M:1},{g:4,M:1,S:1},{g:4,M:1,S:1,high:2},{g:4,M:1,S:2},{g:5,M:1,S:2}
],out=[];
for(let spec of cases){
 let G=make(spec),tries=220,validNetworks=0,validExtensions=0,edgeTests=0,best=Infinity,examples=[],counter=null;
 for(let t=0;t<tries&&!counter;t++){
  let W=G.all,A=[],left=shuf([...Array(G.cand.length).keys()]),ov=G.overlap(W);
  for(let k=0;k<24;k++){
   if(ov<best)best=ov;
   if(ov===0){
    if(!A._seen){validNetworks++;A._seen=true;if(examples.length<3)examples.push({edges:A.map(i=>G.cand[i].e),feasible:pop(W)});}
    validExtensions++;let bad=G.properties(W,A);if(bad){counter={...bad,spec:G.spec,V:G.V,pairs:G.pairs,words:G.words,base:G.base};break;}
   }
   let choices=[],used=new Set();
   for(let i of left){
    let C=G.cand[i];if(A.some(j=>G.clash(G.cand[j].e,C.e)))continue;
    edgeTests++;let U=W&C.mask;if(U===W||!G.valid(U))continue;let n=G.overlap(U);choices.push({i,U,n});
    if(choices.length===12)break;
   }
   if(!choices.length)break;
   let m=Math.min(...choices.map(x=>x.n)),B=rand()<0.84?choices.filter(x=>x.n===m):choices;let ch=B[Math.floor(rand()*B.length)];
   A.push(ch.i);W=ch.U;ov=ch.n;left=shuf(left.filter(i=>i!==ch.i));
  }
 }
 out.push({spec:G.spec,tries,validNetworks,validExtensions,edgeTests,best,examples,counter,control:G.control()});report(out.at(-1));if(counter)break;
}
return {seed0:0x47abc19,results:out};
})(()=>{});
console.log(JSON.stringify(result));