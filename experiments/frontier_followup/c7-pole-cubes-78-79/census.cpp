// Adapted from ../c7-grid-strong-net-compatibility/compatibility86.cpp.
#include <cstdint>
#include <array>
#include <vector>
#include <fstream>
#include <iostream>
#include <sstream>
#include <algorithm>
#include <cassert>
using namespace std;
using U=uint32_t;
using A=array<U,5>;
struct row{U m;A b;};
int M[5], Q[5][5];
A B[135][135];
vector<int> ids[5];
vector<row> F[5][28];
int gr[135],idxs[135];
long long nodes;
using D=array<vector<const row*>,5>;
array<U,5> fit,known;
void add(const char*path,int mode){
 ifstream f(path);int x,y,z;string line;
 while(getline(f,line)){istringstream s(line);s>>x>>y>>z;
  if(mode==0 && !(gr[x]==gr[y]&&gr[y]==gr[z]))continue;
  if(mode==1 && gr[x]==gr[y]&&gr[y]==gr[z])continue;
  if(mode==1 && gr[x]!=gr[y]&&gr[y]!=gr[z]&&gr[x]!=gr[z])continue;
  if(mode==2 && (gr[x]==gr[y]||gr[y]==gr[z]||gr[x]==gr[z]))continue;
  B[x][y][gr[z]]|=1u<<idxs[z]; B[y][x][gr[z]]|=1u<<idxs[z];
  B[x][z][gr[y]]|=1u<<idxs[y]; B[z][x][gr[y]]|=1u<<idxs[y];
  B[y][z][gr[x]]|=1u<<idxs[x]; B[z][y][gr[x]]|=1u<<idxs[x];
 }
}
void en(int g,U S,U C,int k,A H,vector<row>&ans){
 if(k==0){ans.push_back({S,H});return;}
 while(__builtin_popcount(C)>=k){
  const U v=C&-C;C-=v;const int x=ids[g][__builtin_ctz(v)];
  A J=H;
  for(U y=S;y;y&=y-1){
   const auto&H2=B[x][ids[g][__builtin_ctz(y)]];
   for(int j=0;j<5;j++)J[j]|=H2[j];
  }
  en(g,S|v,C&~J[g],k-1,J,ans);
 }
}
bool dfs(const D&d,int rem){
 nodes++;
 if(!rem)return true;
 int i=-1;vector<int> G;
 for(int j=0;j<5;j++)if(rem>>j&1){G.push_back(j);if(i<0||d[j].size()<d[i].size())i=j;}
 G.erase(find(G.begin(),G.end(),i));
 sort(G.begin(),G.end(),[&](int a,int b){return d[a].size()<d[b].size();});
 for(const auto*x:d[i]){
  D e;
  A ban{};
  for(int t=0;t<5;t++)if(!(rem>>t&1))
   for(U a=known[t];a;a&=a-1)
    for(U b=x->m;b;b&=b-1){
     const A& add=B[ids[t][__builtin_ctz(a)]][ids[i][__builtin_ctz(b)]];
     for(int g:G)ban[g]|=add[g];
    }
  bool valid=true;
  for(int j:G){
   for(const auto*y:d[j])if(!(x->m&y->b[i])&&!(y->m&(x->b[j]|ban[j])))e[j].push_back(y);
   if(e[j].empty()){valid=false;break;}
  }
  known[i]=x->m;
  if(valid&&dfs(e,rem^(1<<i))){fit[i]=x->m;return true;}
  known[i]=0;
 }
 return false;
}
int dd[5];long long cn=0, nt=0;
bool splits(int i,int left){
 if(i==5){
  if(left)return false;
  for(int j=0;j<5;j++)for(int k=j+1;k<5;k++)if(dd[j]+dd[k]<Q[j][k])return false;
  for(int g=0;g<5;g++)assert(dd[g]<=4);
  D d;
  for(int g=0;g<5;g++){for(const auto&v:F[g][dd[g]])d[g].push_back(&v);}
  nodes=0;cn++;
  if(dfs(d,31)){cout<<"SAT ";for(int g:dd)cout<<g<<" ";for(int i=0;i<5;i++)cout<<fit[i]<<" ";cout<<"nodes "<<nodes<<endl;return true;}
  nt+=nodes;
  return false;
 }
 for(int j=0;j<=left && j<28 && j<=M[i];j++){dd[i]=j;if(splits(i+1,left-j))return true;}
 return false;
}
int main(int argc,char**argv){
 assert(argc==4);
 ifstream f(argv[1]);
 for(int i=0;i<135;i++){f>>gr[i];idxs[i]=ids[gr[i]].size();ids[gr[i]].push_back(i);}
 for(int g=0;g<5;g++)assert(ids[g].size()==27);
 for(int mode=0;mode<3;mode++)add(argv[2],mode);
 for(int g=0;g<5;g++){
  for(M[g]=27;M[g]>=0;--M[g]){
    en(g,0,(1u<<27)-1,M[g],A{},F[g][0]);if(!F[g][0].empty())break;
  }
  cout<<g<<" "<<M[g]<<" "<<F[g][0].size()<<endl;
 }
 assert(M[0]+M[1]+M[2]+M[3]+M[4]==63);
 int maxd=stoi(argv[3]);assert(maxd==5||maxd==6);
 for(int g=0;g<5;g++)for(int d=1;d<=min(maxd,M[g]);d++)en(g,0,(1u<<27)-1,M[g]-d,A{},F[g][d]);
 for(int g=0;g<5;g++)for(int h=g+1;h<5;h++){
  int b=0;
  for(;b<=maxd;b++)for(int i=0;i<=b;i++)for(auto &x:F[g][i])for(auto &y:F[h][b-i])if(!(x.m&y.b[g])&&!(y.m&x.b[h]))goto accept;
  accept: Q[g][h]=b;cout<<g<<" "<<h<<" "<<b<<endl;
 }
 int d=stoi(argv[3]);assert(d==5||d==6);assert(!splits(0,d));
 cout<<"deficit "<<d<<" patterns "<<cn<<" nodes "<<nt<<endl;
}
