// Exact cyclic-module native carrier and owner-sign line coverage replay.
function assert(x,m){if(!x)throw Error(m)}
function rank(A,p){let B=A.map(r=>r.map(x=>(x%p+p)%p)),r=0,d=B[0].length;const mod=x=>(x%p+p)%p;for(let j=0;j<d&&r<B.length;j++){let k=r;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[r],B[k]]=[B[k],B[r]];let a=1;while(mod(a*B[r][j])!==1)a++;for(let q=j;q<d;q++)B[r][q]=mod(a*B[r][q]);for(let i=r+1;i<B.length;i++)if(B[i][j]){let a=B[i][j];for(let q=j;q<d;q++)B[i][q]=mod(B[i][q]-a*B[r][q])}r++}return r}
function make(m,l){const N=3*m*l,D=m+1,id=(i,j,t)=>3*(i*l+j)+t,R=[],norm=Array.from({length:N},(_,v)=>{let i=Math.floor(v/(3*l)),t=v%3;return Array.from({length:D},(_,q)=>t===0?+(q===0):t===1?+(q===i+1):-(+(q===0)+ +(q===i+1)))});
 for(let i=0;i<m;i++)for(let j=0;j<l;j++){
  R.push([id(i,j,0),id(i,j,1),id(i,j,2)],[id(i,j,0),id(i,(j+1)%l,1),id(i,j,2)],[id(j===l-1?(i+1)%m:i,(j+1)%l,0),id(i,j,1),id(i,j,2)]);
 }
 let S=new Set(),inc=Array.from({length:N},()=>[]),A=Array.from({length:N},()=>Array(N).fill(0));
 for(let r=0;r<N;r++){let row=R[r];assert(new Set(row).size===3,'proper');let key=row.slice().sort((a,b)=>a-b).join(',');assert(!S.has(key),'distinct');S.add(key);for(let v of row){inc[v].push(r);A[r][v]=1;}for(let q=0;q<D;q++)assert(row.reduce((s,v)=>s+norm[v][q],0)===0,'normal null')}
 assert(inc.every(a=>a.length===3),'cubic');
 let seen=new Set([0]),queue=[0];while(queue.length){let v=queue.pop();for(let r of inc[v])for(let w of R[r])if(!seen.has(w)){seen.add(w);queue.push(w)}}assert(seen.size===N,'connected');
 const ranks=[2,101].map(p=>rank(A,p));assert(ranks.every(r=>r===N-D),'rank exact');
 // Normal basis uses actual A0 and one B per module, identity submatrix => explicit independent.
 const orient=norm.map(v=>v.find(x=>x)!==undefined&&v.find(x=>x)<0?-1:1),line=norm.map((v,i)=>v.map(x=>orient[i]*x).join(','));
 function key(v,r){let other=R[r].filter(w=>w!==v),[a,b]=other;return (orient[a]*orient[b])+':'+(line[a]===line[b]?'': [line[a],line[b]].sort().join(';'))}
 const uncovered=inc.map((rs,v)=>new Set(rs.map(r=>key(v,r))).size>1?v:-1).filter(v=>v>=0);assert(uncovered.length===m&&uncovered.every(v=>v%(3*l)===0),'exact boundary');
 const cmpMissing=inc.reduce((s,rs,v)=>s+rs.reduce((a,r,i)=>a+rs.slice(i+1).filter(t=>key(v,r)!==key(v,t)).length,0),0);assert(cmpMissing===2*m,'comparison count');
 function round(params){let values=norm.map(v=>v.reduce((s,x,j)=>s+x*params[j],0));assert(values.every(x=>x!==0),'generic');
  let owner=Array.from({length:N},()=>[]);for(let r of R){let pos=r.filter(v=>values[v]>0);assert(pos.length===1||pos.length===2,'sum sign');let o=pos.length===1?pos[0]:r.find(v=>values[v]<0);assert(r.every(v=>Math.abs(values[v])<=Math.abs(values[o])),'minority largest');for(let v of r)owner[v].push(+(v===o))}
  let vals=owner.map(a=>+(a.reduce((s,x)=>s+x,0)>=2)),mixed=owner.filter(a=>new Set(a).size>1).length,W=vals.reduce((a,b)=>a+b,0),before=W,bad=R.filter(r=>r.reduce((s,v)=>s+vals[v],0)!==1).length;
  let ownerDiff=owner.reduce((s,a,i)=>s+a.filter(x=>x!==vals[i]).length,0);assert(ownerDiff===mixed&&bad<=mixed&&Math.abs(3*W-N)<=mixed,'majority identity');
  while(W>N/3){vals[vals.indexOf(1)]=0;W--}let hist=[0,0,0,0];for(let r of R)hist[r.reduce((s,v)=>s+vals[v],0)]++;let D=hist[0]+hist[2];assert(D<=2*mixed&&2*mixed<=cmpMissing,'legal bound');return {params,mixed,before,W,bad,hist,D};
 }
 let modes=0,maxD=0,histD={};for(let q=0;q<3**m;q++){let k=q,params=[2];for(let i=0;i<m;i++){params.push([1,-1,-4][k%3]);k=Math.floor(k/3)}let res=round(params);maxD=Math.max(maxD,res.D);histD[res.D]=(histD[res.D]||0)+1;modes++}
 let altern=round([2,...Array.from({length:m},(_,i)=>i%2?-4:-1)]);
 let exact=R.every(r=>r.reduce((s,v)=>s+Number(v%3===0),0)===1);assert(exact,'known true physical YES');
 return {m,l,N,Dchart:D,ranks,uncovered,cmpMissing,modes,maxD,histD,altern,exact};
}
return [[2,2],[4,5],[7,3]].map(x=>make(...x));