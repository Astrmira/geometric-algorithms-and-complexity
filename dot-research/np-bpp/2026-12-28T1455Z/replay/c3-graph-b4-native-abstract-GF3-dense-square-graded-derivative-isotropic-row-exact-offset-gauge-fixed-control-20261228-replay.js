
function run(){
const mod=x=>((x%3)+3)%3;
const assert=(x,m)=>{if(!x)throw Error(m)};
const subsets=(d,k)=>{let out=[];for(let x=0;x<(1<<d);x++){let p=0;for(let z=x;z;z&=z-1)p++;if(p===k)out.push(x)}return out};
function rank(A){A=A.map(r=>r.map(mod));let r=0,n=A.length?A[0].length:0;for(let j=0;j<n&&r<A.length;j++){let p=r;while(p<A.length&&!A[p][j])p++;if(p===A.length)continue;[A[r],A[p]]=[A[p],A[r]];let q=A[r][j];for(let k=j;k<n;k++)A[r][k]=mod(A[r][k]*q);for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){let t=A[i][j];for(let k=j;k<n;k++)A[i][k]=mod(A[i][k]-t*A[r][k])}r++}return r}
function pop(x){let r=0;while(x){x&=x-1;r++}return r}
function sign(a){return a===1?1:-1}
function pow(a,n){let q=1;for(let i=0;i<n;i++)q*=a;return q}
const ker=[];
for(let d=5;d<=10;d++)for(let s=5;s<=d;s++)for(let k=1;k<=2;k++){
 let C=subsets(d,k),R=subsets(d,k+1),A=R.map(y=>C.map(x=>((x&y)===x&&pop(x^y)===1&&(x^y)<(1<<s))?1:0));
 let nul=C.length-rank(A);assert(nul===k-1,"graded kernel "+d+","+s+","+k+" "+nul);ker.push([d,s,k,nul])
}
const square=(a,c,e,x)=>{let t=c;for(let i=0;i<a.length;i++)if((x>>i)&1)t+=a[i];t=mod(t);return e===1?mod(t*t):1-mod(t*t)};
let exhaustive=[];
for(let d=1;d<=4;d++){
 const n=1<<d,sq=new Set;
 for(let u=0;u<pow(3,d);u++){let a=[],v=u;for(let i=0;i<d;i++){a.push(v%3);v=Math.floor(v/3)}for(let c=0;c<3;c++)for(const e of [1,-1]){let mask=0;for(let x=0;x<n;x++)mask|=square(a,c,e,x)<<x;sq.add(mask)}}
 let deg2=0,notSquare=0,maxActive=0;
 for(let mask=0;mask<(1<<n);mask++){let p=Array.from({length:n},(_,x)=>(mask>>x)&1);for(let i=0;i<d;i++)for(let x=0;x<n;x++)if(x>>i&1)p[x]=mod(p[x]-p[x^(1<<i)]);if(p.some((v,x)=>v&&pop(x)>2))continue;deg2++;if(!sq.has(mask))notSquare++;let active=0;for(let x=0;x<n;x++)if(p[x])active|=x;maxActive=Math.max(maxActive,pop(active))}
 exhaustive.push({d,booleanQuadratics:deg2,squareFunctions:sq.size,notSquare,maxActive});assert(deg2>=sq.size,"square dictionary")
}
let dense=0,derivatives=0,meanTests=0;
for(let d=6;d<=9;d++)for(let u=0;u<(1<<(d-1));u++){
 let a=[1];for(let i=1;i<d;i++)a.push(1+((u>>(i-1))&1));let q=(i,j,e)=>mod(2*e*a[i]*a[j]);
 for(let e of [1,-1]){
 let ee=mod(q(0,1,e)*q(0,2,e)*q(1,2,e)*2);assert(ee===mod(e),"reconstruct type");
 let aa=[1];for(let j=1;j<d;j++)aa.push(mod(q(0,j,e)*mod(2*e)));assert(aa.every((z,j)=>z===a[j]),"reconstruct coefficients");
 let means=[];
 for(let c=0;c<3;c++){
 dense++;
 let n=1<<d,f=Array.from({length:n},(_,x)=>square(a,c,e,x)),sum=f.reduce((s,x)=>s+x,0);means.push(sum);
 for(let i=0;i<d;i++){
 let b0=mod(f[1<<i]-f[0]),other=Array.from({length:d},(_,j)=>j===i?0:mod(f[(1<<i)|(1<<j)]-f[1<<j]-b0));
 assert(other.filter(Boolean).length===d-1,"dense derivative support");
 let good0=true,good1=true;
 for(let x=0;x<n;x++){let b=b0;for(let j=0;j<d;j++)if(x>>j&1)b+=other[j];b=mod(b);let xi=(x>>i)&1;
 let u=mod(b+xi+1),v=mod(b-xi-1);if(f[x]!==1-mod(u*u))good0=false;if(f[x]!==mod(v*v))good1=false}
 assert(good0!==good1,"unique dense formula");derivatives++
 }
 }
 assert(new Set(means).size===2,"nontrivial mean menu");meanTests++;
 }
}
const vs=[];for(let x=1;x<27;x++)vs.push([x%3,Math.floor(x/3)%3,Math.floor(x/9)]);
const dot=(a,b,e)=>mod(a.reduce((s,x,i)=>s+e[i]*x*b[i],0));
const distinct=a=>new Set(a).size===3;
function fval(cols,c,e,x){let z=c;for(let t=0;t<cols.length;t++)if(x>>t&1)z+=cols[t];z=mod(z);return e===1?mod(z*z):1-mod(z*z)}
let rowCases=0,exactRows=0,expectedExact=0,pairRows=0,rainbowRows=0,exceptionRows=0;
for(let em=0;em<8;em++){let e=Array.from({length:3},(_,j)=>(em>>j)&1?1:-1);
for(const v of vs)if(dot(v,v,e)===0){
 const wlist=[[0,0,0],...vs].filter(w=>dot(v,w,e)===0),supp=v.map((x,i)=>x?i:-1).filter(i=>i>=0);
 assert(supp.length===2||supp.length===3,"isotropic support");
 for(const w of wlist)for(let n=0;n<27;n++){
 let c=[n%3,Math.floor(n/3)%3,Math.floor(n/9)],cols=Array.from({length:3},(_,i)=>[v[i],mod(2*v[i]),w[i]]);
 let exact=true;for(let x=0;x<8;x++)if(cols.reduce((s,z,i)=>s+fval(z,c[i],e[i],x),0)!==1)exact=false;
 let pred;
 if(supp.length===2){const [i,j]=supp,k=3-i-j;assert(e[i]!==e[j],"opposite type");pred=mod(v[i]*c[i])===mod(v[j]*c[j])&&mod(v[i]*w[i])===mod(v[j]*w[j])&&[0,1].every(x=>fval(cols[k],c[k],e[k],x<<2)===0);if(exact)pairRows++}
 else{assert(e.every(x=>x===e[0]),"same type");let cc=c.map((z,i)=>mod(z*v[i])),ww=w.map((z,i)=>mod(z*v[i]));pred=e[0]===-1&&distinct(cc)&&distinct(cc.map((z,i)=>mod(z+ww[i])));if(exact){rainbowRows++;if(distinct(ww)){assert(cc.every((z,i)=>mod(z-ww[i])===mod(cc[0]-ww[0])),"exception linear offset");exceptionRows++}}}
 assert(exact===pred,"row geometry equivalence");rowCases++;if(exact)exactRows++;if(pred)expectedExact++;
 }
}
}
// Analytic finite chain of symbolic rainbow rows with support 50, no mode enumeration.
const d=50,forms=[{a:Array(d).fill(1),c:0}],rows=[];
let last=0;for(let step=0;step<10;step++){let m=forms[last],t=step%50,delta=[m.a[t],mod(m.a[t]+1),mod(m.a[t]+2)],k=mod(m.c-delta[0]),ids=[last];for(let j=1;j<3;j++){let a=m.a.slice();a[t]=delta[j];ids.push(forms.length);forms.push({a,c:mod(k+delta[j])})}rows.push(ids);last=ids[1]}
function rowCheck(row){let fs=row.map(i=>forms[i]);let cons=fs.reduce((s,f)=>s+1-mod(f.c*f.c),0);assert(mod(cons)===1,"constant");for(let j=0;j<d;j++){let lin=fs.reduce((s,f)=>s-f.a[j]*f.a[j]-2*f.c*f.a[j],0);assert(mod(lin)===0,"linear");for(let k=j+1;k<d;k++){let q=fs.reduce((s,f)=>s-2*f.a[j]*f.a[k],0);assert(mod(q)===0,"quadratic")}}}
for(const row of rows)rowCheck(row);
let adj=forms.map(()=>new Set());for(let row of rows)for(let i of row)for(let j of row)if(i!==j)adj[i].add(j);
function dist(i){let D=Array(forms.length).fill(-1),queue=[i];D[i]=0;for(let k=0;k<queue.length;k++)for(let j of adj[queue[k]])if(D[j]<0){D[j]=D[queue[k]]+1;queue.push(j)}return D}
let diameter=Math.max(...forms.flatMap((_,i)=>dist(i)));
for(let i=1;i<forms.length;i++)if(i%3===1){forms[i].a=forms[i].a.map(x=>mod(-x));forms[i].c=mod(-forms[i].c)}
for(const row of rows)rowCheck(row);
const ham=(a,b)=>a.reduce((s,x,i)=>s+(x!==b[i]),0);
let D=dist(0),root=forms[0].a;for(let i=0;i<forms.length;i++){let f=forms[i],neg=f.a.map(x=>mod(-x));let pos=ham(f.a,root)<=D[i],rev=ham(neg,root)<=D[i];assert(pos!==rev,"unique gauge");if(rev){f.a=neg;f.c=mod(-f.c)}}
assert(50>2*diameter+24,"threshold");for(const row of rows){let fs=row.map(i=>forms[i]);assert(distinct(fs.map(f=>f.c)),"rainbow offsets");assert(ham(fs[0].a,fs[1].a)<=1&&ham(fs[0].a,fs[2].a)<=1,"global alignment");rowCheck(row)}
return {status:"PASS",scope:"fixed abstract exact F3 controls; no instance data",gradedKernelCases:ker.length,gradedKernel:ker,exhaustive,denseSquareFunctions:dense,denseDerivativeChecks:derivatives,denseMeanChecks:meanTests,weightedRowCases:rowCases,weightedExactRows:exactRows,expectedExact,pairRows,rainbowRows,exceptionRows,chain:{materials:forms.length,rows:rows.length,template:d,diameter}};
}

console.log(JSON.stringify(run(), null, 2));
