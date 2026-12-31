#include<vector>
#include<array>
#include<map>
#include<set>
#include<algorithm>
#include<fstream>
#include<iostream>
#include<cstdint>
#include<cassert>
#include<string>
using namespace std;const int n=16,M=(1<<n)-1;int pc(int x){int n=0;for(;x;x&=x-1)n++;return n;}int ctz(int x){int n=0;while(!(x&1)){x>>=1;n++;}return n;}int id3[1<<n],id5[1<<n];vector<int>A3,A5;vector<array<int,5>>J5;vector<vector<int>>cov3;array<vector<pair<int,int>>,n>inc;vector<int>Fcnt,bad,local;vector<uint16_t>G;int safe,T;
void init(){fill(id3,id3+(1<<n),-1);for(int m=0;m<=M;m++)if(pc(m)==3){id3[m]=A3.size();A3.push_back(m);}else if(pc(m)==5){id5[m]=A5.size();A5.push_back(m);array<int,5>q;int j=0;for(int i=0;i<n;i++)if(m>>i&1){q[j]=i;inc[i].push_back({id5[m],j++});}J5.push_back(q);}
 cov3.resize(A3.size());for(int i=0;i<(int)A5.size();i++)for(int z=A5[i];z;z=(z-1)&A5[i])if(pc(z)==3)cov3[id3[z]].push_back(i);}
template<class F>void contribution(int j,int a,F f){int k=pc(a);if(k==2){for(int m=M^A5[j];m;m&=m-1)f(id3[a|(m&-m)]);}else if(k==3)f(id3[a]);}
void change(int t,int d){int b=bad[t];bad[t]+=d;assert(bad[t]>=0);if((b==0)==(bad[t]==0))return;int s=bad[t]==0?1:-1;T+=s;for(int h:cov3[t]){safe-=Fcnt[h]==0;Fcnt[h]+=s;safe+=Fcnt[h]==0;}}
void begin(int pair0){ifstream f("table"+to_string(pair0)+".bin",ios::binary);G.resize(A5.size()*32);for(uint16_t&x:G){unsigned char c,d;f.read((char*)&c,1);f.read((char*)&d,1);assert(f);x=c+256*d;}assert(f.peek()==EOF);
 local.assign(A5.size(),0);Fcnt.assign(A5.size(),0);bad.assign(A3.size(),0);for(int j=0;j<(int)A5.size();j++)contribution(j,G[j*32],[&](int t){bad[t]++;});T=0;for(int t=0;t<(int)A3.size();t++)if(!bad[t]){T++;for(int j:cov3[t])Fcnt[j]++;}safe=count(Fcnt.begin(),Fcnt.end(),0);}
void flip(int i){for(auto [j,k]:inc[i]){int x=local[j],y=x^(1<<k),a=G[j*32+x],b=G[j*32+y];local[j]=y;if(a==b)continue;contribution(j,a,[&](int t){change(t,-1);});contribution(j,b,[&](int t){change(t,1);});}}
void fresh(int m){vector<int>B(A3.size()),F(A5.size());int nt=0;for(int j=0;j<(int)A5.size();j++){int z=0;for(int k=0;k<5;k++)if(m>>J5[j][k]&1)z|=1<<k;assert(z==local[j]);contribution(j,G[j*32+z],[&](int t){B[t]++;});}assert(B==bad);for(int i=0;i<(int)A3.size();i++)if(!B[i]){nt++;for(int j:cov3[i])F[j]++;}assert(F==Fcnt&&nt==T&&count(F.begin(),F.end(),0)==safe);}
int main(){init();ofstream out("replay.txt");int files=0;while(ifstream("table"+to_string(files)+".bin"))files++;
 for(int b=0;b<files;b++){begin(b);int low=4369,high=-1,bestT=0,prev=0;vector<int>B;map<int,int>hist;set<vector<int>>unique;int fresh_checks=0;
  for(int i=0;i<=M;i++){int m=i^(i>>1);if(i){int z=prev^m;assert(pc(z)==1);flip(ctz(z));}prev=m;hist[safe]++;high=max(high,safe);
   if(safe<low){low=safe;B.clear();bestT=0;unique.clear();}
   if(i%64==0||safe==low){fresh(m);fresh_checks++;}
   if(safe==low){B.push_back(m);bestT=max(bestT,T);vector<int>H;for(int j=0;j<(int)A5.size();j++)if(!Fcnt[j])H.push_back(A5[j]);unique.insert(H);}
  }
  out<<"PAIR "<<b<<" min "<<low<<" max "<<high<<" bestT "<<bestT<<" optimum_masks "<<B.size()<<" distinct_opt_safe_banks "<<unique.size()<<" independent_fresh_checks "<<fresh_checks<<"\n";
  out<<"MASKS";for(int m:B)out<<" "<<m;out<<"\nHIST";for(auto [v,c]:hist)out<<" "<<v<<":"<<c;out<<"\n";
  cerr<<"PAIR "<<b<<" min "<<low<<" max "<<high<<" bestT "<<bestT<<" masks "<<B.size()<<" unique "<<unique.size()<<endl;
 }
}
