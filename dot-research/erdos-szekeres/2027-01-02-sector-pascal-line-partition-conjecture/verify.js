
function stats(P,mask=(1<<P.length)-1,requireD1=true){
let n=P.length, I=[];for(let i=0;i<n;i++)if(mask>>i&1)I.push(i);let m=I.length;
if(m<2)return [0,0,0,0,true];
let Or=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]);
let U=Array.from({length:m},()=>Array(m).fill(0)),C=Array.from({length:m},()=>Array(m).fill(0)),a=0,c=0,kmax=0,b=0;
for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)if(Or(I[i],I[j],I[k])===0)return [0,0,0,0,false];else if(requireD1&&P[I[i]][1]>P[I[j]][1]&&P[I[j]][1]>P[I[k]][1]&&Or(I[i],I[j],I[k])>0)return [0,0,0,0,false];
for(let s=0;s<m;s++){
let u=Array.from({length:m},()=>Array(m).fill(0)),v=Array.from({length:m},()=>Array(m).fill(0));
for(let j=s+1;j<m;j++){
u[s][j]=v[s][j]=1;
for(let i=s+1;i<j;i++)for(let h=s;h<i;h++){let z=Or(I[h],I[i],I[j]);if(z>0&&u[h][i])u[i][j]=Math.max(u[i][j],u[h][i]+1);if(z<0&&v[h][i])v[i][j]=Math.max(v[i][j],v[h][i]+1);}
for(let i=s;i<j;i++){U[s][j]=Math.max(U[s][j],u[i][j]);C[s][j]=Math.max(C[s][j],v[i][j]);}
a=Math.max(a,U[s][j]);c=Math.max(c,C[s][j]);kmax=Math.max(kmax,U[s][j]+C[s][j]);
}
}
let J=I.slice().sort((i,j)=>P[i][1]-P[j][1]);let q=Array.from({length:m},()=>Array(m).fill(0));
for(let j=1;j<m;j++)for(let i=0;i<j;i++){q[i][j]=1;for(let h=0;h<i;h++)if(Or(J[h],J[i],J[j])<0)q[i][j]=Math.max(q[i][j],q[h][i]+1);b=Math.max(b,q[i][j]);}
return [a,b,c,kmax,true];
}

