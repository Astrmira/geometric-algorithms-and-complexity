
function slow(n){let S={n,cPerms:0,central:0,dOrders:0,heights:0,robust:0,inner:0,adj:0,local:0,keys:[],Jhist:{},counter:0};let V=Array.from({length:n},(_,i)=>i),cOrd=V.slice(),c=[],dOrd=[],d=[];
function hi(I,r,X){let q=(r+1)%3,A=X.slice().sort((x,y)=>I[r][x]-I[r][y]),L=A.map(()=>1);for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)if(I[q][A[j]]<I[q][A[i]])L[i]=Math.max(L[i],L[j]+1);return Math.max(0,...L);}
function bank(I,r){let q=(r+1)%3,A=V.slice().sort((x,y)=>I[r][x]-I[r][y]),B=V.slice().sort((x,y)=>I[q][x]-I[q][y]),T=Array.from({length:n+1},()=>Array(n).fill(0)),H=[];
for(let a=0;a<n;a++)for(let b=0;b<n;b++)T[a][b]=hi(I,r,V.filter(x=>I[r][x]>=a&&I[q][x]<=b));
for(let a=0;a<n;a++)for(let b=0;b<n;b++){let z=T[a][b]-T[a+1][b]-(b?T[a][b-1]-T[a+1][b-1]:0);if(z===1)H.push([A[a],B[b]]);else if(z!==0)throw Error("critical");}return H;}
function safe(I,r,X,g){return X.every(x=>hi(I,r,X.filter(y=>y!==x))===g);}
function evaluate(E0,g0,p){S.dOrders++;let I=[V,c,d],g1=hi(I,1,V),g2=hi(I,2,V),g=[g0,g1,g2];if(g0+g1+g2!==n-1||Math.min(g1,g2)!==2||Math.max(g1,g2)>4)return;S.heights++;
if(!safe(I,1,V,g1)||!safe(I,2,V,g2))return;S.robust++;
let E1=bank(I,1),E2=bank(I,2),P=E1.findIndex(e=>e[0]===p&&e[1]===p),Q=E2.findIndex(e=>e[0]===0&&e[1]===0);
let O=E0.findIndex(e=>c[e[1]]===0),I0=E0.findIndex(e=>e[0]===n-1),M0=[],M2=[];
for(let [i,f]of E0.entries())for(let[j,h]of E1.entries())if(i!==O&&j!==P&&c[f[1]]<=c[h[0]])M0.push([f,h]);
for(let [i,h]of E2.entries())for(let[j,f]of E0.entries())if(i!==Q&&j!==I0&&h[1]<=f[0])M2.push([h,f]);
if(M0.length!==1||M2.length!==1)return;S.inner++;
if(E0.some(f=>E1.some(h=>f[1]===h[0]))||E2.some(h=>E0.some(f=>h[1]===f[0])))return;S.adj++;
let [[F,G]]=M0,[[H,B]]=M2,rect=[[0,V.filter(x=>c[x]<=c[G[0]])],[1,V.filter(x=>c[x]>=c[F[1]])],[0,V.filter(x=>x>=H[1])],[2,V.filter(x=>x<=B[0])]];
if(!rect.every(([r,L])=>safe(I,r,L,2)))return;S.local++;S.keys.push(c.join(',')+'|'+d.join(','));
let J=0,eq=false;for(let f of E0)for(let g of E1)for(let h of E2){if(h[1]>f[0]||c[f[1]]>c[g[0]]||d[g[1]]>d[h[0]])continue;let l=V.some(x=>x>=h[1]&&c[x]>=c[f[1]]&&d[x]>=d[g[1]]),u=V.some(x=>x<=f[0]&&c[x]<=c[g[0]]&&d[x]<=d[h[0]]);if(l&&u){J++;eq||=h[1]===f[0]||f[1]===g[0]||g[1]===h[0];}}S.Jhist[J]=(S.Jhist[J]||0)+1;if(J===n-1&&!eq)S.counter++;
}
function leaf(){S.cPerms++;cOrd.forEach((x,i)=>c[x]=i);let g0=hi([V,c,V],0,V),target=n-1-g0-2;if(g0<3||g0>4||target<2||target>4)return;
let p=cOrd[n-1];if(p===0||p===n-1||cOrd[0]===0)return;
let M=0,max=-1;for(let x of cOrd)if(x>max){M++;max=x;}if(M>=g0)return;if(!safe([V,c,V],0,V,g0))return;let E0=bank([V,c,V],0);if(E0.some(e=>e[0]===0||e[1]===p))return;S.central++;
let pred=V.map(()=>[]);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(c[x]<c[y])pred[x].push(y);let used=V.map(()=>false);used[p]=true;d[p]=0;dOrd=[p];
function rec(){if(dOrd.length===n-1){if(pred[0].every(x=>used[x])){d[0]=n-1;evaluate(E0,g0,p);}return;}for(let x=1;x<n;x++)if(!used[x]&&pred[x].every(y=>used[y])){used[x]=true;d[x]=dOrd.length;dOrd.push(x);rec();dOrd.pop();used[x]=false;}}
if(!pred[p].length)rec();
}
function perm(i){if(i===n){leaf();return;}for(let j=i;j<n;j++){[cOrd[i],cOrd[j]]=[cOrd[j],cOrd[i]];perm(i+1);[cOrd[i],cOrd[j]]=[cOrd[j],cOrd[i]];}}perm(0);S.keys.sort();return S;}

let args=process.argv.slice(2).map(Number); console.log(JSON.stringify((args.length?args:[8,9]).map(slow),null,2));
