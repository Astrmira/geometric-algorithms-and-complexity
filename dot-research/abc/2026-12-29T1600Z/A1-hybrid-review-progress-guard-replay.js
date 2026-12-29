'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);let g=gcd(n,d);if(d<0n)g=-g;return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0};
const abs=a=>a[0]<0n?R(-a[0],a[1]):a,ds=(x,y)=>x.reduce((s,a,i)=>add(s,sq(sub(a,y[i]))),R(0)),f=a=>a.map(String);
function chk(x,s){if(!x)throw Error(s);}
const A=[[1],[0,2],[0,1]],delta=R(1,5),r=sub(R(1,2),delta),qhat=[add(R(1,2),delta),R(0)];
function run(c){
 let h=add(mul(R(2),delta),mul(delta,sub(R(1),c))),eps=div(mul(delta,sub(R(1),c)),R(4)),q=[sub(R(1,2),eps),R(0)],u=eps;
 let x=[R(0),R(0)],y=[R(1),R(0)],z=[add(qhat[0],mul(r,div(sub(R(1),sq(u)),add(R(1),sq(u))))),mul(r,div(mul(R(2),u),add(R(1),sq(u))))],P=[x,y,z];
 let D=P.map(a=>P.map(b=>ds(a,b)));for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)chk(A[i].some(k=>C(D[k][j],D[i][j])<0),'strict navigation');
 chk(C(abs(sub(qhat[0],q[0])),div(h,R(2)))<0,'rounding cell');
 let exact=P.map(a=>ds(a,q)),approx=P.map(a=>ds(a,qhat));chk(C(exact[0],exact[2])<0&&C(exact[2],exact[1])<0,'true order');chk(C(approx[1],approx[2])===0&&C(approx[1],approx[0])<0,'approx tie');
 function act(scores,i){let z=i;for(let u of A[i])if(C(scores[u],scores[z])<0)z=u;return z;}
 function bound(a,b){return mul(h,add(abs(sub(P[a][0],P[b][0])),abs(sub(P[a][1],P[b][1]))));}
 function step(i,safe){let v=act(approx,i),ids=[i,...A[i]],review=ids.some(u=>u!==v&&C(sub(approx[u],approx[v]),mul(c,bound(u,v)))<=0);
 if(safe&&v!==i&&C(sub(approx[i],approx[v]),bound(i,v))<=0)review=true;
 return {next:review?act(exact,i):v,review};}
 let a=step(0,false),b=step(1,false),guard=step(0,true);
 chk(a.next===1&&!a.review&&b.next===0&&b.review,'missing cycle');
 chk(guard.next===0&&guard.review,'true guard fails');
 return{c:f(c),h:f(h),eps:f(eps),q:q.map(f),qhat:qhat.map(f),points:P.map(p=>p.map(f)),exact:exact.map(f),approx:approx.map(f),naive:[a,b],guard};
}
const cases=[R(0),R(1,4),R(1,2),R(3,4),R(9,10),R(99,100),R(999999,1000000)].map(run);
const data={cases};if(typeof console!=='undefined')console.log(JSON.stringify(data));data;