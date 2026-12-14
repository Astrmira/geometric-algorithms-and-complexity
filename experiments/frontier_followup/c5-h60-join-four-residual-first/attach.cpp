#define main inherited_main
#include "ddbase.cpp"
#undef main
#include <fstream>
#include <sstream>
const int M=6;
const int T[M]={3,5,9,6,10,12};
int p[8], N[8][M], L[8][M][8], X[8];
long long nodes=0, countA=0;
vector<array<int,8>> solutions;
void attach(G const&g,int t){
 ++nodes;
 if(t==8){
  ++countA;
  array<int,8> z;for(int i=0;i<8;i++)z[i]=T[X[i]];
  solutions.push_back(z);
  return;
 }
 int bi=-1,bm=0;
 for(int i=0;i<8;i++)if(p[i]>=t){
  int m=0;
  for(int k=0;k<M;k++)if(N[i][k]){
   bool ok=true;
   for(int j=0;j<8;j++)if(p[j]<t&&!(L[j][X[j]][i]>>k&1)){ok=false;break;}
   if(ok)m|=1<<k;
  }
  if(!m)return;
  if(bi<0||pc(m)<pc(bm)){bi=i;bm=m;}
 }
 int bj=0;while(p[bj]!=t)++bj;
 swap(p[bi],p[bj]);
 for(unsigned m=bm;m;m&=m-1){
  int k=__builtin_ctz(m);X[bi]=k;G h=g;
  for(unsigned z=T[k];z;z&=z-1)add(h,8+__builtin_ctz(z),bi);
  if(safe(h,12))attach(h,t+1);
 }
 swap(p[bi],p[bj]);
}
G anchored(G g,int i,int j,int k=0,int l=0){
 for(unsigned m=T[j];m;m&=m-1)add(g,8+__builtin_ctz(m),i);
 if(k!=i)for(unsigned m=T[l];m;m&=m-1)add(g,8+__builtin_ctz(m),k);
 return g;
}
int main(){
 ifstream f("R8.txt");assert(f.good());string s;int cases=0,active=0;
 long long worlds=0,known=0,noK4=0,paired=0,degree=0,hits=0;
 V joins;for(unsigned m=0;m<65536;m++)if(pc(m)==4)joins.push_back(m);
 assert(joins.size()==1820);
 while(getline(f,s)){
  if(s.find(" E14 ")==string::npos || s.find(" T0")==string::npos)continue;
  ++cases;G g{};istringstream is(s);for(int i=0;i<8;i++)is>>g[i];block(g,8,62);
  countA=0;nodes=0;solutions.clear();
  for(int i=0;i<8;i++)p[i]=i;
  for(int i=0;i<8;i++)for(int a=0;a<M;a++){
   N[i][a]=safe(anchored(g,i,a,i),12);
   for(int j=0;j<8;j++)if(j!=i){
    int m=0;
    for(int b=0;b<M;b++)if(N[i][a]&&safe(anchored(g,i,a,j,b),12))m|=1<<b;
    L[i][a][j]=m;
   }
  }
  attach(g,0);
  cout<<cases<<" "<<countA<<" "<<nodes<<endl;active+=(countA>0);
  for(const auto&A:solutions)for(const auto&B:solutions){
   G h=g;block(h,12,62);
   for(int i=0;i<8;i++){
    for(unsigned m=A[i];m;m&=m-1)add(h,i,8+__builtin_ctz(m));
    for(unsigned m=B[i];m;m&=m-1)add(h,i,12+__builtin_ctz(m));
   }
   for(int m:joins){
    worlds++; G k=h;cross(k,8,12,m);assert(ed(k,16)==60);
    if(!safe(k,16))continue;known++;
    if(!cliques(k,16).empty())continue;noK4++;
    if(!allPaired(k))continue;paired++;
    if(!capAll(k,k))continue;degree++;
    hits++;cout<<"SURVIVOR ";for(unsigned a:k)cout<<a<<" ";cout<<endl;
   }
  }
 }
 assert(cases==72);
 cout<<"total "<<cases<<" active "<<active<<" final-worlds "<<worlds<<" known "<<known<<" noK4 "<<noK4<<" paired "<<paired<<" four-delete "<<degree<<" hits "<<hits<<endl;
}
