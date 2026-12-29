'use strict';const ok=(x,m)=>{if(!x)throw Error(m)};
function perm(L){if(!L.length)return [[]];return L.flatMap((x,i)=>perm(L.slice(0,i).concat(L.slice(i+1))).map(Q=>[x,...Q]));}
function hidden(t){let E=[];for(let i=0;i<2*t;i++)for(let j=i+1;j<2*t;j++)if((i>>1)!==(j>>1))E.push([i,j]);const idx=new Map(E.map((e,i)=>[e.join(','),i])),P=[];for(let p of perm(Array.from({length:t},(_,i)=>i)))for(let f=0;f<1<<t;f++){const g=x=>2*p[x>>1]+((x&1)^(f>>(x>>1)&1));P.push(E.map(([a,b])=>idx.get([g(a),g(b)].sort((a,b)=>a-b).join(','))));}
 let L=[];for(let m=0;m<1<<E.length;m++)if(P.every(p=>p.reduce((s,v,i)=>m>>i&1?s|(1<<v):s,0)>=m))L.push(E.filter((_,i)=>m>>i&1));return L;}
function inv(x,t){let y=0;for(let i=0;i<2*t;i++)if(x>>i&1)y|=1<<(i^1);return y;}
function menus(W,t){const g=Array.from({length:2*t},()=>[]);for(let[a,b]of W){g[a].push(b^1);g[b].push(a^1);}const R=g.map((_,i)=>{let m=1<<i,Q=[i];for(let j=0;j<Q.length;j++)for(let v of g[Q[j]])if(!(m>>v&1)){m|=1<<v;Q.push(v);}return m;});let L=[];for(let c=1;c<1<<(2*t);c++){if(c&inv(c,t))continue;let r=0;for(let i=0;i<2*t;i++)if(c>>i&1)r|=R[i^1];if(r&inv(r,t))continue;L.push({c,r});}return L.filter(x=>!L.some(y=>x.c!==y.c&&(x.c&y.c)===y.c&&x.r===y.r));}
function check(cfg,W,M,S){const{t,n,u,v,uv,L,R,X,Y}=cfg,N=2*(n+t),G=Array.from({length:N},()=>[]),E=W.map(e=>e.map(x=>2*n+x));for(let x=0;x<n;x++)for(let i=0;i<2*t;i++)if(M[x].c>>i&1)E.push([2*x,2*n+i]);for(const[a,b]of E){G[a].push(b^1);G[b].push(a^1);}
 const A=G.map((_,x)=>{let Q=[x],P=new Int16Array(N).fill(-1);P[x]=x;for(let i=0;i<Q.length;i++)for(let y of G[Q[i]])if(P[y]<0){P[y]=Q[i];Q.push(y);}return P;}),phys=l=>l<2*n?l>>1:l-n;
 function path(a,b){ok(A[a][b]>=0,'path');let Q=[b];while(b!==a){b=A[a][b];Q.push(b);}Q.reverse();let R=[phys(a)];for(let i=1;i<Q.length;i++){R.push(phys(Q[i]^1));if(Q[i]>=2*n)R.push(phys(Q[i]));}return R;}
 let C=L.concat(R),SS=[...C,...X,...Y],Z=[];for(let i=2*n;i<N;i++)if(SS.some(x=>A[2*x][i]>=0)&&A[i][2*u+1]>=0&&A[i][2*v+1]>=0)Z.push(i);
 const H=(a,b)=>a!==b&&((a===u&&(b===v?uv:C.includes(b)||X.includes(b)))||(b===u&&(a===v?uv:C.includes(a)||X.includes(a)))||(a===v&&(b===u?uv:C.includes(b)||Y.includes(b)))||(b===v&&(a===u?uv:C.includes(a)||Y.includes(a))));
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)ok((A[2*a][2*b+1]>=0)===!!H(a,b),'literal');
 if(!Z.length){let Q=L.length>=2?L:R;ok(Q.length>=2,'no shared for single-pair case');let [a,b]=Q;let P=path(2*a,2*v+1),R=path(2*b,2*u+1);ok(P.every(x=>!R.includes(x)),'paths meet');S.noShared++;return;}
 ok(Z.length===1,'two shared impossible in this inventory');
 let z=Z[0];ok(C.every(x=>A[2*x][z]>=0),'common not reached shared');
 let P=path(z,2*u+1),Q=path(z,2*v+1),M0=path(2*L[0],z),M1=path(2*R[0],z);M0.pop();M1.pop();const T=new Set(P.concat(Q));ok(M0.concat(M1).every(x=>!T.has(x)),'crosscut');S.shared++;
}
function run(cfg){const{t,n,u,v,uv,L,R,X,Y}=cfg,C=L.concat(R),S={cfg,hiddenBanks:0,menus:0,stocks:0,noShared:0,shared:0};
 for(let W of hidden(t)){S.hiddenBanks++;let Q=menus(W,t);S.menus+=Q.length;const conf=(x,y)=>!!(x.r&inv(y.r,t));
  for(let a of Q)for(let b of Q)if(conf(a,b)===!!uv){
   let B=Q.filter(x=>conf(x,a)&&conf(x,b)),U=Q.filter(x=>conf(x,a)&&!conf(x,b)),V=Q.filter(x=>!conf(x,a)&&conf(x,b)),M=Array(n);M[u]=a;M[v]=b;
   const olds=[...X.map(x=>[x,U]),...Y.map(x=>[x,V]),...C.map(x=>[x,B])];
   function go(i,R0){if(i===olds.length){S.stocks++;check(cfg,W,M,S);return;}let[x,L0]=olds[i];for(let w of L0)if(R0.every(y=>!conf(w,y))){M[x]=w;go(i+1,R0.concat(w));}}
   go(0,[]);
  }
 }return S;
}
const configs=[{t:2,n:6,u:0,v:4,uv:0,L:[2,3],R:[5],X:[1],Y:[]},{t:2,n:6,u:0,v:4,uv:1,L:[2,3],R:[5],X:[1],Y:[]},{t:2,n:5,u:0,v:3,uv:1,L:[1,2],R:[4],X:[],Y:[]},{t:1,n:4,u:0,v:2,uv:0,L:[1],R:[3],X:[],Y:[]}];
for(let cfg of configs)console.log(JSON.stringify(run(cfg)));
