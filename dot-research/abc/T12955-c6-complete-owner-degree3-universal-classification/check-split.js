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

const p=sites[0],incOwners=[0,1,2],pairs=[[0,1],[0,2],[1,2]],drop=new Set([0,7,8,9]),H=E.map((t,i)=>t.filter(x=>!drop.has(x))),extra=[];
for(let k=0;k<3;k++){let [i,j]=pairs[k],l=incOwners.find(x=>x!==i&&x!==j),a=minus(B[i].C,p),b=minus(B[j].C,p),c=minus(B[l].C,p),d=minus(b,a),h=cross(a,b);A(nonzero(h)&&sign(dot(h,c))!==0,"transverse triple");if(sign(dot(h,c))>0)h=scale(h,rat(-1));let w=minus(a,scale(d,div(dot(a,d),norm(d))));A(sign(norm(w))>0,"circle inward chord");extra.push({i,j,l,a,h,w});H[i].push(sites.length+k);H[j].push(sites.length+k);}
let final,taus,tries=0;
for(;;){tries++;A(tries<50,"split contact choice");taus=[];let Q=extra.map(({i,j,l,a,h,w})=>{let p0;
 for(let q=1;q<50;q++){let tau=R(BigInt(rand(9)+1),10n**BigInt(q)),u=plus(h,scale(w,tau));p0=plus(p,scale(u,div(mul(rat(2),dot(a,u)),norm(u))));if(B.every((b,k)=>sign(power(p0,b))===([i,j].includes(k)?0:1))){taus.push(tau.map(String));break;}A(q<49,"local exposed pair");}return p0;});
 let all=sites.concat(Q);if(H.every(t=>t.length===4&&sign(dot(minus(all[t[1]],all[t[0]]),cross(minus(all[t[2]],all[t[0]]),minus(all[t[3]],all[t[0]]))))!==0)){final=all;break;}}
let keep=final.map((_,i)=>i).filter(i=>!drop.has(i)),signs=0,vols=0;for(let i=0;i<H.length;i++){let Q=H[i].map(j=>final[j]),p=Q[0],C=gaussian(Q.slice(1).map(x=>scale(minus(x,p),rat(2))),Q.slice(1).map(x=>sub(norm(x),norm(p))));A(key(C)===key(B[i].C),"same exact sphere from new four contacts");let q={C,r2:norm(minus(C,p))};for(let j of keep){A(sign(power(final[j],q))===(H[i].includes(j)?0:1),"strict final split bank");signs++;}vols++;}
console.log(JSON.stringify({owners:H.length,sites:keep.length,originalSites:sites.length,splitTriple:0,dropped:[...drop],newPairs:pairs,taus,tries,sphereSigns:signs,volumes:vols,tetrahedra:H.map(e=>e.map(i=>keep.indexOf(i)))},null,2));