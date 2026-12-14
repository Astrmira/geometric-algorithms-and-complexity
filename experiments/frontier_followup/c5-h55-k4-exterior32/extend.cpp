#define main generate
#include "dense.cpp"
#undef main
#include <bitset>
using Bits=bitset<256>;
Bits links[2][256];
int E,H,phase; Bits newedge[256]; bool anynew;
long long visits[5],raw,reps;
vector<int> subsets[5];
int M[256],rad;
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
void ext(const G&g,Bits dom,int i,int need,bool seen=false){
 visits[i-8]++;
 if(i==12){
  if(seen!=bool(phase)||need||!endcondition(g))return;raw++;
  if(fresh(g,12)){emit(g,12);reps++;}
  return;
 }
 int next=12-i;
 for(auto t=dom._Find_first();t<256;t=dom._Find_next(t)){
  int mask=M[t],d=pc(mask);if(next*d+6-(i-8)*(i-9)/2<need)break;
  if(need<d)continue;
  for(int adj=(1<<(i-8))-1;adj>=0;adj--){
   int remain=need-d-pc(adj);
   if(remain<0||remain>(next-1)*d+6-(i-7)*(i-8)/2)continue;
   bool ok=true,hit=seen;for(int j=8;j<i;j++)if((adj>>(j-8))&1 && newedge[g[j]&255][t])hit=true;if(phase&&i==11&&!hit)continue;
   for(int j=8;j<i;j++)if(!links[(adj>>(j-8))&1][g[j]&255][t]){ok=false;break;}
   if(!ok)continue;
   G y=g;
   for(unsigned w=mask|(adj<<8);w;w&=w-1)add(y,i,__builtin_ctz(w));
   if(i>=10&&(!bound(y,i)||!usable(y,i+1)))continue;
   ext(y,dom&(links[0][mask]|links[1][mask]),i+1,remain,hit);
  }
  dom.reset(t);
 }
}
void solve(const G&g){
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
 anynew=false;if(!n||4*pc(M[0])+6<E-H)return;
 for(int i=0;i<n;i++){
   int m=M[i];newedge[m].reset();links[0][m].reset();links[1][m].reset();
   for(int j=i;j<n;j++){
     int k=M[j],cost=pc(m)+pc(k);
     if(cost+2*pc(M[0])+6<E-H)break;
     G y=g;for(unsigned w=m;w;w&=w-1)add(y,8,__builtin_ctz(w));
     for(unsigned w=k;w;w&=w-1)add(y,9,__builtin_ctz(w));
     int hi=1;
     for(int a=0;a<8;a++)for(int b=0;b<a;b++)hi=min(hi,pc(y[a])+pc(y[b])-int(y[a]>>b&1)-cost);
     if(hi<0)continue;if(!usable(y,10)){if(phase&&hi){add(y,8,9);if(usable(y,10)){newedge[m].set(j);links[1][m].set(j);anynew=true;}} continue;}
     links[0][m].set(j);if(hi){add(y,8,9);if(usable(y,10))links[1][m].set(j);}
   }
 }
 if(!phase||anynew)ext(g,p,8,E-H);
}
int main(int argc,char**argv){
 phase=atoi(argv[4]);E=atoi(argv[1]);int low=atoi(argv[2]),high=atoi(argv[3]);
 for(int m=0;m<256;m++)if(pc(m)<=4)subsets[pc(m)].push_back(m);
 G g{};int n=0;
 while(cin>>g[0]){
  for(int i=1;i<8;i++)cin>>g[i];H=ed(g,8);
  if(H<low||H>high)continue;
  solve(g);if(++n%20==0){cerr<<H<<" "<<n;for(auto k:visits)cerr<<" "<<k;cerr<<" "<<raw<<" "<<reps<<endl;}
 }
 cerr<<"done "<<E<<" "<<n;for(auto k:visits)cerr<<" "<<k;cerr<<" "<<raw<<" "<<reps<<endl;
}
