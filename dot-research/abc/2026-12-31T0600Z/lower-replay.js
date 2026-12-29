'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
function perm(L){if(!L.length)return [[]];return L.flatMap((x,i)=>perm(L.slice(0,i).concat(L.slice(i+1))).map(Q=>[x,...Q]));}
function canonHidden(){
 const t=3,E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((i>>1)!==(j>>1))E.push([i,j]);
 const ids=new Map(E.map((e,i)=>[e.join(','),i])),perms=[];
 for(let P of perm([0,1,2]))for(let b=0;b<8;b++){
  const f=x=>2*P[x>>1]+((x&1)^(b>>(x>>1)&1)),M=E.map(([u,v])=>{let a=f(u),b=f(v);return ids.get(a<b?a+','+b:b+','+a);});perms.push(M);
 }
 const H=[];for(let m=0;m<1<<E.length;m++){let best=m;for(let P of perms){let q=0;for(let i=0;i<E.length;i++)if(m>>i&1)q|=1<<P[i];best=Math.min(best,q);}if(best===m)H.push(E.filter((_,i)=>m>>i&1));}return H;
}
const inv=M=>((M&21)<<1)|((M&42)>>1),conf=(A,B)=>!!(A&inv(B));
function allMenus(W){
 const g=Array.from({length:6},()=>[]);for(const[a,b]of W){g[a].push(b^1);g[b].push(a^1);}
 const R=g.map((_,i)=>{let m=1<<i,Q=[i];for(let j=0;j<Q.length;j++)for(let u of g[Q[j]])if(!(m>>u&1)){m|=1<<u;Q.push(u);}return m;});
 const Q=[];for(let c=1;c<64;c++){
  if(c&inv(c))continue;let r=0;for(let i=0;i<6;i++)if(c>>i&1)r|=R[i^1];if(r&inv(r))continue;Q.push({c,r});
 }
 return Q.filter(x=>!Q.some(y=>x.c!==y.c&&(x.c&y.c)===y.c&&x.r===y.r));
}
function disjointCertificate(W,M,S){
 // original circular order u,x,c1,c2,v,y,c3,c4. Cover u=0, v=4.
 const n=8,t=3,N=2*(n+t),G=Array.from({length:N},()=>[]),E=W.map(([a,b])=>[a+2*n,b+2*n]);
 for(let i=0;i<n;i++)for(let j=0;j<6;j++)if(M[i].c>>j&1)E.push([2*i,2*n+j]);
 for(const[a,b]of E){G[a].push(b^1);G[b].push(a^1);}
 function bfs(a){let P=new Int16Array(N).fill(-1),Q=[a];P[a]=a;for(let i=0;i<Q.length;i++)for(let b of G[Q[i]])if(P[b]<0){P[b]=Q[i];Q.push(b);}return P;}
 const A=Array.from({length:N},(_,i)=>bfs(i)),phys=l=>l<2*n?l>>1:l-n;
 function path(a,b){ok(A[a][b]>=0,'no path');let L=[b];while(b!==a){b=A[a][b];L.push(b);}L.reverse();let P=[phys(a)];for(let i=1;i<L.length;i++){P.push(phys(L[i]^1));if(L[i]>=2*n)P.push(phys(L[i]));}return P;}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){
  const H=a!==b&&((a===0&&(b===1||[2,3,6,7].includes(b)))||(b===0&&(a===1||[2,3,6,7].includes(a)))||(a===4&&(b===5||[2,3,6,7].includes(b)))||(b===4&&(a===5||[2,3,6,7].includes(a))));
  ok((A[2*a][2*b+1]>=0)===H,'literal mismatch');
 }
 const u=0,v=4,XX=[1,2,3,5,6,7],Z=[];
 for(let i=2*n;i<N;i++)if(XX.some(x=>A[2*x][i]>=0)&&A[i][2*u+1]>=0&&A[i][2*v+1]>=0)Z.push(i);
 function crossPair(d){
  // Gap1: u,c1,c2,v. Gap2 from u to v in reverse: u,c4,c3,v.
  let[x,y]=d===0?[2,3]:[7,6],P=path(2*y,2*u+1),Q=path(2*x,2*v+1),T=new Set(P);
  ok(Q.every(v=>!T.has(v)),'not disjoint target paths '+JSON.stringify({E,M,P,Q,Z}));
  S.crossPair++;
 }
 if(!Z.length){crossPair(0);S.noShared++;return;}
 ok(Z.length===1,'more than one shared coordinate');
 const z=Z[0],A0=[2,3].filter(x=>A[2*x][z]>=0),B0=[6,7].filter(x=>A[2*x][z]>=0);
 if(!A0.length){crossPair(0);S.gapWithoutShared++;return;}if(!B0.length){crossPair(1);S.gapWithoutShared++;return;}
 const P=path(z,2*u+1),Q=path(z,2*v+1);ok(P.slice(1).every(x=>!new Set(Q).has(x))&&Q.slice(1).every(x=>!new Set(P).has(x)),'shared outgoing branches');
 const L=path(2*A0[0],z),R=path(2*B0[0],z);ok(L.at(-1)===phys(z)&&R.at(-1)===phys(z)&&L.at(-2)===phys(z^1)&&R.at(-2)===phys(z^1),'no final matching');
 L.pop();R.pop();let T=new Set([...P,...Q]);ok(L.concat(R).every(x=>!T.has(x)),'input/output crosscut intersection '+JSON.stringify({E,z,L,R,P,Q}));
 S.splitCrosscut++;
}
function lower(){
 const H=canonHidden(),S={hiddenBanks:H.length,menus:0,anchors:0,exclusivePairs:0,stocks:0,crossPair:0,noShared:0,gapWithoutShared:0,splitCrosscut:0,maxMenus:0};
 for(let W of H){
  const L=allMenus(W);S.menus+=L.length;S.maxMenus=Math.max(S.maxMenus,L.length);
  for(let u of L)for(let v of L){if(conf(u.r,v.r))continue;S.anchors++;
   const U=L.filter(x=>conf(x.r,u.r)&&!conf(x.r,v.r)),V=L.filter(x=>conf(x.r,v.r)&&!conf(x.r,u.r)),B=L.filter(x=>conf(x.r,u.r)&&conf(x.r,v.r));
   for(let x of U)for(let y of V){if(conf(x.r,y.r))continue;S.exclusivePairs++;const C=B.filter(z=>!conf(x.r,z.r)&&!conf(y.r,z.r));if(!C.length)continue;
    for(let a of C)for(let b of C)if(!conf(a.r,b.r))for(let c of C)if(!conf(a.r,c.r)&&!conf(b.r,c.r))for(let d of C)if(!conf(a.r,d.r)&&!conf(b.r,d.r)&&!conf(c.r,d.r)){
     S.stocks++;disjointCertificate(W,[u,x,a,b,v,y,c,d],S);
    }
   }
  }
 }return S;
}
console.log(JSON.stringify(lower()));
