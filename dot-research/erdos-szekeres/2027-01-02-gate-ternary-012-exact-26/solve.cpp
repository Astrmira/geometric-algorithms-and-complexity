#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using C=pair<int,int>;using Cap=map<C,int>;using Key=string;
int cr(int a,int b){int x=a/2,y=b/2;if(x==y)return 0;int t=y>x?1:-1;return ((a^b)&1)?-t:t;}
int rank0(int a,int n){return a/2+(a%2)*n;}
bool incl(int a,int b,int z,int n){int x=rank0(a,n),y=rank0(b,n),t=rank0(z,n);return (t-x+2*n)%(2*n)<=(y-x+2*n)%(2*n);}
bool sh(int a,int b){return a==b||cr(a,b)>0;}
C ext(vector<int>const&E,int n){if(E.empty())return{-1,-1};if(E.size()==1)return{E[0],E[0]};for(int a:E)for(int b:E)if(a!=b&&sh(a,b)&&all_of(E.begin(),E.end(),[&](int z){return incl(a,b,z,n);}))return{a,b};return{-2,-2};}
C add(C c,int d,int n){auto[a,b]=c;if(a<0)return{d,d};assert(a!=d&&b!=d);if(incl(a,b,d,n))return c;if(sh(d,b)&&incl(d,b,a,n))return{d,b};if(sh(a,d)&&incl(a,d,b,n))return{a,d};return{-2,-2};}
bool side(C c,int f){auto[a,b]=c;if(a<0)return true;return cr(f,a)*cr(f,b)>0;}
int ins(int a,int p){return a<0?a:a/2>=p?a+2:a;}
C ins(C c,int p){return{ins(c.first,p),ins(c.second,p)};}
Key encode(array<int,6>const&H,Cap const& D){Key z;for(int h:H)z+=char(h);for(auto[c,k]:D){z+=char(c.first+1);z+=char(c.second+1);z+=char(k);}return z;}
pair<array<int,6>,Cap> decode(Key const&z){array<int,6>H;for(int i=0;i<6;i++)H[i]=z[i];Cap D;assert(z.size()%3==0);for(size_t j=6;j<z.size();j+=3)D[{int(z[j])-1,int(z[j+1])-1}]=z[j+2];return {H,D};}
struct State{int n;string a,tree;};
struct Packed{State z;int sum=0;array<U,48> bp{};};
void planes(Packed&s,int words){for(int j=0;j<(int)s.z.a.size();j++){int v=s.z.a[j];s.sum+=v;for(int k=0;k<v;k++)s.bp[words*k+j/64]|=1ULL<<(j%64);}}
bool dom(Packed const&a,Packed const&b,int w){if(a.sum>b.sum)return false;for(int i=6*w-1;i>=0;i--)if(a.bp[i]&~b.bp[i])return false;return true;}
using States=vector<State>;using Dict=unordered_map<string,State>;
map<Key,States>memo;size_t visits=0,merges=0,split_attempts=0,maxstates=0;array<size_t,41>hist{};int depth_limit=40;bool allGates=false;auto start=chrono::steady_clock::now();double elapsed(){return chrono::duration<double>(chrono::steady_clock::now()-start).count();}
States prune(Dict D,int s){
 int n=D.size();if(n<128){int w=(s+63)/64;vector<Packed>Z;Z.reserve(n);for(auto&[a,q]:D){Packed p{move(q)};planes(p,w);Z.push_back(move(p));}sort(Z.begin(),Z.end(),[](auto const&a,auto const&b){if(a.z.n!=b.z.n)return a.z.n>b.z.n;if(a.sum!=b.sum)return a.sum<b.sum;return a.z.a<b.z.a;});vector<int> keep;for(int i=0;i<n;i++){bool ok=true;for(int j:keep)if(dom(Z[j],Z[i],w)){ok=false;break;}if(ok)keep.push_back(i);}States out;out.reserve(keep.size());for(int i:keep)out.push_back(move(Z[i].z));return out;}
 struct V{State z;int sum;};vector<V>Z;Z.reserve(n);for(auto&[a,q]:D){int z=0;for(char c:q.a)z+=c;Z.push_back({move(q),z});}
 sort(Z.begin(),Z.end(),[](auto const&a,auto const&b){if(a.z.n!=b.z.n)return a.z.n>b.z.n;if(a.sum!=b.sum)return a.sum<b.sum;return a.z.a<b.z.a;});
 int w=(n+63)/64;vector<U>bs(size_t(s)*7*w);vector<int>cnt(s*7);auto at=[&](int j,int k,int l)->U&{return bs[(size_t(j)*7+k)*w+l];};
 for(int i=0;i<n;i++)for(int j=0;j<s;j++){int k=Z[i].z.a[j];at(j,k,i/64)|=1ULL<<(i%64);cnt[j*7+k]++;}
 for(int j=0;j<s;j++)for(int k=1;k<=6;k++){cnt[j*7+k]+=cnt[j*7+k-1];for(int l=0;l<w;l++)at(j,k,l)|=at(j,k-1,l);}
 vector<int>ord(s);States out;out.reserve(n);
 for(int i=0;i<n;i++){
  auto const& a=Z[i].z.a; iota(ord.begin(),ord.end(),0);sort(ord.begin(),ord.end(),[&](int j,int k){return cnt[j*7+a[j]]<cnt[k*7+a[k]];});
  bool keep=true;int j0=ord[0],k0=a[j0];for(int l=0;l<=i/64;l++){U x=at(j0,k0,l);if(l==i/64)x&=i%64?((1ULL<<(i%64))-1):0;if(!x)continue;for(int k=1;k<s&&x;k++)x&=at(ord[k],a[ord[k]],l);if(x){keep=false;break;}}
  if(keep)out.push_back(move(Z[i].z));
 }
 return out;
}
States const& solve(Key const&key){auto it=memo.find(key);if(it!=memo.end())return it->second;auto[H,D]=decode(key);vector<C>Cx;vector<int>caps;int n=0;for(auto[c,k]:D){assert(k<=5);Cx.push_back(c);caps.push_back(6-k);n=max(n,c.first/2+1);n=max(n,c.second/2+1);} // -1/2 truncates, harmless
 assert(n>=6&&n<=46);int depth=n-6,s=Cx.size();assert(s<=512);Dict out;string ones(s,1);out.emplace(ones,State{1,ones,"."});State rootbest{1,ones,"."};
 if(depth<depth_limit)for(int p=0;p<=n;p++){
  if(!(p<=H[0]||(H[1]<p&&p<=H[2])||(H[3]<p&&p<=H[4])))continue;int f=2*p;
  bool legal=true;for(auto[c,k]:D)if(k==5&&side(ins(c,p),f)){legal=false;break;}if(!legal)continue;split_attempts++;
  Cap L,R0;array<int,6>H1=H;for(int&h:H1)if(h>=p)h++;vector<C>Cy;vector<int>g;for(int i=0;i<s;i++){auto c=ins(Cx[i],p);Cy.push_back(c);L[c]=R0[c]=D.at(Cx[i]);if(side(c,f))g.push_back(i);}for(int i:g){auto c=Cy[i];C a=add(c,f,n+1),b=add(c,f+1,n+1);assert(a.first!=-2&&b.first!=-2);int k=D.at(Cx[i])+1;L[a]=max(L[a],k);R0[b]=max(R0[b],k);}
  auto&Ls=solve(encode(H1,L));auto&Rs=solve(encode(H1,R0));sort(g.begin(),g.end(),[&](int a,int b){return caps[a]!=caps[b]?caps[a]<caps[b]:a<b;});map<C,int>li,ri;int j=0;for(auto[c,k]:L)li[c]=j++;j=0;for(auto[c,k]:R0)ri[c]=j++;
  vector<int>lx,rx,l0,r0;for(auto c:Cy){l0.push_back(li.at(c));r0.push_back(ri.at(c));}for(int i:g){lx.push_back(li.at(add(Cy[i],f,n+1)));rx.push_back(ri.at(add(Cy[i],f+1,n+1)));}
  struct Proj{int n;string a,b;const string*t;};vector<Proj>A,B1;for(auto&q:Ls){Proj z{q.n,{},{},&q.tree};for(int i:l0)z.a+=q.a[i];for(int i:lx)z.b+=q.a[i];A.push_back(move(z));}for(auto&q:Rs){Proj z{q.n,{},{},&q.tree};for(int i:r0)z.a+=q.a[i];for(int i:rx)z.b+=q.a[i];B1.push_back(move(z));}
  string t(s,0);size_t localpairs=0;
  if(depth==0){sort(A.begin(),A.end(),[](auto&a,auto&b){return a.n>b.n;});sort(B1.begin(),B1.end(),[](auto&a,auto&b){return a.n>b.n;});}
  auto emit=[&](Proj const&q,Proj const&r){int nn=q.n+r.n;if(depth==0&&nn<=rootbest.n)return;merges++;localpairs++;
    for(int i=0;i<s;i++){t[i]=max(q.a[i],r.a[i]);assert(t[i]<=caps[i]);}for(int j=0;j<(int)g.size();j++){int i=g[j];t[i]=max((int)t[i],q.b[j]+r.b[j]);assert(t[i]<=caps[i]);}
    if(depth==0){rootbest={nn,t,char('A'+p)+*q.t+*r.t};return;}
    auto it=out.find(t);if(it==out.end()||nn>it->second.n){string tree=char('A'+p)+*q.t+*r.t;if(it==out.end())out.emplace(t,State{nn,t,move(tree)});else it->second={nn,t,move(tree)};}
  };
  if(B1.size()<32||A.size()<8){for(auto&q:A){if(depth==0&&q.n+B1[0].n<=rootbest.n)break;for(auto&r:B1){if(depth==0&&q.n+r.n<=rootbest.n)break;bool ok=true;for(int j=0;j<(int)g.size();j++)if(q.b[j]+r.b[j]>caps[g[j]]){ok=false;break;}if(ok)emit(q,r);}}}
  else{
    int w=(B1.size()+63)/64,ng=g.size();vector<U>bs(size_t(ng)*7*w);auto at=[&](int j,int k,int i)->U&{return bs[(size_t(j)*7+k)*w+i];};
    for(int j=0;j<ng;j++)for(int i=0;i<(int)B1.size();i++)at(j,B1[i].b[j],i/64)|=1ULL<<(i%64);
    for(int j=0;j<ng;j++)for(int k=1;k<=6;k++)for(int i=0;i<w;i++)at(j,k,i)|=at(j,k-1,i);
    vector<U>active(w);vector<int>idx(w);
    for(auto&q:A){if(depth==0&&q.n+B1[0].n<=rootbest.n)break;
      int sz=w;for(int i=0;i<w;i++){idx[i]=i;active[i]=~0ULL;}
      for(int j=0;j<ng&&sz;j++){int k=caps[g[j]]-q.b[j];assert(k>=0&&k<=6);int z=0;for(int l=0;l<sz;l++){int i=idx[l];active[i]&=at(j,k,i);if(active[i])idx[z++]=i;}sz=z;}
      for(int l=0;l<sz;l++){int i=idx[l];U x=active[i];while(x){int j=64*i+__builtin_ctzll(x);assert(j<(int)B1.size());emit(q,B1[j]);x&=x-1;}}
    }
  }
  if(out.size()>5000){auto Z=prune(move(out),s);out.clear();for(auto&q:Z)out.emplace(q.a,State{q.n,q.a,q.tree});}
  if(depth==0)cerr<<"ROOT GAP "<<p<<" child "<<Ls.size()<<" "<<Rs.size()<<" pairs "<<localpairs<<" best "<<rootbest.n<<" t "<<elapsed()<<"\n";
 }
 auto Z=depth==0?States{rootbest}:prune(move(out),s);maxstates=max(maxstates,Z.size());hist[depth]++;if(++visits%1000==0)cerr<<"VISITS "<<visits<<" depth "<<depth<<" memo "<<memo.size()<<" split "<<split_attempts<<" merges "<<merges<<" peak "<<maxstates<<" t "<<elapsed()<<"\n";
 return memo.emplace(key,move(Z)).first->second;
}