function fullPart(P,a,b,extra=true){
 const F=(1<<P.length)-1;
 for(let M=0;M<=F;M++){
  let [u,v,c,k,ok]=stats(P,M);
  if(!ok||v>b-1||(extra&&c>b)||k>a+b-1)continue;
  let [x,y,z,l,yes]=stats(P,F^M);
  if(yes&&x<=a-1&&l<=a+b-1)return M;
 }
 return -1;
}
function normals(P){
 let V=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
  let dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1];V.push([-dy,dx],[dy,-dx]);
 }
 const h=([x,y])=>y>0||(y===0&&x>=0)?0:1;
 const cross=(u,v)=>u[0]*v[1]-u[1]*v[0];
 V.sort((u,v)=>h(u)-h(v)||-Math.sign(cross(u,v)));
 let W=[];
 for(let v of V)if(!W.length||h(v)!==h(W.at(-1))||cross(v,W.at(-1))!==0)W.push(v);
 // n>=3 GP implies consecutive distinct rays have angle < pi,
 // including wrap; integer positive sums lie strictly between.
 let R=[];
 for(let j=0;j<W.length;j++){
  let u=W[j],v=W[(j+1)%W.length];if(cross(u,v)<=0)throw Error('non-GP normal');
  R.push([u[0]+v[0],u[1]+v[1]]);
 }
 return R;
}
function linePart(P,a,b,extra=true){
 let F=(1<<P.length)-1,seen=new Set();
 for(let w of normals(P)){
  let dot=i=>w[0]*P[i][0]+w[1]*P[i][1],J=Array.from({length:P.length},(_,i)=>i).sort((i,j)=>dot(i)-dot(j));
  for(let i=1;i<J.length;i++)if(dot(J[i-1])>=dot(J[i]))throw Error('critical interior normal');
  let M=0;
  for(let k=0;k<=J.length;k++){
   if(!seen.has(M)){
    seen.add(M);let [u,v,c,k0,ok]=stats(P,M);
    if(ok&&v<=b-1&&(!extra||c<=b)&&k0<=a+b-1){
     let [x,y,z,l,yes]=stats(P,F^M);
     if(yes&&x<=a-1&&l<=a+b-1)return {M,w,t:k===0?2*dot(J[0])-1:k===J.length?2*dot(J.at(-1))+1:dot(J[k-1])+dot(J[k])};
    }
   }
   if(k<J.length)M|=1<<J[k];
  }
 }
 return null;
}
function checkLine(P,a,b,extra,ans){
 if(!ans)throw Error('line partition conjecture counter '+JSON.stringify({P,a,b,extra}));
 let {M,w,t}=ans;
 for(let i=0;i<P.length;i++){
  let z=2*(w[0]*P[i][0]+w[1]*P[i][1])-t;
  if(z===0||(z<0)!==Boolean(M>>i&1))throw Error('separator');
 }
 let [u,v,c,k,ok]=stats(P,M),[x,y,z,l,yes]=stats(P,((1<<P.length)-1)^M);
 if(!ok||!yes||u>a||v>b-1||(extra&&c>b)||k>a+b-1||x>a-1||y>b||(extra&&z>b+1)||l>a+b-1)throw Error('subproblem');
}
function choose(n,k){let z=1;for(let i=1;i<=k;i++)z=z*(n-k+i)/i;return Math.round(z);}
let rng=82397213;function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)/4294967296;}
let B={extra:{stocks:0,labels:0,nontrivial:0,equality:0,near:0},general:{stocks:0,labels:0,nontrivial:0,equality:0,near:0},negative:{}};
for(let j=0;j<240000;j++){
 let n=5+(rand()*9|0),xs=Array.from({length:n},()=>rand()*100000|0).sort((a,b)=>a-b),ys=Array.from({length:n},()=>rand()*100000|0);
 if(new Set(xs).size<n||new Set(ys).size<n)continue;
 let P=xs.map((x,i)=>[x,ys[i]]);
 let [a,b0,c,k,ok]=stats(P);if(!ok)continue;
 for(let extra of [true,false]){
  let b=Math.max(b0,k-a,extra?c-1:0);if(Math.min(a,b)<2)continue;
  let bb=B[extra?'extra':'general'];if(!extra&&b===Math.max(b0,k-a,c-1))continue; // only genuinely wider non-extra class
  let s=linePart(P,a,b,extra);
  checkLine(P,a,b,extra,s);
  bb.stocks++;bb.labels+=n;bb.nontrivial+=n>a+b;bb.equality+=n===choose(a+b,a);bb.near+=n>=choose(a+b,a)-1;
 }
}
// Restricted rank sweep A-only may pass but B convex bound fails even for n=5;
// not included as proof, exact negative controls below are independent.
function signRanks(P,perm,a,b){
 let U=[],C=[];
 for(let k=0;k<perm.length;k++){
  let ur=[],cr=[];
  for(let j=0;j<k;j++){
   let u=1,c=1;
   for(let i=0;i<j;i++){
    let A=P[perm[i]],B=P[perm[j]],D=P[perm[k]],z=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]);
    if(z>0)u=Math.max(u,U[j][i]+1);else c=Math.max(c,C[j][i]+1);
   }
   if(u>a||c>b)return false;ur.push(u);cr.push(c);
  }U.push(ur);C.push(cr);
 }return true;
}
function allOrders(P,a,b){
 let count=0,ok=0;
 function rec(J,M){if(J.length===P.length){count++;ok+=signRanks(P,J,a,b);return;}
  for(let p=0;p<P.length;p++)if(!(M>>p&1))rec(J.concat(p),M|1<<p);
 }rec([],0);return {count,ok};
}
let P=[7810,16461,24892,67952,20382,58350].map((y,x)=>[x,y]);
let s=stats(P);if(s.join(',')!=='2,2,3,4,true')throw Error('counter ranks '+s);let q=allOrders(P,2,2);if(q.ok!==0||q.count!==720)throw Error('order counter');B.negative.all_order={ranks:s,...q};
P=[25606,35178,36608,36022,94409,83572].map((y,x)=>[x,y]);s=stats(P);if(s[0]>2||s[1]>2||s[2]>3||s[3]>4||!s[4])throw Error('component ranks');
let comp=0,pure=0;
for(let M=0;M<64;M++){
 let proper=true;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(P[i][1]>P[j][1]&&((M>>i&1)===(M>>j&1)))proper=false;
 if(!proper)continue;comp++;
 let [a0,b0,c0,k0]=stats(P,M),[a1,b1,c1,k1]=stats(P,63^M);if(c0<=1&&a1<=1)pure++;
}if(comp!==16||pure!==0)throw Error('component pure counter');
B.negative.BPG_component={ranks:s,proper_colorings:comp,valid: pure};

P=[35292,26590,17570,86989,64319,43288].map((y,x)=>[x,y]);s=stats(P,63,false);
if(s.join(',')!=='2,2,2,4,true'||stats(P)[4])throw Error('d1 counter parameters');
let good=0;
for(let M=0;M<64;M++){
 let [a0,b0,c0,k0,o0]=stats(P,M,false),[a1,b1,c1,k1,o1]=stats(P,63^M,false);
 if(o0&&o1&&a0<=2&&b0<=1&&k0<=3&&a1<=1&&b1<=2&&k1<=3)good++;
}
if(good!==0)throw Error('no d1 control unexpected partition');
B.negative.no_d1={ranks:s,partitions:64,valid:good};
console.log(JSON.stringify(B,null,2));
