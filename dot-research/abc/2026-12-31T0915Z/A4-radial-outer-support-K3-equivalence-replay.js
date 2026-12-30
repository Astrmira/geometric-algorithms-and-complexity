/* Actual shared-site R3 K3 twenty-one-site eight-support lower, exact rational. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
abs(){return this.a<0n?this.neg():this}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),q(0)),norm=p=>dot(p,p),mul=(a,s)=>a.map(x=>x.mul(s)),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),assert=x=>{if(!x)throw Error("assert")};

/* Exact parametric four-cluster A4 R3 construction. */
const centers=[[q(10),q(0),q(0)],[q(10),q(2),q(0)],[q(10),q(0),q(2)],[q(9),q(1,2),q(1,2)]],
edges=[{name:"AB",a:0,b:1,cl:0,n:[q(1),q(1,100),q(3)],dual:1},{name:"BC",a:1,b:2,cl:1,n:[q(1),q(-3),q(-299,100)],dual:1},{name:"CA",a:2,b:0,cl:2,n:[q(1),q(3),q(-1,100)],dual:0},{name:"DA",a:3,b:0,cl:0,n:[q(1),q(1,100),q(197,100)],dual:1},{name:"DB",a:3,b:1,cl:1,n:[q(1),q(-98,100),q(-96,100)],dual:0},{name:"CD",a:2,b:3,cl:2,n:[q(1),q(198,100),q(-1,100)],dual:1}];
function cross(a,b){return [a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))]}
const direction=centers.map((_,i)=>{let L=edges.filter(r=>r.b===i).map(r=>r.n),e=L.length===2?cross(L[0],L[1]):[q(0),L[0][2],L[0][1].neg()];let max=e.map(x=>x.abs()).reduce((a,b)=>a.cmp(b)>0?a:b);e=mul(e,q(1).div(max));let w=[q(1),q(0),q(0)].map((x,j)=>x.sub(e[j].mul(e[0]).div(norm(e))));assert(dot(e,w).a===0n&&L.every(r=>dot(r,e).a===0n&&dot(r,w).cmp(1)===0));return{e,w}});

const base=edges.map(r=>{let beta=dot(r.n,centers[r.b]),Q=[r.n[1].mul(2).sub(r.n[2]),r.n[2].mul(2)];assert(beta.cmp(q(401,100))>0&&beta.cmp(q(101,10))<0);
 for(let i=0;i<4;i++)if(i!==r.b){let d=dot(r.n,centers[i]).sub(beta);assert(d.abs().cmp(q(1,200))>=0&&(d.a<0n)===(i===r.a))}
 return {...r,beta,Q,qn:mul(Q,q(1).div(beta))}});
const exactBase=[];for(let r of base)for(let s of base){let d=dot(r.Q,s.Q),f=dot(r.qn,s.qn).mul(2).sub(norm(r.qn));if(r.cl!==s.cl)assert(d.cmp(q(-39,10))<0);else assert(f.abs().cmp(q(7,100))>0&&(f.a>0n)===!(r.name==="BC"&&s.name==="DB"));exactBase.push({r:r.name,s:s.name,tangentDot:String(d),normalizedScore:String(f)})}
function intPt(p){let D=p.reduce((x,y)=>x/G(x,y.b)*y.b,1n);return {v:p.map(x=>x.a*(D/x.b)),d:D}}
function idot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function sign(u,v){return 2n*u.d*idot(u.v,v.v)-v.d*idot(u.v,u.v)}

function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function det4(a,b,c,d){let t=0n;for(let j=0;j<4;j++){let z=[b,c,d].map(v=>v.filter((_,k)=>k!==j));t+=(j%2?-1n:1n)*a[j]*det3(...z)}return t}
function lowerMass(p0,c,m){let Q=p0.map(p=>{let X=p[0],Y=p[1].div(2),Z=p[2].div(2).add(p[1].div(4));return intPt([Y.div(c),Z.div(c),q(1).add(X),X]).v});let XY=Q.map(p=>[p[0],p[1],p[3]]),n=Q.length,best=-1,tri=null,cert=null,faces=0,comparisons=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=det3(XY[i],XY[j],XY[k]);if(!a)continue;let sg=a>0n?1n:-1n,good=true;for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){comparisons++;if(det4(Q[i],Q[j],Q[k],Q[l])*sg>0n){good=false;break}}if(!good)continue;faces++;let inside=[];for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){if(det3(XY[i],XY[j],XY[l])*sg>0n&&det3(XY[j],XY[k],XY[l])*sg>0n&&det3(XY[k],XY[i],XY[l])*sg>0n)inside.push(l)}if(inside.length>best){best=inside.length;tri=[i,j,k];cert=inside}}
 return {faces,comparisons,best,tri,cert,normalized:String(q(best,n)),required:String(q(3*(3*m-1),4*m).sub(2))}}
