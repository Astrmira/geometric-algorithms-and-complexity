#include <functional>
#include <map>
using DD=std::vector<std::vector<int>>;
DD dist(const std::vector<U>& G){
 DD d(n,std::vector<int>(n,-1));
 for(int i=0;i<n;i++){
  U w=1u<<i,seen=0;int t=0;
  while(w){
   U v=0;seen|=w;
   while(w){int j=std::countr_zero(w);w&=w-1;d[i][j]=t;v|=G[j];}
   w=v&~seen;t++;
  }
 }
 return d;
}
std::vector<int> feat(const DD& D){
 std::vector<int> V;for(auto&d:D){auto t=d;std::sort(t.begin(),t.end());unsigned j=0;
  for(int x:t)j=13*j+x;V.push_back(j);
 }return V;
}
bool same(const DD& D,const DD& E,const std::vector<int>& A,const std::vector<int>&B){
 std::vector<int> p(n),order(n);std::iota(order.begin(),order.end(),0);
 std::stable_sort(order.begin(),order.end(),[&](int a,int b){
   if(std::count(A.begin(),A.end(),A[a])!=std::count(A.begin(),A.end(),A[b]))
     return std::count(A.begin(),A.end(),A[a])<std::count(A.begin(),A.end(),A[b]);
   return a<b;
 });
 // Select recursively using distances to previous assignments.
 auto visit=[&](auto&self,int i,U rem)->bool{
   if(!rem)return true;
   int u=order[i];
   while(rem){int v=std::countr_zero(rem);rem&=rem-1;
    if(A[u]!=B[v])continue;
    bool ok=true;
    for(unsigned j=0;j<i;j++)if(D[u][order[j]]!=E[v][p[j]]){ok=false;break;}
    if(!ok)continue;
    p[i]=v;
    // Preserve untried original assignments at the next recursive level.
    U occupied=0;for(unsigned j=0;j<=i;j++)occupied|=1u<<p[j];
    if(self(self,i+1,full&~occupied))return true;
   }
   return false;
 };
 return visit(visit,0,full);
}
