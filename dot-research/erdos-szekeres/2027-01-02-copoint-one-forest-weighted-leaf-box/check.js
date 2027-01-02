
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function family(P,u,v){let n=P.length,{O,I}=stage(P),L1=table(O,I,1,u),L2=table(O,I,2,v),U=u.reduce((a,b)=>a+b,0),V=v.reduce((a,b)=>a+b,0),B=Array.from({length:U*V},()=>[]);
for(let mask=1;mask<(1<<n);mask++){let q=O[0].filter(x=>mask>>x&1),a=I[0][q[0]],c=I[1][q[q.length-1]];if(q.some((x,i)=>i&&I[1][x]<=I[1][q[i-1]]))continue;
let y=0;for(let b=0;b<n;b++){let yy=L1[c][b],zz=L2[b][a];for(let j=y;j<yy;j++)for(let k=0;k<zz;k++)B[j*V+k].push(mask);y=Math.max(yy,y);}}
let G=new Map;for(let g of B){let f=g.filter(x=>!g.some(y=>y!==x&&(x&y)===x));f.sort((a,b)=>a-b);if(f.length){let k=f.join(),p=G.get(k);if(p)p.mult++;else G.set(k,{f,mult:1});}}
return {G:[...G.values()],B,U,V,O,I};}
function volume(F,w){let n=w.length,S=new Float64Array(1<<n);for(let i=1;i<S.length;i++){let b=i&-i;S[i]=S[i-b]+w[31-Math.clz32(b)];}let t=0;for(let {f,mult}of F.G)t+=mult*Math.max(0,...f.map(x=>S[x]));return t;}
function body(P,W){let n=P.length,{O,I}=stage(P),L=[0,1,2].map(r=>table(O,I,r,W[r])),Q=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)Q.push([L[0][a][b],L[1][b][c],L[2][c][a]]);
let X=Math.max(0,...Q.map(p=>p[0])),Y=Math.max(0,...Q.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...Q.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}
// Simplex max c*x, A*x<=b, x>=0, all b>=0. Degenerate pivots use Bland order.
function simplex(A,b,c){let m=b.length,n=c.length,N=n+m+1,D=Array.from({length:m+1},()=>new Float64Array(N)),B=Array(m);for(let i=0;i<m;i++){for(let j=0;j<n;j++)D[i][j]=A[i][j];D[i][n+i]=1;D[i][N-1]=b[i];B[i]=n+i;}for(let j=0;j<n;j++)D[m][j]=-c[j];let cnt=0;const eps=1e-8;
for(;;){if(++cnt>20000)return {status:'limit'};let e=-1;for(let j=0;j<N-1;j++)if(D[m][j]<-eps){e=j;break;}if(e<0){let x=Array(n).fill(0);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][N-1];return {status:'optimal',x,value:D[m][N-1],cnt,dual:Array.from(D[m].slice(n,n+m))};}let l=-1,t=Infinity;for(let i=0;i<m;i++)if(D[i][e]>eps){let r=D[i][N-1]/D[i][e];if(r<t-eps||Math.abs(r-t)<=eps&&(l<0||B[i]<B[l])){t=r;l=i;}}if(l<0)return{status:'unbounded'};let z=D[l][e];for(let j=0;j<N;j++)D[l][j]/=z;for(let i=0;i<=m;i++)if(i!==l){let z=D[i][e];if(Math.abs(z)>eps)for(let j=0;j<N;j++)D[i][j]-=z*D[l][j];D[i][e]=0;}B[l]=e;}}
function lp(F,u,v){let n=u.length,H=F.G.length,N=n+H,A=[],b=[],d=u.map((x,i)=>x*v[i]),c=d.concat(F.G.map(q=>-q.mult));A.push(d.concat(Array(H).fill(0)));b.push(1);for(let h=0;h<H;h++)for(let mask of F.G[h].f){let a=Array(N).fill(0);for(let i=0;i<n;i++)a[i]=mask>>i&1;a[n+h]=-1;A.push(a);b.push(0);}let p=simplex(A,b,c);return {...p,d,A,b,c};}
function comp(P,W){let n=P.length,Q=[];for(let S=1;S<1<<n;S++){let a=[0,0,0];for(let i=0;i<n;i++)if(S>>i&1){let mask=0;for(let j=0;j<n;j++)if(i!==j&&(S>>j&1)){let d=P[j].map((x,k)=>x-P[i][k]);mask|=1<<d.indexOf(Math.max(...d));}for(let r=0;r<3;r++)if(!(mask>>r&1))a[r]+=W[r][i];}Q.push(a);}let X=Math.max(0,...Q.map(p=>p[0])),Y=Math.max(0,...Q.map(p=>p[1])),N=0;for(let x=1;x<=X;x++)for(let y=1;y<=Y;y++)N+=Math.max(0,...Q.filter(q=>q[0]>=x&&q[1]>=y).map(q=>q[2]));return N;}

