
function cubePhysical(H,E=10000000000000n){
 H=H.map(r=>r.map(BigInt));assert(H.every(r=>r.reduce((z,x)=>z+x,0n)===0n),'tangent row');
 let q=[6800n,6600n,6600n,-6666n],d=13334n;assert(dot(q,q)===d*d,'pole unit');
 let P=H.map((r,i)=>{let v=r.map((x,k)=>BigInt(sign(i,k))*x),w=dot(v,v),D=2n*(4n*E*E+w),X=v.map((x,k)=>BigInt(sign(i,k))*(4n*E*E-w)+8n*E*x);assert(dot(X,X)===D*D,'sphere chart exact');return [D,...X]});
 let A={n:17,R:P.concat([[d,...q]]),I:[...C(17,5)],ids:new Int16Array(1<<17),masks:[],signs:new Int8Array(6188)};A.ids.fill(-1);for(let [i,J] of A.I.entries()){let m=mask(J),z=determinant(J.map(j=>A.R[j]));if(z===0n)return {degenerate:J};A.masks.push(m);A.ids[m]=i;A.signs[i]=sg(z);}
 let cap=independentFlipTrace(A,[]);
 // Householder maps q to north: U=q/d-e4, RY=Y-2 U<U,Y>/<U,U>.
 let U=q.map((x,k)=>x-(k===3?d:0n)),uu=dot(U,U),Qp=P.map(W=>{let y=W.slice(1),uy=dot(U,y),Z=y.map((x,k)=>uu*x-2n*U[k]*uy),Dd=uu*W[0],den=Dd-Z[3];assert(dot(Z,Z)===Dd*Dd&&den>0n,'stereographic denominators');let v=Z.slice(0,3),g=[den,...v].reduce(gcd,0n);return [den/g,...v.map(x=>x/g)];});
 // Exact affine ball-power equations at four labelled points: unknown coefficients x=(c0,c1,c2,b), with 2c.p+b=||p||^2.
 let eq=Qp.map(([D,...x])=>({row:x.map(z=>D*z).concat([D*D]),rhs:dot(x,x)})),T=new Set,powers=0;
 for(let F of C(16,4)){let B=F.map(j=>eq[j].row),D=determinant(B);assert(D!==0n,'physical affine GP');let c=Array.from({length:4},(_,k)=>determinant(F.map(j=>eq[j].row.map((v,l)=>l===k?eq[j].rhs:v))));let I=0,m=mask(F);
 for(let i=0;i<16;i++){let b=eq[i],z=dot(b.row,c)-b.rhs*D;if(m>>i&1)assert(z===0n,'contact equality');else{assert(z!==0n,'strict noncontact');if(z*D>0n)I|=1<<i;powers++;}}
 let k=pc(I);if(k<=3)for(let J of C(4,3-k))T.add(I|mask(J.map(j=>F[j])));
 }
 let ts=[...T].sort((a,b)=>a-b);assert(JSON.stringify(ts)===JSON.stringify(cap.T),'independent true sphere catalogue');
 return {E:String(E),H:H.map(r=>r.map(String)),vertices:P.map(r=>r.map(String)),P:Qp.map(r=>r.map(String)),powers,minorChecks:A.I.length,T:ts,safe:cap.safe};
}
