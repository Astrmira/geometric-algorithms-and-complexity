'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)},key=(a,b)=>a<b?a+','+b:b+','+a,pc=x=>{let n=0;while(x){n++;x&=x-1}return n},eset=E=>new Set(E.map(e=>key(...e))),eq=(A,B)=>A.size===B.size&&[...A].every(x=>B.has(x));
function perms(a){if(!a.length)return[[]];const R=[];for(let i=0;i<a.length;i++)for(const b of perms([...a.slice(0,i),...a.slice(i+1)]))R.push([a[i],...b]);return R}
function project(n,t,w){
 const N=2*(n+t),g=Array.from({length:N},()=>[]),E=new Set;
 for(const[a,b]of w){g[a].push(b^1);g[b].push(a^1)}
 for(let a=0;a<n;a++){const Q=[2*a],S=new Set(Q);for(let k=0;k<Q.length;k++)for(const v of g[Q[k]])if(!S.has(v)){S.add(v);Q.push(v)}ok(!S.has(2*a+1),'old self reach');for(let b=a+1;b<n;b++)if(S.has(2*b+1))E.add(key(a,b))}
 return E;
}
const phys=(n,l)=>l<2*n?l>>1:n+l-2*n;
function physical(n,t,w,rot){
 const E=eset(w.map(e=>e.map(l=>phys(n,l))));for(let k=0;k<t;k++)E.add(key(n+2*k,n+2*k+1));let edges=0;
 for(let a=0;a<rot.length;a++){edges+=rot[a].length;for(const b of rot[a])ok(E.has(key(a,b))&&rot[b].includes(a),'rotation has phantom dart')}
 edges/=2;let F=0;const seen=new Set;
 for(let a=0;a<rot.length;a++)for(const b of rot[a]){const start=a+','+b;if(seen.has(start))continue;let u=a,v=b;F++;do{const k=u+','+v;ok(!seen.has(k),'repeated face dart');seen.add(k);const L=rot[v],i=L.indexOf(u),x=L[(i+L.length-1)%L.length];u=v;v=x}while(u!==a||v!==b)}
 ok(edges===E.size&&rot.length===n+2*t&&rot.length-edges+F===2,'not physical plane graph');
 return {V:rot.length,E:edges,F};
}
function squares(n,E){
 const H=Array.from({length:n},()=>new Set);for(const[a,b]of E){H[a].add(b);H[b].add(a)}let d=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let c=0;for(const v of H[a])if(H[b].has(v))c++;d+=c*(c-1)/2}return d/2;
}
function cover(k,E){let b=Infinity,B=0;for(let m=0;m<1<<k;m++)if(pc(m)<b&&E.every(([a,b])=>(m&(1<<a))||(m&(1<<b)))){b=pc(m);B=m}return{b,B}}
function verifyMinor(E,G,L,R){
 const B=G.map(a=>new Set(a)),all=new Set;
 for(const S of B){for(const v of S){ok(!all.has(v),'overlapping minor branch');all.add(v)}
  const q=[...S][0],Q=[q],seen=new Set(Q);for(let k=0;k<Q.length;k++)for(const[a,b]of E){if(a===Q[k]&&S.has(b)&&!seen.has(b)){seen.add(b);Q.push(b)}if(b===Q[k]&&S.has(a)&&!seen.has(a)){seen.add(a);Q.push(a)}}ok(seen.size===S.size,'disconnected branch')}
 const M=new Set;for(const[a,b]of E){const x=B.findIndex(S=>S.has(a)),y=B.findIndex(S=>S.has(b));if(x>=0&&y>=0&&x!==y)M.add(key(x,y))}
 if(R)for(const a of L)for(const b of R)ok(M.has(key(a,b)),'missing K33 interbranch edge');
 else for(let a=0;a<G.length;a++)for(let b=a+1;b<G.length;b++)ok(M.has(key(a,b)),'missing K5 edge');
}
function criterion(k,J){
 const A=Array.from({length:k},()=>[]);for(const[a,b]of J){A[a].push(b);A[b].push(a)}
 const hub=A.findIndex(L=>L.length>=3);
 if(hub>=0)return{feasible:false,deg:hub,neighbors:A[hub].slice(0,3)};
 const seen=new Set;for(let i=0;i<k;i++)if(!seen.has(i)){
  const Q=[i];seen.add(i);for(let q=0;q<Q.length;q++)for(const v of A[Q[q]])if(!seen.has(v)){Q.push(v);seen.add(v)}
  if(Q.every(v=>A[v].length===2)&&Q.length<k){
   const cycle=[i];let prev=-1,u=i;for(;;){const v=A[u].find(x=>x!==prev);if(v===i)break;cycle.push(v);prev=u;u=v}
   ok(cycle.length===Q.length,'cycle not complete');return{feasible:false,cycle,extra:Array.from({length:k},(_,x)=>x).find(x=>!Q.includes(x))}
  }
 }return{feasible:true};
}
function actualFamily(k,J,DJ,pi){
 const A=k,B=k+1,n=3*k+2,arms=[],rot=Array.from({length:n},()=>[]);
 const midA=s=>k+2+s,midB=s=>2*k+2+s,JE=eset(J);
 rot[A]=pi.map(midA);rot[B]=[...pi].reverse().map(midB);
 for(let i=0;i<k;i++){
  const s=pi[i],prev=pi[(i+k-1)%k],next=pi[(i+1)%k];
  const a=midA(s),b=midB(s);arms.push([A,a],[a,s],[B,b],[b,s]);rot[a]=[A,s];rot[b]=[B,s];rot[s]=[a,...(JE.has(key(s,prev))?[prev]:[]),b,...(JE.has(key(s,next))?[next]:[])]
 }
 const E=[...arms,...J],W=E.map(e=>e.map(a=>2*a));ok(squares(n,E)===squares(k,J),'arm created crossed square');
 const before=physical(n,0,W,rot),F=J.filter(e=>!DJ.has(key(...e))),{b,B:M}=cover(k,F);
 const C=Array.from({length:k},(_,i)=>i).filter(i=>M&(1<<i)),map=new Map(C.map((a,i)=>[a,n+2*i])),f=v=>map.get(v)??v,R=Array.from({length:n+2*b},()=>[]),out=[];
 for(let a=0;a<n;a++){if(map.has(a)){const p=map.get(a),q=p+1;R[a]=[q];R[p]=[...rot[a].map(f),q];R[q]=[p,a];out.push([2*a,n+q])}else R[a]=rot[a].map(f)}
 for(const e of W)out.push(e.map(l=>map.has(l>>1)?n+map.get(l>>1):l));
 const D=eset(arms);for(const e of DJ)D.add(e);for(const[a,b]of out)if(a<2*n&&b<2*n)ok(D.has(key(a>>1,b>>1)),'forbidden J direct wire');
 const after=physical(n,b,out,R);ok(eq(project(n,b,out),eset(E)),'copy projection changed H');
 return{copies:b,before,after,demandEdges:E.length};
}
function all(k){
 const E=[];for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)E.push([a,b]);const index=new Map(E.map((e,i)=>[key(...e),i])),cycles=new Map;
 for(const tail of perms(Array.from({length:k-1},(_,i)=>i+1))){const p=[0,...tail];let mask=0;for(let i=0;i<k;i++)mask|=1<<index.get(key(p[i],p[(i+1)%k]));cycles.set(mask,p)}
 let feasible=0,K33=0,K5=0,actualEdges=0,paid=0,demands=0,plans=0;
 for(let m=0;m<1<<E.length;m++){
  const J=E.filter((e,i)=>m&(1<<i)),c=criterion(k,J),found=[...cycles].find(([x])=>(x&m)===m);
  ok(c.feasible===!!found,'cycle order vs structural criterion mismatch');
  if(c.feasible){feasible++;const D=new Set(J.filter((e,i)=>(i+m)%3===0).map(e=>key(...e))),R=actualFamily(k,J,D,found[1]);actualEdges+=R.after.E;demands+=R.demandEdges;paid+=R.copies;plans++}
  else{
   const A=k,B=k+1,G=[...J];for(let s=0;s<k;s++)G.push([s,A],[s,B]);
   if(c.deg!==undefined){verifyMinor(G,[[A],[B],[c.deg],...c.neighbors.map(v=>[v])],[0,1,2],[3,4,5]);K33++}
   else{const q=c.cycle;verifyMinor(G,[[A,c.extra],[B],[q[0]],[q[1]],q.slice(2)],[0,1,2,3,4],null);K5++}
  }
 }
 ok(feasible+K33+K5===1<<E.length,'case count');
 return{k,total:1<<E.length,cycles:cycles.size,feasible,K33,K5,plans,actualEdges,demands,paid};
}
function targeted(){
 const k=4,J=[[0,1],[1,2],[2,3],[3,0]],R=actualFamily(k,J,new Set,[0,1,2,3]);ok(R.copies===2,'C4 separator cost not two');
 return{C4:R,star:criterion(k,[[0,1],[0,2],[0,3]]),triangle:criterion(k,[[0,1],[1,2],[2,0]])};
}
function run(){return{all:[3,4,5,6].map(all),targeted:targeted()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
