"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),X0=v(1,0,0,0,1),x0=v(0,0,0,1),N=v(0,0,0,0,1);
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),U=[E[1],E[2],E[3]],V0=out(X0,X0),DV=v0=>add(out(X0,v0),out(v0,X0)),Ds=U.map(DV),jet=[V0,...Ds];
function pv(X){return sub(X,scale(X0,dot(X,X0).div(2)))}
function comp(M){return E.flatMap(a=>E.map(b=>dot(M,out(pv(a),pv(b)))))}
function proj0(M){return jet.reduce((s,a)=>add(s,scale(a,dot(M,a).div(norm(a)))),Array(25).fill(q(0)))}
function lift(v0){let J=add(out(v0,v0),DV(scale(N,q(-1,2))));return sub(J,proj0(J))}
function sx(u){let d=q(1).add(norm(u).div(4)),h=q(1).div(d);return v(...scale(u,h),h.mul(2).sub(1))}
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}

const J1=lift(U[0]),J2=lift(U[1]),J3=lift(U[2]),Jx=add(out(U[0],U[1]),out(U[1],U[0])),ZZ=Array(25).fill(q(0));
const kinds=[{name:"regular",L:[J1,J2,J3],m:1},{name:"quadratic",L:[ZZ,J2,J3],m:2},{name:"cubic",L:[ZZ,J1,J3],m:3},{name:"quartic",L:[ZZ,J1,Jx],m:4},{name:"rankone-horn",L:[ZZ,ZZ,J1],m:3}];
function common(a){return a.reduce((D,z)=>D/fastgcd(D,z.b)*z.b,1n)}
function raw(a,D){return a.map(z=>{A(D%z.b===0n,'common denominator');return z.a*(D/z.b)})}
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(!n)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[k],a[i]]=[a[i],a[k]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss');a[i][j]=z/d}a[i][k]=0n}d=p}return s*a[n-1][n-1]}
const outI=(a,b)=>a.flatMap(x=>b.map(y=>x*y)),dotI=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),T=v3=>v(0,...v3,0);


