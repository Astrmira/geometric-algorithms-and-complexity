const out=(()=>{

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d};if(!d)throw Error('zero');let g=gcd(n,d);return[n/g,d/g]};
const ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mu(a,a),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(su(a,b)),abs=a=>sg(a)<0?ng(a):a,eq=(a,b)=>cmp(a,b)===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const det2=(A,i,j)=>su(mu(A[i][i],A[j][j]),sq(A[i][j]));
const det3=A=>ad(su(mu(A[0][0],det2(A,1,2)),mu(A[0][1],su(mu(A[1][0],A[2][2]),mu(A[1][2],A[2][0])))),mu(A[0][2],su(mu(A[1][0],A[2][1]),mu(A[1][1],A[2][0]))));
let grid=0;
for(let i=0;i<=16;i++)for(let j=0;j<=16-i;j++){let p=[q(i,16),q(j,16),q(16-i-j,16)],m=p.reduce((a,b)=>cmp(a,b)<=0?a:b);let C=p.map((a,i)=>p.map((b,j)=>mu(q(4),su(i===j?a:q(0),mu(a,b)))));
 let P=C.map((r,i)=>r.map((v,j)=>su(v,mu(q(4),mu(m,su(q(i===j?1:0),q(1,3)))))));
 if(P.some((r,i)=>sg(r[i])<0)||[det2(P,0,1),det2(P,0,2),det2(P,1,2),det3(P)].some(v=>sg(v)<0))throw Error('categorical eigen lower');let e2=ad(det2(C,0,1),ad(det2(C,0,2),det2(C,1,2)));if(!eq(e2,mu(q(48),mu(p[0],mu(p[1],p[2])))))throw Error('e2');grid++;}
const N=9,anc=9,rows=[...Array.from({length:3},(_,i)=>[3*i,3*i+1,3*i+2]),...Array.from({length:3},(_,j)=>[j,3+j,6+j]),...Array.from({length:3},(_,k)=>Array.from({length:3},(_,i)=>3*i+(i+k)%3))],col=Array.from({length:N},(_,v)=>(Math.floor(v/3)+v%3)%3),signs=[0,1,2].map(c=>[...col.map(x=>x===c?1:-1),1]),
mix=weights=>Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>weights.reduce((s,w,a)=>ad(s,mu(w,q(signs[a][i]*signs[a][j]))),q(0)))),
pert=(G,e)=>G.map((r,i)=>r.map((a,j)=>ad(mu(su(q(1),e),a),i===j?e:q(0))));
function ev(G,name){
 let C=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>su(G[i][j],mu(G[i][anc],G[j][anc])))),p=Array.from({length:N},(_,i)=>mu(q(1,2),ad(q(1),G[i][anc])));
 let B=q(0),R=q(0),Pmin=q(0),maxErr=q(0),deltas=[];
 for(let r of rows){let D=q(0);for(let i of [...r,anc])for(let j of [...r,anc])D=ad(D,G[i][j]);R=ad(R,D);deltas.push(show(D));let m=r.map(i=>p[i]).reduce((a,b)=>cmp(a,b)<=0?a:b);Pmin=ad(Pmin,m);
 let mass=r.map(i=>p[i]).reduce(ad,q(0));if(cmp(D,q(1))<=0){let pp=r.map(i=>di(p[i],mass));for(let a=0;a<3;a++)for(let b=0;b<3;b++){let ideal=mu(q(4),su(a===b?pp[a]:q(0),mu(pp[a],pp[b]))),err=abs(su(C[r[a]][r[b]],ideal));if(cmp(sq(err),mu(q(225,4),D))>0)throw Error('entry error bound');if(cmp(err,maxErr)>0)maxErr=err;}}}
 let best=null;for(let i=0;i<N;i++){let d=C[i][i];if(!sg(d))continue;let L=q(0);for(let j=0;j<N;j++)L=ad(L,su(C[j][j],di(sq(C[i][j]),d)));if(!best||cmp(L,best.L)<0)best={i,L};}if(!best)best={i:null,L:q(0)};
 let need=su(mu(q(4),Pmin),mu(q(3),best.L));if(sg(need)>0&&cmp(sq(need),mu(q(625*N),R))>0)throw Error('global min marginal bound');
 return{name,R:show(R),Pmin:show(Pmin),bestPlane:best.i,L:show(best.L),maxEntryError:show(maxErr),rowResidualSquares:deltas};
}
return {categoricalGrid:grid,controls:[ev(mix([q(1,2),q(1,2),q(0)]),'existing rank2 exact two-word'),ev(mix([q(1,3),q(1,3),q(1,3)]),'actual three-word uniform exact covariance'),ev(mix([q(99,200),q(99,200),q(1,100)]),'exact R0 tiny third-phase mixture'),ev(pert(mix([q(1,2),q(1,2),q(0)]),q(1,100)),'existing synthetic identity perturbation')]};

})();
console.log(JSON.stringify(out,null,2));
