
function trigCoefficients(A,S,a,b){
 assert(a<b&&b<4,'coordinate rotation plane');let cols=[0,1,2,3,4].filter(k=>k!==a+1&&k!==b+1),pairs=[...C(5,2)].map(([i,j])=>({i,j,K:[0,1,2,3,4].filter(k=>k!==i&&k!==j)})),res=[],mixed=0,checks=0;
 for(let [id,W] of A.I.entries()){let R=W.map(i=>A.R[i]),sel=W.map(i=>Boolean(S>>i&1)),u=0n,v=0n,c=0n;for(let {i,j,K} of pairs){let x=R[i],y=R[j],d=(i+j+a+b)%2?-1n:1n,k=d*determinant(K.map(j=>cols.map(l=>R[j][l]))),e=k*(x[a+1]*y[b+1]-x[b+1]*y[a+1]);if(sel[i]===sel[j])c+=e;else{u+=e;v+=k*(sel[i]?-1n:1n)*(x[a+1]*y[a+1]+x[b+1]*y[b+1]);}}
 let d0=determinant(R);assert(u+c===d0&&sg(d0)===A.signs[id],'Laplace base determinant exact');if(sel.some(x=>x)&&sel.some(x=>!x))mixed++;else assert(!u&&!v,'homogeneous subset constant');
 // At half turn and quarter turn independently check the trigonometric coefficients.
 for(let [cos,sin]of [[-1n,0n],[0n,1n]]){let P=R.map((r,i)=>{let z=r.slice();if(sel[i]){z[a+1]=cos*r[a+1]-sin*r[b+1];z[b+1]=sin*r[a+1]+cos*r[b+1];}return z;});assert(determinant(P)===u*cos+v*sin+c,'independent two exact rotations');checks++;}
 res.push([c-u,2n*v,c+u]);}
 return {poly:res,mixed,checks};
}
function isqrt(n){assert(n>=0n,'sqrt nonnegative');if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function rootGroups(P){
 let roots=new Map,atInfinity=0,odd=0,double=0,linear=0;
 function add(k,r,i,flip){if(!roots.has(k))roots.set(k,{...r,at:[],flip:[]});let z=roots.get(k);z.at.push(i);if(flip)z.flip.push(i);}
 function rational(n,d,i,flip){let q=Q(n,d);add('r:'+q.join('/'),{rational:q},i,flip);}
 for(let [i,[a,b,c]]of P.entries()){assert(c!==0n,'base uniform');if(!a){atInfinity++;if(b){rational(-c,b,i,true);linear++;}continue;}
 let g=gcd(gcd(a,b),c);if(a<0n)g=-g;a/=g;b/=g;c/=g;let D=b*b-4n*a*c;if(D<0n)continue;if(!D){rational(-b,2n*a,i,false);double++;continue;}
 let sd=isqrt(D);if(sd*sd===D){for(let s of [-1n,1n])rational(-b+s*sd,2n*a,i,true);}else for(let s of [-1n,1n])add('q:'+a+','+b+','+c+','+s,{a,b,c,D,s},i,true);odd+=2;
 }
 let arr=[...roots.values()],prec=16,rounds=0;
 for(;;){let d=1n<<BigInt(prec);for(let r of arr){if(r.rational){r.lo=r.hi=r.rational;continue;}let n=isqrt(r.D*d*d),den=2n*r.a*d,nn=-r.b*d;if(r.s>0n){r.lo=Q(nn+n,den);r.hi=Q(nn+n+1n,den);}else{r.lo=Q(nn-n-1n,den);r.hi=Q(nn-n,den);}}
 arr.sort((a,b)=>cmp(a.lo,b.lo));rounds++;if(arr.every((r,i)=>i===0||cmp(arr[i-1].hi,r.lo)<0))break;prec*=2;assert(prec<=4096,'root isolation budget');}
 return {arr,atInfinity,odd,double,linear,prec,rounds};
}
function exactRotationSweep(A,S,a,b){
 let C0=trigCoefficients(A,S,a,b),R=rootGroups(C0.poly),roots=R.arr,points=[];
 if(!roots.length)points.push(Q(0));else{points.push(sub(roots[0].lo,Q(1)));for(let i=1;i<roots.length;i++)points.push(div(add(roots[i-1].hi,roots[i].lo),Q(2)));points.push(add(roots.at(-1).hi,Q(1)));}
 function signs(t){let [n,d]=t;return Int8Array.from(C0.poly.map(([a,b,c])=>sg(a*n*n+b*n*d+c*d*d)));}
 let signs0=signs(points[0]);assert(Array.from(signs0).every(x=>x),'strict first root cell');let AA={...A,signs:signs0},B=flipTraceBank(AA),hist=new Int32Array(11);for(let z of B.cov)hist[z]++;
 function delta(t,k){let a=B.count[t],b=a+k;assert(b>=0,'trace support count');B.count[t]=b;if(a===0&&b>0){for(let h of B.fiveOf[t]){hist[B.cov[h]]--;B.cov[h]++;hist[B.cov[h]]++;}}else if(a>0&&b===0){for(let h of B.fiveOf[t]){hist[B.cov[h]]--;B.cov[h]--;hist[B.cov[h]]++;}}}
 function flip(i){AA.signs[i]*=-1;for(let [j,m]of B.affected[i]){let row=B.rows[j];for(let t of B.traces(row,row.I))delta(t,-1);row.I^=m;for(let t of B.traces(row,row.I))delta(t,1);}}
 let safe=Infinity,score=Infinity,best=-1,range=[Infinity,0],h={},flipcount=0,ctrl=0;
 for(let i=0;i<points.length;i++){if(i){for(let j of roots[i-1].flip){flip(j);flipcount++;}}let n=hist[0],z=n*100000+hist[1]*30+hist[2];h[n]=(h[n]||0)+1;range=[Math.min(range[0],n),Math.max(range[1],n)];if(z<score){score=z;safe=n;best=i;}if(i===0||i===points.length-1||i%Math.max(1,Math.floor(points.length/12))===0){let s=signs(points[i]);assert(Array.from(s).every((x,j)=>x===AA.signs[j]),'independent polynomial sign replay');let V=independentFlipTrace({...A,signs:s},[]);assert(V.safe.length===n&&JSON.stringify(V.T)===JSON.stringify(B.tri.filter((_,j)=>B.count[j]>0).sort((x,y)=>x-y)),'independent full cell trace replay');ctrl++;}}
 let t=points[best],sn=signs(t),[n,d]=t,den=n*n+d*d,c=d*d-n*n,s=2n*n*d,PP=A.R.map((r,i)=>{if(!(S>>i&1))return r.slice();let z=r.map(x=>x*den);z[a+1]=c*r[a+1]-s*r[b+1];z[b+1]=s*r[a+1]+c*r[b+1];return z;});
 let signs1=PP.length===17?Int8Array.from(A.I.map(J=>sg(determinant(J.map(i=>PP[i]))))):null;assert(signs1.every((x,i)=>x===sn[i]&&x!==0),'all actual rotated minors exact');let B1=independentFlipTrace({...A,signs:signs1},[]);assert(B1.safe.length===safe,'actual best safe count');
 // Pole label16 fixed at north. Project every physical rational row and independently use ordinary ball powers.
 let phys=PP.slice(0,16).map(([D,x,y,z,w])=>{let d=D-w,g=[d,x,y,z].reduce(gcd,0n);assert(d>0n&&x*x+y*y+z*z+w*w===D*D,'exact sphere point');return [d/g,x/g,y/g,z/g];}),eq=phys.map(([D,...x])=>({row:x.map(z=>D*z).concat([D*D]),rhs:dot(x,x)})),T=new Set,powers=0;
 for(let F of C(16,4)){let d0=determinant(F.map(j=>eq[j].row));assert(d0!==0n,'actual rotated physical affine GP');let c0=Array.from({length:4},(_,k)=>determinant(F.map(j=>eq[j].row.map((v,l)=>l===k?eq[j].rhs:v))));let I=0,m=mask(F);for(let i=0;i<16;i++){let b=eq[i],z=dot(b.row,c0)-b.rhs*d0;if(m>>i&1)assert(z===0n,'sphere contacts');else{assert(z!==0n,'strict rotated powers');if(z*d0>0n)I|=1<<i;powers++;}}let k=pc(I);if(k<=3)for(let J of C(4,3-k))T.add(I|mask(J.map(j=>F[j])));}
 assert(JSON.stringify([...T].sort((a,b)=>a-b))===JSON.stringify(B1.T),'true ordinary balls match cap catalogue');
 return {S,a,b,mixed:C0.mixed,coeffChecks:C0.checks,roots:roots.length,rootCount:R.odd+R.double+R.linear,even:R.double,linear:R.linear,atInfinity:R.atInfinity,precision:R.prec,rounds:R.rounds,cells:points.length,flips:flipcount,intervalControls:ctrl,range,h,min:safe,best:best,t:t.map(String),T:B1.T,safe:B1.safe,powers,phys:phys.map(r=>r.map(String))};
}
