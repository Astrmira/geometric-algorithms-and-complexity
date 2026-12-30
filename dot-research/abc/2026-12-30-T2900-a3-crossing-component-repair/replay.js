function replay(){
 const A=(x,m)=>{if(!x)throw Error(m)},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}},ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d2=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,K=10n**12n;
 const C={stocks:0,convexTriples:0,edgeSets:0,components:0,pairComponents:0,componentExteriors:0,mutualInternalCrossTests:0,DelaunayComponents:0,externalRows:0,lengthControls:0,admissiblePairs:0,pairRowControls:0,localMasks:0};
 let seed=0x728431d2;function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
 function hull(p){let a=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),l=[],u=[];let o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(let v of a){while(l.length>1&&o(l[l.length-2],l[l.length-1],v)<=0)l.pop();l.push(v)}for(let v of a.slice().reverse()){while(u.length>1&&o(u[u.length-2],u[u.length-1],v)<=0)u.pop();u.push(v)}return l.slice(0,-1).concat(u.slice(0,-1))}
 function cross(p,e,f){let [i,j]=e,[k,l]=f;return ori(p[i],p[j],p[k])*ori(p[i],p[j],p[l])<0n&&ori(p[k],p[l],p[i])*ori(p[k],p[l],p[j])<0n}
 function incircle(a,b,c,d){let v=[a,b,c].map(z=>{let x=z[0]-d[0],y=z[1]-d[1];return[x,y,x*x+y*y]}),[x,y,z]=v;return x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0])}
 function allPairs(v){let a=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)a.push([v[i],v[j]]);return a}
 function cost(p,es){let lo=0n,hi=0n;for(let [i,j] of es){let d=d2(p[i],p[j])*K*K,x=sqrt(d);lo+=x;hi+=x+(x*x==d?0n:1n)}return[lo,hi]}
 function admiss(p,e){let [a,b]=e,n=p.length;for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!=a&&v!=b&&t!=a&&t!=b&&((a<v&&v<b)!=(a<t&&t<b))&&d2(p[a],p[t])>=d2(p[v],p[t])&&d2(p[b],p[t])>=d2(p[v],p[t]))return false;return true}
 function serve(p,e,s,t){return e[0]==s?d2(p[e[1]],p[t])<d2(p[s],p[t]):e[1]==s?d2(p[e[0]],p[t])<d2(p[s],p[t]):false}
 function edgeSet(p,E){let n=p.length,vis=Array(E.length).fill(false),comps=[];for(let i=0;i<E.length;i++)if(!vis[i]){let todo=[i],ids=[];vis[i]=true;while(todo.length){let j=todo.pop();ids.push(j);for(let k=0;k<E.length;k++)if(!vis[k]&&cross(p,E[j],E[k])){vis[k]=true;todo.push(k)}}comps.push(ids)}C.edgeSets++;C.components+=comps.length;
  let vs=comps.map(ids=>[...new Set(ids.flatMap(j=>E[j]))].sort((a,b)=>a-b)),pairs=vs.map(allPairs);
  for(let i=0;i<comps.length;i++){
   for(let j=0;j<E.length;j++)if(!comps[i].includes(j)){let [a,b]=E[j],signs=vs[i].map(v=>ori(p[a],p[b],p[v]));A(signs.every(z=>z>=0n)||signs.every(z=>z<=0n),'crossing component stays in one closed side');C.componentExteriors++;for(let e of pairs[i])A(!cross(p,e,E[j]),'no internal replacement crosses external original')}
   for(let j=i+1;j<comps.length;j++)for(let e of pairs[i])for(let f of pairs[j]){A(!cross(p,e,f),'mutual component internal chords safe');C.mutualInternalCrossTests++}
   if(comps[i].length==1)continue;let v=vs[i],r=v.length,original=comps[i].map(j=>E[j]);if(comps[i].length==2)C.pairComponents++;
   let generic=true;for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++)for(let d=c+1;d<r;d++)if(incircle(...[a,b,c,d].map(z=>p[v[z]]))==0n)generic=false;
   if(generic){let T=[],tri=0;for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++){if(v.some((z,j)=>j!=a&&j!=b&&j!=c&&incircle(p[v[a]],p[v[b]],p[v[c]],p[z])>0n))continue;tri++;for(let e of [[v[a],v[b]],[v[b],v[c]],[v[a],v[c]]])if(!T.some(f=>f[0]==e[0]&&f[1]==e[1]))T.push(e)}
    A(tri==r-2&&T.length==2*r-3&&T.every((e,i)=>T.slice(i+1).every(f=>!cross(p,e,f))),'actual Delaunay triangulation');
    C.DelaunayComponents++;
    for(let e of original)for(let s of e)for(let t=0;t<n;t++)if(t!=s&&serve(p,e,s,t)){A(T.some(f=>serve(p,f,s,t)),'all original paid rows including external targets');C.externalRows++}
    let W=cost(p,original),P=cost(p,v.map((a,j)=>[a,v[(j+1)%r]])),L=cost(p,T);A(P[1]<=2n*W[0]&&L[1]<=BigInt(r-1)*W[0],'component perimeter/triangulation cost exact upper');C.lengthControls+=2;
   }
   if(comps[i].length==2&&original.every(e=>admiss(p,e))){let perimeter=v.map((a,j)=>[a,v[(j+1)%r]]);A(r==4,'crossing pair has four endpoints');C.admissiblePairs++;for(let e of original)for(let s of e)for(let t=0;t<n;t++)if(s!=t&&serve(p,e,s,t)){A(perimeter.some(f=>serve(p,f,s,t)),'all original pair rows repaid by perimeter');C.pairRowControls++}A(cost(p,perimeter)[1]<=2n*cost(p,original)[0],'pair perimeter cost');C.lengthControls++}
  }
 }
 for(let z=0;z<160;z++){let X=20+R()%170,Y=20+R()%100,pp=[];for(let j=0;j<30;j++)pp.push([R()%(2*X+1)-X,R()%(2*Y+1)-Y]);let p=hull(pp).map(a=>a.map(BigInt)),n=p.length;if(n<4)continue;C.stocks++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){A(ori(p[i],p[j],p[k])>0n,'strict convex actual');C.convexTriples++}let es=allPairs(Array.from({length:n},(_,i)=>i));for(let r=0;r<5;r++){let E=es.filter(()=>R()%100<10+r*7);if(E.length)edgeSet(p,E)}
  // additional true admissible crossing pairs with no external original edges
  let ac=es.filter(e=>admiss(p,e));for(let i=0;i<ac.length;i++)for(let j=i+1;j<ac.length;j++)if(cross(p,ac[i],ac[j])&&R()%30==0)edgeSet(p,[ac[i],ac[j]]);
 }
 let sharp=[];
 for(let q of [10,20,50,100,1000,10000,100000]){let h=BigInt(q),L=2n*h*h,p=[[-L,h*h-2n],[-2n*h,2n],[0n,-2n],[2n*h,0n],[L,h*h-2n],[0n,L]],E=[[1,3],[2,5],[1,2],[2,3],[3,5],[5,1]],rows=[];
  A(admiss(p,E[0])&&admiss(p,E[1]),'both physical crossing originals admissible');A(cross(p,E[0],E[1]),'original crossing');for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)A(ori(p[i],p[j],p[k])>0n,'sharp stock strictly convex');
  for(let e of E.slice(0,2))for(let s of e)for(let t=0;t<6;t++)if(t!=s&&serve(p,e,s,t))rows.push([s,t]);
  let U=cost(p,E.slice(0,2)),upper=cost(p,E.slice(2)),lowerA=cost(p,[E[1],E[4]]),lowerB=cost(p,[E[4],E[5]]),lower=lowerA[0]<lowerB[0]?lowerA[0]:lowerB[0],opts=[];
  A(serve(p,E[0],3,5)&&!serve(p,E[3],3,5),'b needs bd if ab gone');
  A(serve(p,E[1],5,0)&&serve(p,E[1],5,4)&&!serve(p,E[4],5,0)&&!serve(p,E[5],5,4),'d needs both a,b if cd gone');
  for(let mask=0;mask<64;mask++){if((mask&3)==3)continue;C.localMasks++;let es=E.filter((_,j)=>mask>>j&1);if(rows.every(([s,t])=>es.some(e=>serve(p,e,s,t)))){let L=cost(p,es);A(L[0]>=lower,'every local plane repair has necessary long cost');opts.push({mask,lo:String(L[0]),hi:String(L[1])})}}
  A(opts.some(x=>x.mask==60),'perimeter feasible');let best=opts.reduce((a,b)=>BigInt(a.lo)<BigInt(b.lo)?a:b);sharp.push({q,points:p.map(v=>v.map(String)),rows,localOpt:best,original:U.map(String),lower:String(lower),perimeter:upper.map(String),ratioLower:[String(lower),String(U[1])],ratioUpper:[String(upper[1]),String(U[0])]});
 }
 return{counts:C,sharp};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
