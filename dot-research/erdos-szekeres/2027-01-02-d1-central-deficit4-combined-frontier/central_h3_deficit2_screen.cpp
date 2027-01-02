#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
int T[20],Ulo[20][20],Uhi[20][20],Clo[20][20],Chi[20][20],proper[20][20];vector<int>S,V,D,W;int RS,RV,SM,OW;
int rect(int a,int b){int m=0;for(int u=0;u<a;u++)for(int c=0;c<b;c++)m|=1<<(u*3+c);return m;}
int pc(int x){return __builtin_popcount((unsigned)x);}
struct Bank{int mask;int first[20][20]={};int reach[20][20]={};};
map<int,Bank>BC,BU;
const Bank& make(int mask,bool cap){
 auto&cache=cap?BC:BU;auto it=cache.find(mask);if(it!=cache.end())return it->second;
 Bank&r=cache[mask];r.mask=mask;vector<int>P;for(int j=0;j<20;j++)if(mask>>j&1)P.push_back(j);
 auto &lo=cap?Ulo:Clo;auto &hi=cap?Uhi:Chi;
 for(int d:P)for(int p:P)if(proper[p][d]){
  int z=1;
  for(int j:P)if(proper[p][j]&&proper[j][d]&&hi[p][j]<=lo[j][d]){r.first[d][p]=max(r.first[d][p],lo[p][j]);z=2;}
  for(int j:P)if(proper[p][j]&&proper[j][d])for(int k:P)if(proper[j][k]&&proper[k][d]&&hi[p][j]<=lo[j][k]&&hi[j][k]<=lo[k][d])z=3;
  r.reach[p][d]=z;
 }return r;
}
struct R{int A,B,Z,M,O;};
vector<R>res;long long total=0,why[4]={};int d0=2;
void test(int A,int B,int Z,int O,int M){
 total++;int SA=A&~Z,VB=B&~Z,common=SA&VB&SM;
 const Bank&a=make(A|O,true),&b=make(B|O,false);
 bool F2[20][20]={},F3[20][20]={};
 for(int s:S)if(SA>>s&1)for(int v:V)if(VB>>v&1){
  for(int w:W)if(O>>w&1){int x=a.reach[w][s],y=b.reach[w][v];if(x&&y){if(x+y>=6)F2[s][v]=true;if(x+y>=5)F3[s][v]=true;}}
  if(!F3[s][v]){
   for(int p=0;p<20&&!F3[s][v];p++)if(a.first[s][p])for(int q=0;q<20;q++)if(b.first[v][q]){
    if(p==q&&((Z|O)>>p&1))continue;
    if(Chi[p][q]<=b.first[v][q]&&Uhi[q][p]<=a.first[s][p]){F3[s][v]=true;break;}
   }
  }
  if(s==v&&F2[s][v]){why[0]++;return;}
 }
 // Every actual small source/sink has a C endpoint partner (possibly via M),
 // hence some direct C pair by transitivity. Exclusive slots may be isolated,
 // so only require this for common-small actual labels.
 for(int s:D)if(SA>>s&1){bool ok=false;for(int v:V)if((VB>>v&1)&&!F2[s][v])ok=true;if(!ok){why[1]++;return;}}
 for(int v:D)if(VB>>v&1){bool ok=false;for(int s:S)if((SA>>s&1)&&!F2[s][v])ok=true;if(!ok){why[1]++;return;}}
 for(int t:D)if(M>>t&1){
  bool ok=false;
  for(int s:S)if((SA>>s&1)&&(!(SA>>t&1)||s==t))
   for(int v:V)if((VB>>v&1)&&(!(VB>>t&1)||v==t)&&!F3[s][v])ok=true;
  if(!ok){why[2]++;return;}
 }
 res.push_back({A,B,Z,M,O});
}
int main(int argc,char**argv){
 if(argc>1)d0=atoi(argv[1]);assert(d0>=1&&d0<=4);
 int n=0;for(int m=0;m<512;m++){bool ok=true;for(int u=0;u<3;u++)for(int c=0;c<3;c++)if((m>>(u*3+c)&1)&&((m&rect(u+1,c+1))!=rect(u+1,c+1)))ok=false;if(ok)T[n++]=m;}assert(n==20);
 for(int i=0;i<20;i++){
  bool a=!(T[i]&~rect(3,2)),b=!(T[i]&~rect(2,3));if(a){S.push_back(i);RS|=1<<i;}if(b){V.push_back(i);RV|=1<<i;}if(a&&b){D.push_back(i);SM|=1<<i;}if(!a&&!b){W.push_back(i);OW|=1<<i;}
  for(int j=0;j<20;j++){proper[i][j]=(T[i]!=T[j]&&!(T[j]&~T[i]));int z=T[i]&~T[j];Ulo[i][j]=Clo[i][j]=4;Uhi[i][j]=Chi[i][j]=0;
   for(int t=0;t<9;t++)if(z>>t&1){Ulo[i][j]=min(Ulo[i][j],t/3+1);Uhi[i][j]=max(Uhi[i][j],t/3+1);Clo[i][j]=min(Clo[i][j],t%3+1);Chi[i][j]=max(Chi[i][j],t%3+1);}
  }
 }
 assert(S.size()==10&&V.size()==10&&D.size()==6&&W.size()==6);
 for(int ds=RS;;ds=(ds-1)&RS){
  if(pc(ds)<=d0)for(int dv=RV;;dv=(dv-1)&RV){
   int miss=pc(ds)+pc(dv);
   if(miss<=d0){
    int A=RS&~ds,B=RV&~dv,Z0=A&B&SM;
    for(int Z=Z0;;Z=(Z-1)&Z0){
     if(miss+pc(Z)==d0){
      int MM=SM&~Z;
      for(int M=MM;M;M=(M-1)&MM)if(pc(M)<=d0+1){
       int m=d0+1-pc(M);if(m>=0&&m<=d0)for(int O=OW;;O=(O-1)&OW){
        if(pc(O)==m)test(A,B,Z,O,M);if(!O)break;
       }
      }
     }
     if(!Z)break;
    }
   }
   if(!dv)break;
  }
  if(!ds)break;
 }
 cout<<"DEFICIT "<<d0<<" total "<<total<<" reasons "<<why[0]<<" "<<why[1]<<" "<<why[2]<<" residual "<<res.size()<<" caches "<<BC.size()<<" "<<BU.size()<<"\n";
 long long H[7][7]={};for(auto r:res){H[pc(r.M)][pc(r.O)]++;cout<<"case "<<r.A<<" "<<r.B<<" "<<r.Z<<" "<<r.M<<" "<<r.O<<"\n";}
 for(int i=1;i<7;i++)for(int j=0;j<7;j++)if(H[i][j])cout<<"M/O "<<i<<" "<<j<<" "<<H[i][j]<<"\n";
}
