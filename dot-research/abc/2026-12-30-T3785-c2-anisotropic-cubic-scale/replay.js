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

const R={banks:[],actualSpaces:0,actualSphere:0,actualGram:0,boxChecks:0,markIdentity:0,sameCell:0,distinctMeanSameCell:0,positiveLossSameCell:0,directions:0,supportChecks:0};
const less=(x,y)=>x.cmp(y)<0,ceilq=x=>x.a>=0n?(x.a+x.b-1n)/x.b:x.a/x.b,floorq=x=>-ceilq(x.neg());
function packing(stock,D,rootD,gamma,rootGam,k,directions){
 A(D.every((d,j)=>rootD[j].pow(2).eq(d))&&rootGam.pow(2).eq(gamma),'rational packing scales');
 let marks=[],cells=new Map(),H=0,ell=rootGam.div(8);
 for(let a of directions){
 A(a.every(x=>x.abs().cmp(1)<=0),'bounded transformed coefficients');R.directions++;
 let order=range(stock.length).sort((i,j)=>dot(a,stock[j]).cmp(dot(a,stock[i]))||i-j),z=scale(order.slice(0,k).reduce((u,i)=>add(u,stock[i]),v(...D.map(_=>0))),q(1,k));
 let za=z.map((t,j)=>t.div(rootD[j])),va=a.map((t,j)=>t.mul(rootD[j])),p=add(za,va),id=p.map(t=>floorq(t.div(ell)).toString()).join(',');
 let rec={a,z,za,va,p,order:order.slice(0,k)},other=cells.get(id);
 if(other){let ds=sub(za,other.za),dv=sub(va,other.va),dp=sub(p,other.p),loss=dot(va,ds),loss2=dot(other.va,scale(ds,q(-1)));A(loss.cmp(0)>=0&&loss2.cmp(0)>=0,'nonnegative support losses');A(norm(dp).eq(norm(ds).add(norm(dv)).add(loss.add(loss2).mul(2))),'exact mark identity');R.markIdentity++;R.sameCell++;if(!vecEq(z,other.z))R.distinctMeanSameCell++;if(loss.cmp(0)>0||loss2.cmp(0)>0)R.positiveLossSameCell++;A(loss.cmp(gamma.div(2))<=0&&loss2.cmp(gamma.div(2))<=0,'same cell additive support error');R.supportChecks+=2;}
 else{cells.set(id,rec);H++}
 marks.push(rec)
 }
 for(let u of marks){let id=u.p.map(t=>floorq(t.div(ell)).toString()).join(',');A(dot(u.a,sub(u.z,cells.get(id).z)).cmp(gamma.div(2))<=0,'one actual mean per occupied mark box');R.supportChecks++}
 return H;
}
function dirs(m){let seed=1234567;return Array.from({length:m},()=>v(...range(4).map(()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return q((seed>>>0)%33-16,16)})))}
for(let [l,P] of [[4,12],[12,40],[24,80],[48,144]]){
 let t0=dyad(l),s=dyad(P);
 for(let K of [{type:"cubic",m:3,L:[ZZ,J1,J3]},{type:"quartic",m:4,L:[ZZ,J1,Jx]},{type:"exact-horn",m:3,L:[ZZ,ZZ,J1]}]){
 let eps=t0.pow(K.m),rho=s.pow(2).mul(eps).mul(64),W=[V0,...Ds.map((M,i)=>add(M,scale(K.L[i],s)))];A(rank(W)===4&&W.every(M=>sr(M).eq(0)),'real rank4 moving system');R.actualSpaces++;
 let WI=W.map(x=>raw(x,common(x))),G=WI.map(x=>WI.map(y=>dotI(x,y))),detG=det(G);
 let values=[];
 let range0=K.type==="exact-horn"?dyad(3*l/2):t0.pow(2),range1=K.type==="exact-horn"?t0.pow(2):t0.pow(3);
 for(let k of [-3,-2,-1,1,2,3]){
 let t=t0.mul(q(k,4)),j=q(k%2,16),z;
 if(K.type==="exact-horn"){let w=t.pow(2).add(eps.mul(q(k%3,16))),y=eps.mul(q(k%3,16)).div(t);z=v(t,y,w);}
 else{let q1=t.pow(2).add(eps.mul(j)),q2=(K.type==="quartic"?t.pow(3):q(0)).add(eps.mul(q(k%3,16)));z=v(t,q1,q2)}
 let x=sx(scale(z,s)),X=v(1,...x),E=common(X),ui=raw(X,E),VV=outI(ui,ui),vv=WI.map(M=>dotI(M,VV)),aug=G.map((row,i)=>[...row,vv[i]]);aug.push([...vv,dotI(VV,VV)]);let num=det(aug),den=detG*E**4n;
 A(norm(x).eq(1),'true sphere site');R.actualSphere++;A(num>=0n&&q(num,den).cmp(rho.pow(2))<=0,'actual pointwise Gram residual bound');R.actualGram++;
 let h=x[3].add(1).div(2),ordinate=K.type==="exact-horn"?x[2]:x[1],e=x[3].sub(1).add(s.mul(ordinate).div(2)),p=v(...x.slice(0,3),e);
 let D=v(s.mul(t0).mul(4),s.mul(range0).mul(4),s.mul(range1).mul(4),rho.mul(4));
 for(let j=0;j<4;j++){A(p[j].abs().cmp(D[j].div(2))<=0,'actual sheared box coordinate');R.boxChecks++}
 values.push(p);
 }
 let D=v(s.mul(t0).mul(4),s.mul(range0).mul(4),s.mul(range1).mul(4),rho.mul(4)),rootD=v(dyad((P+l)/2).mul(2),dyad((P+(K.type==="exact-horn"?3*l/2:2*l))/2).mul(2),dyad((P+(K.type==="exact-horn"?2*l:3*l))/2).mul(2),s.mul(dyad(K.m*l/2)).mul(16)),gamma=s.pow(2).mul(eps),rootGam=s.mul(dyad(K.m*l/2));
 let H=packing(values,D,rootD,gamma,rootGam,3,dirs(26));
 R.banks.push({type:K.type,l,P,points:values.length,markCells:H});
 }
}
for(let [B,L] of [[0,4],[4,8],[8,12]]){
 let D=v(q(1),dyad(2*B),dyad(2*L),dyad(2*(L+2))),rootD=v(1,dyad(B),dyad(L),dyad(L+2)),gamma=dyad(2*L),rootGam=dyad(L),stock=range(17).map(i=>D.map((d,j)=>d.mul(q(((i*(j+3)+j*5)%17)-8,16))));
 let dd=dirs(120);for(let k=0;k<24;k++){let a=v(0,q(1,10000),q(k-12,100000),q(0));dd.push(a)}
 let H=packing(stock,D,rootD,gamma,rootGam,4,dd);R.banks.push({type:"independent-anisotropic",B,L,points:stock.length,markCells:H});
}

for(let axis of range(4)){
 let rootD=v(1,dyad(4),dyad(8),dyad(10)),D=rootD.map(t=>t.pow(2)),rootGam=dyad(20),gamma=rootGam.pow(2),ell=rootGam.div(8);
 let stock=[v(...range(4).map(j=>rootD[j].mul(ell).div(8))),v(...range(4).map(j=>rootD[j].mul(ell).div(j===axis?4:8)))];
 let dd=[v(...range(4).map(j=>j===axis?ell.div(-32).div(rootD[j]):q(0))),v(...range(4).map(j=>j===axis?ell.div(32).div(rootD[j]):q(0)))];
 let H=packing(stock,D,rootD,gamma,rootGam,1,dd);A(H===1,'distinct means with positive support loss in same anisotropic grid');R.banks.push({type:"nontrivial-mark-collision",axis,points:2,markCells:H});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));