const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},f=a=>Number(a[0])/Number(a[1]),st=a=>a.map(String);
const chk=(c,s)=>{if(!c)throw Error(s)};
function expBounds(x,N=100){if(cmp(x,q(0))<0){let [l,h]=expBounds(neg(x),N);return [div(q(1),h),div(q(1),l)]}chk(cmp(x,q(N+2))<0,'series convergence');let sum=q(1),term=q(1);for(let j=1;j<=N;j++){term=div(mul(term,x),q(j));sum=add(sum,term)}term=div(mul(term,x),q(N+1));let tail=div(term,sub(q(1),div(x,q(N+2))));return [sum,add(sum,tail)]}
function roundBounds(a,b,D=1000000000000n){chk(a[0]>=0n&&b[0]>=0n,'positive round');return [String(a[0]*D/a[1]),String((b[0]*D+b[1]-1n)/b[1]),String(D)]}

function hg(v,d){let g=d;for(let x of v)g=gcd(g,x);return {v:v.map(x=>x/g),d:d/g}}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function dot(a,b){return q(a.v.reduce((s,x,j)=>s+x*b.v[j],0n),a.d*b.d)}
function pack(m,p){let L=1;while(L**p<m)L++;let factor=p<=2?1:p,scale=BigInt(10*factor*L),Q=BigInt(1000*factor*factor*L*L),k=isqrt(Q*Q/3n)-1n;
 let den=Q*Q+k*k,co=Q*Q-k*k,si=2n*Q*k;
 chk(k*2n>Q&&3n*k*k<Q*Q,'rotation angle range');
 let latitudes=[[3n,4n,5n],[3n*co+4n*si,4n*co-3n*si,5n*den]];
 let Z=[];for(let i=0;i<m;i++){let a=i,w=[];for(let j=0;j<p;j++){w.push(BigInt(a%L));a=Math.floor(a/L)}let r=w.reduce((u,v)=>u+v*v,0n),d=scale*scale+r;Z.push(hg(w.map(x=>2n*scale*x).concat(scale*scale-r),d))}
 let P=[];for(let [rn,cn,rd] of latitudes)for(let z of Z)P.push(hg(z.v.map(x=>x*rn).concat(cn*z.d),rd*z.d));
 return {P,L,Q}
}
let out={banks:[],marginOptimumChecks:[],physicalComparisons:0,optimizerPairChecks:0,lpRegularityChecks:0,unitNormChecks:0,classificationControls:0};
function verify(m,d){let p=d-2,{P,L,Q}=pack(m,p),n=2*m,masks=P.map(()=>0n),minMargin=q(1),bits=0;
 for(let i=0;i<n;i++){chk(cmp(dot(P[i],P[i]),q(1))===0,'unit sphere');out.unitNormChecks++;
  for(let a of [...P[i].v,P[i].d])bits=Math.max(bits,abs(a).toString(2).length);
  for(let j=0;j<n;j++){let value=dot(P[i],P[j]),positive=cmp(value,q(1,2))>0,expected=Math.floor(i/m)===Math.floor(j/m)||i%m===j%m;chk(positive===expected,'true matching adjacency');if(positive)masks[i]|=1n<<BigInt(j);if(i!==j){let g=sub(value,q(1,2));if(g[0]<0n)g=neg(g);if(cmp(g,minMargin)<0)minMargin=g;out.physicalComparisons++}}
  chk(masks[i].toString(2).split('1').length-1===m+1,'regular LP');out.lpRegularityChecks++;
 }
 chk(cmp(minMargin,q(1,Q))>=0,'angular margin lower');
 let full=(1n<<BigInt(n))-1n,pairs=0;for(let i=0;i<n;i++){chk(masks[i]!==full,'not dominated by singleton');for(let j=i+1;j<n;j++){let good=(masks[i]|masks[j])===full,expect=(i<m)!==(j<m);chk(good===expect,'all optimal pairs exactly mixed');out.optimizerPairChecks++;if(good)pairs++}}
 chk(pairs===m*m,'optimizer count');
 // Explicit miss unions after matching replacement are the opposite labeled groups.
 let U=0n,V=0n;for(let i=0;i<m;i++){U|=full^masks[i];V|=full^masks[i+m]}
 let left=(1n<<BigInt(m))-1n;chk(U===(full^left)&&V===left,'classification miss unions');out.classificationControls++;
 out.banks.push({m,d,Q:String(Q),gridSide:L,maxCoordinateBits:bits,minMargin:st(minMargin),certLower:['1',String(Q)],integerOpt:2,uniqueLpOpt:st(q(2*m,m+1)),mixedOptimalPairs:pairs});
}
for(let m of [3,4,5,7,12,25,60,120])for(let d of [3,4,5,7])verify(m,d);
for(let m of [3,4,5,8,16,64,120]){let gamma=q(1,4*m-2),a=sub(q(1,2),gamma),b=add(q(1,2),gamma),means=div(add(q(1),mul(q(m-1),a)),q(m));chk(cmp(means,b)===0,'sharp mean');let lambdaResidual=sub(q(1),a),lambdaOrthogonalMean=sub(add(q(1),mul(q(m-1),a)),mul(q(m),b)),lambdaCommonMean=add(add(q(1),mul(q(m-1),a)),mul(q(m),b));chk(cmp(lambdaResidual,q(0))>0&&cmp(lambdaOrthogonalMean,q(0))===0&&cmp(lambdaCommonMean,q(0))>0,'Gram rank');
 let masks=[];for(let i=0;i<2*m;i++){let M=0n;for(let j=0;j<2*m;j++)if(i===j||(i<m)!==(j<m))M|=1n<<BigInt(j);masks.push(M)}
 let full=(1n<<BigInt(2*m))-1n;for(let i=0;i<2*m;i++){chk(masks[i].toString(2).split('1').length-1===m+1,'high regular LP');for(let j=i+1;j<2*m;j++)chk(((masks[i]|masks[j])===full)===((i<m)!==(j<m)),'high integer pairs')}
 out.marginOptimumChecks.push({m,gamma:st(gamma),within:st(a),cross:st(b),gramRank:2*m-1,rankResidual:2*(m-1),meanEigenvalues:[st(lambdaCommonMean),st(lambdaOrthogonalMean)],uniqueLpOpt:st(q(2*m,m+1))})
}
console.log(JSON.stringify(out,null,2));