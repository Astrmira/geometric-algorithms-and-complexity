let assertions=0,stripBanks=0,trueHitChecks=0,innerTrueChecks=0,omittedCoverChecks=0,boundaryRowChecks=0,crossedIntervals=0,errorAreaChecks=0,measureComparisonChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}

const V=(...a)=>a.map(q=>Array.isArray(q)?q:R(q));
function rt(a){if(a<0n)throw Error("negative square root");if(a<2n)return a;let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));while(true){let y=(x+a/x)>>1n;if(y>=x)return x;x=y;}}
const S=1n<<20n;
function sqrtBracket(a){let k=rt(a[0]*S*S/a[1]);return [R(k,S),R(k+1n,S)];}
function min(a,b){return cmp(a,b)<=0?a:b;}function max(a,b){return cmp(a,b)>=0?a:b;}function ra(a){return cmp(a,z)<0?neg(a):a;}
function inner(u,v,B){let x=div(u,B.h),y=div(sub(v,mul(B.m,u)),B.w);return cmp(add(sq(x),sq(y)),one);}
function qrect(u,v,a,b,c,d,open){let cmpa=cmp(u,a),cmpb=cmp(u,b),cmpc=cmp(v,c),cmpd=cmp(v,d);return open?cmpa>0&&cmpb<0&&cmpc>0&&cmpd<0:cmpa>=0&&cmpb<=0&&cmpc>=0&&cmpd<=0;}
for(let h of [one,R(1,8),R(1,128)])for(let w of [h,div(h,R(5)),div(h,R(61))])for(let sign of [-1,0,1])for(let n of [2,4,8,16]){
 let m=mul(R(sign),div(w,h)),B={h,w,m},Rects=[],area=z;
 for(let i=0;i<n;i++){
  let a=mul(h,R(2*i-n,n)),b=mul(h,R(2*(i+1)-n,n)),near=cmp(a,z)<=0&&cmp(b,z)>=0?z:min(ra(a),ra(b)),far=max(ra(a),ra(b)),
      rmax=sqrtBracket(sub(one,sq(div(near,h))))[1],rmin=sqrtBracket(sub(one,sq(div(far,h))))[0];
  let rin=mul(w,rmin),rout=mul(w,rmax),ca=mul(m,a),cb=mul(m,b),lo=min(ca,cb),hi=max(ca,cb);
  let alow=sub(lo,rout),ahigh=sub(hi,rin),blow=add(lo,rin),bhigh=add(hi,rout),crossed=cmp(ahigh,blow)>=0;
  if(crossed)crossedIntervals++;
  ok(cmp(alow,ahigh)<=0&&cmp(blow,bhigh)<=0,"outer endpoint interval order");
  area=add(area,mul(sub(b,a),add(sub(ahigh,alow),sub(bhigh,blow))));
  Rects.push({a,b,alow,ahigh,blow,bhigh,crossed});
 }
 ok(cmp(area,mul(R(17,n),mul(h,w)))<=0,"total rectangular error area O(area/q) exactly");errorAreaChecks++;
 // True mapped ellipse contains a chart square-like rectangle of constant relative area.
 for(let [u,v] of tuples([[R(-1,4),R(1,4)],[R(-1,4),R(1,4)]])){
   ok(inner(mul(h,u),mul(w,v),B)<0,"constant fraction axis inner rectangle of actual ellipse");measureComparisonChecks++;
 }
 for(let i=-20;i<=20;i++)for(let j=-40;j<=40;j++){
   let u=mul(h,R(i,20)),v=mul(w,R(j,20)),f=inner(u,v,B);
   let contained=Rects.some(T=>!T.crossed&&qrect(u,v,T.a,T.b,T.ahigh,T.blow,true));
   if(contained){ok(f<0,"inner rectangle always actual strict query");innerTrueChecks++;}
   if(f<=0){
     trueHitChecks++;
     if(!contained){let cover=Rects.some(T=>qrect(u,v,T.a,T.b,T.alow,T.ahigh,false)||qrect(u,v,T.a,T.b,T.blow,T.bhigh,false));
       if(!cover){let row=Rects.some(T=>(cmp(u,T.a)===0||cmp(u,T.b)===0)&&cmp(v,mul(R(-2),w))>=0&&cmp(v,mul(R(2),w))<=0);ok(row,"every omitted actual label on exact subdivision row");boundaryRowChecks++;}
       else ok(cover,"every omitted actual label covered by outer endpoint strips");
       omittedCoverChecks++;
     }
   }
 }
 stripBanks++;
}
const result={stripBanks,trueHitChecks,innerTrueChecks,omittedCoverChecks,boundaryRowChecks,crossedIntervals,errorAreaChecks,measureComparisonChecks,assertions};
console.log(JSON.stringify(result));
