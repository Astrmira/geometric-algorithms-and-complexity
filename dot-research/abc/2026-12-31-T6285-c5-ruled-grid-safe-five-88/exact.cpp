#include <bits/stdc++.h>
using namespace std;using U=unsigned __int128;using W=array<uint64_t,5>;
int n,m,e;U A[96];W B[96];uint64_t nodes=0,leaves=0,h[305]={};int best=305;U bestS=0;
int ct(U x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int low(U x){auto a=(uint64_t)x;return a?__builtin_ctzll(a):64+__builtin_ctzll((uint64_t)(x>>64));}
int cov(W x){int h=0;for(auto q:x)h+=__builtin_popcountll(q);return h;}
void bk(U P,U X,U S,W V){
 nodes++;
 if(!P){if(!X){leaves++;int t=m-cov(V);h[t]++;if(t<best){best=t;bestS=S;cerr<<"best="<<best<<" leaves="<<leaves<<endl;}}return;}
 U Y=P|X;int p=-1,k=-1;
 while(Y){int q=low(Y);Y&=Y-1;int c=ct(P&A[q]);if(c>k){k=c;p=q;}}
 U C=P&~A[p];
 while(C){int q=low(C);U b=U(1)<<q;C&=C-1;W Z=V;for(int j=0;j<5;j++)Z[j]|=B[q][j];bk(P&A[q],X&A[q],S|b,Z);P&=~b;X|=b;}
}
int main(){cin>>n>>m>>e;assert(n==96&&m==304);U full=(U(1)<<n)-1;for(int i=0;i<n;i++)A[i]=full&~(U(1)<<i);for(int i=0;i<e;i++){int a,b;cin>>a>>b;A[a]&=~(U(1)<<b);A[b]&=~(U(1)<<a);}for(int i=0;i<m;i++){int k;cin>>k;while(k--){int j;cin>>j;B[j][i/64]|=uint64_t(1)<<(i%64);}}
 bk(full,0,0,{});cout<<"nodes "<<nodes<<" leaves "<<leaves<<" minimum "<<best<<"\n";cout<<"witness ";for(int i=0;i<n;i++)if(bestS>>i&1)cout<<i<<" ";cout<<"\n";for(int i=0;i<=m;i++)if(h[i])cout<<i<<" "<<h[i]<<"\n";
}
