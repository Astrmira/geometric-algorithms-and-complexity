// Pure Walsh finite-field matrix checks and cross-field anchor bank containment.
'use strict';const assert=require('node:assert/strict');
const pop=x=>{let r=0;while(x){x&=x-1;r^=1}return r};
const rank=(rows,p)=>{let a=rows.map(r=>r.map(x=>((x%p)+p)%p));if(!a.length)return 0;let k=0;for(let j=0;j<a[0].length&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let inv=1;while(a[k][j]*inv%p!==1)inv++;a[k]=a[k].map(x=>x*inv%p);for(let i=k+1;i<a.length;i++)if(a[i][j]){let t=a[i][j];a[i]=a[i].map((x,l)=>(x-t*a[k][l]+p*p)%p)}k++;}return k;};
const out=[];
for(let s of [2,3,4]){let q=1<<s,Jfull=Array.from({length:q-1},(_,j)=>j+1),Afull=Array.from({length:q},(_,i)=>i),chi=(t,a)=>pop(t&a)?-1:1,sub=(A,J)=>A.map(t=>J.map(a=>chi(t,a)));
 const h2=Jfull.map(a=>Afull.slice(1).map(t=>pop(t&a))),h3=Jfull.map(a=>Afull.slice(1).map(t=>pop(t&a)));
 assert.equal(rank(h2,2),s);assert.equal(rank(h3,3),q-1);
 // q=4,8 all row subsets and all column subsets; q=16 fixed representative profiles.
 const subset=(m,I)=>I.filter((x,j)=>m>>j&1);
 let Ap=s<4?Array.from({length:1<<q},(_,m)=>subset(m,Afull)):[[],Afull,Afull.filter(t=>!(t&1)),Afull.filter(t=>t<5),Afull.filter(t=>t>=3),Afull.filter(t=>pop(t))];
 let Jp=s<4?Array.from({length:1<<(q-1)},(_,m)=>subset(m,Jfull)):[[],Jfull,Jfull.filter(a=>a&1),Jfull.filter(a=>a<=7),Jfull.filter(a=>a>4)];
 let pairs=0,translates=0,strict=0;for(const A of Ap)for(const J of Jp){let r=rank(sub(A,J),3);assert(q*r>=A.length*J.length);pairs++;if(s===2||s===4)for(let u=0;u<q;u++){assert.equal(rank(sub(A.map(t=>t^u),J),3),r);translates++}}
 // Balanced columns, all selector placements for q<=8, fixed for q=16.
 const S=Jfull.filter(a=>a<=Math.floor((q-1)/2)),T=Jfull.filter(a=>!S.includes(a));
 for(const A of Ap){let C=Afull.filter(t=>!A.includes(t)),w=rank(sub(A,T),3)+rank(sub(C,S),3);assert(w>=Math.min(S.length,T.length));strict++}
 out.push({s,q,r2:s,r3:q-1,pairs,translates,strict,balancedLower:Math.min(S.length,T.length)})
}
console.log(JSON.stringify(out));
