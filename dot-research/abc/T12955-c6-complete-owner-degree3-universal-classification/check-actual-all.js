"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function R(a,b=1n){A(b!==0n,"division nonzero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const rat=a=>R(BigInt(a)),neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b,
 V=(...a)=>a.map(rat),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,c)=>a.map(x=>mul(x,c)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),rat(0)),
 cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))],norm=a=>dot(a,a),nonzero=a=>a.some(x=>x[0]!==0n),
 key=a=>a.map(x=>x.join("/")).join(",");
function solve(a,b,c,y){let d=dot(a,cross(b,c));A(d[0]!==0n,"independent plane");return scale(plus(plus(scale(cross(b,c),y[0]),scale(cross(c,a),y[1])),scale(cross(a,b),y[2])),div(rat(1),d));}

const sign=a=>a[0]>0n?1:a[0]<0n?-1:0,power=(p,S)=>sub(norm(minus(p,S.C)),S.r2);
function gaussian(M,y){let a=M.map((r,i)=>r.concat([y[i]])),n=M.length;for(let i=0;i<n;i++){let j=i;while(j<n&&!a[j][i][0])j++;A(j<n,"affine contact invertible");[a[i],a[j]]=[a[j],a[i]];let p=a[i][i];a[i]=a[i].map(v=>div(v,p));for(let j=0;j<n;j++)if(j!==i){let c=a[j][i];a[j]=a[j].map((v,k)=>sub(v,mul(c,a[i][k])));}}return a.map(r=>r[n]);}

