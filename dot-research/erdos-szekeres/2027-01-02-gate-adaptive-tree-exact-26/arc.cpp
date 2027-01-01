#include <bits/stdc++.h>
using namespace std;
using U=uint64_t; using C=pair<int,int>; using I=__int128_t;
constexpr int N=54,F=10,R=26; const U ALL=(1ULL<<N)-1;
const array<array<long long,2>,26> ray = {{{224999711,510000},{2024989799,9090000},{56249711,255000},{31640264,213750},{506239799,4545000},{2024958791,18270000},{2024935991,22770000},{224989799,3030000},{31639181,427500},{56246519,885000},{-224999711,-510000},{-2024989799,-9090000},{-56249711,-255000},{-31640264,-213750},{-506239799,-4545000},{-2024958791,-18270000},{-2024935991,-22770000},{-224989799,-3030000},{-31639181,-427500},{-56246519,-885000},{19,180},{-3239951,-25200},{-3239879,-39600},{39,-760},{9999848679,77800000},{809969738999,9901800000}}};
const vector<C> features={{1,1},{2,1},{2,2},{3,2},{4,2},{4,3},{5,3},{6,3},{6,4},{7,4}};
array<U,F>B{};array<int,R>pos{};map<C,int> hc;
int pop(U u){return __builtin_popcountll(u);}
I cross(int a,int b){return I(ray[a][0])*ray[b][1]-I(ray[a][1])*ray[b][0];}
int half(int a){return !(ray[a][1]>0 || (ray[a][1]==0&&ray[a][0]>0));}
int ccw(int a,int b){return (pos[b]-pos[a]+R)%R;}
bool incl(int a,int b,int z){return ccw(a,z)<=ccw(a,b);}
bool sh(int a,int b){return a==b||cross(a,b)>0;}
C ext(vector<int>const&E){if(E.empty())return {-1,-1};if(E.size()==1)return{E[0],E[0]};for(auto a:E)for(auto b:E)if(a!=b&&sh(a,b)&&all_of(E.begin(),E.end(),[&](int z){return incl(a,b,z);}))return{a,b};return{-2,-2};}
C add(C c,int d){auto[a,b]=c;if(a<0)return {d,d};assert(a!=d&&b!=d);if(incl(a,b,d))return c;if(sh(d,b)&&incl(d,b,a))return {d,b};if(sh(a,d)&&incl(a,d,b))return{a,d};return{-2,-2};}
bool side(C c,int f){auto[a,b]=c;if(a<0)return true;I u=cross(f,a),v=cross(f,b);return (u>0&&v>0)||(u<0&&v<0);}
void init(){vector<int> o(R);iota(o.begin(),o.end(),0);sort(o.begin(),o.end(),[](int a,int b){return half(a)!=half(b)?half(a)<half(b):cross(a,b)>0;});for(int a=0;a<R;a++)pos[o[a]]=a;
 for(int m=0;m<64;m++){vector<int>E;for(int k=0;k<6;k++)if(m>>k&1)E.push_back(k+20);auto c=ext(E);if(c.first!=-2)hc[c]=max(hc[c],(int)E.size());}
 int i=0;for(int a=0;a<=4;a++)for(int b=a;b<=4;b++)for(int c=b;c<=4;c++)for(int d=c;d<=4;d++){int z[4]={a,b,c,d};bool ok=true;for(int j=0;j<4;j++)if(3+z[j]-j-1<1||3+z[j]-j>5)ok=false;if(!ok)continue;vector<C> A={{0,3}};int x=0,y=3;for(auto v:z){while(y<3+v){y++;A.emplace_back(x,y);}x++;A.emplace_back(x,y);}while(y<7){y++;A.emplace_back(x,y);}for(int f=0;f<F;f++)if(A[features[f].first].first>=features[f].second)B[f]|=1ULL<<i;i++;}assert(i==N);
}
struct State{U mask;string a;array<U,21> bp{};int sum=0;};
void planes(State&s){for(int j=0;j<(int)s.a.size();j++){int v=s.a[j];s.sum+=v;for(int k=0;k<v;k++)s.bp[3*k+j/64]|=1ULL<<(j%64);}}
bool dom(State const&a,State const&b){for(int i=0;i<21;i++)if(a.bp[i]&~b.bp[i])return false;return true;}
struct Maps{vector<int> li,ri,g,lx,rx;};
struct Node{U m;vector<int> var,cap,pidx,plim;vector<C> ctx;map<C,int> idx;array<optional<Maps>,10> maps;Node(U v):m(v){vector<int>A;for(int f=0;f<F;f++)if((m&B[f])&&(m&~B[f]))var.push_back(f);else A.push_back((m&B[f])?f+10:f);for(int j=20;j<R;j++)A.push_back(j);set<C>S={{-1,-1}};for(auto a:A)S.insert({a,a});for(auto a:A)for(auto b:A)if(a!=b&&sh(a,b))S.insert({a,b});ctx.assign(S.begin(),S.end());assert(ctx.size()<=192);for(int j=0;j<(int)ctx.size();j++){auto c=ctx[j];idx[c]=j;cap.push_back(c.first<0?7:c.first==c.second?6:5);if(hc.count(c)){pidx.push_back(j);plim.push_back(7-hc.at(c));}}}
 Maps const& mapping(int f,Node&L,Node&R){if(!maps[f]){Maps q;for(int i=0;i<(int)ctx.size();i++){auto c=ctx[i];q.li.push_back(L.idx.at(c));q.ri.push_back(R.idx.at(c));if(side(c,f)){q.g.push_back(i);q.lx.push_back(L.idx.at(add(c,f)));q.rx.push_back(R.idx.at(add(c,f+10)));}}maps[f]=move(q);}return *maps[f];}
};
map<U,Node>nodes;Node&node(U m){auto j=nodes.find(m);if(j==nodes.end())j=nodes.try_emplace(m,m).first;return j->second;}
using Dict=unordered_map<string,U>;using States=vector<State>;
States prune(Dict const&D){States Z;Z.reserve(D.size());optional<State>empty;for(auto const&[a,m]:D){State q{m,a};planes(q);if(m)Z.push_back(move(q));else empty=move(q);}
 sort(Z.begin(),Z.end(),[](State const&a,State const&b){if(pop(a.mask)!=pop(b.mask))return pop(a.mask)>pop(b.mask);if(a.sum!=b.sum)return a.sum<b.sum;return a.a<b.a;});States out;out.reserve(Z.size());for(auto&q:Z){bool ok=true;for(auto&r:out)if(dom(r,q)){ok=false;break;}if(ok)out.push_back(move(q));}if(empty)out.push_back(move(*empty));return out;}
