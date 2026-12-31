// Exact all-source private radial witnesses at real integer sites, including widely separated copies.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={greedyBanks:0,greedyWords:0,greedyCoveredWords:0,correlationPairs:0,hadamardBanks:0,physicalStocks:0,requiredArcs:0,externalInterferenceChecks:0,actualDistanceChecks:0,actualBadQueries:0,fallbackBanks:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),diff=(a,b)=>a.map((x,i)=>x-b[i]),abs=x=>x<0n?-x:x;
function pop(x){let c=0;while(x){x&=x-1;c++;}return c;}
function sign(d,x){return Array.from({length:d},(_,i)=>x>>i&1?1n:-1n);}
function eps(lam){return div(O,add(mul(q(4),lam),q(2)));}
function greedy(d,lam){let e=eps(lam),words=[],excluded=[],seen=new Uint8Array(1<<d);for(let i=0;i<1<<d;i++)if(cmp(q(Math.abs(d-2*pop(i)),d),e)>0)excluded.push(i);
 for(let i=0;i<1<<d;i++)if(!seen[i]){words.push(i);for(let x of excluded)seen[x^i]=1;}
 ck(seen.every(x=>x)&&words.length*excluded.length>=1<<d,"greedy maximal coverage count");
 for(let i=0;i<words.length;i++)for(let j=0;j<i;j++){ck(cmp(q(Math.abs(d-2*pop(words[i]^words[j])),d),e)<=0,"strict excluded shell");I.correlationPairs++;}
 I.greedyBanks++;I.greedyWords+=words.length;I.greedyCoveredWords+=1<<d;
 if(words.length<2){I.fallbackBanks++;return [sign(d,0),sign(d,(1<<d)-1)];}return words.map(x=>sign(d,x));
}
function hadamard(d){return Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>pop(i&j)%2?-1n:1n));}
function check(W,lam,copies,tail){let d=W[0].length,N=W.length,k=div(O,lam),rho=div(add(O,k),q(2)),L=div(O,add(O,k)),U=div(O,sub(O,k)),G=B(8*d+8),A=[],group=[];
 for(let z=0;z<copies+(tail>0?1:0);z++){let m=z<copies?N:tail;for(let j=0;j<m;j++){A.push(W[j].map((x,i)=>i===0?x+B(z)*G:x));group.push(z);}}
 I.physicalStocks++;for(let s=0;s<A.length;s++)for(let i=0;i<A.length;i++)if(i!==s&&group[s]===group[i]){
  let p=diff(A[i],A[s]),p2=norm(p),R=Z;
  for(let j=0;j<A.length;j++)if(j!==s&&j!==i){let b=diff(A[j],A[s]),z=q(dot(p,b),norm(b));if(cmp(z,R)>0)R=z;ck(cmp(z,rho)<0,"strict mandatory radial criterion");if(group[j]!==group[s]){ck(cmp(z,q(1,2))<0,"outside copy strictly below half");I.externalInterferenceChecks++;}}
  let H=cmp(R,Z)>0?div(O,mul(q(2),R)):U;if(cmp(H,U)>0)H=U;
  ck(cmp(H,L)>0,"actual query radial interval nonempty");let t=div(add(L,H),q(2)),a=t[0],b=t[1],Q=p.map(x=>a*x),DS=norm(Q);
  let Dtarget=norm(p.map((x,j)=>Q[j]-b*x));ck(DS*lam[1]**2n>Dtarget*lam[0]**2n&&Dtarget<DS,"actual bad query and target strictly improves");I.actualBadQueries++;
  for(let j=0;j<A.length;j++)if(j!==s&&j!==i){let v=diff(A[j],A[s]),DJ=norm(v.map((x,h)=>Q[h]-b*x));ck(DJ>DS,"independent actual original squared distance: no other neighbor");I.actualDistanceChecks++;}
  I.requiredArcs++;
 }
}
for(let d=1;d<=14;d++)for(let l of [q(101,100),q(5,4),q(2),q(7,2),q(25)]){let w=greedy(d,l);check(w,l,1,0);if(d<=8||w.length<=8)check(w,l,3,Math.max(0,w.length-1));}
for(let d of [4,8,16,32,64])for(let l of [q(101,100),q(3),q(100)]){let W=hadamard(d);for(let i=0;i<d;i++)for(let j=0;j<i;j++){ck(dot(W[i],W[j])===0n,"Hadamard absolute correlation zero");I.correlationPairs++;}I.hadamardBanks++;check(W,l,1,0);if(d<=16)check(W,l,2,1);}
console.log(JSON.stringify({I,assertions},null,2));