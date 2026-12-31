function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}},ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d2=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,K=10n**12n;
 let seed=0x728431d2;function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
 function hull(p){let a=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),l=[],u=[];let o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(let v of a){while(l.length>1&&o(l[l.length-2],l[l.length-1],v)<=0)l.pop();l.push(v)}for(let v of a.slice().reverse()){while(u.length>1&&o(u[u.length-2],u[u.length-1],v)<=0)u.pop();u.push(v)}return l.slice(0,-1).concat(u.slice(0,-1))}
 function cross(p,e,f){let [i,j]=e,[k,l]=f;return ori(p[i],p[j],p[k])*ori(p[i],p[j],p[l])<0n&&ori(p[k],p[l],p[i])*ori(p[k],p[l],p[j])<0n}
 function incircle(a,b,c,d){let v=[a,b,c].map(z=>{let x=z[0]-d[0],y=z[1]-d[1];return[x,y,x*x+y*y]}),[x,y,z]=v;return x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0])}
 function allPairs(v){let a=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)a.push([v[i],v[j]]);return a}
 function cost(p,es){let lo=0n,hi=0n;for(let [i,j] of es){let d=d2(p[i],p[j])*K*K,x=sqrt(d);lo+=x;hi+=x+(x*x==d?0n:1n)}return[lo,hi]}
 function admiss(p,e){let [a,b]=e,n=p.length;for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!=a&&v!=b&&t!=a&&t!=b&&((a<v&&v<b)!=(a<t&&t<b))&&d2(p[a],p[t])>=d2(p[v],p[t])&&d2(p[b],p[t])>=d2(p[v],p[t]))return false;return true}
 function serve(p,e,s,t){return e[0]==s?d2(p[e[1]],p[t])<d2(p[s],p[t]):e[1]==s?d2(p[e[0]],p[t])<d2(p[s],p[t]):false}

