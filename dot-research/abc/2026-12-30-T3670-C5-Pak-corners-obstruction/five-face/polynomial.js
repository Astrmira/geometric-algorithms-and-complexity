
const N=['A-','A0','A+','B0','B1','B2','C0','C1','C2'],F=[['A0','B0','C0','B1','C2'],['A-','B0','C1','B1','C2'],['A+','B1','C0','A-','B0'],['A+','B1','C0','B2','C1'],['A0','B1','C1','C0','C2'],['A0','B2','C2','A-','B1']];
const B=256;function mkey(i,j,k){return i+B*j+B*B*k;}function P(a=0n){return a?new Map([[0,BigInt(a)]]):new Map;}function variable(i){return new Map([[B**i,1n]]);}function add(a,b){let z=new Map(a);for(let [i,c] of b){let v=(z.get(i)||0n)+c;if(v)z.set(i,v);else z.delete(i);}return z;}function neg(a){return new Map([...a].map(([i,c])=>[i,-c]));}function sub(a,b){return add(a,neg(b));}function mul(a,b){let z=new Map;for(let [i,c] of a)for(let [j,d] of b){let k=i+j,v=(z.get(k)||0n)+c*d;if(v)z.set(k,v);else z.delete(k);}return z;}function sc(a,b){return mul(a,P(BigInt(b)));}function prod(...a){return a.reduce(mul,P(1n));}function sum(...a){return a.reduce(add,P());}function pow(a,n){let z=P(1n);while(n--)z=mul(z,a);return z;}function det(A){if(A.length===0)return P(1n);let R=P();for(let j=0;j<A.length;j++){if(!A[0][j].size)continue;let z=mul(A[0][j],det(A.slice(1).map(a=>a.filter((_,i)=>i!==j))));R=add(R,j%2?neg(z):z);}return R;}
function rows(q,r,b0,den=P(1n)){
 // b=b0/den; every coefficient gets the common positive factor den.
 let one=P(1n),rm=sub(r,one),r2=mul(r,r),r2m=sub(r2,one),bR=mul(b0,rm),D=den;
 let a1=neg(mul(rm,sub(mul(b0,r2m),mul(D,add(r,P(3n)))))),
 B01=sum(neg(prod(b0,q,r2m)),neg(prod(D,q,r2)),sc(mul(D,q),3),sc(mul(D,r),2)),
 C01=sum(neg(bR),prod(D,q,r2),sc(mul(D,r),-2),sc(D,3)),
 B11=sum(prod(b0,q,r2m),sc(mul(D,q),-2),sc(D,-2)),
 C21=sum(bR,neg(mul(D,q)),neg(D));
 let a2=neg(mul(rm,sum(bR,mul(D,sub(r,P(3n)))))),
 B02=sum(neg(mul(q,bR)),sc(prod(D,q,r),-2),sc(mul(D,q),3),mul(D,r)),
 C12=sum(neg(bR),prod(D,q,r),sc(mul(D,r),-2),sc(D,3)),
 B12=sum(mul(q,bR),prod(D,q,r),sc(mul(D,q),-2),neg(D)),
 C22=sum(bR,neg(mul(D,q)),mul(D,r),sc(D,-2));
 let Aplus3=sum(prod(b0,r,rm),neg(mul(D,q)),neg(mul(D,r))),B13=neg(prod(b0,q,r2m)),C03=neg(prod(D,q,r2m)),Aminus3=sum(neg(bR),prod(D,q,r),D),B03=prod(q,add(b0,D),r2m);
 let A05=prod(D,r,rm,rm),B15=neg(prod(D,q,rm,rm)),C15=B01,C05=mul(r,sum(mul(q,bR),sc(prod(D,q,r),2),sc(mul(D,q),-3),neg(D))),C25=sum(mul(q,bR),prod(D,q,r),sc(mul(D,q),-2),neg(mul(D,r)));
 let A06=mul(r2,sum(bR,neg(mul(D,q)),sc(mul(D,r),3),sc(D,-4))),B26=neg(prod(q,add(b0,sc(D,3)),rm)),C26=neg(prod(D,q,rm)),Aminus6=mul(r,sum(neg(bR),prod(D,q,r),sc(mul(D,r),-3),sc(D,4))),B16=prod(q,add(b0,sc(D,4)),rm);
 let R=[[a1,B01,C01,B11,C21],[a2,B02,C12,B12,C22],[Aplus3,B13,C03,Aminus3,B03],[a2,B02,C12,B12,C22],[A05,B15,C15,C05,C25],[A06,B26,C26,Aminus6,B16]];
 return R.map((a,i)=>N.map(n=>F[i].includes(n)?a[F[i].indexOf(n)]:P()));
}
function coords(q,r,b){let z=P(),o=P(1n);return [[z,z,r,q],[z,z,o,q],[z,z,o,mul(q,r)],[o,z,z,o],[o,P(-1),z,r],[o,P(-2),z,pow(r,2)],[o,b,o,z],[o,add(b,o),r,z],[o,add(b,P(2)),pow(r,2),z]];}
function relationAudit(R,V){let n=0;for(let a of R)for(let j=0;j<4;j++){let p=a.reduce((s,c,i)=>add(s,mul(c,V[i][j])),P());if(p.size)throw Error('symbolic relation failure');n++;}return n;}
function posStats(a){let neg=0,zero=0,m=[];for(let [k,v] of a){if(v<0n){neg++;if(m.length<6)m.push({k:[k%B,Math.floor(k/B)%B,Math.floor(k/(B*B))],v:String(v)});}else if(v===0n)zero++;}return {terms:a.size,negative:neg,zero,constant:String(a.get(0)||0n),bad:m};}
function main(){let [b,r,q]=[variable(0),variable(1),variable(2)],base=rows(q,r,b),rel=relationAudit(base,coords(q,r,b));let x=variable(0),y=variable(1),u=variable(2);q=add(x,P(16));r=add(pow(q,2),y);let den=sc(mul(q,add(P(1),u)),2),num=add(P(64),mul(pow(q,2),u)),R=rows(q,r,num,den),outs=[];for(let i=0;i<6;i++)for(let j of [3,4])outs.push(posStats(R[i][N.indexOf(F[i][j])]));let D=[];for(let i=0;i<6;i++){let a=det(R.filter((_,j)=>j!==i).map(q=>q.slice(0,5)));if(i%2===0)a=neg(a);D.push(posStats(a));}return {rel,outs,D};}
