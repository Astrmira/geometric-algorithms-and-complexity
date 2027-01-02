
let seed=0x24def811;function rng(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m;}
function testP(P){let n=P.length,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1];edges.push({i,j,dx,dy,t:0});}
 const sc=(a,b)=>a.dy*b.dx-a.dx*b.dy;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if((P[j][0]-P[i][0])*(P[k][1]-P[j][1])===(P[j][1]-P[i][1])*(P[k][0]-P[j][0]))return null;
 edges.sort(sc);let g=-1;for(let i=0;i<edges.length;i++){if(!i||sc(edges[i-1],edges[i])!==0)g++;edges[i].t=g;}
 let m=g+1;
 function matrix(E,cap){let Z=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-99));for(let{i,j}of cap?E.slice().reverse():E)for(let u=0;u<=i;u++)if(Z[u][i]>=0)Z[u][j]=Math.max(Z[u][j],Z[u][i]+1);return Z;}
 let U=matrix(edges,false),A=Math.max(...U.flat());if(A>3)return null;let CC=matrix(edges,true),chi=1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)chi=Math.max(chi,U[i][j]+CC[i][j]);
 let ls=[],hs=[],dir=[];
 for(let t=0;t<=m;t++){let L=edges.filter(e=>e.t<t),H=edges.filter(e=>e.t>=t);if(Math.max(...matrix(L,false).flat())<=1)ls.push(t);if(Math.max(...matrix(H,false).flat())<=1)hs.push(t);}
 let counts=[0,0,0],best=null;
 for(let l of ls)for(let h of hs)if(l<=h){
  let LL=edges.filter(e=>e.t<l),HH=edges.filter(e=>e.t>=h),ME=edges.filter(e=>e.t>=l&&e.t<h),C=matrix(edges.filter(e=>e.t<h),true),MC=matrix(ME,true);if(Math.max(...MC.flat())>2)continue;
  let alpha=Array.from({length:n},(_,i)=>Math.max(...C.map(r=>r[i]))),hin=Array(n).fill(0),lout=hin.slice();for(let e of HH)hin[e.j]=1;for(let e of LL)lout[e.i]=1;
  if(Math.max(...alpha.map((v,i)=>v+hin[i]))>3)continue;
  let B=matrix(edges.filter(e=>e.t>=l),true),beta=B.map(r=>Math.max(...r)),b=Math.max(3,chi-2,...beta.map((v,i)=>v+lout[i])),K=b+2,H=matrix(HH,true),MCout=MC.map(r=>Math.max(...r));
  let pairs=[],sources=new Set();
  for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){let q=-99;for(let z=w;z<n;z++)q=Math.max(q,U[u][z]+C[w][z]);let Q=q;
   if(H[u][w]+Q===K){pairs.push([u,w,beta[u]-beta[w]-H[u][w],Q]);sources.add(u);}
  }
  counts[0]++;if(!pairs.some(p=>p[2]>0))continue;counts[1]++;let S=[...sources],D=Array(n).fill(0),pre=Array(n).fill(null),last=-1;
  for(let k=0;k<S.length;k++){last=-1;for(let[u,w,du,Q]of pairs)for(let v of S)if(H[v][w]>=0){let dv=beta[v]-beta[w]-H[v][w],c=dv-du;if(D[v]>D[u]+c){D[v]=D[u]+c;pre[v]=[u,v,w,c,du,dv,Q];last=v;}}if(last<0)break;}
  if(last>=0){let x=last;for(let j=0;j<S.length;j++)x=pre[x][0];let cycle=[],y=x;do{cycle.push(pre[y]);y=pre[y][0];}while(y!==x&&cycle.length<=S.length);
   function boundary(t){let a=edges.find(e=>e.t===t-1),b=edges.find(e=>e.t===t);if(!a)return [b.dx,b.dy-b.dx];if(!b)return[a.dx,a.dy+a.dx];return[2*a.dx*b.dx,a.dy*b.dx+b.dy*a.dx];}
   if(cycle.reduce((s,x)=>s+x[3],0)>=0||y!==x)throw Error("cycle missing");
   return{counts,fail:{P,l:boundary(l),h:boundary(h),A:3,a:3,b,d:2,chi,beta,cycle,pairs}};
  }
  if(D.some(v=>v<0))counts[2]++;
 }
 return{counts};
}
function search(N){let totals=[0,0,0],ok=0;
 for(let t=0;t<N;t++){
  let n=6+rng(7),P=Array.from({length:n},(_,i)=>[i,rng(20001)-10000]),R=testP(P);if(!R)continue;ok++;totals=totals.map((v,i)=>v+R.counts[i]);if(R.fail)return{t,ok,totals,fail:R.fail};
 }return{N,ok,totals};
}

if(typeof process!=="undefined")console.log(JSON.stringify(search(Number(process.argv[2]||100000))));
