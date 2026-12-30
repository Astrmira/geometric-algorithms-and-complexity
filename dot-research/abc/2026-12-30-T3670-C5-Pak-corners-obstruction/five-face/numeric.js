
const faceNames=[['A0','B0','C0','B1','C2'],['A-','B0','C1','B1','C2'],['A+','B1','C0','A-','B0'],['A+','B1','C0','B2','C1'],['A0','B1','C1','C0','C2'],['A0','B2','C2','A-','B1']];
const names=['A-','A0','A+','B0','B1','B2','C0','C1','C2'];
function exactPak(M,m,j,k,d){
 M=BigInt(M);m=BigInt(m);j=BigInt(j);k=BigInt(k);d=BigInt(d);let q=4n*(M+m),r=q**(2n*d),bb=2n*M+j+k;assert(M>=1n&&m>=3n&&d>=1n&&j>=1n&&k>=1n&&j+2n*d<=m&&k+2n*d<=m,'valid arithmetic square');let V=[[0n,0n,r,q],[0n,0n,1n,q],[0n,0n,1n,q*r]];for(let z=0n;z<3n;z++)V.push([1n,-z*d,0n,r**z]);for(let z=0n;z<3n;z++)V.push([1n,bb+z*d,r**z,0n]);assert(bb*q>32n*d&&2n*bb<q*d&&r>=q*q,'Pak parameter region');
 let R=[],checks=0,outs=0;for(let X of faceNames){let I=X.map(a=>names.indexOf(a)),c=I.map((_,i)=>BigInt(i%2?-1:1)*determinant(I.filter((_,j)=>j!==i).map(k=>V[k])));if(c[3]<0n)c=c.map(x=>-x);assert(c[3]>0n&&c[4]>0n,'outsider circuit coefficients');outs+=2;let g=c.reduce(gcd,0n);c=c.map(x=>x/g);let row=Array(9).fill(0n);for(let [i,j] of I.entries())row[j]=c[i];for(let z=0;z<4;z++){assert(row.reduce((s,v,i)=>s+v*V[i][z],0n)===0n,'full numeric circuit');checks++;}R.push(row);}
 let w=R.map((_,i)=>BigInt(i%2?1:-1)*determinant(R.filter((_,j)=>j!==i).map(a=>a.slice(0,5))));if(w[0]<0n)w=w.map(x=>-x);assert(w.every(x=>x>0n),'all positive relation cofactor weights');let g=w.reduce(gcd,0n);w=w.map(x=>x/g);for(let z=0;z<9;z++){assert(R.reduce((s,a,i)=>s+a[z]*w[i],0n)===0n,'exact positive dependence');checks++;}
 return {M:String(M),m:String(m),j:String(j),k:String(k),d:String(d),q:String(q),rBits:r.toString(2).length,beta:Q(bb,d).map(String),checks,outs,weights:w.map(String),R:R.map(a=>a.map(String)),V:V.map(a=>a.map(String))};
}
