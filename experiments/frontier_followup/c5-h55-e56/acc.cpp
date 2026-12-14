#include "../c5-h56-packing-two-complete/common.h"
constexpr int M=11;
const int T[M]={3,5,9,6,10,12,1,2,4,8,0};
int p[8], N[8][M], L[8][M][8], X[8];
using Assign=array<int,8>;
struct Row{
 Assign a;unsigned m,l;
 vector<pair<unsigned,int>> restrictions;
 bool valid(const Row&b)const{
   for(auto [c,d]:restrictions)if(pc(c&b.m)+pc(c&b.l)>d)return false;
   return true;
 }
};
vector<Row> sol[8];
int deficit(int k){return 2-pc(T[k]);}
long long nodes;
int budget[256];
bool iso(G const&g,G const&h,int n,int taken,int *p){
 if(n==8)return true;
 for(int i=0;i<8;i++)if(!(taken>>i&1)&&pc(g[n])==pc(h[i])){
  int j=0;while(j<n&&((g[n]>>j&1)==(h[i]>>p[j]&1)))j++;
  if(j<n)continue;
  p[n]=i;if(iso(g,h,n+1,taken|(1<<i),p))return true;
 }
 return false;
}
void attach(G const&g,int t,int used,int maxd){
 ++nodes;
 if(t>0){int m=0,l=0;for(int i=0;i<8;i++)if(p[i]<t){if(deficit(X[i]))m|=1<<i;if(deficit(X[i])==2)l|=1<<i;}
  for(auto c:QUAD){if(c>=256)break;if(pc(c&m)+pc(c&l)>budget[c])return;}
 }
 if(t==8){
  Assign z;for(int i=0;i<8;i++)z[i]=T[X[i]];
  static auto group=aut(62); for(auto perm:group){Assign r{};for(int i=0;i<8;i++)for(int j=0;j<4;j++)if(z[i]>>j&1)r[i]|=1<<perm[j];if(r<z)return;}
  Row r{z,0,0,{}};
  for(int i=0;i<8;i++){
   if(!z[i])r.l|=1<<i;
   if(pc(z[i])<2)r.m|=1<<i;
  }
  for(auto c:QUAD){
    if(c>=4096)break;
    int cap=count4(g,c)+crossn(g,c,4095^c)-14;
    if(cap<0)return;
    if(cap<2*pc(c&255))r.restrictions.emplace_back(c&255,cap);
  }
  sol[used].push_back(r);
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
  if(safe(h,12)&&!pairedD(h,12))attach(h,t+1,used+deficit(k),maxd);
 }
 swap(p[bi],p[bj]);
}
G anchored(G g,int i,int j,int k=0,int l=0){
 for(unsigned m=T[j];m;m&=m-1)add(g,8+__builtin_ctz(m),i);
 if(k!=i)for(unsigned m=T[l];m;m&=m-1)add(g,8+__builtin_ctz(m),k);
 return g;
}

