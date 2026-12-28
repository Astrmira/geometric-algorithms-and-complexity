// Exact finite S-term and projection-top extension replay; no raw inventory.
const P = {
 A:(x,y,z)=>x&y&z, O:(x,y,z)=>x|y|z,
 M:(x,y,z)=>(x&y)|(x&z)|(y&z), X:(x,y,z)=>x^y^z,
 P:(x,y,z)=>x
};
const n4=["A","O","M","X"],n5=[...n4,"P"];
const tt=f=>Array.from({length:8},(_,i)=>f((i>>2)&1,(i>>1)&1,i&1)).join("");
const names=new Map(n5.map(k=>[tt(P[k]),k]));
const Phi=(p,q,r,s)=>(x,y,z)=>p(q(x,y,z),r(x,y,z),s(x,y,z));
const F=(p,q)=>Phi(p,p,q,q);
const J=(p,q)=>(x,y,z)=>p(q(x,y,y),q(y,z,z),q(z,x,x));
const S=(p,q)=>F(J(p,q),J(q,p));
const Rot=(p,q)=>(x,y,z)=>p(q(x,y,z),q(y,z,x),q(z,x,y));
const S5=(p,q)=>S(Rot(q,p),Rot(p,q));
const table4=n4.map(a=>n4.map(b=>names.get(tt(S(P[a],P[b])))));
const table5=n5.map(a=>n5.map(b=>names.get(tt(S5(P[a],P[b])))));
const expected4=[["A","M","A","A"],["M","O","O","O"],["A","O","M","X"],["A","O","X","X"]];
const expected5=[...expected4.map((r,i)=>[...r,n4[i]]),n5];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(table4,expected4)||!eq(table5,expected5))throw Error("table mismatch");
for(const [D,tab] of [[n4,table4],[n5,table5]]){
 for(let a=0;a<D.length;a++)for(let b=0;b<D.length;b++){
   if(tab[a][b]!==tab[b][a])throw Error("not commutative");
   if(a===b&&tab[a][b]!==D[a])throw Error("not idempotent");
 }
 for(const guard of ["A","O"]){
   const chain=[guard,"X","M",...(D.length===5?["P"]:[])];
   for(const a of chain)for(const b of chain){
     if(tab[D.indexOf(a)][D.indexOf(b)]!==chain[Math.min(chain.indexOf(a),chain.indexOf(b))])throw Error("wrong min");
   }
 }
}
console.log(JSON.stringify({P4:table4,P5:table5,checks:"PASS"}));