const stats={stocks:0,convexTriples:0,components:0,stars:0,pathNoLeafOrCycle:0,groups:0,groupSourceMerges:0,faceSplits:0,contacts:0,contactOrderChecks:0,sideAdmissibleRowChecks:0,delaunayRows:0,delaunayGroups:0,crossChecks:0,sideCountChecks:0,lengthControls:0,universalBipartiteBoundChecks:0,starBoundChecks:0,isolated:0,mixedBanks:0,sharedEndpointBanks:0,maxComponent:0,maxGroup:0};
const id=e=>e.slice().sort((a,b)=>a-b).join(","),uniq=E=>[...new Map(E.map(e=>[id(e),e.slice().sort((a,b)=>a-b)])).values()],sumL=(p,E)=>cost(p,E);
function frac(a,b){return b<0n?[-a,-b]:[a,b]}
function fc(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function contact(p,s,t,e){let a=ori(p[e[0]],p[e[1]],p[s]),b=ori(p[e[0]],p[e[1]],p[t]);return frac(a,a-b)}
function frag(p,s,t,u){let z=d2(p[s],p[t])*K*K*u[0]*u[0],den=u[1]*u[1],x=sqrt(z/den);return[x,x+(x*x*den===z?0n:1n)]}
function sideParam(p,e,s,t,u){
 let a=p[e[0]],b=p[e[1]],p0=p[s],p1=p[t],dx=b[0]-a[0],dy=b[1]-a[1],v=[(p0[0]-a[0])*u[1]+(p1[0]-p0[0])*u[0],(p0[1]-a[1])*u[1]+(p1[1]-p0[1])*u[0]];
 return dx?frac(v[0],u[1]*dx):frac(v[1],u[1]*dy)
}
function facesOf(n,K0){
 let F=[Array.from({length:n},(_,i)=>i)];
 for(let e of K0){let [a,b]=e,idx=F.findIndex(f=>f.includes(a)&&f.includes(b)&&Math.abs(f.indexOf(a)-f.indexOf(b))!==1&&Math.abs(f.indexOf(a)-f.indexOf(b))!==f.length-1);if(idx<0){A(F.some(f=>f.includes(a)&&f.includes(b)),"kept chord not in face");continue}
  let v=F[idx],i=v.indexOf(a),j=v.indexOf(b);if(i>j)[i,j]=[j,i];F.splice(idx,1,v.slice(i,j+1),v.slice(j).concat(v.slice(0,i+1)));stats.faceSplits++;
 }return F
}
function adjacent(f,a,b){let i=f.indexOf(a),j=f.indexOf(b);return i>=0&&j>=0&&(Math.abs(i-j)==1||Math.abs(i-j)==f.length-1)}
function contacts(p,K0,M0,F){
 let G=new Map,degree=K0.map(e=>M0.filter(f=>cross(p,e,f)).length),leaf=K0.map(e=>M0.filter(f=>cross(p,e,f)&&K0.filter(g=>cross(p,f,g)).length===1).length);
 for(let f of M0)for(let rev of [false,true]){
  let [s,t]=rev?[f[1],f[0]]:f,list=K0.map((e,j)=>({e,j})).filter(x=>cross(p,f,x.e)).map(x=>({...x,u:contact(p,s,t,x.e)})).sort((a,b)=>fc(a.u,b.u));
  A(list.length>0,"removed should meet some fixed chord");let q=list[0],a=q.e[0],b=q.e[1],sign=ori(p[a],p[b],p[s]);
  let faces=F.map((f,i)=>({f,i})).filter(({f})=>adjacent(f,a,b)&&f.includes(s)&&f.some(v=>ori(p[a],p[b],p[v])*sign>0n));
  A(faces.length===1,"unique first contact face");let k=faces[0].i+"|"+q.j;if(!G.has(k))G.set(k,{face:faces[0].f,side:q.e,j:q.j,rows:[],incoming:new Map});
  let g=G.get(k),x=frag(p,s,t,q.u),o=sideParam(p,q.e,s,t,q.u);A(fc(o,[0n,1n])>0&&fc(o,[1n,1n])<0,"contact interior");
  for(let target=0;target<p.length;target++)if(target!==s&&serve(p,f,s,target)){
   A([a,b].some(v=>d2(p[v],p[target])<d2(p[s],p[target])),"side endpoints fail original paid row");g.rows.push([s,target]);stats.sideAdmissibleRowChecks++;
  }
  if(g.incoming.has(s)){stats.groupSourceMerges++;if(x[1]<g.incoming.get(s).x[1])g.incoming.set(s,{s,t,x,o})}
  else g.incoming.set(s,{s,t,x,o});stats.contacts++;
 }
 return{G,degree,leaf}
}
function delaunay(p,V){let E=[],tri=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){
 let a=V[i],b=V[j],c=V[k],sign=ori(p[a],p[b],p[c]);A(sign!==0n,"proper triple");
 let ds=V.filter(v=>v!==a&&v!==b&&v!==c).map(v=>incircle(p[a],p[b],p[c],p[v])*sign);
 if(ds.some(v=>v===0n))return null;if(ds.some(v=>v>0n))continue;tri++;E.push([a,b],[a,c],[b,c])
 } E=uniq(E);A(tri===V.length-2&&E.length===2*V.length-3,"true Delaunay size");return E
}
function repair(p,K0,M0){
 let F=facesOf(p.length,K0),{G,degree,leaf}=contacts(p,K0,M0,F),T=K0.slice(),charges=Array(K0.length).fill(0),fragLo=0n,fragHi=0n,totalChargeLo=sumL(p,K0)[0],totalChargeHi=sumL(p,K0)[1];
 for(let g of G.values()){
  let entries=[...g.incoming.values()],s=entries.length,a=g.side[0],b=g.side[1],face=g.face,fl=face.indexOf(a),fr=face.indexOf(b);let chain;
  if((fl+1)%face.length===fr)chain=face.slice(fr).concat(face.slice(0,fr)).reverse();else if((fr+1)%face.length===fl)chain=face.slice(fl).concat(face.slice(0,fl));else throw Error("nonadjacent group side");
  // Find the a-to-b chain not using the side, by cyclic direction.
  chain=[a];let step=(fl+1)%face.length===fr?-1:1,i=fl;while(i!==fr){i=(i+step+face.length)%face.length;chain.push(face[i])}
  entries.sort((x,y)=>chain.indexOf(x.s)-chain.indexOf(y.s));A(entries.every(x=>chain.includes(x.s)&&x.s!==a&&x.s!==b),"sources on opposing chain");for(let j=1;j<s;j++){A(fc(entries[j-1].o,entries[j].o)<0,"ordered incoming contacts");stats.contactOrderChecks++}
  let V=[a,...entries.map(x=>x.s),b],D=delaunay(p,V);if(!D)return null;stats.delaunayGroups++;let add=D.filter(e=>id(e)!==id(g.side));T.push(...add);
  for(let [v,t] of g.rows){A(D.some(e=>serve(p,e,v,t)),"actual group Delaunay missed external target");stats.delaunayRows++}
  let B=sumL(p,[g.side]),X=entries.reduce((v,x)=>[v[0]+x.x[0],v[1]+x.x[1]],[0n,0n]),P=sumL(p,V.slice(1).map((v,i)=>[V[i],v])),L=sumL(p,add);
  A(P[1]<=2n*X[0]+B[0],"ordered contact perimeter length bound");A(L[1]<=BigInt(s+1)*X[0]+BigInt(s)*B[0],"group charged length bound");stats.lengthControls+=2;
  fragLo+=X[0];fragHi+=X[1];charges[g.j]+=s;totalChargeLo+=BigInt(s+1)*X[0]+BigInt(s)*B[0];totalChargeHi+=BigInt(s+1)*X[1]+BigInt(s)*B[1];stats.groups++;stats.maxGroup=Math.max(stats.maxGroup,s)
 }
 for(let i=0;i<K0.length;i++){A(charges[i]<=degree[i]+leaf[i],"side charged too many times");stats.sideCountChecks++}
 T=uniq(T);let W=sumL(p,M0),L=sumL(p,T);
 // Fragment sum may be exactly W; compare outward upper with upper plus
 // a rounding unit per split. The analytic disjointness proof is exact.
 A(fragLo<=W[1],"fragments exceed removed total");
 A(L[1]<=totalChargeHi,"actual repair exceeds charged upper");
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){A(!cross(p,T[i],T[j]),"group repairs cross");stats.crossChecks++}
 for(let e of M0)for(let s of e)for(let t=0;t<p.length;t++)if(t!==s&&serve(p,e,s,t))A(T.some(f=>serve(p,f,s,t)),"whole repair misses row");
 return{T,L,degree,leaf}
}
function checkComponent(p,K0,M0){
 let E=K0.concat(M0),n=E.length,W=sumL(p,E),d=E.map(e=>E.filter(f=>cross(p,e,f)).length),Delta=Math.max(...d),ell=E.map(e=>E.filter((f,j)=>cross(p,e,f)&&d[j]===1).length);
 A(K0.every((e,i)=>K0.slice(i+1).every(f=>!cross(p,e,f)))&&M0.every((e,i)=>M0.slice(i+1).every(f=>!cross(p,e,f))),"actual bipartite partition");
 A(E.every(e=>admiss(p,e))&&d.every(x=>x>0),"actual admissible nontrivial component");
 let a=repair(p,K0,M0),b=repair(p,M0,K0);if(!a||!b)return null;
 let best=a.L[1]<=b.L[1]?a:b,weighted=E.map((e,i)=>BigInt(Delta+2+d[i]+ell[i])*sumL(p,[e])[0]).reduce((s,x)=>s+x,0n);
 A(2n*best.L[1]<=weighted,"two-color average refined bound");A(2n*best.L[1]<=BigInt(3*Delta+2)*W[0],"general bipartite bound");stats.universalBipartiteBoundChecks+=2;
 if(d.some(z=>z===n-1)&&d.filter(z=>z===1).length>=n-1){
  if(n===2){let V=[...new Set(E.flat())].sort((a,b)=>a-b),T=V.map((s,i)=>[s,V[(i+1)%V.length]]);A(sumL(p,T)[1]<2n*W[0],"pair star bound");best={T,L:sumL(p,T)}}
  else{let center=E[d.indexOf(n-1)],star=K0.some(e=>id(e)===id(center))?b:a;A(star.L[1]<2n*W[0],"arbitrary star factor2");best=star}stats.starBoundChecks++;stats.stars++
 }
 if(Delta===2&&d.every(x=>x===2)){A(best.L[1]<=3n*W[0],"cycle bound");stats.pathNoLeafOrCycle++}
 stats.components++;stats.maxComponent=Math.max(stats.maxComponent,n);if(new Set(E.flat()).size<2*E.length)stats.sharedEndpointBanks++;
 return best.T
}
function components(p,K0,M0){
 let E=K0.concat(M0),seen=new Set,T=[];
 for(let i=0;i<E.length;i++){if(seen.has(i))continue;seen.add(i);let q=[i],comp=[];while(q.length){let j=q.pop();comp.push(j);for(let z=0;z<E.length;z++)if(!seen.has(z)&&cross(p,E[j],E[z])){q.push(z);seen.add(z)}}
  if(comp.length===1){T.push(E[i]);stats.isolated++;continue}
  let A0=comp.filter(j=>j<K0.length).map(j=>E[j]),B0=comp.filter(j=>j>=K0.length).map(j=>E[j]),rep=checkComponent(p,A0,B0);if(!rep)return;T.push(...rep)
 }
 T=uniq(T);let F=uniq(p.flatMap((a,i)=>{let md=p.map((b,j)=>j===i?null:d2(a,b)).filter(x=>x!==null).reduce((a,b)=>a<b?a:b);return p.flatMap((b,j)=>i!==j&&d2(a,b)===md?[[i,j]]:[])}));
 for(let e of T)for(let f of F)A(!cross(p,e,f),"replacement crosses actual forced edge");
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)A(!cross(p,T[i],T[j]),"different components collide");stats.mixedBanks++;
}
function makeCircle(n,salt){let p=[];for(let i=0;i<n;i++){let ang=2*Math.PI*i/n+.00003*(Number(R()%1000)/1000);let r=1000000+Number(R()%7);p.push([BigInt(Math.round(r*Math.cos(ang))),BigInt(Math.round(r*Math.sin(ang)))])}return p}
function stock(p){for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)for(let k=j+1;k<p.length;k++){A(ori(p[i],p[j],p[k])>0n,"strict convex stock");stats.convexTriples++}stats.stocks++}
for(let k=2;k<=12;k++){
 let n=2*k+2,p=makeCircle(n,k);stock(p);let center=[[0,k+1]],leaves=Array.from({length:k},(_,i)=>[i+1,n-1-i]);components(p,center,leaves)
}
for(let k=2;k<=7;k++)for(let l=2;l<=7;l++){
 let n=2*(k+l),p=makeCircle(n,k*l);stock(p);let K0=Array.from({length:k},(_,i)=>[i,2*k+l-1-i]),M0=Array.from({length:l},(_,i)=>[k+i,n-1-i]);components(p,K0,M0)
}
for(let i=0;i<110;i++){
 let n=8+i%11,p=makeCircle(n,i);stock(p);let E=allPairs(Array.from({length:n},(_,j)=>j)).filter(e=>admiss(p,e)&&e[1]-e[0]>1&&e[1]-e[0]<n-1),K0=[],M0=[];
 E.sort((a,b)=>0);
 // Deterministic Fisher-Yates proposal, followed by exact geometry.
 for(let j=E.length-1;j>0;j--){let z=R()%(j+1);[E[j],E[z]]=[E[z],E[j]]}
 for(let e of E){let C=R()%2?K0:M0;if(!K0.concat(M0).some(f=>id(f)===id(e))&&C.every(f=>!cross(p,e,f))&&R()%100<45)C.push(e)}
 if(K0.length&&M0.length)components(p,K0,M0)
}
return{stats}
}
console.log(JSON.stringify(replay(),null,2));