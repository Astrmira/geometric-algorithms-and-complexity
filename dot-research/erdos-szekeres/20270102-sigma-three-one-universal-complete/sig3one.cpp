#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
constexpr int LIM=16;
struct Arc{int x,y;};
struct Solver{
 int n,N,t,K,shard; int c[LIM]{},aord[LIM]{},pa[5]{};
 int d[LIM]{},dord[LIM]{},pred[LIM]{},banJ[LIM][LIM]{},banK[LIM]{};
 int t1[5]{},t2[6]{},th[4]{},ts[5]{};
 int v2,v3; bool m2,m3,haveE0=false,found=false;
 vector<Arc>E0,foundE1,foundE2; int foundJ=0;
 uint64_t cNodes=0,cLeaves=0,cRank3=0,cRobust0=0,cBank=0,cDAG=0,dNodes=0,dLeaves=0,dHeights=0,dRobust=0,dArc=0,dOverlap=0,dAdj=0,dStrong=0,dJ=0;
 static int low(int x){return __builtin_ctz((unsigned)x);}
 static int pop(int x){return __builtin_popcount((unsigned)x);}
 int robustMin(const int*seq,int len){
  int E[LIM]{},F[LIM]{},count[LIM]{};
  for(int i=0;i<n;i++){E[i]=1;for(int j=0;j<i;j++)if(seq[j]<seq[i])E[i]=max(E[i],E[j]+1);}
  for(int i=n-1;i>=0;i--){F[i]=1;for(int j=i+1;j<n;j++)if(seq[j]>seq[i])F[i]=max(F[i],F[j]+1);}
  for(int i=0;i<n;i++)if(E[i]+F[i]==len+1)count[E[i]]++;
  int z=n;for(int j=1;j<=len;j++)z=min(z,count[j]);return z;
 }
 vector<Arc> arcs(const int*seq,const int*ordIn,const int*ordOut){
  int L[LIM+1][LIM]{},D[LIM]{}; vector<Arc> A;
  for(int a=0;a<n;a++){for(int i=a;i<n;i++){int x=seq[i],v=1;for(int j=a;j<i;j++)if(seq[j]<x)v=max(v,D[j]+1);D[i]=v;L[a][x]=max(L[a][x],v);}for(int b=1;b<n;b++)L[a][b]=max(L[a][b],L[a][b-1]);}
  for(int a=0;a<n;a++)for(int b=0;b<n;b++){int z=L[a][b]-L[a+1][b]-(b?L[a][b-1]-L[a+1][b-1]:0);if(z){assert(z==1);A.push_back({ordIn[a],ordOut[b]});}}
  return A;
 }
 int rankcoord(int r,int x){return r==0?x:r==1?c[x]:d[x];}
 bool local(int role,int mask){
  int q=(role+1)%3,src=0,snk=0;
  for(int X=mask;X;X&=X-1){int x=low(X);for(int Y=mask;Y;Y&=Y-1){int y=low(Y);if(rankcoord(role,x)<rankcoord(role,y)&&rankcoord(q,x)<rankcoord(q,y)){src|=1<<x;snk|=1<<y;}}}
  return pop(src)>=2&&pop(snk)>=2;
 }
 int findInput(const vector<Arc>&A,int x){for(int i=0;i<(int)A.size();i++)if(A[i].x==x)return i;return -1;}
 int findOutput(const vector<Arc>&A,int x){for(int i=0;i<(int)A.size();i++)if(A[i].y==x)return i;return -1;}
 void leaf(){
  dLeaves++;
  // Caller checks final lengths and loop count.
  int s1[LIM],sg[LIM],id[LIM];for(int i=0;i<n;i++){s1[i]=c[dord[i]];sg[i]=d[aord[i]];id[i]=i;}
  if(robustMin(s1,3)<3||robustMin(dord,t)<2)return;dRobust++;
  if(!haveE0){E0=arcs(c,id,aord);haveE0=true;}
  auto E1=arcs(sg,aord,dord),E2=arcs(dord,dord,id);
  assert(E0.size()==3&&E1.size()==3&&E2.size()==(size_t)t);
  int O0=findOutput(E0,aord[0]),I0=findInput(E0,n-1),I1=findInput(E1,aord[n-1]),O1=findOutput(E1,dord[0]),Q=findInput(E2,0);
  assert(O0>=0&&I0>=0&&I1>=0&&O1>=0&&Q>=0&&I0!=O0&&I1!=O1&&E2[Q].y==0);
  dArc++;
  vector<pair<int,int>>M;
  for(int i=0;i<3;i++)if(i!=O0)for(int j=0;j<3;j++)if(j!=I1&&c[E0[i].y]<=c[E1[j].x])M.push_back({i,j});
  if(M.size()==2){if(!m2)return;for(auto p:M)if(p.first!=I0)return;}
  else if(M.size()==3){if(!m3)return;int x=0,y=0;for(auto p:M){x|=1<<p.first;y|=1<<p.second;}if(pop(x)!=2||pop(y)!=2)return;}
  else return;
  dOverlap++;
  for(auto f:E0)for(auto g:E1)if(f.y==g.x)return;
  for(auto g:E1)if(g.y==0)return;
  dAdj++;
  int gmin=n;for(auto p:M)gmin=min(gmin,c[E1[p.second].x]);
  int L=0,R=0;for(int x=0;x<n;x++){if(c[x]<=gmin)L|=1<<x;if(c[x]>=v3)R|=1<<x;}
  if(!local(0,L))return;if(M.size()==3&&!local(1,R))return;
  dStrong++;
  int J=0;bool eq=false;
  for(auto f:E0)for(auto g:E1)for(auto h:E2){
   if(h.y>f.x||c[f.y]>c[g.x]||d[g.y]>d[h.x])continue;
   bool src=false,tgt=false;
   for(int x=0;x<n;x++){if(x>=h.y&&c[x]>=c[f.y]&&d[x]>=d[g.y])src=true;if(x<=f.x&&c[x]<=c[g.x]&&d[x]<=d[h.x])tgt=true;}
   if(src&&tgt){J++;if(f.y==g.x||g.y==h.x||h.y==f.x)eq=true;}
  }
  if(J==n-1&&!eq){dJ++;found=true;foundJ=J;foundE1=E1;foundE2=E2;}
 }
 void df(int mask,int k,int l1,int l2,int lh,int ls,int maxc,int loops){
  dNodes++;
  if(k==n){if(l1!=3||l2!=t||loops!=2||ls!=3){dLeaves++;return;}dHeights++;leaf();return;}
  for(int A=N^mask;A;A&=A-1){
   int x=low(A);if(pred[x]&~mask)continue;
   bool ban=false;for(int z=banK[x]&mask;z;z&=z-1)if(banJ[x][low(z)]&~mask){ban=true;break;}if(ban)continue;
   if(l1==3&&x>dord[k-1])continue;if(k==0&&c[x]==n-1)continue;
   int a=0,b=0;while(a<l1&&t1[a]<c[x])a++;while(b<l2&&t2[b]<x)b++;
   int m1=l1+(a==l1),m2d=l2+(b==l2),L=loops+(c[x]>maxc);
   if(m1>3||m2d>t||L>2||(k==n-1&&m1>l1))continue;
   int h=-1,sh=lh,o3=0;if(c[x]>=v3){h=0;while(h<lh&&th[h]<c[x])h++;sh=lh+(h==lh);if(sh>2||(!m3&&sh>1))continue;o3=th[h];th[h]=c[x];}
   int j=-1,s=ls,o4=0;if(c[x]>v2){j=0;while(j<ls&&ts[j]<c[x])j++;s=ls+(j==ls);o4=ts[j];ts[j]=c[x];}
   int o1=t1[a],o2=t2[b];t1[a]=c[x];t2[b]=x;d[x]=k;dord[k]=x;
   df(mask|(1<<x),k+1,m1,m2d,sh,s,max(maxc,c[x]),L);
   t1[a]=o1;t2[b]=o2;if(h>=0)th[h]=o3;if(j>=0)ts[j]=o4;if(found)return;
  }
 }
 void finish(int z2,int z3){
  cLeaves++;int rm=robustMin(aord,3);if(rm<2)return;cRobust0++;
  // The global rank survives deleting root 0, so its minimal-input critical row is empty.
  // The max-output root is also noncritical by the analogous rank preservation.
  m2=(c[n-1]==z2&&z3-z2>=3);m3=(z3-z2>=2&&z3<=n-3&&rm>=3);if(!m2&&!m3)return;cBank++;
  v2=z2;v3=z3;haveE0=false;int us=aord[0];
  for(int i=0;i<n;i++){pred[i]=0;banK[i]=0;for(int j=0;j<n;j++)banJ[i][j]=0;}
  for(int x=0;x<n;x++)for(int y=x+1;y<n;y++)if(c[x]<c[y]||y<=us)pred[x]|=1<<y;
  pred[0]|=N^1;
  for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)for(int k=j+1;k<n;k++)if(c[j]<c[k]&&c[k]<c[i]){banK[i]|=1<<k;banJ[i][k]|=1<<j;}
  if(!m3)for(int i=v3;i<n;i++)for(int j=i+1;j<n;j++)pred[aord[i]]|=1<<aord[j];
  int done=0;while(done!=N){int old=done;for(int x=0;x<n;x++)if(!(done>>x&1)&&!(pred[x]&~done))done|=1<<x;if(old==done)return;}cDAG++;
  df(0,0,0,0,0,0,-1,0);
 }
 void cf(int mask,int k,int len,int mx,int loops,int sm,int ec,int z2,int z3){
  cNodes++;if(k==n){if(len==3&&loops==2)finish(z2,z3);return;}
  for(int A=N^mask;A;A&=A-1){
   int x=low(A);if((k==0&&x==0)||(k==n-1&&x==n-1))continue;
   if(k==1&&K>1&&(aord[0]*n+x)%K!=shard)continue;
   int j=0;while(j<len&&pa[j]<x)j++;if(j==3)continue;int l=len+(j==len),L=loops+(x>mx);if(L>2||(k==n-1&&l>len))continue;
   int v=z2,w=z3;if(len==1&&l==2)v=k;if(len==2&&l==3){if(ec<2||pop(sm)<2||k-v<2){cRank3++;continue;}w=k;}
   int o=pa[j];pa[j]=x;c[x]=k;aord[k]=x;int small=mask&((1<<x)-1);
   cf(mask|(1<<x),k+1,l,max(mx,x),L,sm|small,ec+(small!=0),v,w);pa[j]=o;if(found)return;
  }
 }
 void run(int size,int parts,int part){n=size;N=(1<<n)-1;t=n-8;K=parts;shard=part;assert(n>=10&&n<=13&&K>0&&shard>=0&&shard<K);cf(0,0,0,-1,0,0,0,-1,-1);
 cout<<"{\"n\":"<<n<<",\"K\":"<<K<<",\"shard\":"<<shard<<",\"complete\":"<<(found?"false":"true");
 #define OUT(x) cout<<",\"" #x "\":"<<x;
 OUT(cNodes) OUT(cLeaves) OUT(cRank3) OUT(cRobust0) OUT(cBank) OUT(cDAG) OUT(dNodes) OUT(dLeaves) OUT(dHeights) OUT(dRobust) OUT(dArc) OUT(dOverlap) OUT(dAdj) OUT(dStrong) OUT(dJ)
 #undef OUT
 if(found){cout<<",\"found\":{\"c\":[";for(int i=0;i<n;i++)cout<<(i?",":"")<<c[i];cout<<"],\"d\":[";for(int i=0;i<n;i++)cout<<(i?",":"")<<d[i];cout<<"],\"J\":"<<foundJ<<"}";}else cout<<",\"found\":null";cout<<"}\n";
 }
};
int main(int argc,char**argv){Solver s;s.run(argc>1?atoi(argv[1]):10,argc>2?atoi(argv[2]):1,argc>3?atoi(argv[3]):0);}
