#include <bits/stdc++.h>
using namespace std;
constexpr int n=20,NT=1140,NP=190,M=(3*NP+63)/64,Z=(3*NT+63)/64;
using Mask=array<uint64_t,M>;using OldMask=array<uint64_t,Z>;
int sg[n][n][n],qs[n][n],pii[n][n],tid[n][n][n];
template<size_t K>void setbit(array<uint64_t,K>&m,int x,bool z=true){if(z)m[x>>6]|=1ULL<<(x&63);else m[x>>6]&=~(1ULL<<(x&63));}
template<size_t K>bool disjoint(const array<uint64_t,K>&a,const array<uint64_t,K>&b){for(size_t i=0;i<K;i++)if(a[i]&b[i])return false;return true;}
struct Order{array<int,n>O,rank;int U[n][n]{},R[n][n]{};OldMask old{};vector<pair<int,Mask>> slots;bool active=false;};
vector<Order>A;vector<pair<int,int>>pairs;
int firstbit(int a,int b,int first){return 3*pii[a][b]+(first==n?2:first==min(a,b)?0:1);}
int main(int argc,char**argv){
 ifstream f(argv[1]);int N;string signs;f>>N>>signs;A.resize(N);int z=0;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)for(int k=j+1;k<n;k++){int s=signs[z]=='1'?1:-1;sg[i][j][k]=sg[j][k][i]=sg[k][i][j]=s;sg[j][i][k]=sg[k][j][i]=sg[i][k][j]=-s;tid[i][j][k]=tid[i][k][j]=tid[j][i][k]=tid[j][k][i]=tid[k][i][j]=tid[k][j][i]=z++;}
 assert(z==NT);z=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)pii[i][j]=pii[j][i]=z++;
 for(auto&o:A){auto&O=o.O;for(int i=0;i<n;i++){f>>O[i];o.rank[O[i]]=i;}
  for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)for(int k=j+1;k<n;k++)if(sg[O[i]][O[j]][O[k]]>0){array<int,3>T={O[i],O[j],O[k]};sort(T.begin(),T.end());int pos=find(T.begin(),T.end(),O[i])-T.begin();setbit(o.old,3*tid[O[i]][O[j]][O[k]]+pos);}
  for(int j=1;j<n;j++)for(int i=0;i<j;i++){int u=1;for(int k=0;k<i;k++)if(sg[O[k]][O[i]][O[j]]>0)u=max(u,o.U[k][i]+1);o.U[i][j]=u;assert(u<=3);}
  for(int i=n-2;i>=0;i--)for(int j=i+1;j<n;j++){int u=1;for(int k=j+1;k<n;k++)if(sg[O[i]][O[j]][O[k]]>0)u=max(u,o.R[j][k]+1);o.R[i][j]=u;assert(u<=3);}
 }
 for(int i=0;i<N;i++)for(int j=i+1;j<N;j++)if(disjoint(A[i].old,A[j].old)){pairs.emplace_back(i,j);A[i].active=A[j].active=true;}
 cerr<<"OLD "<<N<<" "<<pairs.size()<<" "<<count_if(A.begin(),A.end(),[](auto&o){return o.active;})<<"\n";
 ifstream in(argv[2]);string s((istreambuf_iterator<char>(in)),{});vector<string>records;for(int i=0;i<(int)s.size();i++)if(s[i]=='"'){int j=s.find('"',i+1);string k=s.substr(i+1,j-i-1);assert(k.size()==NP);records.push_back(k);i=j;}
 int hits=0,check=0; long long literalChecks=0;for(int id=0;id<(int)records.size();id++){string key=records[id];int z=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){int s=key[z++]=='1'?1:-1;qs[i][j]=s;qs[j][i]=-s;}
 for(auto&o:A){o.slots.clear();if(!o.active)continue;auto&O=o.O;int L[n],R[n],d[n+2]{};auto bad=[&](int l,int r){if(l<=r){d[l]++;d[r+1]--;}};for(int i=0;i<n;i++){int a=1,b=1;for(int j=0;j<i;j++)if(qs[O[j]][O[i]]>0)a=max(a,o.U[j][i]+1);for(int j=i+1;j<n;j++)if(qs[O[i]][O[j]]>0)b=max(b,o.R[i][j]+1);L[i]=a;R[i]=b;}
 for(int i=0;i<n;i++){if(L[i]>3)bad(i+1,n);if(R[i]>3)bad(0,i);for(int j=i+1;j<n;j++)if(qs[O[i]][O[j]]<0&&L[i]+R[j]>3)bad(i+1,j);}
 int bal=0;bool any=false;for(int i=0;i<=n;i++){bal+=d[i];if(!bal)any=true;d[i]=bal;}
 vector<pair<int,Mask>> literal;
 if(id%1013==0){
 auto Osg=[&](int a,int b,int c){if(c==n)return qs[a][b];if(a==n)return qs[b][c];if(b==n)return -qs[a][c];return sg[a][b][c];};
 for(int k=0;k<=n;k++){
  vector<int> J(O.begin(),O.end());J.insert(J.begin()+k,n);
  int dp[n+1][n+1]{};bool ok=true;
  for(int j=1;j<=n;j++)for(int i=0;i<j;i++){int u=1;for(int h=0;h<i;h++)if(Osg(J[h],J[i],J[j])>0)u=max(u,dp[h][i]+1);dp[i][j]=u;if(u>3)ok=false;}
  assert(ok==(!d[k]));literalChecks++;
  if(ok){int rk[n+1];for(int i=0;i<=n;i++)rk[J[i]]=i;Mask m{};for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){array<int,3>T={i,j,n};sort(T.begin(),T.end(),[&](int a,int b){return rk[a]<rk[b];});if(Osg(T[0],T[1],T[2])>0)setbit(m,firstbit(i,j,T[0]));}literal.emplace_back(k,m);}
 }
 }
 if(!any){assert(literal.empty());continue;}
 Mask m{};for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(qs[O[i]][O[j]]>0)setbit(m,firstbit(O[i],O[j],n));
 if(!d[0])o.slots.emplace_back(0,m);
 for(int k=0;k<n;k++){int p=O[k];for(int j=0;j<k;j++){int a=O[j],b=p;if(qs[a][b]>0)setbit(m,firstbit(a,b,a));else setbit(m,firstbit(a,b,a),false);}
 for(int j=k+1;j<n;j++){int a=p,b=O[j];if(qs[a][b]>0)setbit(m,firstbit(a,b,n),false);else setbit(m,firstbit(a,b,a));}
 if(!d[k+1])o.slots.emplace_back(k+1,m);
 }
 if(id%1013==0)assert(o.slots==literal);
 }
 bool hit=false;for(auto [i,j]:pairs){for(auto &a:A[i].slots){for(auto &b:A[j].slots)if(disjoint(a.second,b.second)){cout<<"HIT "<<id<<" "<<key<<" "<<i<<" "<<a.first<<" "<<j<<" "<<b.first<<"\n";hit=true;break;}if(hit)break;}if(hit)break;}
 if(hit)hits++;check++;if(check%100==0)cerr<<"AT "<<check<<" hits "<<hits<<"\n";
 }
 cerr<<"DONE "<<check<<" hits "<<hits<<" literal "<<literalChecks<<"\n";
}
