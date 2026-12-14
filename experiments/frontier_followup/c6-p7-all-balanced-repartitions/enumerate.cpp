#include<bits/stdc++.h>
using namespace std;
int g[21][21]={}, N=21;
bool cut(int a,int b,int c){
 int mi=0;
 while(a){
 int i=__builtin_ctz(a);a&=a-1;
 for(int x=b;x;x&=x-1)if(!(g[i][__builtin_ctz(x)]&c)&&++mi>4)return 1;
 }
 return 0;
}
bool augment(int a,int i,int c,int&vis,int*mate){
  for(int t=g[a][i]&c;t;t&=t-1){
    int j=__builtin_ctz(t);if(vis&(1<<j))continue;
    vis|=1<<j;
    if(mate[j]<0||augment(a,mate[j],c,vis,mate)){mate[j]=i;return true;}
  }
  return false;
}
bool fail(int a,int b,int c){
 int miss=0;
 for(;a;a&=a-1){
   int x=__builtin_ctz(a),match[21];fill(match,match+21,-1);
   for(int z=b;z;z&=z-1){
      int vis=0;if(!augment(x,__builtin_ctz(z),c,vis,match)&&++miss>4)return true;
   }
 }
 return false;
}
long long n,good,nxt;
int main(){int i,j,k;while(cin>>i>>j>>k){
 g[i][j]|=1<<k;g[i][k]|=1<<j;g[j][i]|=1<<k;g[j][k]|=1<<i;g[k][i]|=1<<j;g[k][j]|=1<<i;
}
int full=(1<<21)-1;
for(int A=1;A<=full;A+=2)if(__builtin_popcount(A)==7){
 int L=A^full;
 for(int B=L;B;B=(B-1)&L)if((B&(L&-L))&&__builtin_popcount(B)==7){
  n++;int C=L^B;
  if(cut(A,B,C)||cut(B,C,A)||cut(C,A,B))continue;
  good++;
  if(fail(A,B,C)||fail(B,C,A)||fail(C,A,B))continue;
  nxt++;
  cout<<A<<" "<<B<<" "<<C<<"\n";
 }
}
cerr<<n<<" "<<good<<" "<<nxt<<endl; assert(n==66512160 && good==30133 && nxt==22);
}
