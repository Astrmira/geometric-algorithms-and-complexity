function comb(A,k){if(k===0)return [[]];return A.flatMap((x,i)=>comb(A.slice(i+1),k-1).map(s=>[x,...s]))}
function cnf(n=10,sign=true){let cnt=0,newv=()=>++cnt,V=Array.from({length:n},(_,i)=>i),Ps=comb(V,2),Ts=comb(V,3),Qs=comb(V,4),Fs=comb(V,5),mp=A=>new Map(A.map(a=>[a.join(","),newv()])),H=mp(Ps),C=mp(Ts),Q0=V.map(newv),Q1=V.map(newv),Q2=V.map(newv),HT=mp(Ts),F=[],W=new Map;let turns=(a,b,c,z)=>[[a,-b,z],[-a,b,-z],[-a,-b,-z],[a,b,-c],[-a,-b,c]],signs=A=>[...comb(A,3).map(([x,y,z])=>[x,-y,z]),...comb(A,3).map(([x,y,z])=>[-x,y,-z])],get=(m,...a)=>m.get(a.join(","));
for(let[i,j,k]of Ts){let a=get(H,i,j),b=get(H,j,k),c=get(H,i,k),s=get(C,i,j,k),t=get(HT,i,j,k);F.push(...turns(a,b,c,s),[-t,a],[-t,b],[t,-a,-b],[-t,Q2[k]],[-Q1[i],s]);}
for(let i of V){let L=V.slice(0,i).map(j=>get(H,j,i)),T=comb(V.slice(0,i),2).map(([j,k])=>get(HT,j,k,i));F.push(...L.map(a=>[-Q0[i],-a]),[Q0[i],...L],[-Q2[i],...T],[Q0[i],Q1[i],Q2[i]],[-Q0[i],-Q1[i]],[-Q0[i],-Q2[i]],[-Q1[i],-Q2[i]]);if(i<n-1)F.push([-Q2[i]]);}
for(let[i,j,k,l]of Qs){if(sign)F.push(...signs([get(C,i,j,k),get(C,i,j,l),get(C,i,k,l),get(C,j,k,l)]));F.push([get(C,i,j,k),get(C,j,k,l)]);}
for(let[i,j,k,l,m]of Fs)F.push([-get(C,i,j,k),-get(C,j,k,l),-get(C,k,l,m)]);
for(let k of [1,2,3])for(let S of comb(V,k))W.set(S.join(","),newv());
for(let[i,j,k]of Ts){let w=get(W,i,j,k);F.push([-w,Q0[i]],[-w,-get(H,i,j)],[-w,-get(H,j,k)],[-w,-get(C,i,j,k)]);}
for(let size of [1,2])for(let S of comb(V,size)){let u=S[0],w=get(W,...S),Z=n,HZ=V.map(newv),CZ=mp(Ps),options=[];
if(size===1)options.push(Q2[u]);else{let[i,j]=S,D=newv();F.push([-D,Q1[i]],[-D,-get(H,i,j)]);options.push(D);}
for(let g=u+1;g<=n;g++){if(n===10&&g>n-3)continue;let a=newv();options.push(a);let order=[...V.slice(0,g),Z,...V.slice(g)];let h=(i,j)=>i===Z?-HZ[j]:j===Z?HZ[i]:get(H,i,j),c=(i,j,k)=>[i,j,k].includes(Z)?get(CZ,...[i,j,k].filter(t=>t!==Z)):get(C,i,j,k);let add=row=>F.push([-a,...row]);
for(let i=0;i<g;i++)add([-HZ[i]]);
if(size===1){add([-Q2[u]]);add([-h(u,Z)]);if(n===10){for(let[i,j]of comb(V.slice(0,u),2))add([-Q0[u],-get(C,i,j,u)]);}else{for(let[i,j,k]of comb(V.slice(0,u),3))add([-Q0[u],-get(C,i,j,k),-get(C,j,k,u)]);}}
else{let v=S[1];add([Q0[u]]);if(v<g){add([-h(u,v)]);add([-h(v,Z)]);add([-c(u,v,Z)]);}else{add([-h(u,Z)]);add([-h(Z,v)]);add([-c(u,Z,v)]);if(n===10)for(let[i,j]of comb(V.slice(0,u),2))add([-get(C,i,j,u)]);}}
for(let[i,j,k]of comb(order,3)){if(![i,j,k].includes(Z))continue;for(let row of turns(h(i,j),h(j,k),h(i,k),c(i,j,k)))add(row);if(i!==Z)add([-Q1[i],c(i,j,k)]);}
for(let i=0;i<g;i++)add([-Q2[i]]);
for(let[i,j,k,l]of comb(order,4)){if(![i,j,k,l].includes(Z))continue;if(sign)for(let row of signs([c(i,j,k),c(i,j,l),c(i,k,l),c(j,k,l)]))add(row);if(i!==Z)add([c(i,j,k),c(j,k,l)]);add([h(i,j),h(j,k),h(k,l),c(i,j,k),c(j,k,l)]);}
for(let[i,j,k,l,m]of comb(order,5))if([i,j,k,l,m].includes(Z))add([-c(i,j,k),-c(j,k,l),-c(k,l,m)]);
}F.push([-w,...options]);}
for(let D of comb(V,6)){let R=new Set(V.filter(i=>!D.includes(i)));F.push([...W].filter(([S,v])=>S.split(",").map(Number).every(i=>R.has(i))).map(([S,v])=>v));}
return {n:cnt,F};}
function prop(F,initial){let A=new Set(initial);if(initial.some(v=>A.has(-v)))return true;for(;;){let old=A.size;for(let row of F){if(row.some(v=>A.has(v)))continue;let L=row.filter(v=>!A.has(-v));if(L.length===0)return true;if(L.length===1){if(A.has(-L[0]))return true;A.add(L[0]);}}if(A.size===old)return false;}}
function verify(core){const{n,F}=cnf(10);if(n!==core.variables||F.length!==core.base)throw Error("canonical counts mismatch");const G=core.coreRows.map(i=>F[i]);for(let row of core.coreAdds){if(!prop(G,row.map(v=>-v)))throw Error("RUP failed");G.push(row)}return {variables:n,base:F.length,coreRows:core.coreRows.length,additions:core.coreAdds.length,empty:G.at(-1).length===0};}

const core=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'core.json'),'utf8')); console.log(JSON.stringify(verify(core)));
