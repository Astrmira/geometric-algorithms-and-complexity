"use strict";
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("den");let a=n<0n?-n:n,b=d;while(b){let v=a%b;a=b;b=v}return[n/a,d/a]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>F(x[0]*y[1],x[1]*y[0]),Q=x=>M(x,x),sg=x=>x[0]>0n?1:x[0]<0n?-1:0,C=(x,y)=>{let t=x[0]*y[1]-y[0]*x[1];return t>0n?1:t<0n?-1:0},ab=x=>x[0]<0n?N(x):x,mn=(x,y)=>C(x,y)<0?x:y,zero=F(0),one=F(1),two=F(2),p2=n=>F(1n,1n<<BigInt(n));
const dot=(x,y)=>x.reduce((s,v,i)=>A(s,M(v,y[i])),zero),norm=x=>dot(x,x),sub=(x,y)=>x.map((v,i)=>S(v,y[i]));
function point(t,v){let d=A(one,Q(t));return {t,v,x:[D(S(one,Q(t)),d),D(M(two,t),d),v]}}
function det(T){let n=T.length,a=T.map(r=>r.slice()),out=one;for(let i=0;i<n;i++){let k=i;while(k<n&&!sg(a[k][i]))k++;if(k===n)return zero;if(k!==i){[a[i],a[k]]=[a[k],a[i]];out=N(out)}let b=a[i][i];out=M(out,b);for(let j=i+1;j<n;j++){if(!sg(a[j][i]))continue;let q=D(a[j][i],b);for(let l=i+1;l<n;l++)a[j][l]=S(a[j][l],M(q,a[i][l]));a[j][i]=zero}}return out}
function combos(ar,k){let out=[];function f(i,S){if(S.length===k){out.push(S);return}for(let j=i;j<=ar.length-k+S.length;j++)f(j+1,S.concat(ar[j]))}f(0,[]);return out}
const planeRow=p=>p.x.concat([one]),ballRow=p=>[norm(p.x),...p.x.map(v=>M(F(-2),v)),one];
function solve(T,r){let d=det(T);return r.map((_,j)=>D(det(T.map((a,i)=>a.map((v,k)=>k===j?r[i]:v))),d))}
function cross(x,y){return[S(M(x[1],y[2]),M(x[2],y[1])),S(M(x[2],y[0]),M(x[0],y[2])),S(M(x[0],y[1]),M(x[1],y[0]))]}
let out={assertions:0,gpPoints:0,planeDeterminants:0,sphereDeterminants:0,trueCircumsphereTests:0,truePlaneTests:0,otherBalls:0,possibleCutChecks:0,maxPossibleCuts:0,actualCornerSignChecks:0,strictFullHitControls:0};
const assert=(v,m)=>{out.assertions++;if(!v)throw Error(m)};
let P=[],seed=729;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
while(P.length<10){let t=F(rand(101)-50,100),v=F(rand(101)-50,100);if(P.some(p=>C(t,p.t)===0||C(v,p.v)===0))continue;let p=point(t,v),ok=true;
 for(let T of combos(P,3))if(!sg(det(T.concat(p).map(planeRow)))){ok=false;break}
 if(!ok)continue;for(let T of combos(P,4))if(!sg(det(T.concat(p).map(ballRow)))){ok=false;break}
 if(ok)P.push(p)
}
out.gpPoints=P.length;for(let T of combos(P,4)){assert(sg(det(T.map(planeRow)))!==0,"no four actual points coplanar");out.planeDeterminants++}
let md=one;for(let T of combos(P,5)){let d=ab(det(T.map(ballRow)));assert(sg(d)>0,"no five actual points cospherical or coplanar");md=mn(md,d);out.sphereDeterminants++}
let eps=D(md,F(200000)),bw=p2(Math.max(1,eps[1].toString(2).length-eps[0].toString(2).length+15));assert(C(M(F(100),bw),eps)<0,"uniform whole box radius");
let corners=P.map(p=>[[-1,-1],[-1,1],[1,-1],[1,1]].map(([t,v])=>point(A(p.t,M(F(t),bw)),A(p.v,M(F(v),bw)))));
function test(fn,n2,cornerCheck){let cuts=0,poss=0,full=0;for(let i=0;i<P.length;i++){let f=fn(P[i]),cut=C(Q(f),M(Q(eps),n2))<=0;out.possibleCutChecks++;
 if(cut){cuts++;poss++}else if(sg(f)<0){poss++;full++}
 if(!cut&&cornerCheck)for(let q of corners[i]){assert(sg(fn(q))===sg(f),"actual noncut box corner sign");out.actualCornerSignChecks++}
 }
 assert(cuts<=4,"uniform normalized physical possible-cut count");out.maxPossibleCuts=Math.max(out.maxPossibleCuts,cuts);
 if(poss>=5){assert(full>=1,"at least one strict full interval cell");out.strictFullHitControls++}
}
for(let T of combos(P,4)){let p=T[0],A3=T.slice(1).map(q=>sub(q.x,p.x).map(v=>M(two,v))),rhs=T.slice(1).map(q=>S(norm(q.x),norm(p.x))),c=solve(A3,rhs),r2=norm(sub(p.x,c)),fn=p=>S(norm(sub(p.x,c)),r2);
 assert(T.every(p=>sg(fn(p))===0)&&sg(r2)>0,"actual true circumsphere");out.trueCircumsphereTests++;
 test(fn,A(one,norm(c)),out.trueCircumsphereTests%8===0)
}
for(let T of combos(P,3)){let p=T[0],n=cross(sub(T[1].x,p.x),sub(T[2].x,p.x)),fn=q=>M(two,dot(n,sub(p.x,q.x)));assert(sg(norm(n))>0&&T.every(p=>sg(fn(p))===0),"actual plane");out.truePlaneTests++;test(fn,norm(n),out.truePlaneTests%8===0)}
for(let z=0;z<80;z++){let c=[F(rand(21)-10,7),F(rand(21)-10,7),F(rand(21)-10,7)],r2=F(1+rand(20),7),fn=p=>S(norm(sub(p.x,c)),r2);out.otherBalls++;test(fn,A(one,norm(c)),z%4===0)}
console.log(JSON.stringify(out));
