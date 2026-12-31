function legal(w){let n=Math.max(...w)+1;for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let x=0;x<n;x++)for(let y=0;y<x;y++){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k>4)return false;}return true;}
function norm(w){let M=new Map();return w.map(x=>{if(!M.has(x))M.set(x,M.size);return M.get(x);});}
function loss(w,S){let z=-1,L=0;for(let x of w)if(!S.includes(x)&&x!==z){z=x;L++;}return w.length-L;}
let rows=[];for(let m=4;m<=15;m++){let w=[0],next=5;for(let i=1;i<m-3;i++)w.push(next++,0);w.push(1,0,2,0,3,0,3,2,1); // q=1; A=0,z=2,B=3
 // prefix A count m-3, block A three => m
 for(let k=2;k<m;k++){if(w.at(-1)===2)w.push(next++);w.push(2);}for(let k=2;k<m;k++){if(w.at(-1)===3)w.push(next++);w.push(3);}
 w=norm(w);if(!legal(w))throw Error('high invalid');let A=w[0],i=w.findIndex((x,j)=>j+6<w.length&&w[j+2]===x&&w[j+4]===x&&w[j+3]===w[j+5]&&w[j+1]===w[j+6]),a=w[i],z=w[i+1],b=w[i+3],q=w[i-1];
 let cnt=x=>w.filter(y=>y===x).length;if(!(a<q&&q<z&&z<b)||Math.min(cnt(a),cnt(z),cnt(b))<4||w[i+7]!==q||loss(w,[a,z,b])!==loss(w,[a])+loss(w,[z])+loss(w,[b])-2)throw Error('high wrap');
 let r=norm(w.slice().reverse()),j=r.findIndex((x,k)=>k+6<r.length&&r[k+5]===x&&r[k+1]===r[k+3]&&r[k+2]===r[k+4]&&r[k+2]===r[k+6]),Z=r[j],AA=r[j+1],BB=r[j+2],Q=r[j-1];if(!legal(r)||!(AA<Z&&Z<Q&&Q<BB)||r[j+7]!==Q)throw Error('reverse wrap');
 rows.push({m,length:w.length,forward:[a,q,z,b],reverse:[AA,Z,Q,BB],counts:[cnt(a),cnt(z),cnt(b)]});
}console.log(JSON.stringify(rows,null,2));