struct Con{array<C,3>a;int J,cap;};struct Test{array<int,3>idx;int J,cap;};
C rem(C a,int p){auto f=[&](int x){if(x<0)return x;assert(x/2!=p);return x/2>p?x-2:x;};return{f(a.first),f(a.second)};}
int main(int argc,char**argv){assert(argc==5);array<int,3>G={stoi(argv[1]),stoi(argv[2]),stoi(argv[3])};bool cup=stoi(argv[4]);assert(G[0]>=0&&G[2]<=2&&is_sorted(G.begin(),G.end()));array<int,6>H={0,1,2,3,4,5};array<int,3>F={-1,-1,-1};for(int j=0;j<3;j++){int p=H[2*G[j]];for(int&h:H)if(h>=p)h++;for(int&f:F)if(f>=p)f++;F[j]=p;}
 vector<int>h={2*H[4],2*H[0]+1,2*H[2]+1,2*H[5]+1,2*H[1],2*H[3]};int f01=F[cup?0:2],f02=F[1],f12=F[cup?2:0];int ray[3][3]={{-1,2*f01,2*f02},{2*f01+1,-1,2*f12},{2*f02+1,2*f12+1,-1}};array<int,3>omit={f12,f02,f01};array<Cap,3>DK;map<array<int,7>,int>dummy;vector<Con>T;
 for(int e=0;e<64;e++)for(int J=1;J<8;J++){
  vector<int>E;for(int i=0;i<6;i++)if(e>>i&1)E.push_back(h[i]);Con t; t.J=J;t.cap=6-E.size();bool ok=true;int k=__builtin_popcount((unsigned)J);
  for(int i=0;i<3;i++)if(J>>i&1){auto D=E;for(int j=0;j<3;j++)if(j!=i&&(J>>j&1))D.push_back(ray[i][j]);auto c=ext(D,9);if(c.first==-2){ok=false;break;}t.a[i]=rem(c,omit[i]);}
  if(!ok)continue;if(t.cap<k){cout<<"NO STOCK root reps forbidden "<<e<<" "<<J<<"\n";return 0;}
  for(int i=0;i<3;i++)if(J>>i&1){auto c=t.a[i];DK[i][c]=max(DK[i][c],(int)E.size()+k-1);}T.push_back(t);
 }
 array<States,3>Z;array<map<C,int>,3>idx;for(int i=0;i<3;i++){auto Hi=H;for(int&j:Hi){assert(j!=omit[i]);if(j>omit[i])j--;}auto const&V=solve(encode(Hi,DK[i]));Z[i]=V;sort(Z[i].begin(),Z[i].end(),[](auto&a,auto&b){return a.n>b.n;});int j=0;for(auto[c,k]:DK[i])idx[i][c]=j++;cerr<<"LOCAL "<<i<<" profiles "<<Z[i].size()<<" max "<<Z[i][0].n<<" contexts "<<DK[i].size()<<" t "<<elapsed()<<"\n";}
 map<array<int,4>,int>dd;for(auto&t:T){array<int,4>key={t.J,-1,-1,-1};for(int i=0;i<3;i++)if(t.J>>i&1)key[i+1]=idx[i].at(t.a[i]);auto j=dd.find(key);if(j==dd.end())dd[key]=t.cap;else j->second=min(j->second,t.cap);}
 vector<Test>AB,AC,BC,ABC;for(auto[k,m]:dd){Test t{{k[1],k[2],k[3]},k[0],m};int J=t.J;if(J==3)AB.push_back(t);if(J==5)AC.push_back(t);if(J==6)BC.push_back(t);if(J==7)ABC.push_back(t);if(__builtin_popcount((unsigned)J)==1)for(int i=0;i<3;i++)if(J>>i&1)for(auto&q:Z[i])assert(q.a[t.idx[i]]<=t.cap);}
 cerr<<"CONSTRAINTS "<<AB.size()<<" "<<AC.size()<<" "<<BC.size()<<" "<<ABC.size()<<"\n";sort(AB.begin(),AB.end(),[](auto&a,auto&b){return a.cap<b.cap;});sort(ABC.begin(),ABC.end(),[](auto&a,auto&b){return a.cap<b.cap;});
 int nc=Z[2].size(),w=(nc+63)/64,sc=DK[2].size();vector<U>bs(size_t(sc)*7*w);auto at=[&](int j,int k,int l)->U&{return bs[(size_t(j)*7+k)*w+l];};for(int j=0;j<sc;j++)for(int i=0;i<nc;i++)at(j,Z[2][i].a[j],i/64)|=1ULL<<(i%64);for(int j=0;j<sc;j++)for(int k=1;k<=6;k++)for(int l=0;l<w;l++)at(j,k,l)|=at(j,k-1,l);
 auto comp=[&](vector<Test>const&T,int side,State const&q){vector<U>x(w,~0ULL);if(nc%64)x.back()=(1ULL<<(nc%64))-1;for(auto&t:T){int k=t.cap-q.a[t.idx[side]];if(k<0){fill(x.begin(),x.end(),0);break;}for(int l=0;l<w;l++)x[l]&=at(t.idx[2],k,l);}return x;};vector<vector<U>>A0,B0;for(auto&q:Z[0])A0.push_back(comp(AC,0,q));for(auto&q:Z[1])B0.push_back(comp(BC,1,q));
 int best=0;array<int,3>bi{};size_t pairs=0,validpairs=0;for(int i=0;i<(int)Z[0].size();i++){auto&a=Z[0][i];if(a.n+Z[1][0].n+Z[2][0].n<=best)break;for(int j=0;j<(int)Z[1].size();j++){auto&b=Z[1][j];if(a.n+b.n+Z[2][0].n<=best)break;pairs++;bool ok=true;for(auto&t:AB)if(a.a[t.idx[0]]+b.a[t.idx[1]]>t.cap){ok=false;break;}if(!ok)continue;validpairs++;
  vector<U>x(w);vector<int>nz;for(int l=0;l<w;l++){x[l]=A0[i][l]&B0[j][l];if(x[l])nz.push_back(l);}for(auto&t:ABC){if(nz.empty())break;int k=t.cap-a.a[t.idx[0]]-b.a[t.idx[1]];if(k<0){nz.clear();break;}int z=0;for(int l:nz){x[l]&=at(t.idx[2],k,l);if(x[l])nz[z++]=l;}nz.resize(z);}if(nz.empty())continue;int l=nz[0],k=64*l+__builtin_ctzll(x[l]);int n=a.n+b.n+Z[2][k].n;if(n>best){best=n;bi={i,j,k};cerr<<"BEST "<<best<<" "<<a.n<<" "<<b.n<<" "<<Z[2][k].n<<"\n";}}
 }
 cout<<"TERNARY "<<G[0]<<G[1]<<G[2]<<" "<<cup<<" MAX "<<best<<" pairs "<<pairs<<" valid "<<validpairs<<" memo "<<memo.size()<<" t "<<elapsed()<<"\n";if(best)for(int i=0;i<3;i++)cout<<"BLOCK "<<i<<" "<<Z[i][bi[i]].n<<" "<<Z[i][bi[i]].tree<<"\n";}