function perms(n){if(!n)return [[]];return perms(n-1).flatMap(q=>Array.from({length:n},(_,i)=>q.slice(0,i).concat([n-1],q.slice(i))));}
function qual(O){let n=O[0].length,I=O.map(o=>{let a=[];o.forEach((x,i)=>a[x]=i);return a;});for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(I[0][x]<I[0][y]&&I[1][x]<I[1][y]&&I[2][x]<I[2][y]||I[0][x]>I[0][y]&&I[1][x]>I[1][y]&&I[2][x]>I[2][y])return null;return I;}
function countO(O,I){let n=O[0].length,W=Array(n).fill(1),L=[0,1,2].map(r=>table(O,I,r,W)),J=L[1][0][n-1],K=L[2][0][n-1],N=0;for(let j=1;j<=J;j++)for(let k=1;k<=K;k++){let h=0;for(let b=0;b<n;b++){let c=-1,a=-1;for(let i=0;i<n;i++){if(L[1][i][b]>=j)c=i;if(a<0&&L[2][b][i]>=k)a=i;}if(a>=0&&c>=0)h=Math.max(h,L[0][a][c]);}N+=h;}return N;}
function key(O){let I=[];O[0].forEach((x,i)=>I[x]=i);return O[1].map(x=>I[x]).join('')+':'+O[2].map(x=>I[x]).join('');}

function rankVec(O,I,r,rev){let n=O[0].length,a=Array(n).fill(1),p=O[r];if(rev)p=p.slice().reverse();for(let i=0;i<n;i++)for(let j=0;j<i;j++)if((I[(r+1)%3][p[j]]<I[(r+1)%3][p[i]])!==!!rev)a[p[i]]=Math.max(a[p[i]],a[p[j]]+1);return a;}

function gen(n){
 let ch=Array.from({length:n+1},()=>[]);for(let x=1;x<=n;x++){let p=rand(x);ch[p].push(x-1);} // labels 0..n-1, parent p root 0 artificial, real p index+1, children stored maybe p inconsistent
 function make(p){let kids=ch[p].map(k=>make(k+1)),d=p?[p-1]:[],c=[],a=[];
 for(let K of kids){d.push(...K.d);c.push(...K.c);}if(p)c.push(p-1);
 for(let K of kids.slice().reverse())a.push(...K.a);if(p)a.splice(rand(a.length+1),0,p-1);
 return {a,c,d};}
 let q=make(0);return [q.a,q.c,q.d];
}

function fiber(a,b,c){
 let n=a*b*c,O=Array.from({length:3},()=>[]); // role widths (a,b,c)
 // b copies (role1 width), each c ascending-a blocks of a descending values
 for(let f=0;f<b;f++)for(let j=0;j<c;j++)for(let i=0;i<a;i++)O[2].push(f*a*c+j*a+i);
 for(let f=0;f<b;f++)for(let j=a*c-1;j>=0;j--)O[1].push(f*a*c+j);
 for(let f=b-1;f>=0;f--)for(let j=0;j<c;j++)for(let i=a-1;i>=0;i--)O[0].push(f*a*c+j*a+i);
 return O;
}
function weightedCount(O,I,W){
 let n=O[0].length,T=[0,1,2].map(r=>table(O,I,r,W[r])),J=T[1][0][n-1],K=T[2][0][n-1],N=0;
 for(let j=1;j<=J;j++)for(let k=1;k<=K;k++){let h=0;for(let b=0;b<n;b++){let c=-1,a=-1;for(let i=0;i<n;i++){if(T[1][i][b]>=j)c=i;if(a<0&&T[2][b][i]>=k)a=i;}if(a>=0&&c>=0)h=Math.max(h,T[0][a][c]);}N+=h;}return N;
}
function expand(O,W){
 let n=O[0].length,F=O[0].map(()=>null),off=0;
 for(let x=0;x<n;x++){let f=fiber(W[0][x],W[1][x],W[2][x]);F[x]=f.map(v=>v.map(y=>y+off));off+=f[0].length;}
 return O.map((v,r)=>v.flatMap(x=>F[x][r]));
}
let Q={boxes:0,stocks:0,sumRoots:0,sumDegrees:0,nonleaf:0,leaf:0,localChecks:0,maxN:0};
for(let a=1;a<=6;a++)for(let b=1;b<=5;b++)for(let c=1;c<=6;c++){
 let O=fiber(a,b,c),I=qual(O),W=O.map(v=>v.map(()=>1));if(!I)throw Error("fiber consistency");let T=O.map((v,r)=>table(O,I,r,W[r]));if(T[0][0][O[0].length-1]!==a||T[1][0][O[0].length-1]!==b||T[2][0][O[0].length-1]!==c||countO(O,I)!==a*b*c)throw Error("fiber box");
 Q.boxes++;
}
for(let t=0;t<1400;t++){
 let n=1+rand(10),O=gen(n),I=qual(O),W=[0,1,2].map(()=>Array(n).fill(1)),leaf=O[0].map(()=>true);
 for(let x of O[0])for(let y of O[0])if(I[1][x]>I[1][y]&&I[2][x]<I[2][y])leaf[x]=false;
 for(let x=0;x<n;x++){W[0][x]=1+rand(3);W[2][x]=1+rand(3);if(leaf[x]){W[1][x]=1+rand(3);Q.leaf++;}else Q.nonleaf++;}
 let P=expand(O,W),J=qual(P);if(!J)throw Error("expanded consistency");let m=P[0].length,L=table(P,J,1,P[0].map(()=>1));for(let x of P[0]){if(L[J[1][x]][J[2][x]]!==1)throw Error("expanded forest");Q.localChecks++;}
 let v=countO(P,J),w=weightedCount(O,I,W);if(v!==w||v<m)throw Error("expanded count");Q.stocks++;Q.sumRoots+=m;Q.sumDegrees+=v;Q.maxN=Math.max(Q.maxN,m);
}
console.log(JSON.stringify(Q,null,2));