function radialControl(C,L){const B=C.map(u=>mul(u,q(1).div(norm(u)))),charts=B.map(b=>[b[1].div(b[0]),b[2].div(b[0]),q(1).div(b[0])]),tri=L.tri;
 const cr=(a,b,c)=>b[0].sub(a[0]).mul(c[1].sub(a[1])).sub(b[1].sub(a[1]).mul(c[0].sub(a[0])));
 const [a,b,c]=tri.map(i=>charts[i]),D=cr(a,b,c);assert(D.a!==0n);
 const bary=p=>[cr(p,b,c).div(D),cr(a,p,c).div(D),cr(a,b,p).div(D)];
 const plane=p=>sum(bary(p).map((l,i)=>l.mul(charts[tri[i]][2])));
 const beta=plane([q(0),q(0)]),alpha=[plane([q(1),q(0)]).sub(beta),plane([q(0),q(1)]).sub(beta)],A=[beta,...alpha],center=mul(A,q(1,2)),r2=norm(center);
 let buried=[],radial=0,ball=0;for(let i=0;i<C.length;i++){let b=B[i],p=charts[i],h0=plane(p);assert(h0.cmp(p[2])<=0&&dot(A,b).cmp(1)<=0);
 let out=norm(C[i].map((x,j)=>x.sub(center[j]))).sub(r2);assert(out.a>=0n);ball++;
 if(tri.includes(i)){assert(out.a===0n&&dot(A,b).cmp(1)===0&&dot(A,mul(b,q(101,100))).cmp(1)>0);radial++;continue}
 let lam=bary(p);if(lam.every(x=>x.a>0n)){assert(h0.a>0n&&h0.cmp(p[2])<0);let t=p[2].div(h0),w=lam.map((x,j)=>x.mul(charts[tri[j]][2]).div(h0));assert(sum(w).cmp(1)===0);let z=[0,1,2].map(j=>sum(w.map((x,k)=>x.mul(B[tri[k]][j]))));assert(z.every((x,j)=>x.cmp(b[j].mul(t))===0));assert(t.cmp(1)>0&&out.a>0n);buried.push(i)}
 }
 assert(buried.length===L.best&&radial===3);
 return {radial,buried:buried.length,ballChecks:ball,triangle:tri,plane:A.map(String),sphereCenter:center.map(String),r2:String(r2)};
}
function check(m){let C=[],V=[],affine=[],p0=[],meta=[],h=q(1,1000000*m),tol=q(1,1000000),c=q(1000);
 for(let i=0;i<4;i++)for(let j=0;j<m;j++){let {e,w}=direction[i],t=h.mul(j),p=centers[i].map((x,k)=>x.add(e[k].mul(t)).add(w[k].mul(t).mul(t)));p0.push(p);let X=p[0],Y=p[1].div(2),Z=p[2].div(2).add(p[1].div(4));let B=[X,Y.div(c),Z.div(c)].map(x=>x.div(q(1).add(X)));C.push(mul(B,q(1).div(norm(B))))}
 for(let r of edges)for(let j=0;j<m;j++){let {e,w}=direction[r.b],t=h.mul(j),n=r.n.map((x,k)=>x.sub(e[k].mul(t).mul(2).div(norm(e)))),beta=dot(n,centers[r.b]).sub(t.mul(t)).add(h.mul(h).div(2));assert(beta.cmp(4)>0&&beta.cmp(11)<0);
 let a=n[0].div(beta),b=n[1].mul(2).sub(n[2]).div(beta),d=n[2].mul(2).div(beta);let T=[q(1).add(a).div(2),c.mul(b).div(2),c.mul(d).div(2)];V.push(T);affine.push({n,beta,r,j});meta.push({name:r.name,j,n:n.map(String),beta:String(beta)});
 }
 let k=C.length,P=C.concat(V).map(intPt),N=P.length,cm=Array(N).fill(0n),rm=Array(N).fill(0n),pairFailures=0;
 assert(new Set(P.map(p=>p.v.join(",")+"/"+p.d)).size===N);
 for(let r=0;r<affine.length;r++)for(let s=0;s<k;s++){let R=affine[r],S=Math.floor(s/m);let expect=!(S===R.r.a||(S===R.r.b&&s%m===R.j)),v=dot(R.n,p0[s]).sub(R.beta);assert(v.a!==0n&&(v.a>0n)===expect)}
 let types=[0,0,0,0],counts=[0,0,0,0],outerClassLoads={};
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  let s=sign(P[i],P[j]),a=i<k,b=j<k,expected;
  if(a&&b)expected=true;
  else if(a&&!b){let S=Math.floor(i/m),R=affine[j-k];expected=!(S===R.r.a||(S===R.r.b&&i%m===R.j))}
  else if(!a&&b)expected=false;
  else{let R=affine[i-k].r,S=affine[j-k].r;expected=R.cl===S.cl&&!(R.name==="BC"&&S.name==="DB")}
  assert(s!==0n&&(s>0n)===expected);let typ=(a?0:2)+(b?0:1);types[typ]++;
  if(s>0n){counts[typ]++;cm[i]|=1n<<BigInt(j);rm[j]|=1n<<BigInt(i)}
 }
 const all=(1n<<BigInt(N))-1n,miss=[];
 assert((cm[0]|cm[m]|cm[2*m])===all);
 for(let i=0;i<N;i++)for(let j=i;j<N;j++){let f=all^(cm[i]|cm[j]);assert(f);pairFailures++;if(m<=3){let z=0;while(!(f>>BigInt(z)&1n))z++;miss.push([i,j,z])}}
 const coreMask=(1n<<BigInt(k))-1n;let dualMask=0n;for(let i=0;i<affine.length;i++)if(affine[i].r.dual)dualMask|=1n<<BigInt(i+k);function pop(m){let k=0;while(m){m&=m-1n;k++}return k}
 let primal=rm.map(r=>pop(r&coreMask)),dual=cm.map(c=>pop(c&dualMask));
 assert(primal.every(v=>v>=3*m-1)&&dual.every(v=>v<=3*m-1));
 assert(primal.slice(0,k).every(v=>v===4*m)&&primal.slice(k).every(v=>v===3*m-1));assert(dual.slice(0,k).every(v=>v===3*m-1));
 let strengthened=null;
 if(m>=4&&m<=12){let L=lowerMass(p0,c,m),tri=L.tri,inside=new Set(L.cert),rows=[];
 for(let i=0;i<3;i++){let a=tri[(i+1)%3],b=tri[(i+2)%3],f=all^(cm[a]|cm[b]);assert(f);let z=0;while(!(f>>BigInt(z)&1n))z++;assert(z>=k&&(cm[tri[i]]>>BigInt(z)&1n));rows.push(z)}
 let ints=coreMask;for(let z of rows)ints&=rm[z];let omitted=rows.map(z=>coreMask^(rm[z]&coreMask)),os=omitted.reduce((s,x)=>s+pop(x),0),union=pop(omitted.reduce((s,x)=>s|x,0n)),v=pop(ints);
 assert(os-union>=3);
 for(let i=0;i<k;i++)if(ints>>BigInt(i)&1n)assert(inside.has(i));
 let B=q(L.best,k),T=q(3,k),delta=q(m+1,k),g=q(3*(3*m-1),k);
 assert(B.cmp(q(1).sub(delta.mul(3)).add(T))>=0&&g.cmp(q(2).add(B).sub(T))<=0);
 assert(delta.mul(L.best+6).cmp(q(2).add(T.mul(2)))>=0);
 strengthened={tri,rows,intersection:v,omittedSum:os,omittedUnion:union,overlap:os-union,B:String(B),T:String(T),delta:String(delta),gap:String(g),upper:String(q(2).add(B).sub(T))};
 }
 let radial=radialControl(C,lowerMass(p0,c,m));return {radial,strengthened,m,sites:N,affineSigns:k*affine.length,signTypes:types,positiveTypes:counts,exactCoverageSigns:N*N,pairFailures,primalRows:N,dualColumns:N,K:3,W:String(q(4*m,3*m-1)),gap:String(q(3*(3*m-1),4*m)),lowerMass:m<=12?lowerMass(p0,c,m):undefined,small:m<=3?{meta,core:C.map(p=>p.map(String)),outer:V.map(p=>p.map(String)),rows:rm.map(String),cols:cm.map(String),miss,primal,dual}:undefined};
}
/* Six-row direct downward chart control with overlap equal to T. */
const tri=[[q(0),q(0),q(0)],[q(1),q(0),q(0)],[q(0),q(1),q(0)],[q(1,3),q(1,3),q(1,10)]],weight=[q(1,10),q(2,10),q(3,10),q(4,10)],values=[[q(1),q(-1,10),q(-1,10)],[q(-1,10),q(1),q(-1,10)],[q(-1,10),q(-1,10),q(1)]];
let synthetic=[];for(let i=0;i<3;i++){let v=values[i];let row=tri.map(([x,y,h])=>v[0].add(v[1].sub(v[0]).mul(x)).add(v[2].sub(v[0]).mul(y)).sub(h));assert(row[3].a>0n);let omit=sum(weight.filter((_,j)=>row[j].a<=0n));synthetic.push({row:row.map(String),omit:String(omit)})}
let T=sum(weight.slice(0,3)),missSum=sum(synthetic.map((_,i)=>T.sub(weight[i])));assert(missSum.cmp(T.mul(2))===0);// Independent balls containing source, exact inversion of an ordinary sphere strictly enclosing 0.
const sphereCenter=[q(1,2),q(-1,3),q(1,4)],radius=q(2),D=radius.mul(radius).sub(norm(sphereCenter));assert(D.a>0n);
let sphereChecks=0;for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){let s=q(i,5),t=q(j,5),den=q(1).add(s.mul(s)).add(t.mul(t)),n=[s.mul(2).div(den),t.mul(2).div(den),q(1).sub(s.mul(s)).sub(t.mul(t)).div(den)];assert(norm(n).cmp(1)===0);let u=sphereCenter.map((x,k)=>x.add(radius.mul(n[k]))),b=mul(u,q(1).div(norm(u))),val=D.mul(norm(b)).add(dot(sphereCenter,b).mul(2));assert(val.cmp(1)===0);let v=mul(b,q(101,100));assert(D.mul(norm(v)).add(dot(sphereCenter,v).mul(2)).cmp(1)>0);sphereChecks++}
// A two-face lower graph h=3+max(x,0), exact intersection of two balls through source.
const As=[[q(3),q(0),q(0)],[q(3),q(1),q(0)]],V=[];for(let x=-2;x<=2;x++)for(let y=0;y<=4;y++){let h=q(3+Math.max(x,0)),b=[q(1).div(h),q(x).div(h),q(y).div(h)],u=mul(b,q(1).div(norm(b)));let tight=0;
for(let a of As){let c=mul(a,q(1,2)),r2=norm(c),out=norm(u.map((z,j)=>z.sub(c[j]))).sub(r2);assert(out.a>=0n&&dot(a,b).cmp(1)<=0);if(!out.a){assert(dot(a,b).cmp(1)===0);tight++}}assert(tight===1||tight===2);V.push({x,y,tight})}
const result={sphereChecks,unionBallSites:V,synthetic:{rows:synthetic,T:String(T),intersection:String(weight[3]),omittedSum:String(missSum),union:String(T)},exactBase,directions:direction.map(({e,w})=>({e:e.map(String),w:w.map(String)})),banks:[1,2,3,4,5,8,12].map(check)};result.totals={banks:result.banks.length,sites:result.banks.reduce((s,r)=>s+r.sites,0),affineSigns:result.banks.reduce((s,r)=>s+r.affineSigns,0),exactCoverageSigns:result.banks.reduce((s,r)=>s+r.exactCoverageSigns,0),pairFailures:result.banks.reduce((s,r)=>s+r.pairFailures,0),primalRows:result.banks.reduce((s,r)=>s+r.primalRows,0),dualColumns:result.banks.reduce((s,r)=>s+r.dualColumns,0)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("radialBoundaryResult",result);text({sphereChecks,unionBallSites:V.length,banks:result.banks.map(r=>({m:r.m,radial:r.radial})),totals:result.totals})}
