// Conditional covariance interaction compression on previous shared-u parity gates.
// Work in logical scaled shift coordinates with exact physical metric diag(5 incidence_degree).
function assert(x,m){if(!x)throw Error(m)}
const dot=(a,b,w)=>a.reduce((s,x,j)=>s+x*b[j]*w[j],0n);
function make(m,u){let L=10*m+1,N=126*m,id=(g,t)=>1+10*g+t,R=[];
 for(let g=0;g<m;g++){let a=id(g,0),b=id(g,3),q=id(g,6),v=id(g,7),w=id(g,8),z=id(g,9);R.push([a,a+1,a+2],[b,b+1,b+2],[a,0,v],[q,0,w],[q,v,z],[b,w,z])}
 let degree=Array(L).fill(0);for(let row of R)for(let i of row)degree[i]++;const met=degree.map(x=>BigInt(5*x)),lin=degree.map(x=>BigInt(x));
 function vals(st){let a=Array(L).fill(0);a[0]=2*u;for(let g=0;g<m;g++){let x=st[2*g],y=st[2*g+1];a[id(g,x)]=2;a[id(g,3+y)]=2;let aa=a[id(g,0)],bb=a[id(g,3)],q=(aa+bb)/2;a[id(g,6)]=q;a[id(g,7)]=2-aa-a[0];a[id(g,8)]=2-q-a[0];a[id(g,9)]=aa+a[0]-q;}assert(R.every(r=>r.reduce((s,i)=>s+a[i],0)===2),'real');return a.map(BigInt)}
 let st=Array(2*m).fill(1),base=vals(st),shift=Array.from({length:2*m},(_,i)=>Array.from({length:3},(_,s)=>{let a=st.slice();a[i]=s;return vals(a).map((x,j)=>x-base[j])}));
 let residue=shift.map((a,j)=>a.map((_,i)=>i===0?1n<<BigInt(Math.floor(j/2)):0n));
 const all=Array.from({length:2*m},(_,i)=>i),mask=ids=>ids.reduce((s,i)=>s|(1n<<BigInt(Math.floor(i/2))),0n),
 leaf=i=>({ids:[i],i}),node=(a,b)=>({a,b,ids:[...a.ids,...b.ids]});let tree=Array.from({length:m},(_,i)=>node(leaf(2*i),leaf(2*i+1)));while(tree.length>1){let q=[];for(let i=0;i<tree.length;i+=2)q.push(i+1<tree.length?node(tree[i],tree[i+1]):tree[i]);tree=q;}tree=tree[0];
 const zero=()=>Array(L).fill(0n),zmat=()=>Array.from({length:L},()=>zero());
 function simple(vs){let S=zero(),M=zmat();for(let v of vs){for(let i=0;i<L;i++)if(v[i]){S[i]+=v[i];for(let j=0;j<L;j++)if(v[j])M[i][j]+=v[i]*v[j]}}return {C:BigInt(vs.length),S,M};}
 function product(a,b){let S=a.S.map((v,i)=>b.C*v+a.C*b.S[i]),M=zmat();for(let i=0;i<L;i++)for(let j=0;j<L;j++)M[i][j]=b.C*a.M[i][j]+a.C*b.M[i][j]+a.S[i]*b.S[j]+b.S[i]*a.S[j];return{C:a.C*b.C,S,M}}
 let cache=new Map;
 function moments(ids,r){let key=ids.join(',')+'|'+r;if(cache.has(key))return cache.get(key);
  let out=simple([zero()]);for(let g=0;g<m;g++){let a=ids.includes(2*g),b=ids.includes(2*g+1),s=(r>>BigInt(g))&1n,vs=[];
   if(!a&&!b){if(s!==0n)return null;continue;}
   for(let i of a?[0,1,2]:[-1])for(let j of b?[0,1,2]:[-1]){let parity=BigInt(+(i===0)^+(j===0));if(parity!==s)continue;let v=zero();if(i>=0)v=v.map((x,k)=>x+shift[2*g][i][k]);if(j>=0)v=v.map((x,k)=>x+shift[2*g+1][j][k]);vs.push(v)}
   if(!vs.length)return null;out=product(out,simple(vs));
  }
  cache.set(key,out);return out;
 }
 function covariance(mo){return mo.M.map((r,i)=>r.map((v,j)=>mo.C*v-mo.S[i]*mo.S[j]));}
 let tests=0,maxRawRank=0,maxStates=0,conditionedRanks=0;
 function cost(y){return dot(y,y,met)+2n*y.reduce((s,v,i)=>s+v*(met[i]*base[i]-4n*lin[i]),0n)}
 function run(t){let out=all.filter(i=>!t.ids.includes(i)),cut=mask(out)&mask(t.ids),data=new Map;
  for(let r of cut===0n?[0n]:[0n,cut]){let l=moments(t.ids,r),o=moments(out,r);assert(l&&o,'compatible');let A=covariance(l),B=covariance(o);
   // Covariance numerator cross product exactly zero after physical metric.
   for(let i=0;i<L;i++)if(A[i].some(x=>x!==0n))for(let j=0;j<L;j++)if(B[j].some(x=>x!==0n)){let s=0n;for(let k=0;k<L;k++)s+=A[i][k]*met[k]*B[k][j];assert(s===0n,'conditional effective cross rank0');}
   tests++;data.set(r,o);
  }
  let raw=false;for(let i of t.ids)for(let j of out)for(let a of shift[i])for(let b of shift[j])if(dot(a,b,met)!==0n)raw=true;if(raw)maxRawRank=1;
  let tab=new Map;function add(r,y,states){let mo=data.get(r);if(!mo)return;let F=cost(y),score=mo.C*F+2n*dot(y,mo.S,met),old=tab.get(r);if(!old||score<old.score)tab.set(r,{r,y,states,F,score});}
  if(t.i!==undefined){for(let s=0;s<3;s++)add(residue[t.i][s],shift[t.i][s],[[t.i,s]])}
  else{let A=run(t.a),B=run(t.b);for(let a of A.values())for(let b of B.values())add(a.r^b.r,a.y.map((v,j)=>v+b.y[j]),[...a.states,...b.states]);}
  maxStates=Math.max(maxStates,tab.size);return tab;
 }
 let best=run(tree).get(0n),state=Array(2*m);for(let [i,s] of best.states)state[i]=s;
 let old=vals(state);assert(old.every(x=>x===0n||x===2n),'conditioned optimum exact');
 // every physical 21× clone cloud can backfill from old; verify weight energy with incidence multiplicity.
 let W=old.reduce((s,x,i)=>s+BigInt(3*degree[i])*(x/2n)+BigInt(2*degree[i])*(1n-x/2n),0n);
 assert(W===BigInt(N/3),'actual exact weight');return{m,u,N,tests,maxRawRank,maxEffectiveRank:0,maxStates,W:String(W),D:0};
}
return [2,4,8].flatMap(m=>[0,1].map(u=>make(m,u)));