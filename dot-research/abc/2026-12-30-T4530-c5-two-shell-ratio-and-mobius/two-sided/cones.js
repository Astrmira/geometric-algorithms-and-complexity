function coneRayCatalogue(rows){
 let found=new Map,covered=0n,all=(1n<<BigInt(rows.length))-1n;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let x=cross(rows[i],rows[j]);if(!x.some(z=>z!==0n))continue;let pos=0n,neg=0n;for(let k=0;k<rows.length;k++){let z=dot(rows[k],x);if(z>0n)pos|=1n<<BigInt(k);else if(z<0n)neg|=1n<<BigInt(k);if(pos&&neg)break;}if(pos&&neg)continue;if(!pos&&!neg)throw Error('rank3 cone ray cannot be common zero');if(neg){x=x.map(a=>-a);pos=neg;}let g=x.reduce((d,a)=>gcd(d,a),0n);x=x.map(a=>a/g);covered|=pos;found.set(x.join(),x);}
 return {strict:covered===all,rays:[...found.values()]};
}
