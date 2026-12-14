#define main generate
#include "dense.cpp"
#undef main
#include <bitset>
using Bits=bitset<256>;
Bits links[2][256];
bool light; int E,H,canon[256],perm[8];
long long visits[5],raw,reps;
vector<int> subsets[5];
int M[256],rad;
using S=bitset<924>;
S limits[4096][5],allsets;
void budget_init(){
 int i=0;
 for(int m=0;m<4096;m++)if(pc(m)==6){
  allsets.set(i);
  for(int j=0;j<4096;j++)if(pc(j)==4){
   for(int k=pc(m&j);k<=4;k++)limits[j][k].set(i);
  }
  i++;
 }
 assert(i==924);
}
int touch(const G&g,unsigned w){
 int r=0;while(w){int i=__builtin_ctz(w);w&=w-1;r+=pc(g[i]&~w);}return r;
}
bool possible(const G&g){
 S ok=allsets;
 int perm[12]={};
 for(int i=0;i<12;i++){
  int j=i;
  while(j&&pc(g[perm[j-1]])>pc(g[i])){perm[j]=perm[j-1];j--;}
  perm[j]=i;
 }
 int ds[12];for(int j=0;j<12;j++)ds[j]=pc(g[perm[j]]);
 for(int i=0;i<9;i++)for(int j=i+1;j<10;j++)for(int k=j+1;k<11;k++)for(int l=k+1;l<12;l++){
  int tot=ds[i]+ds[j]+ds[k]+ds[l];
  if(tot>=24)break;
  int w=(1<<perm[i])|(1<<perm[j])|(1<<perm[k])|(1<<perm[l]);
  int t=tot-countIn(g,w)-14;
  if(t<0)return false;
  if(t<4){ok&=limits[w][t];if(ok.none())return false;}
 }
 return true;
}
bool endcondition(const G&g){
 for(int i=0;i<12;i++)if(pc(g[i])<E-29)return false;
 for(int a=0;a<12;a++)for(int b=0;b<a;b++)for(int c=0;c<b;c++)for(int d=0;d<c;d++){
  int t=(1<<a)|(1<<b)|(1<<c)|(1<<d);
  if(pc(g[a])+pc(g[b])+pc(g[c])+pc(g[d])-countIn(g,t)<14)return false;
 }
 return true;
}
bool bound(const G&g,int i){
 // Last inserted vertex index i in [8,11]. All denser eight-sets containing >=3 outside vertices.
 for(unsigned v=1<<(i-8);v<(2u<<(i-8));v++){
  if(pc(v)<3)continue;
  if(i==11&&pc(v)==4)continue;
  int a=v<<8,extra=between(g,a,255)+countIn(g,a);
  int deg[8];int total=0;
  for(int j=0;j<8;j++){deg[j]=pc(g[j]&(255|a));total+=deg[j];}
  for(int x:subsets[pc(v)]){
    int t=0;for(unsigned q=x;q;q&=q-1)t+=deg[__builtin_ctz(q)];
    if(t-countIn(g,x)<extra)return false;
  }
 }
 return true;
}
void ext(const G&g,Bits dom,int i,int need){
 visits[i-8]++;
 if(i==12){
  if(need)return;raw++;
  if(fresh(g,12)){emit(g,12);reps++;}
  return;
 }
 int next=12-i;
 for(auto t=dom._Find_first();t<256;t=dom._Find_next(t)){
  int mask=M[t],d=pc(mask);if(next*d+6-(i-8)*(i-9)/2<need)break;
  if(need<d||(i==8&&canon[mask]!=mask)){dom.reset(t);continue;}
  for(int adj=(1<<(i-8))-1;adj>=0;adj--){
   int remain=need-d-pc(adj);
   if(remain<0||remain>(next-1)*d+6-(i-7)*(i-8)/2)continue;
   bool ok=true;
   for(int j=8;j<i;j++)if(!links[(adj>>(j-8))&1][g[j]&255][t]){ok=false;break;}
   if(!ok)continue;
   G y=g;
   for(unsigned w=mask|(adj<<8);w;w&=w-1)add(y,i,__builtin_ctz(w));
   if(light){
    if(i==11&&!endcondition(y))continue;
    if(i>=10&&(!bound(y,i)||!usable(y,i+1)))continue;
   }else if(i==11){
    if(!::ok(y,12)||!bound(y,i)||!possible(y)||!usable(y,12))continue;
   }else if(i==10){
    if(!bound(y,i)||!usable(y,11))continue;
    bool yes=true;
    for(int a:subsets[3])if(touch(y,a)+remain<14){yes=false;break;}
    if(!yes)continue;
   }
   ext(y,dom&(links[0][mask]|links[1][mask]),i+1,remain);
  }
  dom.reset(t);
 }
}
void autos(const G&g,int v,int filled){
 if(v==8){
   int table[256]={};
   for(int i=1;i<256;i++){
    table[i]=table[i&(i-1)]|(1<<perm[__builtin_ctz(i)]);
    canon[i]=min(canon[i],table[i]);
   }
   return;
 }
 for(int j=0;j<8;j++)if(!(filled>>j&1)&&pc(g[v])==pc(g[j])){
  int k=0;while(k<v&&((g[v]>>k&1)==(g[j]>>perm[k]&1)))k++;
  if(k==v){perm[v]=j;autos(g,v+1,filled|1<<j);}
 }
}
void solve(const G&g){
 for(int i=0;i<256;i++)canon[i]=i;
 autos(g,0,0);
 int maxd=2*H/7;for(int i=0;i<8;i++)maxd=min(maxd,1+pc(g[i]));
 if(4*maxd+6<E-H)return;
 Bits p;int n=0;
 for(int d=maxd;d>=0;d--)for(int m=0;m<256;m++)if(pc(m)==d){
  bool ok=true;for(int j=0;j<8;j++)if(pc(g[j])+((m>>j)&1)<d)ok=false;
  if(!ok)continue;
  G y=g;for(unsigned w=m;w;w&=w-1)add(y,8,__builtin_ctz(w));
  if(!usable(y,9))continue;
  M[n]=m;p.set(n++);
 }
 if(!n||4*pc(M[0])+6<E-H)return;
 for(int i=0;i<n;i++){
   int m=M[i];links[0][m].reset();links[1][m].reset();
   for(int j=i;j<n;j++){
     int k=M[j],cost=pc(m)+pc(k);
     if(cost+2*pc(M[0])+6<E-H)break;
     G y=g;for(unsigned w=m;w;w&=w-1)add(y,8,__builtin_ctz(w));
     for(unsigned w=k;w;w&=w-1)add(y,9,__builtin_ctz(w));
     int hi=1;
     for(int a=0;a<8;a++)for(int b=0;b<a;b++)hi=min(hi,pc(y[a])+pc(y[b])-int(y[a]>>b&1)-cost);
     if(hi<0)continue;
     if(usable(y,10))links[0][m].set(j);if(hi){add(y,8,9);if(usable(y,10))links[1][m].set(j);}
   }
 }
 ext(g,p,8,E-H);
}
int main(int argc,char**argv){
 light=string(argv[1])=="low"; if(!light)budget_init(); E=31;int low=14,high=17;
 for(int m=0;m<256;m++)if(pc(m)<=4)subsets[pc(m)].push_back(m);
 G g{};int n=0;
 while(cin>>g[0]){
  for(int i=1;i<8;i++)cin>>g[i];H=ed(g,8);
  if(H<low||H>high)continue;
  if(light&&n>=1280)break;
  n++; if(!light&&n<=1280)continue; solve(g);if(n%20==0){cerr<<H<<" "<<n;for(auto k:visits)cerr<<" "<<k;cerr<<" "<<raw<<" "<<reps<<endl;}
 }
 cerr<<"done "<<E<<" "<<n;for(auto k:visits)cerr<<" "<<k;cerr<<" "<<raw<<" "<<reps<<endl;
}
