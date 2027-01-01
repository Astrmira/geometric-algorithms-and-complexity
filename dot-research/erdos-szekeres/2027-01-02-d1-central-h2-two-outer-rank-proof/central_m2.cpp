#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;
vector<int>T;vector<int> typ[4];int R[4]={},Small,RS,RV,Outer;
vector<int> cap[20][20],cup[20][20];
vector<pair<int,int>> capFront[20][20],cupFront[20][20];int outside[20],pred[20];
map<int,vector<vector<int>>> ords;long long intervalBlocked=0,orderTests=0;
long long tally[7][7]={},surv[7][7]={},totalCases=0,blocked=0;
vector<array<int,3>> samples;map<array<int,3>,long long> cats;
int rect(int a,int b){int m=0;for(int u=0;u<a;u++)for(int c=0;c<b;c++)m|=1<<(u*3+c);return m;}
bool proper(int a,int b){return a!=b&&!(a&~b);}
int minCoord(int d,int which){int x=4;for(int i=0;i<9;i++)if(d>>i&1)x=min(x,which?i%3:i/3);return x;}
int maxCoord(int d,int which){int x=-1;for(int i=0;i<9;i++)if(d>>i&1)x=max(x,which?i%3:i/3);return x;}
bool some(const vector<int>&V,int mask){for(int v:V)if(!(v&~mask))return true;return false;}
void orders(int m){
 if(ords.count(m))return;auto& out=ords[m];vector<int> a;
 auto f=[&](auto&& self,int M)->void{
  if(!M){out.push_back(a);return;}
  for(int i=0;i<20;i++)if((M>>i&1)&&!(pred[i]&M)){a.push_back(i);self(self,M&~(1<<i));a.pop_back();}
 };f(f,m);
}
bool possibleIntervals(const vector<int>&A,const vector<int>&B,const int*forb){
 orderTests++;int n=A.size(),m=B.size();if(!n||!m)return false;
 bool prev[11][11]={},nxt[11][11];
 for(int i=0;i<n;i++){
  int a=A[i],maxx=m,miny=0,bits=0;
  for(int j=0;j<m;j++){int b=B[j];if(!(T[b]&~T[a]))maxx=min(maxx,j);if(!(T[a]&~T[b]))miny=max(miny,j+1);if(forb[a]>>b&1)bits|=1<<j;}
  for(int x=0;x<=m;x++)for(int y=0;y<=m;y++)nxt[x][y]=false;
  for(int x=0;x<=maxx;x++)for(int y=max(x+1,miny);y<=m;y++){
   if(bits & (((1<<y)-1)^((1<<x)-1)))continue;
   if(i==0){if(x==0)nxt[x][y]=true;}
   else {bool ok=false;for(int u=0;u<=x&&!ok;u++)for(int v=x;v<=y;v++)if(prev[u][v]){ok=true;break;}nxt[x][y]=ok;}
  }
  bool any=false;for(int x=0;x<=m;x++)for(int y=0;y<=m;y++){prev[x][y]=nxt[x][y];any|=prev[x][y];}if(!any)return false;
 }
 for(int x=0;x<m;x++)if(prev[x][m])return true;return false;
}
bool contradiction(int S,int V,int W){
 int both=S&V,outer=W&Outer,forb[20]={};
 for(int o:typ[3])if(outer>>o&1){
  bool front=(T[o]&(1<<(2*3+1)))||(T[o]&(1<<(1*3+2)))||!(S&outside[o])||!(V&outside[o]);
  int capReach=0,cupReach=0;
  for(int d=0;d<20;d++){
   if(S>>d&1){bool ac=some(cap[o][d],S|W);
    if(front&&!ac)for(auto [i,j]:capFront[o][d])if((S>>i&1)&&((S|W)>>j&1)){ac=true;break;}
    if(ac)capReach|=1<<d;}
   if(V>>d&1){bool au=some(cup[o][d],V|W);
    if(front&&!au)for(auto [i,j]:cupFront[o][d])if((V>>i&1)&&((V|W)>>j&1)){au=true;break;}
    if(au)cupReach|=1<<d;}
  }
  if(capReach&cupReach)return true;
  for(int d=0;d<20;d++)if(capReach>>d&1)forb[d]|=cupReach;
 }
 orders(S);orders(V);
 for(const auto&A:ords[S])for(const auto&B:ords[V])if(possibleIntervals(A,B,forb))return false;
 intervalBlocked++;return true;
}
void search(int i,int n,int S,int V,int W){
 if(i==20){if(n!=21)return;totalCases++;
  int m=__builtin_popcount((unsigned)(W&Outer)),z=__builtin_popcount((unsigned)(W&Small));if(m!=2)return;tally[m][z]++;
  if(contradiction(S,V,W)){blocked++;return;}surv[m][z]++;cats[{W&Outer,RS&~(S|W),RV&~(V|W)}]++;if(samples.size()<100)samples.push_back({S,V,W});return;}
 int rest=0;for(int j=i;j<20;j++)rest+=(Small>>j&1)?2:1;
 if(n+rest<21||n>21)return;
 int t=1<<i;
 search(i+1,n,S,V,W);search(i+1,n+1,S,V,W|t);
 if(RS&t)search(i+1,n+1,S|t,V,W);
 if(RV&t)search(i+1,n+1,S,V|t,W);
 if(Small&t)search(i+1,n+2,S|t,V|t,W);
}
int main(){
 for(int m=0;m<(1<<9);m++){
  bool ok=true;for(int u=0;u<3;u++)for(int c=0;c<3;c++)if(m>>(u*3+c)&1)if((rect(u+1,c+1)&m)!=rect(u+1,c+1))ok=false;
  if(ok)T.push_back(m);
 }assert(T.size()==20);
 for(int i=0;i<20;i++){
  bool s=!(T[i]&~rect(3,2)),v=!(T[i]&~rect(2,3));int z=s&&v?0:s?1:v?2:3;
  typ[z].push_back(i);R[z]|=1<<i;
 }Small=R[0];RS=R[0]|R[1];RV=R[0]|R[2];Outer=R[3];
 for(int o=0;o<20;o++)for(int i=0;i<20;i++){if(T[i]&~T[o])outside[o]|=1<<i;if(proper(T[o],T[i]))pred[o]|=1<<i;}
 for(int o:typ[3])for(int d=0;d<20;d++)if((RS|RV)>>d&1)for(int i=0;i<20;i++)if(T[o]&~T[i])for(int j=0;j<20;j++)if(proper(T[j],T[i])&&proper(T[d],T[j])){
  int a=T[o]&~T[i],b=T[i]&~T[j],c=T[j]&~T[d];
  if(maxCoord(a,0)<=minCoord(b,0)&&maxCoord(b,0)<=minCoord(c,0)){
   if(proper(T[i],T[o]))cap[o][d].push_back((1<<i)|(1<<j));
   else capFront[o][d].push_back({i,j});
  }
  if(maxCoord(a,1)<=minCoord(b,1)&&maxCoord(b,1)<=minCoord(c,1)){
   if(proper(T[i],T[o]))cup[o][d].push_back((1<<i)|(1<<j));
   else cupFront[o][d].push_back({i,j});
  }
 }
 for(int i=0;i<20;i++)cout<<"TYPE "<<i<<" "<<T[i]<<" "<<((Small>>i&1)?0:(RS>>i&1)?1:(RV>>i&1)?2:3)<<"\n";
 search(0,0,0,0,0);
 cout<<"ALL "<<totalCases<<" blocked "<<blocked<<" surviving "<<totalCases-blocked<<" intervalBlocked "<<intervalBlocked<<" orderTests "<<orderTests<<"\n";
 for(int m=0;m<7;m++)for(int z=0;z<7;z++)if(tally[m][z])cout<<"m,z "<<m<<" "<<z<<" "<<tally[m][z]<<" surviving "<<surv[m][z]<<"\n";
 for(auto [a,c]:cats)cout<<"cat "<<a[0]<<" "<<a[1]<<" "<<a[2]<<" "<<c<<"\n";for(auto a:samples)cout<<"sample "<<a[0]<<" "<<a[1]<<" "<<a[2]<<"\n";
}
