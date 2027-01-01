#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
int A,B,N,sg[12][12][12],U[12][12],C[12][12],ID[12];
vector<int> ideals;
long long prefixes[12],perms[12],badnext[12];
map<vector<int>,long long> profiles;
map<int,long long> endProfiles[64];
int rectMask(int a,int b){int x=0;for(int u=0;u<a;u++)for(int c=0;c<b;c++)x|=1<<(u*B+c);return x;}
int R,small;
int CompRot(int I){int r=0;for(int u=0;u<A;u++)for(int c=0;c<B;c++)if(!(I&(1<<(u*B+c))))r|=1<<((A-1-u)*B+B-1-c);return r;}
void finish(){
 vector<int> O(N);for(int i=0;i<N;i++)O[i]=CompRot(ID[i]);
 vector<int> row;
 for(int j=0;j<N;j++)if(!(O[j]&~small)){
  int mask=0;
  for(int i=0;i<j;i++)if(!(O[i]&~small)){
   // every cap through i,j of exactly B edges
   int dp[12][12]={};for(int t=i+1;t<=j;t++){dp[i][t]=1;for(int r=i+1;r<t;r++)for(int q=i;q<r;q++)if(dp[q][r]&&sg[q][r][t]<0)dp[r][t]=max(dp[r][t],dp[q][r]+1);}
   int z=0;for(int r=i;r<j;r++)z=max(z,dp[r][j]);if(z==B)mask|=1<<O[i];
  }
  row.push_back(O[j]);row.push_back(mask);endProfiles[O[j]][mask]++;
 }
 // sort by endpoint type
 vector<pair<int,int>> p;for(int j=0;j<(int)row.size();j+=2)p.push_back({row[j],row[j+1]});sort(p.begin(),p.end());row.clear();for(auto [a,b]:p){row.push_back(a);row.push_back(b);}profiles[row]++;
}
void extend(int j){
 prefixes[j]++;
 if(j==N){finish();return;}
 auto rec=[&](auto&& self,int k,int D)->void{
  if(k==j){
   perms[j]++;
   for(int i=0;i<j;i++)if((D&~ID[i])==0){badnext[j]++;return;}
   for(int e:ideals)if(e!=D&&(e&~D)==0){bool seen=false;for(int i=0;i<j;i++)seen|=ID[i]==e;if(!seen){badnext[j]++;return;}}
   ID[j]=D;extend(j+1);return;
  }
  int force0=0,force1=0;
  for(int i=0;i<k;i++){if(U[i][k]==A)force0|=1<<i;if(C[i][k]==B)force1|=1<<i;}
  if(force0&force1)return;
  for(int m=0;m<(1<<k);m++)if(!(m&force0)&&(m&force1)==force1){
   bool ok=true;
   for(int i=0;i<k&&ok;i++)for(int h=i+1;h<k;h++){
    int a=sg[i][h][k],b=sg[i][h][j],c=(m>>i&1)?1:-1,d=(m>>h&1)?1:-1;
    if((a!=b)+(b!=c)+(c!=d)>1){ok=false;break;}
   }
   if(!ok)continue;
   int u=1,c=1;
   for(int i=0;i<k;i++){int s=(m>>i&1)?1:-1;sg[i][k][j]=s;if(s>0)u=max(u,U[i][k]+1);else c=max(c,C[i][k]+1);}
   if(u>A||c>B)abort();U[k][j]=u;C[k][j]=c;
   self(self,k+1,D|rectMask(u,c));
  }
 };rec(rec,0,0);
}
int main(int argc,char**argv){
 A=argc>1?atoi(argv[1]):3;B=argc>2?atoi(argv[2]):2;assert(A*B<=6);R=rectMask(A,B);small=rectMask(A-1,B);
 for(int m=0;m<=R;m++){bool ok=true;for(int u=0;u<A;u++)for(int c=0;c<B;c++)if(m>>(u*B+c)&1)if((rectMask(u+1,c+1)&m)!=rectMask(u+1,c+1))ok=false;if(ok)ideals.push_back(m);}
 N=ideals.size();extend(0);
 cout<<"N "<<N<<" caps "<<A<<" "<<B<<" full "<<prefixes[N]<<" profiles "<<profiles.size()<<"\n";
 for(int i=0;i<=N;i++)cout<<"stage "<<i<<" prefix "<<prefixes[i]<<" permutations "<<perms[i]<<" nextReject "<<badnext[i]<<"\n";
 for(int e:ideals)if(!(e&~small)){cout<<"END "<<e;for(auto [m,c]:endProfiles[e])cout<<" "<<m<<":"<<c;cout<<"\n";}
 for(auto [p,c]:profiles){cout<<"PROFILE "<<c;for(int i:p)cout<<" "<<i;cout<<"\n";}
}
