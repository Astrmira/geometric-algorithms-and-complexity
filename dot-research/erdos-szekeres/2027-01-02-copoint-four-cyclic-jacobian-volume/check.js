
let seed=0x165892;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function maxima(P){let M=new Map;for(let p of P)M.set(p.join(),p);let V=[...M.values()];return V.filter(p=>!V.some(q=>q.every((x,i)=>x>=p[i])&&q.some((x,i)=>x>p[i])));}
function count(P){let X=[0,...new Set(P.map(p=>p[0]).filter(x=>x>0))].sort((a,b)=>a-b),Y=[0,...new Set(P.map(p=>p[1]).filter(x=>x>0))].sort((a,b)=>a-b),N=0;for(let i=1;i<X.length;i++)for(let j=1;j<Y.length;j++)N+=(X[i]-X[i-1])*(Y[j]-Y[j-1])*Math.max(0,...P.filter(p=>p[0]>=X[i]&&p[1]>=Y[j]).map(p=>p[2]));return N;}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),Q=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[Q[0]]===d[Q[1]]||d[Q[1]]===d[Q[2]])return null;C[i][j]=Q[2];C[j][i]=Q[0];}return C;}
function compose(C,L){let n=C.length,P=[];for(let M=1;M<1<<n;M++){let Q=[[0,0,0]];for(let i=0;i<n;i++)if(M>>i&1){let E=0;for(let j=0;j<n;j++)if(i!==j&&(M>>j&1))E|=1<<C[i][j];let V=maxima(L[i].map(p=>p.map((x,r)=>E>>r&1?0:x)));Q=maxima(Q.flatMap(a=>V.map(b=>a.map((x,r)=>x+b[r]))));}P=maxima(P.concat(Q));}return P;}
function child(){if(rand(3)===0)return [[1+rand(12),1+rand(12),1+rand(12)]];return maxima(Array.from({length:1+rand(4)},()=>[1+rand(10),1+rand(10),1+rand(10)]));}

const A=(x,m)=>{if(!x)throw Error(m||'assert')};
const C=[[null,1,2,2],[0,null,2,0],[0,1,null,1],[0,1,2,null]],P0=[[9,4,0],[5,5,0],[4,0,0],[6,3,0]];A(JSON.stringify(matrix(P0).map((r,i)=>r.map((x,j)=>i===j?null:x)))===JSON.stringify(C));
let Q={integerStocks:0,inequalities:0,equality:0,degenerate:0,linearCandidates:0,linearAdmitted:0,linearCorners:0,linearVolumes:0,linearNontrivial:0};
for(let t=0;t<20000;t++){let D=C.map(()=>maxima(Array.from({length:1+rand(6)},()=>Array.from({length:3},()=>rand(11))))),U=compose(C,D),v=count(U),s=D.reduce((n,p)=>n+count(p),0);A(v>=s);Q.integerStocks++;Q.inequalities++;if(v===s)Q.equality++;if(D.some(p=>count(p)===0))Q.degenerate++;}
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a;}
class R{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero');if(b<0n){a=-a;b=-b;}let d=gcd(a,b);this.a=a/d;this.b=b/d;}add(v){return new R(this.a*v.b+v.a*this.b,this.b*v.b);}sub(v){return new R(this.a*v.b-v.a*this.b,this.b*v.b);}mul(v){return new R(this.a*v.a,this.b*v.b);}div(v){return new R(this.a*v.b,this.b*v.a);}cmp(v){let q=this.a*v.b-v.a*this.b;return q<0n?-1:q>0n?1:0;}toString(){return this.a+'/'+this.b;}}
const Z=new R(0),I=new R(1);
function det(M){let n=M.length;if(!n)return I;let d=Z;for(let j=0;j<n;j++){let v=M[0][j].mul(det(M.slice(1).map(p=>p.filter((_,i)=>i!==j))));d=j%2?d.sub(v):d.add(v);}return d;}
for(let r=0;r<5000;r++){let W=Array.from({length:3},()=>new R(2+rand(12))),H=Array.from({length:3},()=>new R(1+rand(12))),S=H.map((h,i)=>h.div(W[i])),M=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===j?I:j===(i+2)%3?S[j]:Z)),d=det(M),B=Array.from({length:3},()=>new R(1+rand(4),10)),P=S.reduce((v,x)=>v.mul(x),I);A(d.cmp(I.add(P))===0);Q.linearCandidates++;let X=[];
 for(let mask=0;mask<8;mask++){let a=[0,1,2].map(i=>mask>>i&1?B[i]:Z),rhs=a.map((v,i)=>v.add(H[(i+2)%3])),q=[0,1,2].map(j=>det(M.map((p,i)=>p.map((w,k)=>j===k?rhs[i]:w))).div(d));X.push({a,q});}
 if(X.some(({q})=>q.some((x,i)=>x.cmp(Z)<=0||x.cmp(W[i])>=0)))continue;
 Q.linearAdmitted++;let total=B.reduce((s,x)=>s.mul(x),I),Qv=total.div(d),Yv=Qv.mul(P);A(Qv.add(Yv).cmp(total)===0&&Qv.cmp(total)<0);Q.linearVolumes++;Q.linearNontrivial++;
 for(let {a,q}of X){let y=q.map((x,i)=>H[(i+2)%3].sub(S[(i+2)%3].mul(q[(i+2)%3])));for(let i=0;i<3;i++){A(q[i].sub(y[i]).cmp(a[i])===0);A(y[i].cmp(Z)>0&&y[i].cmp(W[i])<=0);A(y[(i+1)%3].cmp(H[i].sub(S[i].mul(y[i])))<=0);Q.linearCorners++;}}
}
console.log(JSON.stringify(Q,null,2));