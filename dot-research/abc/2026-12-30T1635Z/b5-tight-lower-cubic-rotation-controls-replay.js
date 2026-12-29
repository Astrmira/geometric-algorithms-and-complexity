"use strict";
const results=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
function orient(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);}
function on(a,b,c){return orient(a,b,c)===0&&Math.min(a.x,b.x)<=c.x&&c.x<=Math.max(a.x,b.x)&&Math.min(a.y,b.y)<=c.y&&c.y<=Math.max(a.y,b.y);}
function clash(e,f,V){
 let[a,b]=e,[c,d]=f,A=V[a],B=V[b],C=V[c],D=V[d],H=[a,b].filter(x=>x===c||x===d);
 if(H.length===2)return true;
 let z=[orient(A,B,C),orient(A,B,D),orient(C,D,A),orient(C,D,B)];
 if(H.length){if(z.every(x=>x===0)){let h=H[0],u=[a,b].find(x=>x!==h),v=[c,d].find(x=>x!==h);return on(V[h],V[u],V[v])||on(V[h],V[v],V[u]);}return false;}
 return z[0]*z[1]<0&&z[2]*z[3]<0||z[0]===0&&on(A,B,C)||z[1]===0&&on(A,B,D)||z[2]===0&&on(C,D,A)||z[3]===0&&on(C,D,B);
}
function make(t){
 let V=[],E=[],pairs=[],words=[],old=[],cmp=[],directions=new Map(),seg=[],counters={edgePairChecks:0};
 function add(type,x,y,name){let id=V.length;V.push({id,type,x,y,name});return id;}
 function edge(u,v,type,poly=null){E.push({u,v,type});let L=poly||[u,v];ck(L[0]===u&&L.at(-1)===v,"bad polyline");for(let i=1;i<L.length;i++)seg.push([L[i-1],L[i]]);directions.set(u+":"+v,L[1]);directions.set(v+":"+u,L.at(-2));}
 const n=t-1,aa=[],bb=[],pp=add("h",2*n,6,"p"),qq=add("h",2*n,-6,"q");
 for(let i=0;i<n;i++){aa.push(add("h",4*i,0,"a"+i));bb.push(add("h",4*i+2,0,"b"+i));pairs.push([aa[i],bb[i]]);edge(aa[i],bb[i],"M");}
 for(let i=0;i+1<n;i++){edge(bb[i],aa[i+1],"I");cmp.push([bb[i],aa[i+1]]);}
 let switchWords=[],xs=[];
 if(n){switchWords.push([aa[0]]);xs.push(V[aa[0]].x);for(let i=0;i+1<n;i++){switchWords.push([bb[i],aa[i+1]]);xs.push((V[bb[i]].x+V[aa[i+1]].x)/2);}switchWords.push([bb[n-1]]);xs.push(V[bb[n-1]].x);}else{switchWords.push([]);xs.push(0);}
 for(let i=0;i<t;i++)for(let side of [1,-1]){let o=add("o",xs[i],2*side,"o"+i+":"+side),w=switchWords[i].concat(side===1?pp:qq);old.push(o);words.push(w);for(let h of w)edge(o,h,"C");}
 let bends=[add("bend",2*n,8,"bp"),add("bend",-4,8,"blp"),add("bend",-4,-8,"blq"),add("bend",2*n,-8,"bq")];pairs.push([pp,qq]);edge(pp,qq,"M",[pp,...bends,qq]);
 for(let i=0;i<seg.length;i++)for(let j=i+1;j<seg.length;j++){counters.edgePairChecks++;ck(!clash(seg[i],seg[j],V),"nonplane "+JSON.stringify({t,e:seg[i],f:seg[j]}));}
 for(let z=0;z<V.length;z++)for(let e of seg)if(!e.includes(z))ck(!on(V[e[0]],V[e[1]],V[z]),"vertex on segment");
 let states=[];for(let k=0;k<t;k++)for(let P of [true,false]){let N=new Set();for(let i=0;i<n;i++)N.add(i>=k?aa[i]:bb[i]);N.add(P?pp:qq);states.push(N);}
 for(let N of states){ck(cmp.every(e=>e.some(x=>N.has(x))),"cmp");ck(pairs.every(e=>e.filter(x=>N.has(x)).length===1),"mate");}
 let traces=words.map(w=>states.filter(N=>w.every(h=>N.has(h))));ck(traces.every(a=>a.length===1),"trace singleton");ck(new Set(traces.map(a=>states.indexOf(a[0]))).size===2*t,"old disjoint");for(let w of words)for(let h of w)ck(states.some(N=>!N.has(h)&&w.every(k=>k===h||N.has(k))),"old irred");for(let p of pairs)for(let h of p)ck(states.some(N=>N.has(h)),"sign feasible");
 // Rotation of the original M+contact skeleton only, never join disconnected components.
 let R=Array.from({length:V.length},()=>[]),oi=new Map(old.map((o,i)=>[o,i]));for(let e of E)if(e.type!=="I"){R[e.u].push(e.v);R[e.v].push(e.u);}
 for(let u=0;u<R.length;u++)R[u].sort((a,b)=>{let A=V[directions.get(u+":"+a)],B=V[directions.get(u+":"+b)],X=V[u];return Math.atan2(A.y-X.y,A.x-X.x)-Math.atan2(B.y-X.y,B.x-X.x);});
 let darts=new Set(E.filter(e=>e.type!=="I").flatMap(e=>[e.u+":"+e.v,e.v+":"+e.u])),F=[];
 while(darts.size){let [a,b]=darts.values().next().value.split(":").map(Number),occ=[];while(darts.delete(a+":"+b)){occ.push(a);let P=R[b],c=P[(P.indexOf(a)-1+P.length)%P.length];a=b;b=c;}F.push(occ);}
 let count=Array(old.length).fill(0),ordinary=0,cornerCount=0,gateEndIncidences=0,checkedCompat=0,slots=old.map(()=>[]);
 for(let f of F){let L=f.length;for(let k=0;k<L;k++){
  let a=f[k],i=oi.get(a);if(i===undefined)continue;cornerCount++;
  let b=f[(k+L-1)%L],c=f[(k+1)%L],A=f[(k+L-2)%L],B=f[(k+2)%L],j=oi.get(A),l=oi.get(B);
  if(j!==undefined&&l!==undefined){
   checkedCompat+=2;ck(j!==i&&l!==i,"ordinary distinct");
   let z=traces[j].some(N=>N.has(c))||traces[l].some(N=>N.has(b));ck(z,"local Jordan counter");ordinary++;ck(words[i].length>=3,"double-ordinary degree2");
  }else{count[i]++;gateEndIncidences+=Number(j===undefined)+Number(l===undefined);if(j===undefined)slots[i].push(b);if(l===undefined)slots[i].push(c);}
 }}
 ck(count.every(x=>x===2),"exact lower gate count");ck(gateEndIncidences===4*t,"all M incidence saturated");ck(slots.every(x=>x.length===2),"two slots each");let markedAdj=new Map();for(let pair of pairs)for(let h of pair)markedAdj.set(h,[]);for(let [a,b]of slots){markedAdj.get(a).push(b);markedAdj.get(b).push(a);}ck([...markedAdj.values()].every(a=>a.length===2),"2-factor degree");let cycleSizes=[],ina=new Set(markedAdj.keys());while(ina.size){let h=ina.values().next().value,Q=[h];ina.delete(h);for(let k=0;k<Q.length;k++)for(let b of markedAdj.get(Q[k]))if(ina.delete(b))Q.push(b);cycleSizes.push(Q.length);}cycleSizes.sort((a,b)=>a-b);ck(cycleSizes.length===t-1&&cycleSizes.at(-1)===4&&cycleSizes.slice(0,-1).every(a=>a===2),"lower core structure");
 return {t,olds:2*t,states:states.length,oldCorners:cornerCount,doubleOrdinary:ordinary,markedCorners:count.reduce((a,b)=>a+b,0),matchingIncidences:gateEndIncidences,checkedCompat,cycleSizes,loops:slots.filter(x=>x[0]===x[1]).length,faces:F.length,nonSimpleFaces:F.filter(f=>new Set(f).size!==f.length).length,...counters};
}
return Array.from({length:31},(_,i)=>make(i+2));
})();console.log(JSON.stringify(results));