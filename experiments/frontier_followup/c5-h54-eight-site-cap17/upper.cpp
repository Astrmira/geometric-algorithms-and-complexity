#include "shell.hpp"
using U=unsigned long long;
int B; int best[2][9][256][256];
G anchors,other;
V opts;
U domain[8],compat[256][2],orderMask[256];
unsigned autmask[8];
vector<array<unsigned,256>> syms;
long long hits[9];
void table(G g,bool reverse){
 V L;
 for(int m=0;m<256;m++){
  G h=g;for(int i=0;i<8;i++)if(m>>i&1)add(h,i,8);
  if(safe(h,9))L.push_back(m);
 }
 assert(reverse||L.size()<64);
 sort(L.begin(),L.end(),[](int a,int b){return pc(a)!=pc(b)?pc(a)<pc(b):a<b;});
 if(!reverse)opts=L;
 for(int m:L)for(int j=0;j<int(L.size());j++){
   int v=L[j];G h=g;
   for(int i=0;i<8;i++){if(m>>i&1)add(h,i,8);if(v>>i&1)add(h,i,9);}
   if(!reverse&&v>=m)orderMask[m]|=1ull<<j;
   for(int b=0;b<2;b++){
    if(b)add(h,8,9);if(!safe(h,10))continue;
    if(reverse){
     for(int r=0;r<=8;r++){
       int mask=(1<<r)-1;int& t=best[b][r][m&mask][v&mask];t=max(t,pc(m)+pc(v)+1);
     }
    }else compat[m][b]|=1ull<<j;
   }
 }
}
bool check(G const&g,int r){
 int q=0,fees[8]={};
 for(int i=0;i<8;i++)for(int j=0;j<i;j++){
  int v=best[anchors[i]>>j&1][r][g[i]>>8][g[j]>>8]-1;
  if(v<0)return false;
  q+=v;fees[i]+=v;fees[j]+=v;
 }
 if(q<B*7)return false;
 for(int i=0;i<8;i++)if(fees[i]<B+6*pc(g[i]>>8))return false;
 return true;
}
void dfs(G g,int r,int need,V const&sym){
 hits[r]++;
 if(r==8){assert(!need);for(auto x:g)cout<<x<<" ";cout<<endl;return;}
 for(U z=domain[r];z;z&=z-1){
  int m=opts[__builtin_ctzll(z)];if(pc(m)>need)continue;
  bool ok=true;V st;
  for(int u:sym){int v=syms[u][m];if(v<m){ok=false;break;}if(v==m)st.push_back(u);}
  if(!ok)continue;
  G h=g;int row=m|((other[r]&((1<<r)-1))<<8);
  for(int q=row;q;q&=q-1)add(h,8+r,__builtin_ctz(q));
  if(!check(h,r+1))continue;
  U save[8];int mx=0;
  for(int j=r+1;j<8;j++){
   save[j]=domain[j];
   domain[j]&=compat[m][other[r]>>j&1];
   if(autmask[r]>>j&1)domain[j]&=orderMask[m];
   if(!domain[j])ok=false;else mx+=pc(opts[63-__builtin_clzll(domain[j])]);
  }
  if(ok&&mx>=need-pc(m)&&::ok(h,9+r)&&force(h,9+r)&&!bad_five(h.data(),9+r))dfs(h,r+1,need-pc(m),st);
  for(int j=r+1;j<8;j++)domain[j]=save[j];
 }
}
int main(int argc,char**argv){
 init(18);assert(shells.size()==9);
 int s=atoi(argv[1]),E=atoi(argv[2]);B=36-E;anchors=shells[s-1];
 shells.clear();init(E);table(anchors,false);
 for(int t=1;t<=int(shells.size());t++){
 if(E==18&&(t<s||t==1||t==3||t==4||t>=8))continue;
 other=shells[t-1];fill(hits,hits+9,0);fill(autmask,autmask+8,0);syms.clear();
 for(auto&a:best)for(auto&b:a)for(auto&c:b)fill(c,c+256,0);
 table(other,true);
 V p={0,1,2,3,4,5,6,7},sym;
 do{
  int f=8;bool a=true,b=true;
  for(int i=0;i<8;i++){
   if(i!=p[i])f=min(i,f);
   for(int j=0;j<i;j++){
    if((anchors[i]>>j&1)!=(anchors[p[i]]>>p[j]&1))a=false;
    if((other[i]>>j&1)!=(other[p[i]]>>p[j]&1))b=false;
   }
  }
  if(a){
    array<unsigned,256>x{};for(int m=0;m<256;m++)for(int i=0;i<8;i++)if(m>>i&1)x[m]|=1<<p[i];
    sym.push_back(syms.size());syms.push_back(x);
  }
  if(b&&f<8)autmask[f]|=1<<p[f];
 }while(next_permutation(p.begin(),p.end()));
 fill(domain,domain+8,(1ull<<opts.size())-1);
 dfs(anchors,0,B,sym);cout<<s<<" "<<E<<" "<<t<<" visits";for(auto x:hits)cout<<" "<<x;cout<<endl;
}
}
