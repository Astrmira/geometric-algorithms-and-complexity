#define main inherited_main
#include "../c5-h56-packing-three-complete/base.cpp"
#undef main
#include "../c5-h56-packing-three-complete/packed.h"
using LL=long long;
int L,RC,r,dmax;
vector<int> Rm;
map<tuple<int,int,int>,V> cachev;
V E[9];
array<LL,7> T{};
void attachRD(G&g,int j,int m){for(unsigned v=m;v;v&=v-1){int z=__builtin_ctz(v);add(g,j+z/4,z%4);}}
bool possible(const G&g){
 int deg[12];for(int i=0;i<12;i++)deg[i]=pc(g[i]);
 for(int i=0;i<12;i++)for(int j=0;j<i;j++)for(int k=0;k<j;k++)for(int l=0;l<k;l++){
  int sum=deg[i]+deg[j]+deg[k]+deg[l];
  if(sum<14 || (sum<19&&sum-count4(g,(1<<i)|(1<<j)|(1<<k)|(1<<l))<14))return false;
 }
 return true;
}

#include<bitset>
using Bits=bitset<8192>;
map<int,Bits> entries;
V all;
Bits specific[9];
Bits const& pairTable(int x,int y,int b){
 if(x>y)swap(x,y);
 auto [it,newkey]=entries.try_emplace(x*512+y*2+b);
 if(newkey){
   G g{};block(g,0,62);block(g,4,62);
   for(unsigned t=x;t;t&=t-1)add(g,8,__builtin_ctz(t));
   for(unsigned t=y;t;t&=t-1)add(g,9,__builtin_ctz(t));
   if(b)add(g,8,9);
   for(int i=0;i<int(all.size());i++){
     G h=g;cross(h,0,4,all[i]);
     if(safe(h,10))it->second.set(i);
   }
 }
 return it->second;
}
V const &sub(int a,int b,int e){
 auto k=make_tuple(a,b,e);auto it=cachev.find(k);if(it!=cachev.end())return it->second;
 V out;G g{};block(g,0,RC);block(g,4,62);block(g,8,62);attachRD(g,4,a);attachRD(g,8,b);
 Bits kept=specific[e];
 for(int i=0;i<4;i++)for(int j=0;j<i;j++)if(kept.any())
  kept&=pairTable(g[i]>>4,g[j]>>4,(g[i]>>j)&1);
 if(kept.any()&&safe(g,12))for(auto index=kept._Find_first();index<kept.size();index=kept._Find_next(index)){
  int z=all[index];
  G h=g;cross(h,4,8,z);if(safe(h,12)&&possible(h))out.push_back(z);
 }
 return cachev.emplace(k,move(out)).first->second;
}
bool touch(G const&g){for(auto m:QUAD)if(count4(g,m)+crossn(g,m,65535^m)<22)return false;return true;}
bool canonical_RD(int m){
 for(auto p:aut(62)){
  int t=0;
  for(int i=0;i<16;i++)if(m>>i&1)t|=1<<(4*p[i/4]+i%4);
  if(t<m)return false;
 }
 return true;
}
int main(int argc,char**argv){
 assert(argc==3);L=atoi(argv[1]);RC=atoi(argv[2]);r=pc(RC);dmax=L+r-16;assert(dmax>=0&&dmax<=6);
 for(int e=0;e<=7;e++)for(int m:masks(62,62,e,true,true)){
  G g{};block(g,0,62);block(g,4,62);cross(g,0,4,m);if(safe(g,8))E[e].push_back(m);
 }
 assert(L==17&&RC==39);
 for(int e=3;e<=7;e++)for(int v:E[e]){
  assert(all.size()<specific[e].size());specific[e].set(all.size());all.push_back(v);
 }
 for(int e=8-dmax;e<=(r==2?7:min(8,11-r));e++)for(int m:masks(62,RC,e,false,true)){
  G g{};block(g,0,RC);block(g,4,62);attachRD(g,4,m);
  if(!canonical_RD(m)||!safe(g,8))continue;bool good=true;for(unsigned v=1;v<256;v++)if(pc(v)==4&&count4(g,v)==5&&count4(g,255^v)>r)good=false;
  if(RC==30)for(unsigned v=1;v<256;v++)if(pc(v)==4&&count4(g,v)==5&&count4(g,255^v)==4){
    for(unsigned u=255^v;u;u&=u-1)if(pc(g[__builtin_ctz(u)]&(255^v))!=2)good=false;
  }
  if(good)Rm.push_back(m);
 }
 sort(Rm.begin(),Rm.end());
 vector<V> swaps;
 for(auto p:aut(RC)){
  V f;
  for(auto m:Rm){
   int best=65536;
   for(auto q:aut(62)){
    int h=0;
    for(unsigned u=m;u;u&=u-1){int v=__builtin_ctz(u);h|=1<<(4*q[v/4]+p[v%4]);}
    best=min(best,h);
   }
   f.push_back(best);
  }
  swaps.push_back(f);
 }
 V buckets[9];for(int i=0;i<(int)Rm.size();i++)buckets[pc(Rm[i])].push_back(i);
 for(int i=0;i<(int)Rm.size();i++)for(int j=i;j<(int)Rm.size();j++){
  int a=Rm[i],b=Rm[j],want=24-dmax-pc(a)-pc(b);
  if(want<0||want>8)continue;
  auto const& ks=buckets[want];
  for(auto w=lower_bound(ks.begin(),ks.end(),j);w!=ks.end();++w){
  int c=Rm[*w];
  bool good=true;
  for(auto &f:swaps){
   if(f[i]>a&&f[j]>a&&f[*w]>a)continue;
   array<int,3>z{f[i],f[j],f[*w]};sort(z.begin(),z.end());
   if(z<array<int,3>{a,b,c}){good=false;break;}
  }
  if(!good)continue;
  T[0]++;
  G g{};block(g,0,RC);block(g,4,62);block(g,8,62);block(g,12,62);
  attachRD(g,4,a);attachRD(g,8,b);attachRD(g,12,c);
  if(!safe(g,16))continue;
  T[1]++;
  bool alive=true;
  for(int t=4;t<=12;t+=4)for(int i=t;i<t+4;i++)for(int j=0;j<4;j++)if(count4(g,15^(1<<j)|(1<<i))+crossn(g,15^(1<<j)|(1<<i),65535^(15^(1<<j)|(1<<i)))<18)alive=false;
  if(!alive)continue;
  int req[3][16]{};
  for(int t=0;t<3;t++)for(auto m:QUAD){
   if(m>=256)break;
   int q=(m&15)|((m>>4)<<(4*t+4));
   int v=22-count4(g,q)-crossn(g,q,65535^q);
   req[t][m>>4]=max(req[t][m>>4],v);
   if(v>4*pc(m>>4))alive=false;
  }
  if(!alive)continue;
  auto valid=[&](int t,int outgoing,int left){
    for(int m=1;m<16;m++)if(req[t][m]>pc(outgoing*(1u)&(m*4369))+min(left,2*pc(m)))return false;
    return true;
  };
  auto transpose=[](int m){
    int z=0;for(unsigned i=m;i;i&=i-1){int p=__builtin_ctz(i);z|=1<<((p%4)*4+(p/4));}return z;
  };
  for(int x=0;x<=7;x++)for(int y=0;y<=7;y++){
   int z=L-x-y;if(z<0||z>7)continue;
   if(r+pc(a)+pc(b)+x>23||r+pc(a)+pc(c)+y>23||r+pc(b)+pc(c)+z>23)continue;
   bool allpass=true;
   for(int t=0;t<3;t++)for(int m=1;m<16;m++){
     int row=2*pc(m);
     if(req[t][m]>min(t==2?y:x,row)+min(t==0?y:z,row))allpass=false;
   }
   if(!allpass)continue;
   auto const&A=sub(a,b,x);if(A.empty())continue;
   auto const&B=sub(a,c,y);if(B.empty())continue;
   auto const&D=sub(b,c,z);if(D.empty())continue;
   T[2]++;
   for(auto aa:A){
    if(!valid(0,transpose(aa),y)||!valid(1,aa,z))continue;
    G ha=g;cross(ha,4,8,aa);if(!safe(ha,16))continue;T[3]++;
    for(auto bb:B){
     if(!valid(2,bb,z))continue;
     bool ok=true;int at=transpose(aa),bt=transpose(bb);
     for(int i=1;i<16;i++)if(req[0][i]>pc(at&(i*4369))+pc(bt&(i*4369)))ok=false;
     if(!ok)continue;
     G hb=ha;cross(hb,4,12,bb);if(!safe(hb,16))continue;
     bool live=true;for(auto q:QUAD){if(q>=256)break;if(count4(hb,q)+crossn(hb,q,65535^q)<22){live=false;break;}}
     if(!live)continue;T[4]++;
     for(auto dd:D){
      int dt=transpose(dd);
      bool both=true;
      for(int i=1;i<16;i++)if(req[1][i]>pc(aa&(i*4369))+pc(dt&(i*4369))||req[2][i]>pc(bb&(i*4369))+pc(dd&(i*4369))){both=false;break;}
      if(!both)continue;
      G h=hb;cross(h,8,12,dd);if(!safe(h,16))continue;T[5]++;
      if(touch(h)&&!fourD(h)){T[6]++;{cout<<"SURVIVOR";for(auto x:h)cout<<" "<<x;cout<<endl;}}
     }
    }
   }
  }
 }
 }
 cout<<"L="<<L<<" R="<<RC<<" local="<<Rm.size()<<" cache="<<cachev.size();
 for(auto q:T)cout<<" "<<q;
 cout<<endl;
}
