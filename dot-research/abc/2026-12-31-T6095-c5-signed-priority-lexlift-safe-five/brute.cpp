#include <array>
#include <vector>
#include <iostream>
#include <cstdint>
#include <climits>
using G=std::array<uint16_t,15>;
using namespace std;
int count(const G &a,unsigned v,int k){
 int n=__builtin_popcount(v);if(n<k)return 0;if(k==0)return 1;if(k==1)return n;
 if(k==2){int s=0;while(v){int i=__builtin_ctz(v);v&=v-1;s+=__builtin_popcount(v&~(unsigned)a[i]);}return s;}
 int s=0;while(__builtin_popcount(v)>=k){int i=__builtin_ctz(v);v&=v-1;s+=count(a,v&~(unsigned)a[i],k-1);}return s;
}
int main(){
 vector<G>S[16];G g{};g[0]=2;g[1]=1;S[2].push_back(g);
 for(int n=3;n<=15;n++){
  uint64_t ct=0,attain=0;int mn=INT_MAX;G best{};
  for(int a=2;a<n;a++){int b=n+1-a,shift=a-1;
   for(auto &L:S[a])for(auto &R:S[b]){
    G q=L;for(int j=0;j<b;j++)q[j+shift]|=uint16_t(R[j]<<shift);q[0]|=1<<(n-1);q[n-1]|=1;
    int edge=0;for(int j=0;j<n;j++)edge+=__builtin_popcount(q[j]);if(edge!=2*(2*n-3))return 4;
    int k=count(q,(1u<<n)-1,5);ct++;
    if(k<mn){mn=k;attain=1;best=q;}else if(k==mn)attain++;
    S[n].push_back(q);
   }
  }
  cout<<n<<" "<<ct<<" "<<mn<<" "<<attain<<std::endl;
 }
}
