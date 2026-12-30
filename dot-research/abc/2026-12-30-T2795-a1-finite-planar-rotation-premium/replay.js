function replay(){
 const A=(v,m)=>{if(!v)throw Error(m)},abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);A(b,"division");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>Q(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},eq=(x,y)=>cmp(x,y)==0,sq=x=>mul(x,x),sum=a=>a.reduce(add,Q(0)),dot=(x,y)=>sum(x.map((a,i)=>mul(a,y[i]))),det=(x,y)=>sub(mul(x[0],y[1]),mul(x[1],y[0])),V=(x,y)=>[x,y],scale=(v,c)=>v.map(x=>mul(x,c)),vadd=(u,v)=>u.map((a,i)=>add(a,v[i])),vsub=(u,v)=>u.map((a,i)=>sub(a,v[i])),min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,S=x=>x.map(String);
 const data={piInterval:null,banks:[],counts:{actualNormals:0,LPTriples:0,LPDualControls:0,tangentVertices:0,shiftedMembershipControls:0,angleGapControls:0}};
 function atanInv(q,n){let terms=Array.from({length:n},(_,i)=>Q(i%2?-1:1,BigInt(2*i+1)*BigInt(q)**BigInt(2*i+1))),s=sum(terms),t=add(s,Q(n%2?-1:1,BigInt(2*n+1)*BigInt(q)**BigInt(2*n+1)));return[min(s,t),max(s,t)]}
 let p=atanInv(5,12),r=atanInv(239,6),pi=[sub(mul(Q(16),p[0]),mul(Q(4),r[1])),sub(mul(Q(16),p[1]),mul(Q(4),r[0]))];A(cmp(pi[0],Q(31415926535n,10n**10n))>0&&cmp(pi[1],Q(31415926536n,10n**10n))<0,'Machin pi interval');data.piInterval=pi.map(S);
 function cosBounds(x,n=8){let s=Q(1),term=Q(1);for(let j=1;j<=n;j++){term=div(mul(term,neg(sq(x))),Q((2*j-1)*(2*j)));s=add(s,term)}let t=add(s,div(mul(term,neg(sq(x))),Q((2*n+1)*(2*n+2))));return[min(s,t),max(s,t)]}
 function unit(t){let den=add(Q(1),sq(t));return[div(sub(Q(1),sq(t)),den),div(mul(Q(2),t),den)]}
 function solve(a,b,c,d){let D=det(a,b);return eq(D,Q(0))?null:[div(sub(mul(c,b[1]),mul(a[1],d)),D),div(sub(mul(a[0],d),mul(c,b[0])),D)]}
 function exactLP(g,h){let n=g.length;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
    data.counts.LPTriples++;let x=solve(vsub(g[i],g[k]),vsub(g[j],g[k]),sub(h[k],h[i]),sub(h[k],h[j]));if(!x||cmp(dot(x,x),Q(1))>=0)continue;
    let val=add(dot(g[i],x),h[i]);if(g.some((v,l)=>cmp(add(dot(v,x),h[l]),val)>0))continue;
    let ai=vsub(g[i],g[k]),aj=vsub(g[j],g[k]),w=solve([ai[0],aj[0]],[ai[1],aj[1]],neg(g[k][0]),neg(g[k][1]));if(!w)continue;let w3=sub(Q(1),add(...w));if(cmp(min(min(...w),w3),Q(0))<0)continue;
    A(eq(sum([mul(w[0],h[i]),mul(w[1],h[j]),mul(w3,h[k])]),val),'LP exact dual');A(vadd(vadd(scale(g[i],w[0]),scale(g[j],w[1])),scale(g[k],w3)).every(y=>eq(y,Q(0))),'stationary dual');data.counts.LPDualControls++;
    return{x,val,active:[i,j,k],weights:[...w,w3]};
  }
  return null;
 }
 function physical(u){let q=[Q(1,10000),Q(-1,20000)],t=div(add(Q(2),mul(Q(2),dot(q,u))),dot(u,u)),p=scale(u,t),z=sub(dot(vsub(p,q),vsub(p,q)),dot(q,q));A(cmp(z,Q(0))>0&&eq(z,mul(Q(2),t)),'physical actual slack');A(p.every((a,i)=>eq(div(mul(Q(2),a),z),u[i])),'true gradient normalization');data.counts.actualNormals++;return p}
 for(let m of [3,4,5,6,7,8,10,12,16,20,30]){
  let cl=cosBounds(div(pi[1],Q(m)))[0],ch=cosBounds(div(pi[0],Q(m)))[1],K=10n**8n,c=Q((ch[0]*K+ch[1]-1n)/ch[1],K);
  if(m==3)c=Q(1,2);else A(cmp(c,ch)>=0,'certified cos upper');
  for(let kind=0;kind<4;kind++){
   let u0=Array.from({length:m},(_,i)=>{let angle=Math.PI*i/m+(kind==2?(i%3-1)*.021/m:kind==3?(i%5-2)*.09/m:0);let t=Math.round(1000000*Math.tan(angle/2));return unit(Q(t,1000000))});
   let normals=u0.map((u,i)=>scale(u,kind==0?Q(1):Q(10000+(i%3-1)*2,10000))),a=u0.map(u=>[sub(sq(u[0]),sq(u[1])),mul(Q(2),mul(u[0],u[1]))]),P=normals.map(physical);
   for(let i=0;i<m;i++){A(eq(dot(a[i],a[i]),Q(1))&&cmp(det(a[i],a[(i+1)%m]),Q(0))>0,'cyclic angle gap strictly below pi');data.counts.angleGapControls++}
   const l1=Q(7+kind),l2=Q(kind%2),bar=div(add(l1,l2),Q(2)),delta=div(sub(l1,l2),Q(2)),kappa=div(delta,bar),w=normals.map(u=>dot(u,u)),g=a.map((v,i)=>scale(v,mul(delta,w[i]))),h=w.map(x=>mul(x,bar));
   let lp=exactLP(g,h);A(lp,'interior exact relaxation control');const b=scale(lp.x,add(Q(1),mul(kappa,c))),R=add(Q(1),mul(kappa,c));let ys=[];
   for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
     let v=solve(a[i],a[j],Q(1),Q(1));if(!v||a.some(n=>cmp(dot(n,v),Q(1))>0))continue;data.counts.tangentVertices++;let y=vadd(b,scale(v,c));ys.push(y);
     for(let l=0;l<m;l++){A(cmp(add(dot(g[l],y),h[l]),mul(R,lp.val))<=0,'scaled true variance bound');data.counts.shiftedMembershipControls++}
   }
   A(ys.length==m,'bounded polygon with every tangent facet');let largest=ys.map(y=>dot(y,y)).reduce(max);
   A(cmp(largest,Q(1))>=0,'true unit boundary crossing by convex segment');A(cmp(dot(lp.x,lp.x),Q(1))<0,'mixed point within shifted polygon');
   let gapLower2=null;
   if(kind==0){A(lp.x.every(x=>eq(x,Q(0)))&&eq(lp.val,bar),'equal length mixed exact');gapLower2=a.map((v,i)=>div(add(Q(1),dot(v,a[(i+1)%m])),Q(2))).reduce(min);
    A(cmp(gapLower2,sq(c))<=0,'exact equal-length orbit lower vs upper');A(cmp(gapLower2,sq(sub(cl,Q(1,10000))))>=0,'real near-regular finite bank');
   }
   data.banks.push({m,kind,spectrum:[S(l1),S(l2)],cUpper:S(c),mixed:S(lp.val),center:lp.x.map(S),active:lp.active,dual:lp.weights.map(S),farthestShiftedSquared:S(largest),equalLengthOrbitAngularSquared:gapLower2&&S(gapLower2)});
  }
 }
 return data;
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
