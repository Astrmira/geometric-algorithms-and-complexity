#define main seed_generator
#include "dense.cpp"
#undef main
int main(){
 G h{900,396,643,770,896,896,896,119,123,125};
 for(int i=0;i<10;i++)for(int j=0;j<=i;j++)
  assert(i==j?!(h[i]>>j&1):((h[i]>>j&1)==(h[j]>>i&1)));
 assert(usable(h,10));
 const unsigned B=113, X=14;
 int complete=0;
 for(int v=0;v<10;v++){
  G L{}; int active=0,forced=0;
  for(int i=0;i<10;i++)for(int j=0;j<i;j++){
   if(i==v||j==v||(h[i]>>j&1)||pc(h[i]&h[j]&h[v])<2)continue;
   if((B>>i&1)&&(B>>j&1))forced++;
   if(v==0&&((X>>j&1)&&(B>>i&1)))active++;
   if(!(h[v]>>i&1)&&!(h[v]>>j&1))add(L,i,j);
  }
  if(X>>v&1){assert(forced==6);complete++;}
  if(v==0)assert(active==9);
  int n=0;for(auto w:L)n+=!!w;
  if(v==0)assert(n==5&&ed(L,10)==9);
  else if(B>>v&1){
   assert(n==6&&ed(L,10)==11&&pc(L[2])==2);
   int x=__builtin_ctz(L[2]),y=__builtin_ctz(L[2]&(L[2]-1));
   assert(L[x]>>y&1);
  }else assert(n<=4);
 }
 assert(complete==3);
 cout<<"ten-site guard passes; three complete extenders; mixed K3,3; triangle links planar\n";
}
