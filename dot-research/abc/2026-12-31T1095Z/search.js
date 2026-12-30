
"use strict";
let seed=391177,rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296},gauss=()=>Math.sqrt(-2*Math.log(Math.max(rand(),1e-15)))*Math.cos(6.2831853*rand());
function data(q,r){let U=[];for(let l=1;l<=r;l++)U.push(l===1?[1,0,1]:l===2?[0,1,1]:(MODE==='additive'?(l===3?[1,1,1]:l===4?[1,-1,1]:l===5?[1,2,1]:[1,l-3,1]):[1-(l-1)**2,2*(l-1),1+(l-1)**2]));
 let P=[],L=[];
 for(let [A,B,D] of U){let ids=new Map(),m0=Infinity,m1=-Infinity,S=new Set();for(let x=1;x<=q;x++)for(let y=1;y<=q;y++){let z=A*x+B*y;S.add(z);m0=Math.min(m0,z);m1=Math.max(m1,z)}
  let ls=[...S].sort((a,b)=>a-b),u=[A/D,B/D,0,0],p=[0,0,-(A*A-B*B)/(4*D*D),-A*B/(2*D*D)],mid=(m0+m1)/(2*D*q),span=(m1-m0)/(2*D*q);
  for(let m of ls){ids.set(m,P.length);P.push({line:L.length,m,t:(2*m-m0-m1)/(m1-m0),src:p.map((x,k)=>x+m/(D*q)*u[k])})}
  L.push({A,B,D,ids,m0,m1,u,p,mid,span});
 }
 let Q=[];for(let x=1;x<=q;x++)for(let y=1;y<=q;y++){let hit=L.map(l=>l.ids.get(l.A*x+l.B*y)),X=x/q,Y=y/q;Q.push({x,y,hit,src:[X,Y,X*X-Y*Y,2*X*Y]})}
 return {P,L,Q};
}

function run2(q,r,degree,restarts,epochs){
 let D=data(q,r),{P,L,Q}=D,n=P.length,m=Q.length,free=degree<0,nw=free?n*3:r*(degree+1)*3,nc=m*4,N=nw+nc,X=new Float64Array(N),best=-Infinity,bestInfo=null;
 let powers=P.map(p=>free?[1]:Array.from({length:degree+1},(_,j)=>p.t**j)),pos=new Float64Array(n*3),norms=new Float64Array(n);
 function fill(){for(let i=0;i<n;i++){let p=P[i],b=free?3*i:p.line*(degree+1)*3,a=0;for(let k=0;k<3;k++){let s=0;for(let j=0;j<powers[i].length;j++)s+=X[b+j*3+k]*powers[i][j];pos[3*i+k]=s;a+=s*s}norms[i]=a}}
 function ev(){fill();let worst=Infinity,minq=-1,avg=0,good=0;for(let j=0;j<m;j++){let c=nw+4*j,q=Q[j],minH=Infinity,maxM=-Infinity;for(let i=0;i<n;i++){let s=2*(X[c]*pos[3*i]+X[c+1]*pos[3*i+1]+X[c+2]*pos[3*i+2])-norms[i];if(q.hit.includes(i))minH=Math.min(minH,s);else maxM=Math.max(maxM,s)}let gap=minH-maxM;if(gap<worst){worst=gap;minq=j}avg+=gap;if(gap>0)good++}return {worst,minq,avg:avg/m,good,m}}
 for(let start=0;start<restarts;start++){
  X.fill(0);let A=Array.from({length:3},()=>Array.from({length:4},gauss));
  if(free){for(let i=0;i<n;i++)for(let k=0;k<3;k++){X[i*3+k]=P[i].src.reduce((s,x,j)=>s+A[k][j]*x,0)+(start%3===0?.5: .05)*gauss()}}
  else for(let i=0;i<r;i++){let l=L[i],b=i*(degree+1)*3;for(let k=0;k<3;k++){
    X[b+k]=l.p.reduce((s,x,j)=>s+A[k][j]*(x+l.mid*l.u[j]),0);
    X[b+3+k]=l.u.reduce((s,x,j)=>s+A[k][j]*x*l.span,0);
    for(let j=2;j<=degree;j++)X[b+j*3+k]=gauss()*.1;
  }}
  fill();
  for(let j=0;j<m;j++){let c=nw+4*j;for(let k=0;k<3;k++)X[c+k]=start%2===0?Q[j].hit.reduce((s,i)=>s+pos[3*i+k],0)/r:Q[j].src.reduce((s,x,l)=>s+A[k][l]*x,0);
   let mh=Infinity,mm=-Infinity;for(let i=0;i<n;i++){let sc=2*(X[c]*pos[3*i]+X[c+1]*pos[3*i+1]+X[c+2]*pos[3*i+2])-norms[i];if(Q[j].hit.includes(i))mh=Math.min(mh,sc);else mm=Math.max(mm,sc)}X[c+3]=-(mh+mm)/2;
  }
  let mm=new Float64Array(N),vv=new Float64Array(N),grad=new Float64Array(N),pg=new Float64Array(n*3),lr=.008,margin=.1,temp=.25;
  for(let e=1;e<=epochs;e++){
   fill();grad.fill(0);pg.fill(0);
   for(let qi=0;qi<m;qi++){let Qr=Q[qi],cb=nw+qi*4;for(let i=0;i<n;i++){
      let p=3*i,s=2*(X[cb]*pos[p]+X[cb+1]*pos[p+1]+X[cb+2]*pos[p+2])-norms[i]+X[cb+3],is=Qr.hit.includes(i),y=is?1:-1,z=(margin-y*s)/temp;
      let g= -y*(z>30?1:z<-30?Math.exp(z):1/(1+Math.exp(-z)))/(m*(is?r:n-r));
      for(let j=0;j<3;j++){grad[cb+j]+=2*g*pos[p+j];pg[p+j]+=2*g*(X[cb+j]-pos[p+j]);}grad[cb+3]+=g;
   }}
   for(let i=0;i<n;i++){let b=free?3*i:P[i].line*(degree+1)*3;for(let j=0;j<powers[i].length;j++)for(let k=0;k<3;k++)grad[b+j*3+k]+=pg[i*3+k]*powers[i][j]}
   for(let i=0;i<nw;i++)grad[i]+=X[i]*1e-7;
   for(let i=nw;i<N;i++)grad[i]+=X[i]*1e-10/m;
   let eta=lr*(e>epochs*.85?.3:1),c1=1-.9**e,c2=1-.999**e;
   for(let i=0;i<N;i++){let g=grad[i];mm[i]=.9*mm[i]+.1*g;vv[i]=.999*vv[i]+.001*g*g;X[i]-=eta*(i>=nw?3:1)*(mm[i]/c1)/(Math.sqrt(vv[i]/c2)+1e-8)}
   if(e%200===0||e===epochs){let info=ev();if(info.worst>best){best=info.worst;bestInfo={...info,start,e,params:Array.from(X),sites:Array.from(pos),queryCenters:Q.map((_,i)=>Array.from(X.slice(nw+4*i,nw+4*i+4))),q,r,degree,stock:D.P.map(p=>({line:p.line,m:p.m})),forms:D.L.map(l=>({A:l.A,B:l.B,D:l.D,m0:l.m0,m1:l.m1}))};if(best>1e-5){return bestInfo}}}
   if(e%3000===0)temp*=.5
  }
 }
 return bestInfo;
}
return run2(Q0,R0,DEG,STARTS,EPOCHS);
