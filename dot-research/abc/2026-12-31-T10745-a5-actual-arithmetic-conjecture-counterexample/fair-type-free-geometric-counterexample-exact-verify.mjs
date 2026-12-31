
let assertions=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g]}
const add=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>q(x[0]*y[1],x[1]*y[0]),same=(x,y)=>x[0]===y[0]&&x[1]===y[1],fmt=x=>x[0]+"/"+x[1],sum=a=>a.reduce(add,q(0)),dot=(x,y)=>sum(x.map((v,i)=>mul(v,y[i]))),bil=(x,A,y)=>dot(x,A.map(r=>dot(r,y))),det2=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0]));
let n=[2,1,2],m=[q(31,20),q(32,20),q(33,20)],nm=m.map((z,i)=>mul(z,q(n[i]))),
D=[[q(11791,124000),q(-5741,372000),q(-926,11625)],[q(-5741,372000),q(3767,62000),q(-16861,372000)],[q(-926,11625),q(-16861,372000),q(46493,372000)]],
Cb=[[q(36217,24800),q(-37427,74400),q(-8903,9300)],[q(-37427,74400),q(2421,2480),q(-35203,74400)],[q(-8903,9300),q(-35203,74400),q(106427,74400)]],
x=[q(1),q(-2),q(0)],y=[q(0),q(-2),q(1)],one=[q(1),q(1),q(1)],bas=[x,y],
theta=q(99999,100000),Cost=q(999919,810000),e0=q(16073,12400),records=[];
for(let L0 of [100000n,1000000n,1000000000n])for(let h of [1n,2n,7n,50n]){
 if(L0===100000n&&h===50n)continue;let T=5n*L0,M=8n*L0,K=M-h,N=K-T,r=T-3n;
 let delta=q(1,2n*M-1n),b=q(M,2n*M-1n),a=q(M-1n,2n*M-1n);
 let cf=mul(q(2n*K*r,h*h),Cost),c=2n*((cf[0]+cf[1]-1n)/cf[1]);
 let S2=div(mul(q(h*h),mul(mul(delta,delta),mul(theta,theta))),mul(q(4),b));
 let cs=mul(q(c),S2),ek=div(b,cs),alpha2=div(ek,e0),X=mul(q(h,2),theta);
 ok(sub(e0,ek)[0]>0n);
 let v2=mul(delta,q(h+T,N)),A=q(N,h+T),coef=div(add(q(1),div(b,v2)),q(64n*c));
 let F=bas.map(v=>bas.map(w=>sub(mul(mul(alpha2,q(L0)),bil(v,D,w)),mul(coef,mul(dot(v,nm),dot(w,nm))))));
 ok(F[0][0][0]>0n&&det2(F)[0]>0n);
 let xs=m.map(z=>mul(X,div(z,q(M))));
 let pre=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>{
  let w=add(q(1),add(xs[i],xs[j]));w=add(w,div(mul(xs[i],xs[j]),q(M)));w=add(w,mul(A,mul(add(q(1),xs[i]),add(q(1),xs[j]))));
  let z=mul(mul(delta,q(L0*L0*BigInt(n[i]*n[j]))),w);
  return div(sub(i===j?mul(b,q(L0*BigInt(n[i]))):q(0),z),cs);
 }));
 let G=bas.map(v=>bas.map(w=>mul(mul(alpha2,q(L0)),bil(v,Cb,w)))),cross=bas.map(v=>bil(v,pre,one)),uu=bil(one,pre,one),Gd=det2(G);ok(G[0][0][0]>0n&&Gd[0]>0n);
 let z1=mul(G[1][1],mul(cross[0],cross[0])),z2=mul(q(2),mul(G[0][1],mul(cross[0],cross[1]))),z3=mul(G[0][0],mul(cross[1],cross[1]));
 let sc=sub(uu,div(add(sub(z1,z2),z3),Gd));ok(sc[0]>0n);
 let lead=mul(q(h*M,h+T),sub(q(1),theta)),cor=mul(mul(X,X),add(q(1,M*T),mul(A,q(1,T)))),formula=div(mul(mul(delta,q(T)),sub(lead,cor)),cs);ok(same(uu,formula));
 ok(same(sub(add(b,v2),div(sub(a,v2),q(N-1n))),a));ok(N+2n===K-1n-r);
 let mean=sub(mul(div(mul(q(h),delta),q(K)),sub(q(1),theta)),div(S2,q(K*K)));ok(mean[0]>0n);
 records.push({T:String(T),h:String(h),c:String(c),FMinorSign:det2(F)[0]>0n,SchurSign:sc[0]>0n});
}
ok(same(add(Cost,q(1,10000)),q(100,81)));
console.log(JSON.stringify({assertions,records,e0:fmt(e0),candidateCost:fmt(Cost),theta:fmt(theta)}));