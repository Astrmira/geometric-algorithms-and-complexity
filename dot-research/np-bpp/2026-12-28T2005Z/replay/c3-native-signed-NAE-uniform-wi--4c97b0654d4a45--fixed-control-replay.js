// Exact signed NAE regular SNS equivalence and rational positive-singular witness controls.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),sgn=x=>x<0n?-1:x>0n?1:0;
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);ok(!!d,'den');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
function det(M){let A=M.map(r=>r.slice()),n=A.length;if(!n)return 1n;let z=1n,old=1n;for(let i=0;i<n-1;i++){let p=i;while(p<n&&!A[p][i])p++;if(p===n)return 0n;if(p!==i){[A[p],A[i]]=[A[i],A[p]];z=-z}let a=A[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let x=A[j][k]*a-A[j][i]*A[i][k];ok(x%old===0n,'Bareiss exact');A[j][k]=x/old}for(let j=i+1;j<n;j++)A[j][i]=0n;old=a}return z*A[n-1][n-1]}
function kernel(M,n){let A=M.map(r=>r.map(x=>Q(x))),k=0,piv=[];for(let i=0;i<n;i++){let p=k;while(p<A.length&&!A[p][i][0])p++;if(p===A.length)continue;[A[p],A[k]]=[A[k],A[p]];let a=A[k][i];for(let j=i;j<n;j++)A[k][j]=div(A[k][j],a);for(let l=0;l<A.length;l++)if(l!==k&&A[l][i][0]){let f=A[l][i];for(let j=i;j<n;j++)A[l][j]=sub(A[l][j],mul(f,A[k][j]))}piv.push(i);k++}
 let f=Array.from({length:n},(_,i)=>i).find(i=>!piv.includes(i));if(f===undefined)return null;let x=Array.from({length:n},()=>Q(0));x[f]=Q(1);for(let [j,i]of piv.entries())x[i]=[-A[j][f][0],A[j][f][1]];for(let row of M){let z=row.reduce((s,v,i)=>add(s,mul(Q(v),x[i])),Q(0));ok(!z[0],'kernel exact') }return x.map(a=>sgn(a[0]));}
function matchings(A){let n=A.length,out=[];function rec(i,s,p){if(i===n){out.push(p);return}for(let j of A[i])if(!(s>>j&1))rec(i+1,s|1<<j,p.concat(j))}rec(0,0,[]);return out}
function term(M,p){let z=1;for(let i=0;i<p.length;i++){z*=sgn(M[i][p[i]]);for(let j=i+1;j<p.length;j++)if(p[i]>p[j])z=-z}return z}
function negRows(A,S,x){return A.flatMap((r,i)=>{let a=r.map((v,j)=>S[i][j]*x[v]);return a.every(t=>t===a[0])?[i]:[]})}
function exact(A,S){for(let x=0;x<1<<A.length;x++){let a=Array.from({length:A.length},(_,i)=>x>>i&1?1:-1);if(!negRows(A,S,a).length)return a}return null}
function matrix(A,S,rr=null,cc=null){rr=rr||A.map((_,i)=>i);cc=cc||A.map((_,i)=>i);return rr.map(i=>cc.map(v=>{let j=A[i].indexOf(v);return j<0?0n:BigInt(S[i][j])}))}
function backfill(A,S,x,rr,cc,h){let turns=0;
 while(cc.length){if(!h)h=kernel(matrix(A,S,rr,cc),cc.length);ok(h&&h.some(Boolean),'nonregular residual real kernel');let U=new Set;for(let [i,v]of cc.entries())if(h[i]){x[v]=h[i];U.add(v)}let keep=[];for(let r of rr){let s=A[r].flatMap((v,j)=>U.has(v)?[S[r][j]*x[v]]:[]);if(s.length){ok(s.includes(1)&&s.includes(-1),'literal independent NAE autarky');}else keep.push(r)}rr=keep;cc=cc.filter(v=>!U.has(v));h=null;turns++}
 return turns;
}
function weightedSingular(M,p,q){let n=M.length,L=2n;for(let j=2;j<=n;j++)L*=BigInt(j);L+=1n;let A=M.map((r,i)=>r.map((v,j)=>j===p[i]?v*L:v)),B=M.map((r,i)=>r.map((v,j)=>j===q[i]?v*L:v)),a=det(A),z=det(B),calls=2,changes=0;ok(sgn(a)===term(M,p)&&sgn(z)===term(M,q)&&sgn(a)===-sgn(z),'matching domination');for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i][j]!==B[i][j]){let old=A[i][j],v=B[i][j];A[i][j]=v;let b=det(A);calls++;changes++;if(!b)return {A,calls,changes,scaled:false};if(sgn(b)!==sgn(a)){let den=abs(a)+abs(b),num=abs(b)*old+abs(a)*v,W=A.map(r=>r.map(t=>t*den));W[i][j]=num;ok(!det(W)&&W.every((r,u)=>r.every((w,v)=>sgn(w)===sgn(M[u][v]))),'rational positive singular matrix scaled');return {A:W,calls:calls+1,changes,scaled:true}}a=b}
 throw Error('no sign crossing')}
const cyc=(n,k)=>Array.from({length:n},(_,i)=>[i,(i+1)%n,(i+k)%n]);let seed=349285;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n}
let reports=[],checks=0,yes=0,no=0,interp=0,detCalls=0,turns=0,pay=0;
for(let A of [cyc(3,2),cyc(6,2),cyc(6,3),cyc(7,3),Array.from({length:4},()=>[0,1,2,3])]){let n=A.length,PM=matchings(A),out={n,arity:A[0].length,matchings:PM.length,yes:0,no:0,positive:null};
 let patterns=A.length===3?512:120;for(let t=0;t<patterns;t++){let S=A.map((r,i)=>r.map((_,j)=>n===3?1-2*(t>>(3*i+j)&1):t===0?1:1-2*rand(2))),M=matrix(A,S),truth=exact(A,S),p=PM.find(p=>term(M,p)>0),q=PM.find(p=>term(M,p)<0);ok(Boolean(truth)===Boolean(p&&q),'NAE iff opposing perfect matching terms');checks++;
  if(t===0)out.positive={yes:!!truth,terms:PM.map(p=>term(M,p)).reduce((a,s)=>{a[s>0?0:1]++;return a},[0,0]),det:String(det(M))};
  let x=Array(n).fill(0),rr=A.map((_,i)=>i),cc=rr.slice();if(truth){yes++;out.yes++;let W=weightedSingular(M,p,q);detCalls+=W.calls;interp+=Number(W.scaled);let h=kernel(W.A,n);turns+=backfill(A,S,x,rr,cc,h);ok(!negRows(A,S,x).length,'verified exact signed NAE backfill');}
  else{no++;out.no++;turns+=backfill(A,S,x,rr.slice(1),cc,null);ok(negRows(A,S,x).length<=1,'component pays one row');pay+=negRows(A,S,x).length}
 }
 reports.push(out);
}
return {reports,checks,yes,no,interp,detCalls,turns,pay};})();
text(result);store("nae_sns_result",result);