function isqrt(n){A(n>=0n,"sqrt nonnegative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const sqrt=a=>{let D=10n**70n;return R(isqrt(a[0]*D*D/a[1]),D)};
let seed=781724123n;function rand(n){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number(seed%BigInt(n));}

const R0=(a,b=1)=>R(BigInt(a),BigInt(b));

const pow0=(a,n)=>R(a[0]**BigInt(n),a[1]**BigInt(n));
const sq=a=>mul(a,a),ONE=rat(1),TWO=rat(2),EX=V(1,0,0);

const div2=x=>div(x,rat(2));
const base=[[343,-465,230],[66,-342,-548],[53,-273,-711],[-89,-168,182],[834,183,645],[306,279,668],[-775,-934,-105]].map(a=>a.map(x=>R0(x,1000)));
const triples=[[0,1,6],[0,2,4],[0,3,5],[1,2,5],[1,3,4],[2,3,6],[4,5,6]],ts=[R0(-1),R0(3),R0(1,4),R0(3,2),R0(1,2),R0(-3,2),R0(120)];
let B=triples.map((e,i)=>{let p=base[e[0]],a=minus(base[e[1]],p),b=minus(base[e[2]],p),n=cross(a,b),v=scale(plus(scale(cross(b,n),div2(norm(a))),scale(cross(n,a),div2(norm(b)))),div(rat(1),norm(n))),c=plus(p,plus(v,scale(n,ts[i])));return {C:c,r2:norm(minus(c,p))};});
let sites=base.slice(),E=triples.map((e,i)=>e.concat([7+i])),sphereBase=0,rootDets=0,privates=[];
for(let i=0;i<7;i++)for(let j=0;j<7;j++){A(sign(power(base[i],B[j]))===(triples[j].includes(i)?0:1),"base strict");sphereBase++;}
for(let i=0;i<7;i++){let c=B.map((b,j)=>triples[j].includes(i)?minus(b.C,base[i]):null).filter(Boolean);A(c.length===3&&sign(dot(c[0],cross(c[1],c[2])))!==0,"three root normals independent");rootDets++;}
for(let j=0;j<7;j++){
 let p=base[triples[j][0]],r=minus(B[j].C,p),other=B.map((b,i)=>i!==j&&triples[i].includes(triples[j][0])?minus(b.C,p):null).filter(Boolean),h=solve(r,other[0],other[1],V(0,-1,-1)),q;
 for(let k=1;k<30;k++){
  let ep=R(1n,10n**BigInt(k)),u=plus(h,scale(r,ep));q=plus(p,scale(u,div(mul(rat(2),dot(r,u)),norm(u))));
  if(B.every((b,i)=>sign(power(q,b))===(i===j?0:1))&&sign(dot(minus(base[triples[j][1]],p),cross(minus(base[triples[j][2]],p),minus(q,p))))!==0){privates.push({owner:j,eps:ep.map(String)});break;}A(k<29,"private step");
 }
 sites.push(q);
}

const Fano={P:sites.slice(),E:E.map(a=>a.slice()),S:B.slice()},AP=[["303784310543215","31118781384549","395546157384379"],["422736348397","-116234394084","741720427883"],["-2681418820052","-3359275947015","-6190224569816"],["-121554072127","549369344919","1000611000060"],["-179384834151","191755214534","-495280662705"],["-1134875192163","1220060180230","401705069558"],["1443721000437","405185562506","2040326064196"],["-109705645294","-158212189453","-653071631937"],["1033932560919","325361133841","1379474281630"],["-1809621810144","1824229703576","821953849700"],["-122373165467","-163470670773","-677471987078"],["-200923320096","108284264891","-594451209435"]].map(a=>a.map(x=>R(BigInt(x),10n**12n))),AE=[[0,1,2,3],[0,4,5,6],[1,4,7,8],[1,5,9,10],[2,4,9,11],[2,6,7,10],[0,8,10,11],[3,5,7,11],[3,6,8,9]];
function ball(P,t){let Q=t.map(i=>P[i]),p=Q[0],C=gaussian(Q.slice(1).map(x=>scale(minus(x,p),rat(2))),Q.slice(1).map(x=>sub(norm(x),norm(p))));return {C,r2:norm(minus(C,p))};}
const AG={P:AP,E:AE,S:AE.map(t=>ball(AP,t))};
function owners(B){let map=new Map;B.E.forEach((e,i)=>e.forEach(k=>{if(!map.has(k))map.set(k,[]);map.get(k).push(i);}));return map;}
function del(S,ds){let E=[],B=[];S.E.forEach((t,i)=>{if(!ds.includes(i)){E.push(t.slice());B.push(S.S[i]);}});return {P:S.P.slice(),E,S:B};}
function split(S,k){let P=S.P.slice(),E=S.E.map(e=>e.slice()),B=S.S,deg=owners(S),inc=deg.get(k),p=P[k];A(inc.length===3,"selected triple");let dropped=inc.map(i=>E[i].find(j=>deg.get(j).length===1));A(dropped.every(j=>j!==undefined),"available private labels");
 for(let t=0;t<3;t++)E[inc[t]]=E[inc[t]].filter(j=>j!==k&&j!==dropped[t]);let pairs=[[inc[0],inc[1]],[inc[0],inc[2]],[inc[1],inc[2]]],extra=[];
 for(let [i,j] of pairs){let l=inc.find(n=>n!==i&&n!==j),a=minus(B[i].C,p),b=minus(B[j].C,p),c=minus(B[l].C,p),d=minus(b,a),h=cross(a,b);A(nonzero(h)&&sign(dot(h,c))!==0,"transverse triple");if(sign(dot(h,c))>0)h=scale(h,rat(-1));let w=minus(a,scale(d,div(dot(a,d),norm(d))));A(sign(norm(w))>0,"circle chord");extra.push({i,j,l,a,h,w});}
 let Q,attempt=0;
 for(;;){attempt++;A(attempt<100,"split independence");Q=extra.map(({i,j,l,a,h,w})=>{let v;
  for(let q=1;q<100;q++){let tau=R(BigInt(rand(9)+1),10n**BigInt(q)),u=plus(h,scale(w,tau));v=plus(p,scale(u,div(mul(rat(2),dot(a,u)),norm(u))));if(B.every((b,h)=>sign(power(v,b))===([i,j].includes(h)?0:1)))return v;A(q<99,"strict pair arc");}});
  let P0=P.concat(Q),E0=E.map(e=>e.slice());pairs.forEach(([i,j],k)=>{E0[i].push(P.length+k);E0[j].push(P.length+k);});
  if(E0.every(t=>{let a=t.map(j=>P0[j]),p=a[0];return t.length===4&&sign(dot(minus(a[1],p),cross(minus(a[2],p),minus(a[3],p))))!==0;}))return {P:P0,E:E0,S:B};
 }
}
function pickFull(S){return [...owners(S)].find(([k,I])=>I.length===3)[0];}
let cases=[],out=[];
function put(S,tag){cases.push({S,tag});return S;}
const F7=put(Fano,"Fano7"),A9=put(AG,"AG9"),A8=put(del(AG,[8]),"delete AG9 one"),A7=put(del(AG,[7,8]),"delete AG9 two"),A6=put(del(AG,[0,1,6]),"delete AG9 affine line");
const F7s=put(split(F7,pickFull(F7)),"split Fano7"),F6=put(del(F7,[6]),"delete Fano7 one"),F6s=put(split(F6,pickFull(F6)),"split Fano6"),F5=put(del(F7,[5,6]),"delete Fano7 two"),F5s=put(split(F5,pickFull(F5)),"split Fano5 one"),F5ss=put(split(F5s,pickFull(F5s)),"split Fano5 second");
const trim=(S)=>{let I=owners(S).get(pickFull(S)),d=S.E.map((_,i)=>i).find(i=>!I.includes(i));return del(S,[d]);};
const F4t=put(trim(F5s),"delete outside triple to m4"),F4n=put(del(F5ss,[4]),"delete pair-only to m4"),F3t=put(trim(F4t),"delete outside triple to m3"),F3n=put(del(F4n,[3]),"delete pair-only to m3"),F2=put(del(F3n,[2]),"delete to m2"),F1=put(del(F2,[1]),"delete to m1");
for(let {S,tag} of cases){let D=owners(S),I=[...D.keys()],n=S.E.length,triples=[...D.values()].filter(x=>x.length===3).length,signs=0,volumes=0;A([...D.values()].every(x=>x.length<=3),"degree<=3");A(I.every((k,i)=>I.slice(i+1).every(l=>key(S.P[k])!==key(S.P[l]))),"distinct labels");
 for(let i=0;i<n;i++){A(S.E[i].length===4,"owner uniform");for(let j=i+1;j<n;j++)A(S.E[i].filter(k=>S.E[j].includes(k)).length===1,"complete linear pair");let b=ball(S.P,S.E[i]);A(key(b.C)===key(S.S[i].C),"recomputed same sphere");for(let k of I){A(sign(power(S.P[k],b))===(S.E[i].includes(k)?0:1),"all strict signs");signs++;}volumes++;}
 out.push({tag,owners:n,sites:I.length,triples,sphereSigns:signs,volumes});
}
let types=out.map(x=>x.owners+"-"+x.triples);A(new Set(types).size===17,"all 17 types distinct");
console.log(JSON.stringify(out.sort((a,b)=>a.owners-b.owners||a.triples-b.triples),null,2));
