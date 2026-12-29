"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}




function pop(x){let s=0;while(x){x&=x-1;s++}return s;}
function detB(A){let T=A.map(x=>x.slice()),d=1n,sgn=1n,n=T.length;for(let i=0;i<n-1;i++){let j=i;while(j<n&&T[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[T[i],T[j]]=[T[j],T[i]];sgn=-sgn}let p=T[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)T[r][c]=(T[r][c]*p-T[r][i]*T[i][c])/d;for(let r=i+1;r<n;r++)T[r][i]=0n;d=p}return sgn*T[n-1][n-1]}
function null4(A){return Array.from({length:5},(_,i)=>detB(A.map(r=>r.filter((_,j)=>j!==i)))*(i%2?-1n:1n))}
function combB(n,r,f){let a=[];function g(i){if(a.length===r){f(a.slice());return}for(let j=i;j<=n-(r-a.length);j++){a.push(j);g(j+1);a.pop()}}g(0)}
function dotB(a,b){return a.reduce((s,v,i)=>s+v*b[i],0n)}
function scores(P,w){let pos=0,zero=0;for(let i=0;i<P.length;i++){let z=dotB(P[i],w);if(z>0n)pos|=1<<i;if(z===0n)zero|=1<<i}return {pos,zero,w}}
function candidates(X){const P=X.map(p=>[...p.map(BigInt),1n,p.reduce((s,v)=>s+BigInt(v)**2n,0n)]),O=[];
 combB(P.length,4,I=>{let w=null4(I.map(i=>P[i]));assert(w[4]!==0n);if(w[4]>0n)w=w.map(x=>-x);let g=scores(P,w);assert(pop(g.zero)===4);O.push(g)});
 combB(P.length,3,I=>{let w=null4(I.map(i=>P[i]).concat([[0n,0n,0n,0n,1n]]));assert(w.some(x=>x!==0n)&&w[4]===0n);let g=scores(P,w);assert(pop(g.zero)===3);O.push(g,scores(P,w.map(x=>-x)))});
 return O;
}


const certs=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]]}];

