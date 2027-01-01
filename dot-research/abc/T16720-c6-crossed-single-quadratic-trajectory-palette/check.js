"use strict";
function assert(x,m="assert"){if(!x)throw Error(m)}
const D=(n,e=0)=>[BigInt(n),e],P=e=>D(1,-e),z=D(0),o=D(1);
function add(a,b){let e=Math.max(a[1],b[1]);return D((a[0]<<BigInt(e-a[1]))+(b[0]<<BigInt(e-b[1])),e)}
function neg(a){return D(-a[0],a[1])}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){return D(a[0]*b[0],a[1]+b[1])}
function sq(a){return mul(a,a)}
function sgn(a){return a[0]>0n?1:a[0]<0n?-1:0}
function bits(a){return (a[0]<0n?-a[0]:a[0]).toString(2).length}
function ratioBound(a,b){assert(sgn(b)>0);return a[0]===0n?-1000000000:bits(a)-bits(b)+b[1]-a[1]+1}
function make(k,dx,dt){
 let ex=[0],er=[4];for(let h=1;h<k;h++){let xp=ex[h-1],rp=er[h-1],r=Math.max(rp+2,6+3*xp);er.push(r);ex.push(10+2*xp+2*r)}
 return {ex,er,X:ex.map(e=>P(e+dx)),R:er.map(e=>P(dt-e)),C:ex.map(e=>P(2*dx+2*dt-e)),
 t(a,h){return mul(P(dt),sub(P(-er[h]),P(er[h]-ex[h]-2*ex[a])))}}
}
function H(K,b,t){return add(K.C[b],mul(sq(K.X[b]),mul(t,sub(t,K.R[b]))))}
function local(k){
 let K=make(k,0,0),pairs=0,checks=0;
 for(let h=1;h<k;h++)for(let a=0;a<h;a++){
 let t=K.t(a,h),v=H(K,a,t),w=H(K,h,t),gap=sub(K.X[h],K.X[a]);
 assert(sgn(sub(t,mul(P(-1),K.R[h])))>0&&sgn(sub(K.R[h],t))>0&&sgn(w)<0);
 for(let b=0;b<k;b++){let d=sub(mul(sub(H(K,b,t),v),gap),mul(sub(w,v),sub(K.X[b],K.X[a])));
 assert(b===a||b===h?sgn(d)===0:sgn(d)>0);if(b!==a&&b!==h)checks++}pairs++;
 }
 return {k,logX:K.ex,logR:K.er,pairs,checks}
}
function crossed(m,k){
 let A0=make(m,0,0),B0=make(k,0,0),dx=-A0.ex.at(-1)-1,dy=dx-B0.ex.at(-1)-3,dt=dy-5;
 let A=make(m,dx,dt),B=make(k,dy,dt);
 let X=[];for(let a=0;a<m;a++)for(let b=0;b<k;b++)X.push(add(A.X[a],B.X[b]));
 for(let i=1;i<X.length;i++)assert(sgn(sub(X[i],X[i-1]))>0);
 function score(i,d,L){
 let a=Math.floor(i/k),b=i%k,x=A.X[a],y=B.X[b],g=mul(D(-2),mul(L,mul(sub(d,L),d)));
 return add(sub(add(H(B,b,sub(sub(d,L),x)),H(A,a,sub(d,y))),mul(sq(x),sq(y))),mul(g,x));
 }
 let tasks=[];for(let a=0;a<m;a++)for(let b=0;b<k;b++)for(let c=b+1;c<k;c++)tasks.push({row:true,p:a*k+b,q:a*k+c,u:add(A.X[a],B.t(b,c))});
 for(let b=0;b<k;b++)for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)tasks.push({row:false,p:a*k+b,q:c*k+b,u:add(B.X[b],A.t(a,c))});
 function vals(t,L){let d=t.row?add(L,t.u):t.u,v=X.map((_,i)=>score(i,d,L)),gap=sub(X[t.q],X[t.p]),dif=sub(v[t.q],v[t.p]);return v.map((vi,i)=>sub(mul(sub(vi,v[t.p]),gap),mul(dif,sub(X[i],X[t.p]))))}
 let E=2,within=0,cross=0;
 for(let t of tasks){let T0=vals(t,z),T1=vals(t,o),Tm=vals(t,D(-1));
 for(let i=0;i<X.length;i++){
 if(i===t.p||i===t.q){assert(!sgn(T0[i])&&!sgn(T1[i])&&!sgn(Tm[i]));continue}
 let a=sub(mul(P(-1),add(T1[i],Tm[i])),T0[i]),b=mul(P(-1),sub(T1[i],Tm[i])),c=T0[i];
 let same=t.row?Math.floor(i/k)===Math.floor(t.p/k):i%k===t.p%k;
 if(same){assert(!sgn(a)&&!sgn(b)&&sgn(c)>0);within++}
 else{assert(sgn(a)>0);E=Math.max(E,3+ratioBound(b,a),3+ratioBound(c,a));cross++}
 }
 }
 let L=P(E),checks=0;for(let t of tasks){let V=vals(t,L);for(let i=0;i<X.length;i++){assert(i===t.p||i===t.q?sgn(V[i])===0:sgn(V[i])>0);if(i!==t.p&&i!==t.q)checks++}}
 assert(checks===within+cross);return {m,k,N:m*k,logL:E,dx,dy,dt,pairs:tasks.length,within,cross,checks}
}
let result={local:[2,3,4,5,6].map(local),crossed:[[3,3],[4,4],[3,5],[5,5],[6,3]].map(x=>crossed(...x))};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
