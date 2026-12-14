#include "base.cpp"
#include "guard.hpp"
#include <cstring>
using L=unsigned long long;
unsigned F[16][16]; // canonical larger first
bool admiss(G const&g,int a,int b,unsigned m){
 if(pc(m)>3)return false;
 for(int z=m;z;z&=z-1){
  int x=__builtin_ctz(z);int s=g[x]&(z&(z-1));if(!s)continue;
  if(pc(m)==3)return false;
  if(F[__builtin_ctz(s)][x]&~((1u<<a)|(1u<<b)))return false;
 }
 return true;
}
using T=tuple<int,int,int>;
bool closeF(G const&g,int lim){
 memset(F,0,sizeof F);vector<vector<T>>Q;
 for(int i=0;i<lim;i++)for(int j=0;j<i;j++)if(g[i]>>j&1){
  int t=g[i]&g[j];for(int k=0;k<lim;k++)if(k!=i&&k!=j&&pc(g[k]&t)>=2)F[i][j]|=1<<k;
 }
 for(unsigned m=31;m<(1u<<lim);){
  bool yes=false;vector<T> q;
  for(int z=m;z&&!yes;z&=z-1){
   int b=__builtin_ctz(z);
   for(int t=z&(z-1);t;t&=t-1){
    int a=__builtin_ctz(t),u=m&~(g[a]|g[b]|(1<<a)|(1<<b));if(!u)continue;
    if(!(g[a]>>b&1)){yes=true;break;}
    if(F[a][b]&u){yes=true;break;}
    for(;u;u&=u-1)q.emplace_back(a,b,u&-u);
   }
  }
  if(!yes)Q.push_back(move(q));
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 bool changed=true;while(changed){
  changed=false;
  int sat[120],cnt=0;
  for(int a=0;a<lim;a++)for(int b=0;b<a;b++){
   int m=F[a][b];if(!m)continue;
   if(!admiss(g,a,b,m))return false;
   if(pc(m)==3){for(int i=0;i<cnt;i++)if(sat[i]==m)return false;sat[cnt++]=m;}
   if(pc(m)==2){
    int x=__builtin_ctz(m),y=__builtin_ctz(m&(m-1));
    if((g[x]>>y&1)&&F[y][x]!=((1u<<a)|(1u<<b))){
      F[y][x]|=(1u<<a)|(1u<<b);changed=true;
    }
   }
  }
  for(auto &q:Q){
   bool ok=false;int cnt=0,aa=0,bb=0,ww=0;
   for(auto [a,b,w]:q){
    if(F[a][b]&w){ok=true;break;}
    if(admiss(g,a,b,F[a][b]|w)){
      aa=a;bb=b;ww=w;if(++cnt>=2)break;
    }
   }
   if(ok||cnt>=2)continue;
   if(!cnt)return false;
   F[aa][bb]|=ww;changed=true;
  }
 }
 return true;
}

constexpr int MAXVAR=12800;
L piv[MAXVAR][MAXVAR/64],rowbits[MAXVAR/64];
int xid[256][256],num=0;
bool used[MAXVAR];
void flip(int j){rowbits[j>>6]^=1ULL<<(j&63);}
bool insertrow(){
 for(int k=num>>6;k>=0;k--)while(rowbits[k]){
  int col=k*64+63-__builtin_clzll(rowbits[k]);if(!col)return false;
  if(!used[col]){used[col]=true;memcpy(piv[col],rowbits,(k+1)*sizeof(L));return true;}
  for(int i=0;i<=k;i++)rowbits[i]^=piv[col][i];
 }
 return true;
}
bool lin(G const&g,bool plus,int lim){
 vector<int> T;int extn[16][16]={};
 for(int a=0;a<lim;a++)for(int b=a+1;b<lim;b++)for(int c=b+1;c<lim;c++){
  if(pc(g[a]&g[b]&g[c])>=2||(plus&&((F[b][a]>>c|F[c][a]>>b|F[c][b]>>a)&1))){
   T.push_back((1<<a)|(1<<b)|(1<<c));extn[a][b]|=1<<c;extn[a][c]|=1<<b;extn[b][c]|=1<<a;
  }
 }
 num=0;memset(used,0,sizeof used);memset(xid,0,sizeof xid);
 for(int t:T){
  int pid[16]={};
  for(int i=0;i<lim;i++)if(!(t>>i&1))for(int j=i+1;j<lim;j++)if(!(t>>j&1)){
   if((g[i]>>j&1)&&!(extn[i][j]&~t))continue;
   memset(rowbits,0,((num+5)/64+1)*sizeof(L));
   if(!pid[i])pid[i]=++num;if(!pid[j])pid[j]=++num;
   flip(pid[i]);flip(pid[j]);
   for(int a=t;a;a&=a-1)for(int b=a&(a-1);b;b&=b-1){
    int k=__builtin_ctz(a),m=__builtin_ctz(b);
    int x=16*i+j,y=16*k+m;
    int&v=xid[min(x,y)][max(x,y)];if(!v)v=++num;flip(v);
    if(i<k&&k<j&&j<m)flip(0);
   }
   if(!insertrow())return false;
  }
 }
 return true;
}

long long probes[5];
bool passGF(const G&g,int n){
 probes[n-12]++;
 return lin(g,false,n)&&closeF(g,n)&&lin(g,true,n);
}
bool safe(G const&g,int k){return ok(g,k)&&force(g,k)&&!bad_five(g.data(),k);}
long long visits[5],surv=0;
V pool[13]; int E;
using W=unsigned long long;
W coeff[12],merit;
using Key=array<W,12>;Key firstkey;
W rank0(G const&g,unsigned M){
 W t=0;for(unsigned z=M;z;z&=z-1)t+=coeff[pc(g[__builtin_ctz(z)]&M)];return t;
}
Key rank1(G const&g,unsigned M){
 Key o{};int pos=0;
 for(unsigned z=M;z;z&=z-1){int i=__builtin_ctz(z);
  W t=0;for(unsigned y=g[i]&M;y;y&=y-1)t+=coeff[pc(g[__builtin_ctz(y)]&M)];
  o[pos++]=t*16+pc(g[i]&M);
 }sort(o.begin(),o.end());return o;
}
bool preferred(G const&g,unsigned M){
 W z=rank0(g,M);if(z!=merit)return z<merit;
 return rank1(g,M)<=firstkey;
}
bool touch(G const&g,int k,int e){
 for(unsigned m=(1u<<(k-12))-1;m<(1u<<(k-1));){
  int t=0;for(int z=m;z;z&=z-1)t+=pc(g[__builtin_ctz(z)]&~(z&(z-1)));
  if(e-t>E||(e-t==E&&!preferred(g,((1u<<k)-1)^m)))return false;
  unsigned a=m&-m,b=m+a;m=b|(((b^m)>>2)/a);
 }
 return true;
}
bool ready[7];G orig;
V masksz[7];int mandated[7];
void prep(int d){
 if(ready[d])return;
 ready[d]=1;pool[d].clear();
 for(int m:masksz[d]){
  if((m&mandated[d])!=mandated[d])continue;
  G h=orig;for(unsigned w=m;w;w&=w-1)add(h,12,__builtin_ctz(w));
  bool ok=true;for(int j=0;j<12;j++)if(pc(h[j])==d&&!preferred(h,8191^(1<<j))){ok=false;break;}
  if(ok&&safe(h,13)&&passGF(h,13))pool[d].push_back(m);
 }
}
void rec(G const&g,int i,int left,int prev,int lim){
 visits[i]++;
 if(i==4){
  if(!left){surv++;{cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<endl;}}
  return;
 }
 for(int d=min(prev,left);d>=0&&d*(4-i)+6-i*(i-1)/2>=left;d--){

  prep(d);for(int m:pool[d]){
   if(d==prev&&m>lim)continue;
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12+i,__builtin_ctz(w));
   for(int t=0;t<(1<<i);t++){
     if(left-d-pc(t)>d*(3-i)+6-i*(i+1)/2||left<d+pc(t))continue;
     G a=h;
     for(unsigned j=t;j;j&=j-1)add(a,12+i,12+__builtin_ctz(j));
     if(!i||(safe(a,13+i)&&touch(a,13+i,53-left+d+pc(t))&&passGF(a,13+i)))rec(a,i+1,left-d-pc(t),d,m);
   }
  }
 }
}
int main(int argc,char**argv){
 coeff[11]=1;for(int d=10;d>=0;d--)coeff[d]=13*coeff[d+1];
 for(int m=0;m<4096;m++)if(pc(m)<=6)masksz[pc(m)].push_back(m);E=atoi(argv[1]);int rows=0,n=0;
 G g{};
 while(cin>>g[0]){
  for(int i=1;i<12;i++){cin>>g[i];assert(cin);}
  rows++;assert(ed(g,12)==E&&safe(g,12));

  n++;if(n%250==0)cerr<<E<<" "<<n<<" "<<surv<<" "<<visits[2]<<" "<<visits[3]<<endl;
  orig=g;merit=rank0(g,4095);firstkey=rank1(g,4095);
  int md=12;for(int i=0;i<12;i++)md=min(md,pc(g[i]));

  for(int d=0;d<=6;d++){
   ready[d]=false;mandated[d]=0;
   for(int j=0;j<12;j++)if(pc(g[j])<d)mandated[d]|=1<<j;
  }
  if(passGF(g,12))rec(g,0,53-E,min(md+1,2*E/11),4096);
 }
 cout<<"E "<<E<<" rows "<<rows<<" unique "<<n<<" visits ";for(auto x:visits)cout<<x<<" ";cout<<"survivors "<<surv<<" probes";for(auto a:probes)cout<<" "<<a;cout<<endl;
}
