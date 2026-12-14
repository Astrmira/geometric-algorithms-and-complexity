#include "base.cpp"
#include "guard.hpp"
bool cap(G const&,int);
bool safe(G const&g,int n){return ok(g,n)&&force(g,n)&&(n<=8||cap(g,n))&&!bad_five(g.data(),n);}
using namespace std;
vector<G> shells;
void init(int e){
 const V types{63,62,30,39,7,11,19,3,12,1,0};
 for(int a:types)for(int b:types){
  if(pc(a)<pc(b)||pc(a)+pc(b)+8<e)continue;
  for(int u:normal(masks(a,b,e-pc(a)-pc(b),pc(a)==pc(b),false),a,b)){
   G h{};block(h,0,a);block(h,4,b);cross(h,0,4,u);
   if(choose4(h,8)>pc(a)||!safe(h,8))continue;
   bool dup=false;
   for(auto &g:shells){
     V p(8);auto rec=[&](auto self,int i,int used)->bool{
       if(i==8)return true;
       for(int j=0;j<8;j++)if(!(used>>j&1)&&pc(g[j])==pc(h[i])){
         bool ok=true;for(int t=0;t<i;t++)if((h[i]>>t&1)!=(g[j]>>p[t]&1))ok=false;
         if(ok){p[i]=j;if(self(self,i+1,used|(1<<j)))return true;}
       }
       return false;
     };
     if(rec(rec,0,0)){dup=true;break;}
   }
   if(!dup)shells.push_back(h);
  }
 }
}


bool cap(G const&g,int n){
 int edges=ed(g,n);
 if(n==9)for(int w=0;w<n;w++){if(edges-pc(g[w])>17)return false;}
 if(n==10)for(int i=0;i<n;i++)for(int j=0;j<i;j++)if(edges-pc(g[i])-pc(g[j])+int(g[i]>>j&1)>17)return false;
 for(unsigned k=7;k<(1u<<(n-1));){ // choose 3 with newest vertex to form a K44 part
  unsigned x=g[n-1];for(int z=k;z;z&=z-1)x&=g[__builtin_ctz(z)];if(pc(x)>=4)return false;
  unsigned a=k&-k,b=k+a;k=b|(((b^k)>>2)/a);
 }
 return true;
}