let R={banks:[],shortClique:0,conflictClique:0,independentPairs:0,crossings:0,gapBounds:0,lambdaBounds:0,sameColor:0,actualSpaces:0,actualSphere:0,actualGram:0,actualGraph:0,actualSpacing:0,actualPairs:0,actualSigns:0,actualCrossings:0,shallowExpected:0};
const min=(a,b)=>a.cmp(b)<=0?a:b,lerp=(a,b,t)=>a.mul(q(1).sub(t)).add(b.mul(t)),chord=(P,Q,x)=>lerp(P[1],Q[1],x.sub(P[0]).div(Q[0].sub(P[0])));
function check4(P,e,actual=false){let [p1,p2,p3,p4]=P,[a,b,c]=[p2[0].sub(p1[0]),p3[0].sub(p2[0]),p4[0].sub(p3[0])],left=chord(p1,p3,p2[0]).sub(p2[1]),right=chord(p2,p4,p3[0]).sub(p3[1]);
 A(min(min(a,b),c).pow(2).cmp(e.mul(16))>=0,'separated true t gaps');A(left.cmp(a.mul(b).div(2))>=0&&left.cmp(a.mul(b).mul(2))<=0&&right.cmp(b.mul(c).div(2))>=0&&right.cmp(b.mul(c).mul(2))<=0,'true crossing height differences ~ adjacent gap products');R.gapBounds+=2;
 let theta=left.div(left.add(right)),x=p2[0].add(theta.mul(b)),le=x.sub(p1[0]).div(a.add(b)),lf=x.sub(p2[0]).div(b.add(c)),dl=le.sub(lf);A(chord(p1,p3,x).eq(chord(p2,p4,x))&&theta.cmp(0)>0&&theta.cmp(1)<0,'true interior crossing');R.crossings++;
 A(dl.eq(q(1).sub(theta).mul(a).div(a.add(b)).add(theta.mul(c).div(b.add(c))))&&dl.cmp(min(a,c).div(b).mul(8))<=0,'actual noisy-parabola fraction bound');R.lambdaBounds++;
 if(actual)R.actualCrossings++;
 return {le,lf,dl}
}
for(let bits of [4,20,80,200]){
 let e=dyad(2*bits),l=dyad(bits).mul(8),n=20;
 for(let i=0;i<n;i++){let a=l.mul(i%3+1),b=l.mul(dyad((i%4)*bits).b),c=l.mul(i%5+1),t=[q(0),a,a.add(b),a.add(b).add(c)],P=t.map((x,j)=>v(x,x.pow(2).add(e.mul(q((i+j)%3-1,8)))));check4(P,e);}
 R.banks.push({type:"abstract-noisy",bits,n});
}
// strict same-residual-endpoint-colour crossing with arbitrary actual line score
let e=q(1,16),P=[v(0,0),v(4,q(16).add(e)),v(5,q(25).sub(e)),v(9,81)],w=check4(P,e),gamma=q(1,4),he=[q(0),q(0),q(8),q(8)],d=gamma.mul(2).div(w.dl.mul(8));
A(d.abs().cmp(1)<=0,'bounded noise coefficient');
function solve3(M,b){let a=M.map((r,i)=>[...r,b[i]]);for(let c=0;c<3;c++){let j=c;while(j<3&&a[j][c].eq(0))j++;A(j<3,'invertible convex triple');[a[c],a[j]]=[a[j],a[c]];a[c]=scale(a[c],q(1).div(a[c][c]));for(let i=0;i<3;i++)if(i!==c)a[i]=sub(a[i],scale(a[c],a[i][c]));}return a.map(r=>r[3]);}
let yy=range(4).map(i=>gamma.mul(i%2===0?1:-1).sub(d.mul(he[i]))),coef=solve3(P.slice(0,3).map(p=>v(1,...p)),yy.slice(0,3));
for(let i=0;i<4;i++){let score=dot(coef,v(1,...P[i])).add(d.mul(he[i]));A(score.eq(gamma.mul(i%2===0?1:-1)),'two crossing pair traces with identical endpoint bins');R.sameColor++}
// actual sparse quartic sphere stock and exact all-pair controls at small enough explicit gamma
for(let [bits,sbits,n] of [[12,30,8],[24,60,12],[40,100,16]]){
 let t0=dyad(bits),e=t0.pow(4),gap=t0.pow(2).mul(16),s=dyad(sbits),W=[V0,Ds[0],add(Ds[1],scale(J1,s)),add(Ds[2],scale(Jx,s))],WI=W.map(x=>raw(x,common(x))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G),rho=s.pow(2).mul(e).mul(16),c0=s.pow(2).div(16),eta=gap.pow(4).div(4),gamma=c0.mul(eta).div(16),X=[],p=[],tt=[];
 A(rank(W)===4&&W.every(x=>sr(x).eq(0)),'actual moving W');R.actualSpaces++;
 for(let i=0;i<n;i++){
 let t=gap.mul(i+1),no=gap.pow(4).mul(q(i%3-1,1024)),z=v(t,t.pow(2).add(no),t.pow(3).sub(no)),x=sx(scale(z,s)),h=x[3].add(1).div(2),E=x[3].sub(1).add(s.mul(x[1]).div(2)),actualT=x[0].div(s),actualQ=x[1].div(s),XX=v(1,...x),Pden=common(XX),ui=raw(XX,Pden),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((r,j)=>[...r,vv[j]]);aug.push([...vv,dotI(VV,VV)]);let del2=q(det(aug),detG*Pden**4n);
 A(norm(x).eq(1)&&del2.cmp(0)>=0&&del2.cmp(rho.pow(2))<=0,'true sphere full Gram layer');R.actualSphere++;R.actualGram++;
 A(actualQ.sub(actualT.pow(2)).abs().cmp(e)<=0&&E.abs().cmp(rho)<=0,'actual noisy parabola and bounded radial error');R.actualGraph+=2;
 if(i>0){A(actualT.sub(p[i-1][0]).cmp(gap.div(2))>=0,'actual physical key gap >> sqrt epsilon');R.actualSpacing++}
 X.push(x);p.push(v(actualT,actualQ));tt.push(t);
 }
 let witnesses=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let a=tt[i],b=tt[j],n1=c0.mul(a).mul(b).mul(a.add(b)).mul(2).div(s),n2=c0.mul(q(1).sub(a.pow(2).add(a.mul(b).mul(4)).add(b.pow(2)))).div(s),n3=c0.mul(a.add(b)).mul(2).div(s),plus=q(1,4),minus=c0.mul(eta.sub(a.pow(2).mul(b.pow(2)))),n4=plus.add(minus).div(2),k=plus.sub(minus).div(2),normal=v(n1,n2,n3,n4);
 A(norm(normal).cmp(1)<=0&&n4.add(k).cmp(0)>0,'literal bounded physical ball');let hit=[];
 for(let h=0;h<n;h++){let f=dot(normal,X[h]).sub(k);A(f.abs().cmp(gamma)>=0,'actual physical pair separation');if(f.cmp(0)>0)hit.push(h);R.actualSigns++}
 A(JSON.stringify(hit)===JSON.stringify([i,j]),'literal all-pair physical trace at indicated high U');R.actualPairs++;witnesses.push({i,j});
 }
 // projected chord controls on true actual keys
 for(let i=0;i<n-3;i++){let j=i+1,k=i+2,l=n-1;check4([p[i],p[j],p[k],p[l]],e,true);}
 // exact expected witness retention for all true pairs (sample 1/L)
 for(let L of [2,3,5,8]){let prob=q(1,L).pow(2).mul(q(L-1,L).pow(L-2));A(prob.mul(q(L*L)).cmp(q(1,8))>=0,'standard shallow-pair sampling probability');R.shallowExpected++;}
 R.banks.push({type:"actual-sparse-quartic",bits,sbits,n,allPairs:witnesses.length});
}

let seed=31,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k};
for(let M of [1,2,4,8,16,32])for(let count of [2,3,7,15,31,63,127])for(let variant=0;variant<10;variant++){
 let bins=[],b=0;while(bins.length<2*count){let z=Math.min(1+rnd(M),2*count-bins.length);for(let j=0;j<z;j++)bins.push(b);b+=1+rnd(3);}
 let short=range(count).some(i=>bins[i+count]-bins[i]<=1);
 if(short){A(count<=2*M+1,'short crossing clique bounded by occupancy');R.shortClique++;continue}
 let conflict=(i,j)=>[bins[i],bins[i+count]].some(a=>[bins[j],bins[j+count]].some(b=>Math.abs(a-b)<=1));let kept=[];
 for(let i=0;i<count;i++)if(kept.every(j=>!conflict(i,j)))kept.push(i);
 A(count<=(6*M+1)*kept.length,'conflict graph greedy positive fraction');R.conflictClique++;
 for(let i=0;i<kept.length;i++)for(let j=i+1;j<kept.length;j++){A(!conflict(kept[i],kept[j]),'actual bin separation in subclique');R.independentPairs++}
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));