const ONE=q(1),ZERO=q(0),eps=p2(-42),micro=p2(-110),t=25;
const L=15174696,QIDX=18,X=certs[0].points,base=X.map(p=>p.map(x=>q(x))),q0=base[QIDX],HEAVY=base.map((x,i)=>((L>>i)&1)?null:sub(x,q0)).filter(x=>x!==null);
function cr(a,b){return [a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))]}
function vmax(a){return max(...a.map(x=>x.abs()))}
function rot(v,i){const perms=[[0,1,2],[1,2,0],[2,0,1],[1,0,2],[2,1,0],[0,2,1]],p=perms[i%6],s=[1,(i&1)?-1:1,(i&2)?-1:1];return p.map((j,k)=>v[j].mul(s[k]))}
function h(n,i){return HEAVY.filter(d=>dot(n,rot(d,i)).sign()>0).length}
let seed=98765;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
const Q0=[];for(let i=0;i<24;){let v=[rnd()%61-30,rnd()%61-30,rnd()%61-30];if(!Q0.some(x=>x.every((z,j)=>z===v[j]))){Q0.push(v);i++}}
function getOuter(B,extra){
 const Q=Q0.slice(0,B).map(v=>v.map(z=>q(z))),marks=Q.map((p,i)=>({p,i,extra:false}));
 for(let j=0;j<extra;j++){let i=j,d=sub(base[3],q0),p=add(Q[i],scale(rot(d,i),eps));marks.push({p,i,extra:true})}
 return {Q,marks,edited:new Set(Array.from({length:extra},(_,i)=>i))};
}
function witness(B,extra){
 const {Q,marks,edited}=getOuter(B,extra);let chosen=null,checked=0,faceChecks=0;
 let grid=[0,1,-1,2,-2,4,-4,8,-8,16,-16,32,-32,64,-64,128,-128];
 // start with midpoints and then successive bounded rational face grids
 for(let scale0 of [q(1),q(1,4),q(4),q(16),q(64)]){if(chosen)break;
 for(let i=0;i<B&&!chosen;i++)for(let j=i+1;j<B&&!chosen;j++){
    if(edited.has(i)||edited.has(j))continue;
    let a=Q[i],b=Q[j],d=sub(b,a),mid=scale(add(a,b),q(1,2)),u=cr(d,[ONE,ZERO,ZERO]);if(vmax(u).sign()===0)u=cr(d,[ZERO,ONE,ZERO]);let v=cr(d,u);
    u=scale(u,ONE.div(vmax(u)));v=scale(v,ONE.div(vmax(v)));
    for(let A of grid)for(let C of grid){if(chosen)break;
       let c=add(mid,add(scale(u,scale0.mul(A)),scale(v,scale0.mul(C)))),ri=norm2(sub(c,a));checked++;
       if(!marks.every((m,k)=>k===i||k===j||norm2(sub(c,m.p)).cmp(ri)>0))continue;faceChecks++;
       assert(ri.eq(norm2(sub(c,b)))&&ri.sign()>0);
       let ni=sub(c,a),nj=sub(c,b),H=h(ni,i)+h(nj,j);assert(h(ni,i)<=11&&h(nj,j)<=11);
       if(H>=12){chosen={i,j,A,C,scale0:scale0.str(),c,ri,H,hi:h(ni,i),hj:h(nj,j),d};break}
    }
 }}
 assert(chosen,"solid-angle existence sample should find mixed facet");
 const {i,j,c,ri,d}=chosen,na=sub(c,Q[i]),nb=sub(c,Q[j]),d2=norm2(d);
 assert(dot(na,d).eq(d2.div(2))&&dot(nb,d).eq(d2.div(-2))&&norm2(na).eq(norm2(nb)),"equal actual facet angular Jacobian");
 const ji=dot(na,d).pow(2).div(d2.mul(ri.pow(3))),jj=dot(nb,d).pow(2).div(d2.mul(ri.pow(3)));assert(ji.eq(jj));
 let all=[],selected=[];
 for(let i=0;i<B;i++)for(let k=0;k<24;k++){let heavy=((L>>k)&1)===0,n=heavy?t:1,p=add(Q[i],scale(rot(sub(base[k],q0),i),eps));
    for(let u=0;u<n;u++){let P=add(p,scale(rot([micro.mul(u),micro.mul(2*u),micro.mul(3*u)],i),eps));all.push({P,i,k});if((k===QIDX)||(edited.has(i)&&k===3))selected.push(P);}
 }
 assert(selected.length===marks.length);
 let min=null,pre=0;for(let x of all){let z=ri.sub(norm2(sub(x.P,c)));if(z.sign()>0){pre++;if(min===null||z.cmp(min)<0)min=z}}
 let rad=ri.sub(min.div(2)),hits=0;for(let x of all)if(rad.sub(norm2(sub(x.P,c))).sign()>0)hits++;
 for(let p of selected)assert(rad.sub(norm2(sub(p,c))).sign()<0,"miss all T marks");
 assert(hits===pre&&hits>=12*t,"actual mixed ball defeats all selected marks");
 return {B,extra,T:marks.length,u:B-extra,outerCenters:Q.map(p=>p.map(q=>q.str())),checked,faceChecks,pair:[i,j],facetQuery:{center:c.map(q=>q.str()),outerRadius2:ri.str(),sameAngularJacobianSquared:ji.str(),strictMixedRadius2:rad.str()},hi:chosen.hi,hj:chosen.hj,labels:all.length,hits,highThreshold:11*t+6,lowerFormula:Math.ceil((26*B-11)/24)};
}
function coneControl(B){
 let {Q}=getOuter(B,0),count=0,faces=0,unique=0,antipodal=0;
 for(let k=0;k<120;k++){
   let n=[q(rnd()%201-100),q(rnd()%201-100),q(rnd()%201-100)];if(vmax(n).sign()===0)continue;
   if(Q.some((x,i)=>Q.some((y,j)=>i!==j&&dot(n,sub(x,y)).sign()===0)))continue;
   if(Array.from({length:B},(_,i)=>i).some(i=>HEAVY.some(d=>dot(n,rot(d,i)).sign()===0)))continue;
   for(let i=0;i<B;i++){assert(h(n,i)+h(scale(n,q(-1)),i)===13);antipodal++}
   let noBoundary=0;
   for(let i=0;i<B;i++){let a=Q[i],r=null;for(let j=0;j<B;j++)if(i!==j){let d=sub(Q[j],a),v=dot(n,d);if(v.sign()>0){let w=norm2(d).div(v.mul(2));if(r===null||w.cmp(r)<0)r=w}}
      if(r===null){noBoundary++;continue;}
      let c=add(a,scale(n,r)),r2=norm2(sub(c,a));assert(Q.every(p=>norm2(sub(c,p)).cmp(r2)>=0));faces++;
   }assert(noBoundary===1,"recession cones partition generic ray sphere");unique++;count++;
 }
 return {B,directions:count,faces,uniqueMaxChecks:unique,antipodalChecks:antipodal};
}
const out={witnesses:[witness(6,0),witness(10,0),witness(18,1)],cone:coneControl(12)};
console.log(JSON.stringify(out));