#include <bitset>
using Bits=bitset<1800>;
map<int,Bits> cache;
Bits all;
V joins; int required;
bool joinsOK(const G&h){
 for(int a=0;a<10;a++)for(unsigned t=h[a]&((1u<<a)-1);t;t&=t-1){
   int b=__builtin_ctz(t);
   for(unsigned w=h[a]&h[b];w;w&=w-1)for(unsigned y=w&(w-1);y;y&=y-1){
    unsigned dia=(1<<a)|(1<<b)|(w&-w)|(y&-y);
    for(unsigned anchor:{15,240})if(!(anchor&dia)&&crossn(h,anchor,dia)<required)return false;
   }
 }
 return true;
}
Bits const& allow(int x,int y,int adj){
 if(x>y)swap(x,y);
 int key=x*512+y*2+adj;
 auto [it,first]=cache.try_emplace(key);
 if(first){
  G g{};block(g,0,62);block(g,4,62);
  for(unsigned p=x;p;p&=p-1)add(g,8,__builtin_ctz(p));
  for(unsigned p=y;p;p&=p-1)add(g,9,__builtin_ctz(p));
  if(adj)add(g,8,9);
  for(int i=0;i<int(joins.size());i++){
    G h=g;cross(h,0,4,joins[i]);
    if(safe(h,10)&&joinsOK(h))it->second.set(i);
  }
 }
 return it->second;
}
int main(int argc,char**argv){
 assert(argc==4); const int H=55, e=stoi(argv[1]); assert(3<=e&&e<=6);
 V types;
 for(int c=0;c<64;c++)if(pc(c)<=4){
  G g{};block(g,0,c);array<int,4>p{0,1,2,3};bool ok=true;
  do{int z=0,k=0;for(int i=0;i<4;i++)for(int j=i+1;j<4;j++,k++)if(g[p[i]]>>p[j]&1)z|=1<<k;if(z<c)ok=false;}while(next_permutation(p.begin(),p.end()));
  if(ok)types.push_back(c);
 }
 auto J=masks(62,62,e,true,true); assert(!J.empty() && J.size()<=all.size()); joins=J;required=e;for(int i=0;i<int(J.size());i++)all.set(i);
 for(int E=stoi(argv[2]);E<=stoi(argv[3]);E++){

  long long charts=0,small=0,active=0,nod=0,pairs=0,pairsafe=0,worlds=0,known=0;
  const int gap=(E>=13||E==11)?e-4:e-3;
  const int ds=E-(H-42-e),dmax=min(e-1,(ds+gap)/2);if(ds>2*dmax)continue;
  vector<G> reps; int nrep=0,ncut=0;
  for(int a:types)for(int b:types){int c=E-pc(a)-pc(b);
   if(c>8||pc(a)<pc(b)||c<0)continue;
   for(int z:normal(masks(a,b,c,pc(a)==pc(b),true),a,b)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,z);
    if(!df(g,8)||!safe(g,8)||choose4(g,8)>pc(a))continue;
    charts++;
    int pr[8];bool bad=false;
    for(auto&h:reps)if(iso(g,h,0,0,pr)){bad=true;break;}
    if(bad)continue;reps.push_back(g);nrep++;
    for(auto c:QUAD){if(c>=256)break;
      budget[c]=count4(g,c)+crossn(g,c,255^c)-6;
      if(budget[c]<0||crossn(g,c,255^c)<e-1){bad=true;break;}
    }
    if(bad)continue;ncut++;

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
    for(int d1=0;d1<=ds/2;d1++){
     int d2=ds-d1; if(sol[d1].empty()) continue; if(d2>dmax||d2-d1>gap) continue;
     for(const auto&aa:sol[d1])for(const auto&bb:sol[d2]){
      auto&A=aa.a;auto&B=bb.a;
      viable=true;if(!aa.valid(bb)||!bb.valid(aa))continue;pairs++;
      G h=g;block(h,12,62);
      for(int i=0;i<8;i++){
       for(unsigned m=A[i];m;m&=m-1)add(h,i,8+__builtin_ctz(m));
       for(unsigned m=B[i];m;m&=m-1)add(h,i,12+__builtin_ctz(m));
      }
      if(!safe(h,16)||!cliques(h,16).empty())continue;bool bad=false;for(int c:QUAD){if(c>=256)break;if(count4(h,c)+crossn(h,c,65535^c)<22){bad=true;break;}}if(bad)continue;
      Bits okJ=all;
      int type[8]; for(int i=0;i<8;i++){
        type[i]=A[i]|(B[i]<<4);
        for(int j=0;j<i;j++){
          okJ&=allow(type[i],type[j],(h[i]>>j)&1);
          if(okJ.none())break;
        }
        if(okJ.none())break;
      }
      if(okJ.none())continue;
      int deg[16]; for(int i=0;i<16;i++)deg[i]=pc(h[i])+2*(i>=8);
      bool can=true;
      for(int i=8;i<16&&can;i++)for(int j=0;j<i&&can;j++)for(int k=0;k<j&&can;k++)for(int l=0;l<k;l++){
        if(deg[i]+deg[j]+deg[k]+deg[l]>=27)continue;
        auto c=(1<<i)|(1<<j)|(1<<k)|(1<<l);
        if(deg[i]+deg[j]+deg[k]+deg[l]-count4(h,c)<22){can=false;break;}
      }
      if(!can)continue;
      pairsafe++;
      for(auto jj=okJ._Find_first();jj<okJ.size();jj=okJ._Find_next(jj)){ int m=J[jj];
       worlds++; G k=h;cross(k,8,12,m);assert(ed(k,16)==H);
       if(!safe(k,16)||triple(k,16))continue;bool fail=false;for(int c:QUAD)if(count4(k,c)+crossn(k,c,65535^c)<22){fail=true;break;}if(fail)continue;known++;
       if(known<=10){cout<<"SURVIVOR "<<E<<" ";for(unsigned a:k)cout<<a<<" ";cout<<endl;}
      }
     }
    }
    active+=viable;
   }
  }
  cout<<"R "<<E<<" charts "<<charts<<" reps "<<nrep<<" cut "<<ncut<<" active "<<active<<" nodes "<<nod<<" pairs "<<pairs<<" pair-safe "<<pairsafe<<" worlds "<<worlds<<" final-safe "<<known<<endl;
  assert(!small && !known);
 }
}
