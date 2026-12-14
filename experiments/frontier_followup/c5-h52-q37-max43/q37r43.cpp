#include "base.cpp"
#include "guard.hpp"
G extend(G h,int v,int m){
 for(int z=m;z;z&=z-1)add(h,v,__builtin_ctz(z));
 return h;
}
int main(){
 long long seeds=0,sizes[7]={},pairs=0,success=0;
 G h{};while(cin>>h[0]){
  seeds++;for(int j=1;j<14;j++){cin>>h[j];assert(cin);}
  assert(ed(h,14)==43&&ok(h,14)&&force(h,14)&&!bad_five(h.data(),14));
  V pool[7];
  for(int mask=0;mask<(1<<14);mask++){
   int d=pc(mask);if(d<3||d>5)continue;
   G g=extend(h,14,mask);
   if(ok(g,15)&&force(g,15)&&!bad_five(g.data(),15)){
    pool[d].push_back(mask);sizes[d]++;
   }
  }
  for(int b=0;b<=1;b++)for(int d=5-b;d<=5;d++){
   int e=9-b-d;
   for(int x:pool[d]){
    G g=extend(h,14,x);
    for(int y:pool[e]){
     if(d==e&&y>x)continue;
     G a=extend(g,15,y|(b<<14));pairs++;
     if(!ok(a)||!force(a,16)||bad_five(a.data(),16))continue;
     bool good=true;for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int k=0;k<j;k++)if(pc(a[i])+pc(a[j])+pc(a[k])-((a[i]>>j)&1)-((a[i]>>k)&1)-((a[j]>>k)&1)<15)good=false; if(!good)continue;
     assert(ed(a,16)==52);success++;cout<<"SURVIVOR";for(auto v:a)cout<<" "<<v;cout<<endl;
    }
   }
  }
  if(seeds%100==0)cerr<<"step "<<seeds<<" "<<pairs<<" "<<success<<endl;
 }
 cerr<<seeds;for(int d=3;d<=5;d++)cerr<<" "<<sizes[d];cerr<<" "<<pairs<<" "<<success<<endl;
}
