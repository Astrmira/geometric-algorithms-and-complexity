import {readFileSync} from "node:fs";

const P16=[[69,159],[0,0],[2,2],[46,85],[55,80],[70,51],[70,79],[71,55],[71,133],[77,56],[78,54],[77,68],[78,67],[82,80],[87,77],[160,82]];
const offsets={1:[[42,41]],4:[[-8,9]],6:[[-9,14]],8:[[-1,5]],9:[[-2,3]],12:[[-1,2],[-2,5]],13:[[-1,5],[-2,11]],14:[[-3,11],[-4,15],[-6,24]],15:[[5,-4],[9,-7],[12,-9],[17,-12]]};
// node insertion-sweep.mjs [stock.json]; no argument uses main/binary.py stock.
let P=process.argv[2]?JSON.parse(readFileSync(process.argv[2],"utf8").replace(/(-?\d{18,})/g,'"$1"')).coordinates.map(p=>p.map(BigInt)):P16.flatMap(([x,y],i)=>[[0,0],...(offsets[i]||[])].map(([u,v])=>[BigInt(300*x+u),BigInt(300*y+v)]));
let n=P.length;
const det0=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const W=new Map(P.map((a,i)=>[a,i]));const T=new Int8Array(n*n*n);const id=(i,j,k)=>(i*n+j)*n+k;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const v=det0(P[i],P[j],P[k]);if(!v)throw Error("collinear");const z=v>0n?1:-1;T[id(i,j,k)]=T[id(j,k,i)]=T[id(k,i,j)]=z;T[id(i,k,j)]=T[id(k,j,i)]=T[id(j,i,k)]=-z;}const det=(a,b,c)=>T[id(W.get(a),W.get(b),W.get(c))];const cr=(x,y,a,b)=>x*b-y*a;
const lineNo=Array.from({length:n},()=>new Int16Array(n));let lines=[],inc=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let [x,y]=P[i];let dx=P[j][0]-x,dy=P[j][1]-y;lineNo[i][j]=lineNo[j][i]=lines.length;
 lines.push([x,y,dx,dy].map(BigInt));inc.push([]);
}
const indexes=[...P.keys()].sort((i,j)=>P[i][0]===P[j][0]?(P[i][1]<P[j][1]?-1:1):(P[i][0]<P[j][0]?-1:1));const rr=new Map(indexes.map((p,i)=>[p,i]));const path=new Int16Array(6),H=new Int16Array(6);let poly=[];
function half(R,rev){let h=0;for(let i=0;i<R.length;i++){const p=R[rev?R.length-1-i:i];while(h>1&&det(P[H[h-2]],P[H[h-1]],P[p])<0)h--;H[h++]=p;}return Array.from(H.slice(0,h-1))}
function gen(i,s){if(s===6){const R=Array.from(path).sort((i,j)=>rr.get(i)-rr.get(j));const Q=[...half(R,false),...half(R,true)];if(Q.length!==6)return;const u=poly.length;poly.push(Q);for(let k=0;k<6;k++){const a=Q[k],b=Q[(k+1)%6];inc[lineNo[a][b]].push([u,a<b?-1:1]);}return}for(let j=i;j<=n-6+s;j++){path[s]=j;gen(j+1,s+1)}}
gen(0,0);
let min=Infinity,demo=null,cells=0,zero=0,neq=0;const hist={};
function sweep(i){
 const [x,y,dx,dy]=lines[i];let B=[],sign=new Int8Array(lines.length);
 for(let j=0;j<lines.length;j++)if(i!==j){
 const [u,v,du,dv]=lines[j];let a=cr(du,dv,dx,dy),b=cr(du,dv,x-u,y-v);
 if(a===0n){if(!b)throw Error("coincidence");sign[j]=b>0n?1:-1;continue;}
 sign[j]=a>0n?-1:1;if(a<0n){a=-a;b=-b};B.push([-b,a,j]);
 }
 B.sort((u,v)=>{const z=u[0]*v[1]-v[0]*u[1];return z<0n?-1:z>0n?1:0});
 for(const side of [1,-1]){
 sign[i]=side;let state=new Int8Array(poly.length),cnt=0;
 // at each side, signs for rows j must reset after a full sweep
 if(side===-1)for(const [a,b,j] of B)sign[j]*=-1;
 for(let j=0;j<lines.length;j++)for(const [q,s] of inc[j])if(sign[j]===s)state[q]++;
 for(const v of state)if(v===1)cnt++;
 function row(z){cells++;hist[cnt]=(hist[cnt]||0)+1;if(!cnt)zero++;if(cnt<min){min=cnt;demo={i,side,z,handles:[z?B[z-1].slice(0,2).map(String):null,z<B.length?B[z].slice(0,2).map(String):null]};}}
 row(0);
 for(let j=0;j<B.length;){let k=j+1;while(k<B.length&&B[j][0]*B[k][1]===B[k][0]*B[j][1])k++;
 for(let l=j;l<k;l++){const h=B[l][2], now=-sign[h];sign[h]=now;for(const [q,s] of inc[h]){if(state[q]===1)cnt--;state[q]+=now===s?1:-1;if(state[q]===1)cnt++;}}j=k;row(j);}
 }
}
for(let i=0;i<lines.length;i++){sweep(i);if(i%125===124)console.log({i,min,cells,zero})}

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a;};
function rationalWitness(P,demo){
 const lines=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [x,y]=P[i];lines.push([x,y,P[j][0]-x,P[j][1]-y]);}
 const [x,y,dx,dy]=lines[demo.i];let [lo,hi]=demo.handles.map(q=>q?.map(BigInt)??null);let [t,u]=lo&&hi?[lo[0]+hi[0],lo[1]+hi[1]]:lo?[lo[0]+lo[1],lo[1]]:hi?[hi[0]-hi[1],hi[1]]:[0n,1n];
 const X=x*u+t*dx,Y=y*u+t*dy;const s=BigInt(demo.side),nx=-s*dy,ny=s*dx;
 let w=1n;
 for(let j=0;j<lines.length;j++)if(j!==demo.i){let [a,b,d,e]=lines[j],v=d*(Y-b*u)-e*(X-a*u),change=d*ny-e*nx;if(!v)throw Error("on another line"); if(change!==0n){if(v<0n)v=-v;if(change<0n)change=-change;let c=1n+2n*change*u/v;if(c>w)w=c;}}
 let A=X*w+nx*u,B=Y*w+ny*u,C=u*w;let g=gcd(gcd(A,B),C);return [A/g,B/g,C/g];
}
function exactCount(P,Q){
 const n=P.length+1,R=[...P.map(q=>q.map(a=>a*Q[2])),Q.slice(0,2)];
 const C=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const M=new Int8Array(n*n*n),id=(i,j,k)=>(i*n+j)*n+k;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const a=C(R[i],R[j],R[k]);if(!a)throw Error("gp");const z=a>0n?1:-1;
 M[id(i,j,k)]=M[id(j,k,i)]=M[id(k,i,j)]=z;M[id(i,k,j)]=M[id(k,j,i)]=M[id(j,i,k)]=-z;}
 const sorted=[...R.keys()].sort((i,j)=>R[i][0]===R[j][0]?(R[i][1]<R[j][1]?-1:1):(R[i][0]<R[j][0]?-1:1)),p=[],H=[];let count=0,first=null;
 function half(rev){let h=0;for(let i=0;i<7;i++){const k=p[rev?6-i:i];while(h>1&&M[id(H[h-2],H[h-1],k)]<0)h--;H[h++]=k;}return h;}
 function gen(k){if(p.length===7){if(half(false)+half(true)===9){count++;if(!first)first=[...p];}return}for(let i=k;i<=n-7+p.length;i++){p.push(sorted[i]);gen(i+1);p.pop();}}
 gen(0);return {count,first};
}

const q=rationalWitness(P,demo);
const audit=exactCount(P,q);
if(audit.count!==min||audit.first?.includes(n)===false)throw Error("direct witness disagreement");
console.log({n,lines:lines.length,convex6:poly.length,sideIntervals:cells,min,zero,
 minSideIntervals:hist[min],row:demo.i,interval:demo.z,side:demo.side,
 witness:q.map(String),audit});
