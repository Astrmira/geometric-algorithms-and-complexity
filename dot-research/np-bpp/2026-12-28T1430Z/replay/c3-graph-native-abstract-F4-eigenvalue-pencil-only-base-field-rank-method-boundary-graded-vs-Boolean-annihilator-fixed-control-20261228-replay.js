function gradedPencilCounter(m){
 const d=4*m,t=m+2,N=1<<d;
 const pop=x=>{let r=0;while(x){x&=x-1;r++}return r};
 const ms=k=>{const a=[];for(let i=0;i<N;i++)if(pop(i)===k)a.push(i);return a};
 const rk=cs=>{let B=new Map;for(let x of cs){while(x){let p=x.toString(2).length-1;if(B.has(p))x^=B.get(p);else{B.set(p,x);break}}}return B.size};
 let q1=[],q2=[];
 for(let i=0;i<m;i++){let a=1<<(4*i),b=1<<(4*i+1),c=1<<(4*i+2),e=1<<(4*i+3);q1.push(a|c,b|e);q2.push(a|e,b|c,b|e)}
 const src=ms(t),dst=ms(t+2),dm=new Map(dst.map((x,i)=>[x,i])),tm=new Map(src.map((x,i)=>[x,i]));
 function mult(q,a,index){let z=0n;for(let b of q)if(!(a&b)){const j=index.get(a|b);if(j===undefined)throw Error("bad degree");z^=1n<<BigInt(j)}return z}
 let stacked=src.map(a=>mult(q1,a,dm)|(mult(q2,a,dm)<<BigInt(dst.length)));
 let ker=src.length-rk(stacked);
 let q12=new Set;
 for(let a of q1)for(let b of q2)if(!(a&b)){let x=a|b;if(q12.has(x))q12.delete(x);else q12.add(x)}
 let im=rk(ms(t-4).map(a=>mult(q12,a,tm)));
 return {m,d,t,E_t:src.length,stackedRank:rk(stacked),commonKernel:ker,productImage:im,excess:ker-im,q1,q2};
}
function counter(m){
 const d=4*m,n=1<<d,full=(1n<<BigInt(n))-1n;
 const v=Array.from({length:d},(_,i)=>{let b=1<<i,len=2*b,z=((1n<<BigInt(b))-1n)<<BigInt(b);while(len<n){z|=z<<BigInt(len);len*=2}return z});
 const ev=a=>{let z=full;for(let i=0;i<d;i++)if(a&(1<<i))z&=v[i];return z};
 function rnk(cols){const B=new Map();for(let x of cols){while(x){let p=x.toString(2).length-1;if(B.has(p))x^=B.get(p);else{B.set(p,x);break}}}return B.size}
 function pop(x){let z=0;while(x){x&=x-1;z++}return z}
 let f1=0n,f2=0n,q1=[],q2=[];
 for(let i=0;i<m;i++){
  let x1=1<<(4*i),x2=1<<(4*i+1),y1=1<<(4*i+2),y2=1<<(4*i+3);
  q1.push(x1|y1,x2|y2);q2.push(x1|y2,x2|y1,x2|y2);
 }
 for(let a of q1)f1^=ev(a);for(let a of q2)f2^=ev(a);
 let out=[];
 for(let s=Math.max(0,m+1);s<=Math.min(2*m-1,m+2);s++){
  const p=[],h=[];for(let a=0;a<n;a++){let k=pop(a);if(k<=s)p.push(ev(a));if(k<=s-4)h.push(ev(a));}
  const dim=p.length-rnk(p.map(a=>a&(f1|f2)));
  const prod=(full^f1)&(full^f2),dimProd=rnk(h.map(a=>a&prod));
  out.push({s,p:p.length,commonAnn:dim,productImage:dimProd,strict:dim>dimProd});
 }
 return {m,d,q1,q2,out};
}
console.log(JSON.stringify({graded:gradedPencilCounter(3),Boolean:counter(3),scope:"Fixed abstract F2 polynomials; graded obstruction only, no Boolean counter or data."},null,2));
