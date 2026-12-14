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
const int M[5]={13,12,12,14,12};
const int Q[5][5]={{0,1,2,3,2},{1,0,1,1,2},{2,1,0,0,2},{3,1,0,0,3},{2,2,2,3,0}};
A B[135][135];
vector<int> ids[5];
vector<row> F[5][14];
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
  D d;
  for(int g=0;g<5;g++){for(const auto&v:F[g][dd[g]])d[g].push_back(&v);}
  nodes=0;cn++;
  if(dfs(d,31)){cout<<"SAT ";for(int g:dd)cout<<g<<" ";for(int i=0;i<5;i++)cout<<fit[i]<<" ";cout<<"nodes "<<nodes<<endl;return true;}
  nt+=nodes;
  return false;
 }
 for(int j=0;j<=left && j<14 && j<=M[i];j++){dd[i]=j;if(splits(i+1,left-j))return true;}
 return false;
}
int main(int argc,char**argv){
 assert(argc==8);
 ifstream f(argv[1]);
 for(int i=0;i<135;i++){f>>gr[i];idxs[i]=ids[gr[i]].size();ids[gr[i]].push_back(i);}
 add(argv[2],0);add(argv[3],1);add(argv[7],2);
 int mint=stoi(argv[4]), maxt=stoi(argv[5]), maxd=stoi(argv[6]);
 for(int g=0;g<5;g++)for(int d=0;d<=maxd;d++)en(g,0,(1u<<ids[g].size())-1,M[g]-d,A{},F[g][d]);
 for(int t=mint;t<=maxt;t++){cn=nt=0;if(splits(0,t)){cout<<"stop at "<<t<<endl;return 0;}cout<<"deficit "<<t<<" patterns "<<cn<<" nodes "<<nt<<endl;}
}
