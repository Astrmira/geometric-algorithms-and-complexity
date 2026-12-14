#define main inherited_main
#include "ddbase.cpp"
#undef main
#include <iomanip>
constexpr int M=11;
const int T[M]={3,5,9,6,10,12,1,2,4,8,0};
int p[8], N[8][M], L[8][M][8], X[8];
using Assign=array<int,8>;
vector<Assign> sol[4];
int deficit(int k){return 2-pc(T[k]);}
long long nodes;
void attach(G const&g,int t,int used,int maxd){
 ++nodes;
 if(t==8){
  Assign z;for(int i=0;i<8;i++)z[i]=T[X[i]];
  sol[used].push_back(z);
  return;
 }
 int bi=-1,bm=0;
 for(int i=0;i<8;i++)if(p[i]>=t){
  int m=0;
  for(int k=0;k<M;k++)if(N[i][k]&&used+deficit(k)<=maxd){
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
  if(safe(h,12))attach(h,t+1,used+deficit(k),maxd);
 }
 swap(p[bi],p[bj]);
}
G anchored(G g,int i,int j,int k=0,int l=0){
 for(unsigned m=T[j];m;m&=m-1)add(g,8+__builtin_ctz(m),i);
 if(k!=i)for(unsigned m=T[l];m;m&=m-1)add(g,8+__builtin_ctz(m),k);
 return g;
}
bool rejectCongestion(G const&g,int ds){
 V Q;int cost[256]{},low[256]{};
 for(int m=0;m<256;m++)if(pc(m)>1){
  int b=0;
  for(int u=0;u<8;u++)if(m>>u&1)for(int v=0;v<u;v++)if(m>>v&1)b+=5-pc(g[u]&g[v]);
  cost[m]=max(0,4*pc(m)-8-b);
  for(int z=(m-1)&m;z;z=(z-1)&m)low[m]=max(low[m],low[z]+cost[m^z]);
  low[m]=max(low[m],cost[m]);
 }
 return low[255]>ds;
}
int main(int argc,char**argv){
 int e=atoi(argv[1]);assert(e>=3&&e<=5);const int maxd=e-2;
 V types;
 for(int c=0;c<64;c++)if(pc(c)<=4){
  G g{};block(g,0,c);array<int,4>p{0,1,2,3};bool ok=true;
  do{int z=0,k=0;for(int i=0;i<4;i++)for(int j=i+1;j<4;j++,k++)if(g[p[i]]>>p[j]&1)z|=1<<k;if(z<c)ok=false;}while(next_permutation(p.begin(),p.end()));
  if(ok)types.push_back(c);
 }
 auto J=masks(62,62,e,true,true); assert(!J.empty());
 for(int E=17-e;E<=16;E++){
  if(argc>2 && E!=atoi(argv[2]))continue;
  long long charts=0,cong=0,active=0,nod=0,pairs=0,pairsafe=0,worlds=0,known=0,paired=0,degree=0;
  const int ds=E-(17-e),dmax=min(maxd,ds);
  for(int a:types)for(int b:types){int c=E-pc(a)-pc(b);
   if(c>8||pc(a)<pc(b)||c<0)continue;
   for(int z:normal(masks(a,b,c,pc(a)==pc(b),true),a,b)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,z);
    if(!df(g,8)||!safe(g,8)||choose4(g,8)>pc(a))continue;
    charts++;
    if(rejectCongestion(g,ds)){cong++;continue;}
    block(g,8,62);
    nodes=0;for(auto&v:sol)v.clear();
    for(int i=0;i<8;i++)p[i]=i;
    for(int i=0;i<8;i++)for(int aa=0;aa<M;aa++){
     N[i][aa]=deficit(aa)<=dmax&&safe(anchored(g,i,aa,i),12);
     for(int j=0;j<8;j++)if(j!=i){
      int m=0;
      for(int bb=0;bb<M;bb++)if(deficit(aa)+deficit(bb)<=dmax&&N[i][aa]&&safe(anchored(g,i,aa,j,bb),12))m|=1<<bb;
      L[i][aa][j]=m;
     }
    }
    attach(g,0,0,dmax);nod+=nodes;
    bool viable=false;
    for(int d1=0;d1<=dmax;d1++){
     int d2=ds-d1;if(d1>d2||d2>dmax)continue;
     for(const auto&A:sol[d1])for(const auto&B:sol[d2]){
      viable=true;pairs++;
      G h=g;block(h,12,62);
      for(int i=0;i<8;i++){
       for(unsigned m=A[i];m;m&=m-1)add(h,i,8+__builtin_ctz(m));
       for(unsigned m=B[i];m;m&=m-1)add(h,i,12+__builtin_ctz(m));
      }
      if(!safe(h,16)||!cliques(h,16).empty())continue;
      pairsafe++;
      for(int m:J){
       worlds++; G k=h;cross(k,8,12,m);assert(ed(k,16)==59);
       if(!safe(k,16)||!cliques(k,16).empty())continue;known++;
       paired++;
       bool ok=true;for(unsigned m:QUAD)if(count4(k,m)+crossn(k,m,65535^m)<23){ok=false;break;}
       if(!ok)continue;degree++;
       if(degree<=10){cout<<"SURVIVOR "<<E<<" ";for(unsigned a:k)cout<<a<<" ";cout<<endl;}
      }
     }
    }
    active+=viable;
   }
  }
  cout<<"e "<<e<<" E "<<E<<" charts "<<charts<<" congestion "<<cong<<" active "<<active<<" nodes "<<nod<<" pairs "<<pairs<<" pair-safe "<<pairsafe<<" worlds "<<worlds<<" final-safe "<<known<<" paired "<<paired<<" four-delete "<<degree<<endl;
 }
}
