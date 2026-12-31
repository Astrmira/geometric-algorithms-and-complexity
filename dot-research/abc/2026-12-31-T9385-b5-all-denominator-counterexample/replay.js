"use strict";const ck=(b,s)=>{if(!b)throw Error(s||"assert")};
function brRotationWitness(n,G,verifyRotation=true,learn=false){
 let {E,C,L,sign}=G,pairs=[],D=[],R=new Map,arms=new Map,oldFans=Array.from({length:n},()=>[]);let h=C.length;
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]}));if(!Q.length)Q.push({v:n+h++,s:0});
  let Z=[{v:a,s:0},...Q,{v:b,s:1}];oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 let N=n+h,lookup=new Map,key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let e of D){let [a,p,b,q]=e,k=key(a,b);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]};
 const port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(learn?got&&i===j:got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned}
}



const H=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,4],[2,3],[2,4],[2,5],[3,4],[4,5]],J=[{"del":[0,3],"n":6,"H":[[0,1],[0,2],[0,4],[0,5],[1,2],[1,4],[2,3],[2,4],[2,5],[3,4],[4,5]],"E":[[0,1],[0,2],[0,5],[1,4],[2,3],[2,4],[2,5],[3,4]],"C":[[1,3],[3,6]],"L":[[],[0],[],[0,1],[],[],[1],[]],"sign":[0,1]},{"del":[1,4],"n":6,"H":[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[2,3],[2,4],[2,5],[3,4],[4,5]],"E":[[0,1],[0,2],[0,3],[0,4],[1,2],[2,5],[3,4],[4,5]],"C":[[2,5],[3,5]],"L":[[],[],[0],[1],[],[0,1],[],[]],"sign":[0,0]},{"del":[2,5],"n":6,"H":[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,4],[2,3],[2,4],[3,4],[4,5]],"E":[[0,2],[0,3],[0,4],[0,5],[1,2],[1,4],[2,3],[4,5]],"C":[[0,5],[1,5]],"L":[[0],[1],[],[],[],[0,1],[],[]],"sign":[1,1]}];
const n=6,U=[1,3,5],V=[0,2,4],key=(a,b)=>Math.min(a,b)+','+Math.max(a,b);
function degreeHall(E){
 let em=Array(n).fill(0),N=new Uint8Array(1<<n);for(let[a,b]of E){em[a]|=1<<b;em[b]|=1<<a}for(let s=1;s<1<<n;s++){let p=s&-s,a=31-Math.clz32(p);N[s]=N[s^p]|em[a]}
 return {em,N}
}
function hallFeasible(D,z){let sum=new Int16Array(1<<n);for(let s=1;s<1<<n;s++){let b=s&-s,a=31-Math.clz32(b);sum[s]=sum[s^b]+z[a]}return sum.every((v,s)=>v<=sum[D.N[s]])}
function matchingFamily(E){let P=new Uint8Array(1<<n);P[0]=1;let {em}=degreeHall(E);for(let s=1;s<1<<n;s++){let b=s&-s,a=31-Math.clz32(b);for(let t=em[a]&s;t;t&=t-1)if(P[s^b^(t&-t)]){P[s]=1;break}}return [...P]}
function exactCounter(){
 let witness=J.map(x=>{let w=brRotationWitness(n,x,true,true);ck(w.ok&&w.hidden===7&&JSON.stringify(w.learned)===JSON.stringify(x.H),'true deleted edge geometry');ck(x.H.length===H.length-1&&!x.H.some(([a,b])=>key(a,b)===key(...x.del)));return w});
 let D=degreeHall(H),L=J.map(x=>degreeHall(x.H)),MH=matchingFamily(H),MJ=J.map(x=>matchingFamily(x.H)),integerChecks=0,degreeChecks=0,covered=0;
 for(let s=0;s<1<<n;s++)if(MH[s]){let bad=MJ.map(Q=>!Q[s]);ck(bad.filter(Boolean).length<=1,'each integral matchable S in ≥2 deleted graphs');integerChecks++}
 // Full explicit integer-degree Hall checks through q=5; theorem itself is independent of finite q.
 for(let q=0;q<=5;q++)for(let k=0;k<(q+1)**n;k++){let z=Array.from({length:n},(_,i)=>Math.floor(k/(q+1)**i)%(q+1)),T=z.reduce((s,v)=>s+v,0),u=U.reduce((s,i)=>s+z[i],0),base=u<=T-u&&V.every(i=>2*z[i]<=T);ck(base===hallFeasible(D,z),'base cone Hall formula');degreeChecks++;for(let j=0;j<3;j++){let[a,b]=J[j].del,want=base&&2*(z[a]+z[b])<=T;ck(want===hallFeasible(L[j],z),'each deletion exact additional pair inequality')}if(base){covered++;ck(J.filter(x=>2*(z[x.del[0]]+z[x.del[1]])>T).length<=1,'at most one deletion exclusion')}}
 return{H,J,witness,degreeChecks,covered,integerChecks,oldMatchingSets:MH.map((v,s)=>v?s:-1).filter(s=>s>=0),triple:[{labels:[0,2,3]},{labels:[2,4,5]},{labels:[0,1,4]}]}
}
if(typeof process==='object')console.log(JSON.stringify(exactCounter(),null,2));