void merge(Node&P,Node&L,Node&R,States const&Ls,States const&Rs,int f,Dict&D){auto const&M=P.mapping(f,L,R);int s=P.ctx.size(),sz=M.g.size();struct Proj{U m;string a,b;};vector<Proj>A,B0;for(auto&x:Ls){Proj q{x.mask,{},{}};for(int i:M.li)q.a+=x.a[i];for(int i:M.lx)q.b+=x.a[i];A.push_back(move(q));}for(auto&x:Rs){Proj q{x.mask,{},{}};for(int i:M.ri)q.a+=x.a[i];for(int i:M.rx)q.b+=x.a[i];B0.push_back(move(q));}
 string x(s,0);for(auto&q:A)for(auto&r:B0){for(int j=0;j<s;j++)x[j]=max(q.a[j],r.a[j]);if(q.m&&r.m)for(int j=0;j<sz;j++){int i=M.g[j];x[i]=max((int)x[i],min(P.cap[i],q.b[j]+r.b[j]));}bool ok=true;for(int j=0;j<(int)P.pidx.size();j++)if(x[P.pidx[j]]>=P.plim[j]){ok=false;break;}if(!ok)continue;U m=q.m|r.m;auto it=D.find(x);if(it==D.end())D.emplace(x,m);else if(pop(m)>pop(it->second)||pop(m)==pop(it->second)&&m<it->second)it->second=m;}
}
map<U,States>memo;const vector<int> O={6,9,0,2,4,3,5,1,7,8};bool fixed_mode=false;auto start=chrono::steady_clock::now();double elapsed(){return chrono::duration<double>(chrono::steady_clock::now()-start).count();}
int best(States const&Z){int b=0;for(auto&q:Z)b=max(b,pop(q.mask));return b;}
int best(Dict const&Z){int b=0;for(auto&q:Z)b=max(b,pop(q.second));return b;}
States const& solve(U m){auto it=memo.find(m);if(it!=memo.end())return it->second;auto&P=node(m);States Z;int n=pop(m);if(P.var.empty()){assert(n==1);Z={{0,string(P.ctx.size(),0)},{m,string(P.ctx.size(),1)}};}
 else {Dict D;vector<int>V=P.var;if(fixed_mode){for(int f:O)if(find(V.begin(),V.end(),f)!=V.end()){V={f};break;}}
  for(int f:V){U l=m&~B[f],r=m&B[f];auto const&Ls=solve(l);auto const&Rs=solve(r);merge(P,node(l),node(r),Ls,Rs,f,D);if(D.size()>1000&&n>12&&m!=ALL){auto Q=prune(D);D.clear();for(auto const&q:Q)D.emplace(q.a,q.mask);}if(n>=20)cerr<<"SPLIT "<<n<<" "<<f<<" "<<Ls.size()<<" "<<Rs.size()<<" "<<D.size()<<" max "<<best(D)<<" t "<<elapsed()<<"\n";}
  if(m==ALL){for(auto const&[a,m]:D)Z.push_back({m,a});}else Z=prune(D);if(n>=15)cerr<<"DONE "<<n<<" ctx "<<P.ctx.size()<<" states "<<D.size()<<" Pareto "<<Z.size()<<" max "<<best(Z)<<" nodes "<<nodes.size()<<" t "<<elapsed()<<"\n";}
 return memo.emplace(m,move(Z)).first->second;}
