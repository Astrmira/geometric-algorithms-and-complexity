#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
#include <chrono>
#include <unordered_map>
#include <set>
using namespace std;
using U=uint64_t;
int N=54;vector<U> edges;uint64_t nodes=0,leaves=0,units=0,degreeprune=0,packingprune=0;auto start=chrono::steady_clock::now();
int pop(U x){return __builtin_popcountll(x);}
int bit(U &x){int k=__builtin_ctzll(x);x&=x-1;return k;}
bool cmp(U a,U b){return pop(a)<pop(b)||(pop(a)==pop(b)&&a<b);}
struct State{U H,Z;int b;};
bool solve(vector<U> E,int b,U H,U Z){
 nodes++;
 if(nodes%1000000==0){cerr<<"nodes "<<nodes<<" leaves "<<leaves<<" b "<<b<<" sec "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";}
 if(E.empty()){cout<<"witness "<<H<<" budget remaining "<<b<<"\n";return true;}
 if(b<0){leaves++;return false;}
 U need=0;for(U e:E){if(!e){leaves++;return false;}if(!(e&(e-1)))need|=e;}
 if(need){
  if(pop(need)>b){leaves++;return false;}
  vector<U>F;for(U e:E)if(!(e&need))F.push_back(e);units+=pop(need);
  return solve(move(F),b-pop(need),H|need,Z);
 }
 if(!b){leaves++;return false;}
 // deduplicate; root and reduced nodes can have many identical restrictions.
 sort(E.begin(),E.end(),cmp);E.erase(unique(E.begin(),E.end()),E.end());
 // A simple greedy disjoint edge lower bound, deterministic several orders.
 for(int strategy=0;strategy<3;strategy++){
  U seen=0;int m=0;
  if(strategy==0){for(U e:E)if(!(e&seen)){seen|=e;if(++m>b){packingprune++;leaves++;return false;}}}
  if(strategy==1){for(auto it=E.rbegin();it!=E.rend();it++)if(!(*it&seen)){seen|=*it;if(++m>b){packingprune++;leaves++;return false;}}}
  if(strategy==2){int len=E.size(),i=len/2;for(int c=0;c<len;c++){U e=E[(i+c)%len];if(!(e&seen)){seen|=e;if(++m>b){packingprune++;leaves++;return false;}}}}
 }
 // coverage degree lower bound with multiplicity. Even the b highest-frequency
 // variables cannot cover more than sum of their counts.
 int d[54]={};for(U e:E)while(e)d[bit(e)]++;
 array<int,54>A;for(int i=0;i<N;i++)A[i]=d[i];sort(A.begin(),A.end(),greater<int>());
 int s=0;for(int i=0;i<min(b,N);i++)s+=A[i];
 if(s<(int)E.size()){degreeprune++;leaves++;return false;}
 // Remove subsumed clauses when residual small; no approximate tests.
 if(E.size()<180||b<=5){
  vector<U>F;
  for(U e:E){bool sub=false;for(U f:F){if(pop(f)>=pop(e))break;if((f&e)==f){sub=true;break;}}if(!sub)F.push_back(e);}
  E=move(F);
 }
 if(E.empty())return true;
 if(b==1){U x=(U(1)<<N)-1;for(U e:E)x&=e;if(x){cout<<"witness "<<(H|x)<<"\n";return true;}leaves++;return false;}
 // Choose a minimum-size clause with high summed degree for branching.
 U e=E[0];int k=pop(e),best=-1;
 for(U f:E){if(pop(f)!=k)break;int v=0;U x=f;while(x)v+=d[bit(x)];if(v>best){best=v;e=f;}}
 vector<int>order;U temp=e;while(temp)order.push_back(bit(temp));
 sort(order.begin(),order.end(),[&](int x,int y){return d[x]>d[y]||(d[x]==d[y]&&x<y);});
 U earlier=0;
 for(int i:order){
  U t=U(1)<<i;vector<U>F;F.reserve(E.size());
  for(U f:E)if(!(f&t))F.push_back(f&~earlier);
  if(solve(move(F),b-1,H|t,Z|earlier))return true;
  earlier|=t;
 }
 return false;
}
int main(int argc,char**argv){int b=atoi(argv[1]);U e;while(cin>>e)edges.push_back(e);cerr<<"edges "<<edges.size()<<" budget "<<b<<"\n";
 bool sat=solve(edges,b,0,0);cout<<"SAT "<<sat<<" NODES "<<nodes<<" leaves "<<leaves<<" units "<<units<<" degree "<<degreeprune<<" pack "<<packingprune<<" seconds "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";return sat?1:0;}

