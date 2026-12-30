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

const result={banks:[],actualCarrierChecks:0,maximumVolumeTriples:0,boundedCoefficientChecks:0,actualRowNearCarrierChecks:0,actualSpanRankChecks:0,actualAnnihilatorChecks:0,integerCoefficientBoundChecks:0,residualValueBounds:0,valueSeparationChecks:0,commonMeshSeparationChecks:0,exactFibreRankChecks:0,actualTranslatedFibreChecks:0,fibreCountBoundChecks:0};
function det(M){if(!M.length)return 1n;let z=0n;for(let j=0;j<M.length;j++)z+=(j%2?-1n:1n)*M[0][j]*det(M.slice(1).map(r=>[...r.slice(0,j),...r.slice(j+1)]));return z}
function* comb(n,k,s=0,a=[]){if(!k){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
function lcm(a,b){return a/fastgcd(a,b)*b}
function dotI(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
const liftRow=p=>v(1,...p,norm(p)),rowI=(p)=>{let D=p.reduce((z,x)=>z*x.b*x.b,1n),Y=liftRow(p);return {D,Y,R:Y.map(x=>{A(D%x.b===0n,'actual cleared lift row');return x.a*(D/x.b)})}};
function pivot(R){return [...comb(5,R.length)].find(J=>det(R.map(row=>J.map(i=>row[i])))!==0n)}
const bit=a=>abs(a).toString(2).length,keys=z=>z.map(x=>x.str()).join("|");
for(let L of [4,12,40,80,160])for(let type of ["circle","line"])for(let commonMesh of [false,true])for(let mode of ["basis-zero","basis-moved"]){
 let s=dyad(L),offset=commonMesh?v(q(1,2),q(1,2),q(1,2)):v(q(1n<<B(L)),q(-(1n<<B(L))),s),radius=commonMesh?q(1,4):q(1,3),C=[];
 for(let j=-6;j<=6;j++){
    let t=q(j,16).mul(L%3===0?1:s),den=q(1).add(t.pow(2)),co=q(1).sub(t.pow(2)).div(den),si=t.mul(2).div(den),
    p=type==="circle"?add(offset,scale(v(co,si,0),radius)):add(offset,scale(v(t,t.mul(2),t.neg()),q(1,8)));
    if(type==="circle"){let e=sub(p,offset);A(e[2].eq(0)&&norm(e).eq(radius.pow(2)),'actual exact rational carrier circle')}else{A(norm(cross(sub(p,offset),v(1,2,-1))).eq(0),'actual exact rational carrier line')}
    result.actualCarrierChecks++;C.push(p)
 }
 let Ap=C.map(rowI),maxV=0n,maxD=1n,best=null;
 for(let ix of comb(C.length,3)){let G=ix.map(i=>ix.map(j=>dotI(Ap[i].R,Ap[j].R))),dd=ix.reduce((a,i)=>a*Ap[i].D**2n,1n),dg=det(G);A(dg>=0n,'actual rational exterior square');result.maximumVolumeTriples++;if(dg*maxD>maxV*dd){maxV=dg;maxD=dd;best=ix}}
 A(best!==null&&maxV>0n,'actual maximum volume rank-three carrier approximants despite conditioning');
 let B0=best.map(i=>Ap[i].R),J=pivot(B0),Mat=J.map(c=>B0.map(r=>r[c])),detM=det(Mat);
 for(let row of Ap){
    let coeff=[];for(let j=0;j<3;j++){let R=Mat.map((r,i)=>r.map((z,k)=>k===j?row.R[J[i]]:z)),lambda=q(det(R),detM),c=lambda.mul(Ap[best[j]].D).div(row.D);A(c.abs().cmp(1)<=0,'literal compact max-volume approximant coefficient');result.boundedCoefficientChecks++;coeff.push(c)}
    A(vecEq(lin0(coeff,best.map(i=>Ap[i].Y)),row.Y),'actual true carrier lift representation')
 }
 function lin0(c,rows){return rows.reduce((a,r,i)=>add(a,scale(r,c[i])),Array(rows[0].length).fill(q(0)))}
 let Dmesh=1n;
 if(commonMesh){for(let p of C)for(let x of p)Dmesh=lcm(Dmesh,x.b);Dmesh*=1n<<B(L+4)}
 let unit=commonMesh?q(1,Dmesh):s.pow(2).div(64),eta=unit.mul(8),P=[],shiftCode=[];
 for(let i=0;i<C.length;i++){
    let z1=mode==="basis-zero"?(best.includes(i)?0:i%3-1):((i*7+3)%5-2),z2=mode==="basis-zero"?0:((i*3+1)%7-3),shift=scale(v(0,z2,z1),unit),p=add(C[i],shift);
    A(norm(shift).cmp(eta.pow(2))<=0,'actual original site lies within stated carrier tube');result.actualRowNearCarrierChecks++;
    if(commonMesh)A(p.every(x=>x.cmp(0)>=0&&x.cmp(1)<=0&&Dmesh%x.b===0n),'actual common integer mesh in unit cube');
    P.push(p);shiftCode.push(z1+":"+z2)
 }
 let bits=Math.max(1,...P.flatMap(p=>p.map(x=>Math.max(bit(x.a),bit(x.b))))),Y=P.map(rowI),S=[];
 for(let i of best){let R=Y[i].R;if(pivot([...S,R]))S.push(R)}
 for(let j=0;j<5&&S.length<3;j++){let e=Array.from({length:5},(_,k)=>k===j?1n:0n);if(pivot([...S,e]))S.push(e)}
 A(S.length===3&&S.some(r=>r[0]!==0n),'actual augmented rational span rank-three meets affine key');result.actualSpanRankChecks++;
 let JJ=pivot(S),Aj=S.map(r=>JJ.map(j=>r[j])),dd=det(Aj),free=Array.from({length:5},(_,i)=>i).filter(i=>!JJ.includes(i)),forms=[];
 for(let col of free){
    let l=Array(5).fill(0n);l[col]=dd;for(let j=0;j<3;j++)l[JJ[j]]=-det(Aj.map((r,i)=>r.map((v,j0)=>j0===j?S[i][col]:v)));
    A(S.every(r=>dotI(l,r)===0n),'literal independent integer annihilator form');result.actualAnnihilatorChecks++;
    A(l.every(x=>abs(x)<=(1n<<B(24*bits+8))),'exact annihilator coefficient universal bound');result.integerCoefficientBoundChecks++;
    forms.push(l)
 }
 A(forms[0][free[0]]!==0n&&forms[1][free[1]]!==0n&&forms[0][free[1]]===0n&&forms[1][free[0]]===0n,'actual independent forms');
 let groups=new Map(),values=[[],[]];
 for(let i=0;i<Y.length;i++){
   let vv=forms.map((l,j)=>{let value=q(dotI(l,Y[i].R),Y[i].D),norm1=l.reduce((a,x)=>a+abs(x),0n);
    A(value.abs().cmp(eta.mul(q(norm1)).mul(commonMesh?64:q(1n<<B(bits)).mul(64)))<=0,'actual rational residual form in tube bound');result.residualValueBounds++;values[j].push(value);return value});
   let k=keys(vv);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i);
 }
 for(let list of values){let z=[...new Map(list.map(a=>[a.str(),a])).values()].sort((a,b)=>a.cmp(b));for(let i=1;i<z.length;i++){A(z[i].sub(z[i-1]).cmp(dyad(12*bits))>=0,'actual rational distinct residual gap');result.valueSeparationChecks++;
   if(commonMesh){A(z[i].sub(z[i-1]).cmp(q(1,Dmesh*Dmesh))>=0,'literal stronger common-mesh residual gap');result.commonMeshSeparationChecks++}
 }}
 for(let ids of groups.values()){
   for(let ix of comb(ids.length,4))for(let cols of comb(5,4)){A(det(ix.map(i=>cols.map(j=>Y[ids[i]].R[j])))===0n,'actual exact affine fibre rank at most three');result.exactFibreRankChecks++}
   if(mode==="basis-zero"){A(ids.every(i=>shiftCode[i]===shiftCode[ids[0]]),'actual exact fibre matches prescribed translated carrier');result.actualTranslatedFibreChecks++}
 }
 let upper=q(1).add(eta.mul(q(1n<<B(37*bits))).mul(1<<14)).pow(2);A(q(groups.size).cmp(upper)<=0,'actual exact fibre count below quantitative bound');result.fibreCountBoundChecks++;
 if(commonMesh){let upper0=q(1).add(eta.mul(q(Dmesh**8n)).mul(1<<14)).pow(2);A(q(groups.size).cmp(upper0)<=0,'actual common mesh fibre count');result.fibreCountBoundChecks++}
 result.banks.push({L,type,commonMesh,mode,labels:P.length,bitHeight:bits,fibres:groups.size,maxFibre:Math.max(...[...groups.values()].map(z=>z.length))})
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