string profile(State const&q){string s;for(auto x:q.a)s+=char('0'+x);return s;}
bool reconstruct(U m,State const&z){auto&P=node(m);if(P.var.empty()){cout<<" LEAF "<<__builtin_ctzll(m)<<":"<<bool(z.mask)<<"\n";return true;}vector<int>V=P.var;if(fixed_mode){for(int f:O)if(find(V.begin(),V.end(),f)!=V.end()){V={f};break;}}
 for(int f:V){U l=m&~B[f],r=m&B[f];auto&Ls=memo.at(l);auto&Rs=memo.at(r);auto&M=P.mapping(f,node(l),node(r));for(auto&q:Ls)if(q.mask==(z.mask&l))for(auto&r0:Rs)if(r0.mask==(z.mask&r)){string x(P.ctx.size(),0);for(int j=0;j<(int)x.size();j++)x[j]=max(q.a[M.li[j]],r0.a[M.ri[j]]);if(q.mask&&r0.mask)for(int j=0;j<(int)M.g.size();j++){int i=M.g[j];x[i]=max((int)x[i],min(P.cap[i],q.a[M.lx[j]]+r0.a[M.rx[j]]));}if(x==z.a){cout<<" NODE "<<m<<" "<<f<<" selected "<<z.mask<<"\n";return reconstruct(l,q)&&reconstruct(r,r0);}}}
 return false;}
int main(int argc,char**argv){init();if(argc>1&&string(argv[1])=="inputs"){for(int f=0;f<F;f++)cout<<B[f]<<"\n";return 0;}if(argc>1&&string(argv[1])=="fixed")fixed_mode=true;auto const&Z=solve(ALL);auto q=max_element(Z.begin(),Z.end(),[](State const&a,State const&b){return pop(a.mask)!=pop(b.mask)?pop(a.mask)<pop(b.mask):a.mask>b.mask;});cout<<"MAX "<<pop(q->mask)<<" profiles "<<Z.size()<<" mask "<<q->mask<<" nodes "<<nodes.size()<<" labels";for(int i=0;i<N;i++)if(q->mask>>i&1)cout<<" "<<i;cout<<"\n";assert(reconstruct(ALL,*q));cout<<"MATCH elapsed "<<elapsed()<<"\n";}
