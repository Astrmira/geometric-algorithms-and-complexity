// Exact integer controls of one-short neighborly sublevels. Node-compatible.
function C(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function* comb(n,k,st=0,a=[]){if(!k){yield a;return}for(let i=st;i<=n-k;i++)yield*comb(n,k-1,i+1,[...a,i])}
function mask(a){let m=0;for(const i of a)m|=1<<i;return m}
function bits(x){let a=[];while(x){let b=x&-x;a.push(31-Math.clz32(b));x^=b}return a}
function pc(x){let a=0;while(x){x&=x-1;a++}return a}
function det(M){let N=M.map(r=>r.map(BigInt)),n=N.length,sg=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!N[j][k])j++;if(j===n)return 0n;if(j!==k){[N[k],N[j]]=[N[j],N[k]];sg=-sg}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)N[i][j]=(N[i][j]*N[k][k]-N[i][k]*N[k][j])/d;d=N[k][k];for(let i=k+1;i<n;i++)N[i][k]=0n}return sg*N[n-1][n-1]}

function skewGeneralGrid(input){
let A=input.A.map(BigInt),B=input.B.map(BigInt),H=BigInt(input.H),D=BigInt(input.d),C=BigInt(input.c),S=BigInt(input.s),l=A.length-1,m=B.length-1;
if(!(D>0n&&C>=0n&&S>0n&&C*C+S*S===D*D&&H>0n))throw Error('unit pair');
let P=[...A.map(a=>[40n*D*a,0n,0n]),...B.map(b=>[40n*C*b,40n*S*b,40n*D*H])],U=P.map(p=>[1n,...p]),norm=p=>p.reduce((s,x)=>s+x*x,0n),N=P.map(norm),T=[];
let stats={tet:0,contactZero:0,strictOutside:0,powerEqual:0,self:0,opposite:0,same:0,leaf:0,exception:0,row:0,col:0,sameClassConflict:0};
for(let i=0;i<l;i++)for(let j=0;j<m;j++){let ids=[i,i+1,A.length+j,A.length+j+1],M=ids.map(k=>U[k]),d=det(M);if(!d)throw Error('flat skew cell');let u=Array.from({length:4},(_,k)=>det(M.map((r,t)=>r.map((x,h)=>h===k?-N[ids[t]]:x))));
for(let k=0;k<P.length;k++){let q=d*N[k]+u.reduce((s,x,h)=>s+x*U[k][h],0n);if(ids.includes(k)){if(q)throw Error('contact');stats.contactZero++}else{if(!q||(q>0n)!==(d>0n))throw Error('not strict Delaunay');stats.strictOutside++}}T.push({i,j,d,u});stats.tet++}
let aMid=Array.from({length:l},(_,i)=>A[i]+A[i+1]),bMid=Array.from({length:m},(_,j)=>B[j]+B[j+1]),mid=[...new Set([...aMid,...bMid])].sort((a,b)=>a<b?-1:a>b?1:0),nodes=[],leaves=new Map,depth=0;
function tree(L,R,d,parent){let id=nodes.length,node={id,L,R,d,parent,h:null,left:null,right:null,rows:0,cols:0};nodes.push(node);depth=Math.max(depth,d);for(let a of aMid)if(a>=mid[L]&&a<=mid[R])node.rows++;for(let b of bMid)if(b>=mid[L]&&b<=mid[R])node.cols++;
if(L===R){leaves.set(mid[L],id);return id}let k=(L+R)>>1;node.h=mid[k]+mid[k+1];node.left=tree(L,k,d+1,id);node.right=tree(k+1,R,d+1,id);return id}
tree(0,mid.length-1,0,null);
function lca(a,b){let x=leaves.get(a),y=leaves.get(b);while(nodes[x].d>nodes[y].d)x=nodes[x].parent;while(nodes[y].d>nodes[x].d)y=nodes[y].parent;while(x!==y){x=nodes[x].parent;y=nodes[y].parent}return nodes[x]}
let R=[],G=new Map,nodeTypes=Array.from({length:nodes.length},()=>new Set),oppTypes=new Set,crossA=A.some((v,i)=>i<l&&v<0n&&A[i+1]>0n),crossB=B.some((v,j)=>j<m&&v<0n&&B[j+1]>0n);
for(let v of input.centers){let [i,j,u4,v4,t10]=v,a4=(4n-BigInt(u4))*A[i]+BigInt(u4)*A[i+1],b4=(4n-BigInt(v4))*B[j]+BigInt(v4)*B[j+1],t=BigInt(t10),p=[D*(10n-t)*a4+C*t*b4,S*t*b4,4n*D*t*H],u=[1n,...p],c=norm(p),L=D*(a4*a4+b4*b4+16n*H*H)-2n*C*a4*b4,IS=new Set;
for(let k=0;k<T.length;k++){let z=T[k],q=z.d*c+z.u.reduce((s,x,h)=>s+x*u[h],0n),pred=10n*D*D*(10n-t)*(4n*A[z.i]-a4)*(4n*A[z.i+1]-a4)+10n*D*D*t*(4n*B[z.j]-b4)*(4n*B[z.j+1]-b4)-D*t*(10n-t)*L;if(q!==z.d*pred)throw Error('nonorthogonal power');stats.powerEqual++;if(pred<0n)IS.add(k)}
let self=i*m+j;if(!IS.has(self))throw Error('self');stats.self++;let key,where;
if(a4*b4<=0n){stats.opposite++;let row=(10n-t)*L>10n*D*b4*b4;if(!row&&!(t*L>10n*D*a4*a4))throw Error('opposite type');let cat=row?(B[j]>=0n?'p':B[j+1]<=0n?'n':'x'):(A[i]>=0n?'p':A[i+1]<=0n?'n':'x');key="o"+(row?"r"+i:"c"+j)+cat;oppTypes.add(key);where="opp"}
else{stats.same++;let z=lca(aMid[i],bMid[j]);if(z.h===null){key="leaf"+z.id;stats.leaf++}
else if((4n*A[i]<=z.h&&z.h<=4n*A[i+1])||(4n*B[j]<=z.h&&z.h<=4n*B[j+1])){key="node"+z.id+"x"+i+","+j;stats.exception++}
else{if((a4<z.h)===(b4<z.h))throw Error('split');let row=(10n-t)*L>10n*D*(b4-z.h)**2n;if(!row&&!(t*L>10n*D*(a4-z.h)**2n))throw Error('node type');key="node"+z.id+(row?"r"+i:"c"+j);if(row)stats.row++;else stats.col++}
nodeTypes[z.id].add(key);where=String(z.id)}
let rec={i,j,u4,v4,t10,IS,self,key,where};if(!G.has(key))G.set(key,[]);G.get(key).push(rec);R.push(rec)}
for(let L of G.values())for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let a=L[i],b=L[j];if(!a.IS.has(b.self)&&!b.IS.has(a.self))throw Error('class conflict');stats.sameClassConflict++}
let oppCap=(2+(crossB?1:0))*l+(2+(crossA?1:0))*m;if(oppTypes.size>oppCap)throw Error('opposite cap');let cap=oppCap;
for(let z of nodes){let c=z.h===null?1:3*(z.rows+z.cols);if(nodeTypes[z.id].size>c)throw Error('node cap');cap+=c}
let universal=(3*depth+4)*(l+m);if(cap>universal||G.size>cap)throw Error('global cap');
return {label:input.label,l,m,angle:{c:String(C),s:String(S),d:String(D)},candidates:R.length,depth,classes:G.size,cap,universal,oppTypes:oppTypes.size,stats,nodeCounts:nodes.map(z=>({id:z.id,depth:z.d,rows:z.rows,cols:z.cols,types:nodeTypes[z.id].size,h:z.h===null?null:String(z.h)})),controls:R.map(a=>({i:a.i,j:a.j,t:a.t10,key:a.key,conflicts:a.IS.size}))}
}

const input=JSON.parse(require('fs').readFileSync(process.argv[2]||'input.json','utf8')),result=input.map(x=>skewGeneralGrid(x));if(result.length!==4||result.reduce((s,x)=>s+x.candidates,0)!==968)throw Error('control count');console.log(JSON.stringify(result,null,2));
