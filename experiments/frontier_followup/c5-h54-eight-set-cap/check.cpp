#include "base.cpp"
#include "guard.hpp"
int main(){
 G h{};
 for(int b:{0,8}){
  for(int i=b;i<b+8;i+=2)add(h,i,i+1);
  for(int i=0;i<4;i++)for(int j=0;j<4;j++)if(i||j)add(h,b+i,b+4+j);
 }
 unsigned cnt[4]={};
 auto dfs=[&](auto self,int k,G g)->void{
  if(k==4){
   cnt[0]++; if(!ok(g))return;
   cnt[1]++; if(!force(g,16))return;
   cnt[2]++; if(bad_five(g.data(),16))return;
   cnt[3]++;

   return;
  }
  array<int,4> p={0,1,2,3};
  do{G w=g;for(int i=0;i<4;i++)add(w,4*(k/2)+i,8+4*(k%2)+p[i]);self(self,k+1,w);}while(next_permutation(p.begin(),p.end()));
 };
 dfs(dfs,0,h);for(auto c:cnt)cout<<c<<" ";cout<<endl;
}
