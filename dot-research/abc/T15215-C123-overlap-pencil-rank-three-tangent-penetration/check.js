let assertions=0,tripleBanks=0,collinearTriples=0,nearCollinearTriples=0,altitudeChecks=0,pencilExactChecks=0,pencilApproxChecks=0,lineCoverChecks=0,penetrationBanks=0,penetrationDepthChecks=0,tiltedTrueSpherePoints=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

const V=(...v)=>v.map(x=>Array.isArray(x)?x:R(x));
function phi(x){return [one,...x,norm(x)];}
function power(q,x){return dot(q,phi(x));}
function distSpanSq(x,A){
 let G=A.map(a=>A.map(b=>dot(a,b))),w=A.map(a=>dot(a,x)),c=solve(G,w);
 ok(c!==null,"independent projection columns");
 return norm(minus(x,A.reduce((s,v,i)=>plus(s,scale(v,c[i])),zero(x.length))));
}
function orbit(t){let d=add(one,sq(t));return [div(sub(one,sq(t)),d),div(mul(R(2),t),d)];}
function sph(u,v){let [a,b]=orbit(u),[c,d]=orbit(v);return V(mul(a,c),mul(a,d),b);}
let T=[];
for(let L of [1,2,10,1000,1000000]){
 let s=R(1,L),e=sq(s);
 T.push([V(0,0,0),V(s,0,0),V(mul(R(2),s),0,0)].map(x=>scale(x,R(1,3))));
 T.push([V(0,0,0),V(s,0,0),V(mul(R(2),s),e,0)].map(x=>scale(x,R(1,3))));
 T.push([V(0,0,0),V(s,e,0),V(s,0,e)].map(x=>scale(x,R(1,3))));
 for(let a of [1,2,3].map(t=>R(t,4))){
   let r=R(L),Pts=[z,mul(a,s),mul(R(2),mul(a,s))].map(t=>{let [u,v]=orbit(t);return V(mul(r,v),mul(r,sub(one,u)),0);}).map(x=>scale(x,R(1,4)));
   if(Pts.every(x=>cmp(norm(x),one)<=0))T.push(Pts);
 }
}
for(let X of T){
 let A=X.map(phi),s2=null;for(let [i,j] of choose(3,2)){let q=distance(X[i],X[j]);if(s2===null||cmp(q,s2)<0)s2=q;}
 ok(cmp(s2,z)>0&&rank(A)===3,"actual lifted 3-point independence");
 let sp=[minus(X[1],X[0]),minus(X[2],X[0])],rk=rank(sp);if(rk===1)collinearTriples++;else nearCollinearTriples++;
 for(let i=0;i<3;i++){let oth=A.filter((_,j)=>i!==j),alt=distSpanSq(A[i],oth);ok(cmp(alt,div(sq(s2),R(10000)))>=0,"uniform actual lift row altitude squared >= c s^4");altitudeChecks++;}
 tripleBanks++;
}
for(let L of [1,3,1000,1000000]){
 let r=R(L),X=[z,R(1,10*L),R(1,5*L)].map(t=>{let [u,v]=orbit(t);return V(mul(r,v),mul(r,sub(one,u)),0);}),a=V(z,0,neg(mul(R(2),r)),0,1),b=V(0,0,0,1,0); // q=|x|²-2R*y, z=0
 ok(rank(X.map(phi))===3&&rank([a,b])===2,"actual circle pencil dimension");
 for(let x of X){ok(cmp(power(a,x),z)===0&&cmp(power(b,x),z)===0,"exact physical circle forms");pencilExactChecks++;}
 for(let eps of [R(1,100),R(1,10000)]){
   let h=V(1,2,-3,4,-5),q=plus(plus(scale(a,R(2,3)),scale(b,R(3,7))),scale(h,eps)),
       err=distSpanSq(q,[a,b]),maxEval=X.map(x=>sq(power(q,x))).reduce((x,y)=>cmp(x,y)>=0?x:y),s2=null;
   for(let [i,j] of choose(3,2)){let v=distance(X[i],X[j]);if(s2===null||cmp(v,s2)<0)s2=v;}
   ok(cmp(mul(err,sq(s2)),mul(R(10000),maxEval))<=0,"approx physical zeros force actual pencil coefficient proximity");pencilApproxChecks++;
 }
 let Y=[V(-1,0,0),V(0,0,0),V(1,0,0)],l1=V(0,0,1,0,0),l2=V(0,0,0,1,0);
 ok(rank(Y.map(phi))===3&&rank([l1,l2])===2,"physical collinear lift nullspace rank");
 for(let y of Y){ok(cmp(power(l1,y),z)===0&&cmp(power(l2,y),z)===0,"genuine line plane pencil");pencilExactChecks++;}
}
for(let eps of [R(1,10),R(1,100),R(1,1000)])for(let j of [-3,-2,-1,1,2,3]){
 let x1=V(R(-1,2),0,0),x3=V(R(1,2),0,0),x2=V(add(j<0?x1[0]:x3[0],mul(R(j,4),eps)),eps,z),X=[x1,x2,x3],
  proj=X.map(x=>V(x[0],0,0,R(1,4))),actual=X.map(x=>[...x,norm(x)]),delta=mul(R(3),eps),s2=null;
 for(let i=0;i<3;i++)ok(cmp(distance(actual[i],proj[i]),sq(delta))<=0,"actual lifts near affine line");
 for(let [i,k] of choose(3,2)){let v=distance(X[i],X[k]);if(s2===null||cmp(v,s2)<0)s2=v;}
 // Direct exact weaker s^2 <= C delta implies no three widely separated.
 ok(cmp(s2,mul(R(30),delta))<=0,"actual three near-line points satisfy square-root separation obstruction");lineCoverChecks++;
}
for(let d of [R(1,1000),one,R(1000),R(100000000)])for(let sig of [R(1,2),one,R(2)])for(let tCase of [0,1]){
 let s0=div(sig,add(one,sig)),rho=div(d,R(4)),t1=tCase?div(mul(s0,sq(rho)),mul(R(32),d)):z,r1=add(d,t1),
   d2=mul(d,add(one,sig)),t2=tCase?div(d2,R(20)):z,r2=add(d2,t2),h=div(mul(s0,rho),mul(R(64),d)),[cs,ss]=orbit(h),n1=V(1,0,0),n2=V(cs,ss,0),
   c1=scale(n1,d),c2=scale(n2,d2);
 ok(cmp(t1,div(mul(s0,sq(rho)),mul(R(16),d)))<=0&&cmp(distance(n1,n2),sq(div(mul(s0,rho),mul(R(8),d))))<=0,"actual near-tangent hypotheses");
 ok(cmp(norm(c1),sq(r1))<=0&&cmp(norm(c2),sq(r2))<=0,"actual shared admitted label origin");penetrationBanks++;
 for(let [u,v] of tuples([[-3,-2,-1,0,1,2,3].map(q=>R(q,3)),[-3,-2,-1,0,1,2,3].map(q=>R(q,4))])){
   let y=plus(c1,scale(sph(u,v),r1));
   ok(cmp(distance(y,c1),sq(r1))===0,"true physical first sphere boundary label");tiltedTrueSpherePoints++;
   if(cmp(norm(y),sq(rho))<0)continue;
   let depth=div(mul(s0,norm(y)),mul(R(8),d));
   ok(cmp(distance(y,c2),sq(r2))<0&&cmp(r2,depth)>=0&&cmp(distance(y,c2),sq(sub(r2,depth)))<=0,"actual second sphere penetrated by proved depth");penetrationDepthChecks++;
 }
}
const result={tripleBanks,collinearTriples,nearCollinearTriples,altitudeChecks,pencilExactChecks,pencilApproxChecks,lineCoverChecks,penetrationBanks,penetrationDepthChecks,tiltedTrueSpherePoints,assertions};
console.log(JSON.stringify(result));
