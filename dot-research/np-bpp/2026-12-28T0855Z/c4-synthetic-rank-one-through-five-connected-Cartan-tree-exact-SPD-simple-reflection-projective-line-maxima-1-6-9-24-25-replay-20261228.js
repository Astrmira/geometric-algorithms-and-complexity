/* Exact finite abstract Cartan-diagram bound, NOT a raw inventory replay.
   Dependency: the Graph reduced root theorem (simple components are trees,
   at most one multiple edge, all roots simple-reflection orbits).
   Enumerates all labeled trees of ranks 1..5, all single oriented
   double/triple edge cases, exact integer Gram positive definiteness,
   and integer simple-reflection orbits. No classification call. */
function det(A) {
  let n=A.length; if (!n) return 1n;
  let M=A.map(row=>row.map(BigInt)), sign=1n, p=1n;
  for (let i=0;i<n-1;i++) {
    if (M[i][i]===0n) {
      let j=i+1; while (j<n && M[j][i]===0n) j++;
      if(j===n) return 0n;
      [M[i],M[j]]=[M[j],M[i]]; sign=-sign;
    }
    let a=M[i][i];
    for(let j=i+1;j<n;j++) for(let k=i+1;k<n;k++) {
      let v=M[j][k]*a-M[j][i]*M[i][k];
      if(v%p!==0n) throw Error("nonintegral Bareiss step");
      M[j][k]=v/p;
    }
    for(let j=i+1;j<n;j++) M[j][i]=0n;
    p=a;
  }
  return sign*M[n-1][n-1];
}
function isTree(n,edges){
  let p=Array.from({length:n},(_,i)=>i); let f=i=>p[i]===i?i:p[i]=f(p[i]);
  for(let[a,b] of edges){let i=f(a),j=f(b);if(i===j)return false;p[i]=j;}
  return edges.length===n-1;
}
function choose(a,k,start=0,tmp=[],out=[]){
  if(tmp.length===k){out.push(tmp.slice());return out;}
  for(let i=start;i<=a.length-(k-tmp.length);i++){
    tmp.push(a[i]);choose(a,k,i+1,tmp,out);tmp.pop();
  }
  return out;
}
function reflectCount(A){
  let n=A.length,S=new Set(),q=[];
  for(let i=0;i<n;i++){let v=Array(n).fill(0);v[i]=1;S.add(v.join(","));q.push(v);}
  for(let k=0;k<q.length;k++){
    let v=q[k];
    for(let i=0;i<n;i++){
      let w=v.slice(); w[i]-=A[i].reduce((a,x,j)=>a+x*v[j],0);
      let key=w.join(","); if(!S.has(key)){S.add(key);q.push(w);if(q.length>1000)throw Error("unexpected closure");}
    }
  }
  for(let v of q)if(!S.has(v.map(x=>-x).join(",")))throw Error("missing negative");
  return q.length/2;
}
let stats=[];
for(let n=1;n<=5;n++){
  let all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);
  let tries=0,good=0,trees=0,max=0,types={};
  for(let edges of choose(all,n-1)){
    if(!isTree(n,edges))continue;trees++;
    let opts=[[-1,1,1]];
    for(let h=0;h<edges.length;h++)for(let [p,q] of [[1,2],[2,1],[1,3],[3,1]])opts.push([h,p,q]);
    for(let[h,p,q]of opts){
      tries++;
      let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2:0));
      edges.forEach(([i,j],l)=>{A[i][j]=-(l===h?p:1);A[j][i]=-(l===h?q:1);});
      // Start squared length at 12; at most one nonunit edge ratio,
      // so all propagated lengths and Gram entries are integers.
      let L=Array(n).fill(0);L[0]=12;let Q=[0];
      for(let t=0;t<Q.length;t++){let i=Q[t];for(let j=0;j<n;j++)if(i!==j&&A[i][j]&&!L[j]){
        L[j]=L[i]*A[i][j]/A[j][i];if(!Number.isInteger(L[j]))throw Error("length");
        Q.push(j);
      }}
      let Gram=A.map((row,i)=>row.map((a,j)=>a*L[i]/2));
      if(Gram.some((row,i)=>row.some((v,j)=>v!==Gram[j][i]||!Number.isInteger(v))))throw Error("Gram");
      if(!Array.from({length:n},(_,i)=>det(Gram.slice(0,i+1).map(row=>row.slice(0,i+1)))>0n).every(Boolean))continue;
      good++;let l=reflectCount(A);max=Math.max(max,l);types[l]=(types[l]||0)+1;
    }
  }
  stats.push({n,trees,tries,good,max,types});
}
let best=[0,0,0,0,0,0];
for(let n=1;n<=5;n++)for(let r=1;r<=n;r++)best[n]=Math.max(best[n],stats[r-1].max+best[n-r]);
if(best.join(",")!=="0,1,6,9,24,25")throw Error("unexpected maxima");
console.log(JSON.stringify({stats,best},null,2));
