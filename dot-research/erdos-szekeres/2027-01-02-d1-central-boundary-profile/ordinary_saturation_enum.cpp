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
 int pre[12]={},ord[12],rank[12];
 for(int i=0;i<j;i++)for(int k=i+1;k<j;k++){
  if(U[i][k]==A)pre[i]|=1<<k;
  if(C[i][k]==B)pre[k]|=1<<i;
 }
 auto rec=[&](auto&& self,int pos,int S)->void{
  if(pos==j){
   perms[j]++;
   for(int i=0;i<j;i++)rank[ord[i]]=i;
   int d=0;
   for(int i=0;i<j;i++){int u=1,c=1;for(int k=0;k<i;k++){int s=rank[k]<rank[i]?1:-1;sg[k][i][j]=s;if(s>0)u=max(u,U[k][i]+1);else c=max(c,C[k][i]+1);}
    if(u>A||c>B)abort();U[i][j]=u;C[i][j]=c;d|=rectMask(u,c);
   }
   // The incoming ideals of a fully saturated ordinary stock fill
   // the lattice. In their x order no later ideal can be a subset
   // of an earlier ideal. Thus the prefix must be a linear extension.
   for(int i=0;i<j;i++)if((d&~ID[i])==0){badnext[j]++;return;}
   for(int e:ideals)if(e!=d&&(e&~d)==0){bool seen=false;for(int i=0;i<j;i++)seen|=ID[i]==e;if(!seen){badnext[j]++;return;}}
   ID[j]=d;extend(j+1);return;
  }
  for(int v=0;v<j;v++)if(!(S>>v&1)&&!(pre[v]&~S)){
   ord[pos]=v;rank[v]=pos;bool ok=true;
   for(int x=0;x<j&&ok;x++)if(S>>x&1)for(int y=x+1;y<j;y++)if(S>>y&1){
    int t[3]={x,y,v};sort(t,t+3);int i=t[0],k=t[1],l=t[2];
    int a=sg[i][k][l],b=rank[i]<rank[k]?1:-1,c=rank[i]<rank[l]?1:-1,d=rank[k]<rank[l]?1:-1;
    if((a!=b)+(b!=c)+(c!=d)>1){ok=false;break;}
   }
   if(ok)self(self,pos+1,S|(1<<v));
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
