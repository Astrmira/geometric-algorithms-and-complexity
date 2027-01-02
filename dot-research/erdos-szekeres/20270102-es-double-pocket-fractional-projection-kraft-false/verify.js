let seed=123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function ori(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}function actual(P){let n=P.length,H=Array.from({length:n},()=>Array(n).fill(0)),UU=Array.from({length:n},()=>Array(n).fill(0)),CC=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0));for(let j=i+1;j<n;j++){U[i][j]=C[i][j]=1;let u=1,c=1;for(let k=i+1;k<j;k++)for(let a=i;a<k;a++){let s=ori(P[a],P[k],P[j]);if(s>0n&&U[a][k])U[k][j]=Math.max(U[k][j],U[a][k]+1);if(s<0n&&C[a][k])C[k][j]=Math.max(C[k][j],C[a][k]+1);u=Math.max(u,U[k][j]);c=Math.max(c,C[k][j])}H[i][j]=u+c;UU[i][j]=u;CC[i][j]=c}}return {H,u:Array.from({length:n},(_,j)=>Math.max(...UU.map(r=>r[j]))),v:CC.map(r=>Math.max(...r))}}
function floorRat(n,d){let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function cmp(a,b){return a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0}

function stock(n){
let P=[];for(let i=0;i<n;i++){for(let tries=0;tries<100000;tries++){let p={x:BigInt(i),y:BigInt(rnd(201)-100),inner:true},bad=false;for(let j=0;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(ori(P[j],P[k],p)===0n)bad=true;if(!bad){P.push(p);break}}}if(P.length!==n)throw Error('stock');return P
}

function test(P,lo,T,center){let q=P[lo[2]],hi=P.map((_,i)=>i).filter(i=>!lo.includes(i)),M=hi.reduce((a,i)=>a*(P[i].x-q.x),1n),Q=hi.map((i,k)=>{let d=P[i].x-q.x,X=M/d,Y=X*(P[i].y-q.y);return {x:center?Y:P[i].x,y:center?X:P[i].y,t:T[k],i,k}}),edges=[];for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){let dx=Q[j].x-Q[i].x,dy=Q[j].y-Q[i].y;if(dy<0n||(dy===0n&&dx<0n)){dx=-dx;dy=-dy}edges.push([-dy,dx])}function half(a){return a[1]>0n||(a[1]===0n&&a[0]>=0n)?0:1}let dir=[...edges,...edges.map(([x,y])=>[-x,-y])];dir.sort((a,b)=>half(a)-half(b)||Number((a[0]*b[1]-a[1]*b[0])>0n? -1:(a[0]*b[1]-a[1]*b[0])<0n?1:0));let best=-1e12,vecs=[];for(let k=0;k<dir.length;k++){let a=dir[k],b=dir[(k+1)%dir.length],x=a[0]+b[0],y=a[1]+b[1];if(x===0n&&y===0n)continue;for(let sy of [-1n,1n]){let Z=Q.map(p=>({x:p.x*x+p.y*y,y:sy*(-p.x*y+p.y*x),t:p.t,k:p.k})).sort((a,b)=>a.x<b.x?-1:a.x>b.x?1:0);if(Z.some((p,i)=>i&&p.x===Z[i-1].x))continue;let z=actual(Z),s=Math.min(...Z.map((p,i)=>p.t-1-z.u[i]-z.v[i]));best=Math.max(best,s);let v=[];for(let i=0;i<Z.length;i++)v[Z[i].k]=2**(-z.u[i]-z.v[i]);vecs.push(v)}}return vecs}


let P=[["0","-3995872000000",true],["352000000","3879680000000",true],["672000000","1783808000000",false],["672104000","1783043648000",false],["672840000","1791034280000",false],["673040000","1776165520000",false],["674080000","1768524080000",false],["682400000","1707393600000",false],["688800000","1928316800000",false],["896000000","1250944000000",true],["1088000000","-1272352000000",false],["1344000000","-725632000000",true],["1440000000","-920608000000",true]].map(([x,y,low])=>({x:BigInt(x),y:BigInt(y),low})),lo=P.map((p,i)=>p.low?i:-1).filter(i=>i>=0),T=[8,8,7,6,5,4,3,2],z=actual(P),n=P.length,EL=[0,1,2,3,3],SL=[0,0,1,2,3],fee=Array(n).fill(1);fee[0]=fee[n-1]=0;
let j0=0;for(let i=0;i<n;i++)if(!P[i].low)fee[i]=T[j0++];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(ori(P[i],P[j],P[k])===0n)throw Error("GP");
for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)if(EL[b]-SL[a]<z.H[lo[a]][lo[b]]-1)throw Error("low margins");
let s0=ori(P[0],P[n-1],P[1]);for(let i=1;i<n-1;i++)if(s0*ori(P[0],P[n-1],P[i])<=0n)throw Error("same side");if(z.H[0][n-1]!==4)throw Error("H4");
let e=[0];for(let j=1;j<n;j++){e[j]=0;for(let i=0;i<j;i++)e[j]=Math.max(e[j],e[i]-fee[i]+z.H[i][j]-1)}if(e[n-1]!==3)throw Error("G2");
let raw=test(P,lo,T,false),proj=test(P,lo,T,true),v=[...raw,...proj],w=T.map(t=>2**(1-t)),a=[1,3,0,13,10,9,16,13];
let sum=x=>x.reduce((a,b)=>a+b,0),dot=x=>x.reduce((s,x,i)=>s+x*a[i],0);
if(sum(w)!==1||v.some(x=>sum(x)>1))throw Error("Kraft");let vv=[...new Set(v.filter(x=>sum(x)===1).map(x=>x.join(",")))].map(s=>s.split(",").map(Number));
let target=dot(w),mx=Math.max(...vv.map(dot));if(v.length!==220||vv.length!==14||target!==12.6875||mx!==11.046875)throw Error("separation");
console.log(JSON.stringify({G:e[n-1]-1,H:z.H[0][n-1],raw:raw.length,proj:proj.length,distinctSaturated:vv.length,target,maxSaturated:mx,gap:target-mx}));
