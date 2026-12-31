let n=0,bank=0,tab=0,vertex=0;function ok(x){n++;if(!x)throw Error('assert '+n)}
// all positive rational deficits; independently enumerate actual row-one tables
for(let D=3;D<=35;D++)for(let x=1;x<D-1;x++)for(let y=1;y<D-x;y++){
 const t=[x,y,D-x-y],r=t.map(x=>D-x),l=[2*t[1]*t[2],2*t[0]*t[2],2*t[0]*t[1]],c=BigInt(l[0])*BigInt(l[1])*BigInt(l[2]),w=l.map(x=>c/BigInt(x));
 const vp=r.reduce((a,x,i)=>a+w[i]*BigInt(x*x),0n)-c;let max=null,b=0;bank++;const sx=x*y+x*t[2]+y*t[2],px=x*y*t[2];ok(27*(D*sx+px)<=10*D**3);
 for(let a=Math.max(0,D-r[1]-r[2]);a<=Math.min(D,r[0]);a++)for(let b0=0;b0<=Math.min(D-a,r[1]);b0++){
 let c0=D-a-b0;if(c0<0||c0>r[2])continue;let row=[a,b0,c0],row2=r.map((x,i)=>x-row[i]),e=row.map((x,i)=>x*x+row2[i]**2),v=e.reduce((a,x,i)=>a+w[i]*BigInt(x),0n);tab++;ok(v<=vp);if(max===null||v>max)max=v;
 let support=row.filter(x=>x>0).length+row2.filter(x=>x>0).length;if(support===4){vertex++;ok(v===vp);}
 }ok(max===vp);
}
// uniform direct stars and mixture
let es=Array(3).fill(0);for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3,A=Array(3).fill(0),B=Array(3).fill(0);A[i]=1;B[i]=1;A[j]=2;B[k]=2;for(let s=0;s<3;s++){ok(A[s]+B[s]===2);es[s]+=A[s]**2+B[s]**2;}}ok(es.every(x=>x===10));
console.log(JSON.stringify({assertions:n,marginBanks:bank,actualTables:tab,vertexTables:vertex,uniform:'10/27'}));