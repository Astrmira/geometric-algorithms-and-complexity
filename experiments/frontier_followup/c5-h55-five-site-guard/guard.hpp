// Prefix-safe test: h[0..n-1] is an induced subgraph of H, at most 16 sites.
// Returns a bitmask of an obstruction or 0 (inconclusive).
#pragma once
inline unsigned bad_five(const unsigned* h, unsigned n){
 const unsigned V=(1u<<n)-1;
 unsigned possible[16][16]={};
 for(unsigned i=0;i<n;++i) for(unsigned j=0;j<i;++j){
  const unsigned endpoints=(1u<<i)|(1u<<j);
  const unsigned pool=V&~endpoints;
  unsigned cand;
  if(h[i]>>j&1){
   unsigned common=h[i]&h[j]&V, forced=0, conflict=0;
   cand=pool&~(h[i]|h[j]);
   for(unsigned w=cand;w;w&=w-1){
    unsigned k=__builtin_ctz(w), c=common&h[k];
    if(c&(c-1)){forced|=1u<<k;conflict|=h[k];}
   }
   if(__builtin_popcount(forced)>=3) cand=forced;
   else if(__builtin_popcount(forced)==2) cand&=~conflict|forced;
  }else cand=pool&~(h[i]&h[j]);
  possible[i][j]=possible[j][i]=cand;
 }
 // Require each of three center tests. G triangles always survive.
 for(unsigned a=0;a<n;++a)for(unsigned b=0;b<a;++b)
 for(unsigned c=0;c<b;++c){
  if((possible[a][b]>>c & possible[a][c]>>b & possible[b][c]>>a)&1) continue;
  possible[a][b]&=~(1u<<c);
  possible[a][c]&=~(1u<<b);
  possible[b][c]&=~(1u<<a);
 }
 for(unsigned a=4;a<n;++a)for(unsigned b=3;b<a;++b)
 for(unsigned c=2;c<b;++c){
  unsigned t=1u<<a|1u<<b|1u<<c;
  unsigned abc=possible[a][b];
  if(abc>>c&1)continue;
  abc|=possible[a][c]|possible[b][c];
  for(unsigned d=1;d<c;++d){
   if(abc>>d&1)continue;
   unsigned z=((1u<<d)-1)&~(abc|possible[a][d]|possible[b][d]|possible[c][d]);
   if(z)return t|(1u<<d)|(z&-z);
  }
 }
 return 0;
}
