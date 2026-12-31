// Actual rational Hermite moment-curve product stock, Reed-Solomon frameproof and strict query certificates.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={alphabetBanks:0,hermiteRows:0,hermitePowerRows:0,codeBanks:0,codewords:0,agreementRows:0,physicalOrderedPairs:0,actualThirdRows:0,escapedRows:0,badQueries:0,repeatedEndpointCoords:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
const sum=a=>a.reduce(add,Z),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),diff=(a,b)=>a.map((x,i)=>x-b[i]),abs=a=>a<0n?-a:a,neg=a=>q(-a[0],a[1]);
function conv(a,b){let c=Array.from({length:a.length+b.length-1},()=>Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c;}
function poly(a,t){let z=Z;for(let i=a.length-1;i>=0;i--)z=add(mul(z,t),a[i]);return z;}
function hermite(a,b){let S=add(a,b),P=mul(a,b),f=conv(conv([sq(a),mul(q(-2),a),O],[sq(b),mul(q(-2),b),O]),[add(O,sub(mul(q(3),sq(S)),mul(q(2),P))),mul(q(2),S),O]),F=[Z,Z,O,Z,O,Z,O],H=F.map((x,i)=>sub(x,f[i]));ck(H.slice(4).every(x=>cmp(x,Z)===0),"exact Hermite cubic coefficient cancellation");ck([13,56,96,80].every((x,i)=>cmp(sq(H[i]),q(x*x))<=0),"uniform cubic coefficient bound");return {H,f};}
function P(a,Q){return[B(a*Q*Q),B(a*a*Q),B(a*a*a)];}
function stock(word,Q){return word.flatMap(a=>P(a,Q));}
function integerScale(v){let D=1n;for(let x of v)D=D/gcd(D,x[1])*x[1];return {D,Q:v.map(x=>x[0]*(D/x[1]))};}
function dist(Q,D,p){return norm(Q.map((x,i)=>x-D*p[i]));}
function bank(Q,m){let k=Math.ceil(m/2),cnt=Q**k,A=[],centers=[];
 for(let a=0;a<Q;a++){centers.push([]);for(let b=0;b<Q;b++){
  let x=q(a,Q),y=q(b,Q),{H,f}=hermite(x,y),z=H.slice(1,4).map(x=>mul(x,q(Q**3,2)));centers[a].push(z);I.hermiteRows++;
  for(let c=0;c<Q;c++){let t=q(c,Q),p=poly(f,t),R=mul(sq(sub(t,x)),sq(sub(t,y)));ck(cmp(p,R)>=0&&((c===a||c===b)?cmp(p,Z)===0:cmp(p,Z)>0),"actual Hermite margin all alphabet points");I.hermitePowerRows++;}
 }}
 I.alphabetBanks++;for(let z=0;z<cnt;z++){let a=[],u=z;for(let i=0;i<k;i++){a.push(u%Q);u=Math.floor(u/Q);}
 let word=Array.from({length:m},(_,x)=>{let v=0;for(let i=a.length-1;i>=0;i--)v=(v*x+a[i])%Q;return v;});A.push(word);}
 ck(new Set(A.map(w=>w.join(","))).size===cnt,"RS evaluators distinct");
 for(let i=0;i<cnt;i++)for(let j=0;j<i;j++){let z=A[i].reduce((s,x,h)=>s+(x===A[j][h]?1:0),0);ck(z<=k-1,"exact polynomial agreement bound");I.agreementRows++;}
 let W=A.map(w=>stock(w,Q)),lam=q(300000n*B(m)*B(Q)**4n+1n,300000n*B(m)*B(Q)**4n),seen=new Set(),pairs=[];
 if(cnt<=25){for(let s=0;s<cnt;s++)for(let i=0;i<cnt;i++)if(i!==s)pairs.push([s,i]);}
 else{let seed=7319;while(pairs.length<Math.min(500,cnt*(cnt-1))){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;let s=(seed>>>0)%cnt;seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;let i=(seed>>>0)%cnt,z=s*cnt+i;if(s!==i&&!seen.has(z)){seen.add(z);pairs.push([s,i]);}}}
 for(let [s,i] of pairs){let p=W[s],b=W[i],D=diff(b,p),A2=norm(D),Z=A[s].flatMap((x,j)=>centers[x][A[i][j]]),z=integerScale(Z),R=dist(z.Q,z.D,p);
  I.repeatedEndpointCoords+=A[s].filter((x,j)=>x===A[i][j]).length;ck(R===dist(z.Q,z.D,b),"actual real empty sphere pair equality");
  let h=q(B(Q)**2n,32n*A2),query=integerScale(Z.map((x,j)=>add(x,mul(h,q(D[j]))))),S=dist(query.Q,query.D,p),T=dist(query.Q,query.D,b);
  ck(S>T&&S*lam[1]**2n>T*lam[0]**2n,"actual strict true external bad query");
  for(let j=0;j<cnt;j++)if(j!==s&&j!==i){let escape=A[j].some((x,h)=>x!==A[s][h]&&x!==A[i][h]);ck(escape,"actual physical frameproof escape");I.escapedRows++;
   let F=A[j].reduce((z,x,h)=>z+B((x-A[s][h])**2*(x-A[i][h])**2),0n),power=dist(z.Q,z.D,W[j])-R;
   ck(F>0n&&power>=F*z.D*z.D*B(Q)**2n,"actual squared distance sphere margin");
   ck(dist(query.Q,query.D,W[j])>S,"actual original squared distance strict other non-improvement");I.actualThirdRows++;
  }I.physicalOrderedPairs++;I.badQueries++;
 }I.codeBanks++;I.codewords+=A.length;
}
for(let [Q,m] of [[3,1],[3,2],[3,3],[5,1],[5,3],[5,4],[5,5],[7,3],[7,5],[7,6],[11,3]])bank(Q,m);
console.log(JSON.stringify({I,assertions},null,2));