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



constexpr int QN=4;struct Con{array<C,QN>a;int J,cap;};struct Test{array<int,QN>idx;int J,cap;};
C rem(C a,vector<int>const&p){auto f=[&](int x){if(x<0)return x;assert(!binary_search(p.begin(),p.end(),x/2));return x-2*int(lower_bound(p.begin(),p.end(),x/2)-p.begin());};return{f(a.first),f(a.second)};}
int main(){vector<int>G={0,0,1,1,2,2};array<int,6>H={0,1,2,3,4,5};vector<int>F(6,-1);for(int j=0;j<6;j++){int p=H[2*G[j]];for(int&h:H)if(h>=p)h++;for(int&f:F)if(f>=p)f++;F[j]=p;}
 vector<int>h={2*H[4],2*H[0]+1,2*H[2]+1,2*H[5]+1,2*H[1],2*H[3]};vector<C>edges={{0,1},{0,2},{1,2},{0,3},{1,3},{2,3}};int ray[QN][QN];array<vector<int>,QN>omit;for(int k=0;k<6;k++){auto[i,j]=edges[k];ray[i][j]=2*F[k];ray[j][i]=2*F[k]+1;for(int a=0;a<QN;a++)if(a!=i&&a!=j)omit[a].push_back(F[k]);}array<Cap,QN>DK;vector<Con>T;
 for(int e=0;e<64;e++)for(int J=1;J<16;J++){
  vector<int>E;for(int i=0;i<6;i++)if(e>>i&1)E.push_back(h[i]);Con t;t.J=J;t.cap=6-E.size();bool ok=true;int k=__builtin_popcount((unsigned)J);
  for(int i=0;i<QN;i++)if(J>>i&1){auto D=E;for(int j=0;j<QN;j++)if(j!=i&&(J>>j&1))D.push_back(ray[i][j]);auto c=ext(D,12);if(c.first==-2){ok=false;break;}t.a[i]=rem(c,omit[i]);}
  if(!ok)continue;if(t.cap<k){cout<<"NO STOCK root reps forbidden "<<e<<" "<<J<<"\n";return 0;}for(int i=0;i<QN;i++)if(J>>i&1){auto c=t.a[i];DK[i][c]=max(DK[i][c],(int)E.size()+k-1);}T.push_back(t);
 }
 array<States,QN>Z;array<map<C,int>,QN>idx;for(int i=0;i<QN;i++){auto Hi=H;for(int&j:Hi)j-=lower_bound(omit[i].begin(),omit[i].end(),j)-omit[i].begin();auto const&V=solve(encode(Hi,DK[i]));Z[i]=V;sort(Z[i].begin(),Z[i].end(),[](auto&a,auto&b){return a.n>b.n;});int j=0;for(auto[c,k]:DK[i])idx[i][c]=j++;cerr<<"LOCAL "<<i<<" profiles "<<Z[i].size()<<" max "<<Z[i][0].n<<" contexts "<<DK[i].size()<<" t "<<elapsed()<<"\n";}
 map<array<int,QN+1>,int>dd;for(auto&t:T){array<int,QN+1>key;key.fill(-1);key[0]=t.J;for(int i=0;i<QN;i++)if(t.J>>i&1)key[i+1]=idx[i].at(t.a[i]);auto j=dd.find(key);if(j==dd.end())dd[key]=t.cap;else j->second=min(j->second,t.cap);}
 vector<Test>A;size_t counts[16]={};for(auto[k,m]:dd){Test t;for(int i=0;i<QN;i++)t.idx[i]=k[i+1];t.J=k[0];t.cap=m;counts[t.J]++;if(__builtin_popcount((unsigned)t.J)==1){for(int i=0;i<QN;i++)if(t.J>>i&1)for(auto&q:Z[i])assert(q.a[t.idx[i]]<=t.cap);}else A.push_back(t);}sort(A.begin(),A.end(),[](auto&a,auto&b){return a.cap<b.cap;});cerr<<"CONSTRAINTS";for(int q=1;q<16;q++)cerr<<" "<<counts[q];cerr<<"\n";
 array<int,QN>words;array<vector<U>,QN>threshold;auto at=[&](int i,int j,int k,int l)->U&{return threshold[i][(size_t(j)*7+k)*words[i]+l];};array<vector<U>,QN>avail;
 for(int i=0;i<QN;i++){int n=Z[i].size(),s=DK[i].size(),w=words[i]=(n+63)/64;threshold[i].resize(size_t(s)*7*w);for(int j=0;j<s;j++)for(int a=0;a<n;a++)at(i,j,Z[i][a].a[j],a/64)|=1ULL<<(a%64);for(int j=0;j<s;j++)for(int k=1;k<=6;k++)for(int l=0;l<w;l++)at(i,j,k,l)|=at(i,j,k-1,l);avail[i].assign(w,~0ULL);if(n%64)avail[i].back()=(1ULL<<(n%64))-1;}
 auto first=[&](vector<U>const&x){for(int i=0;i<(int)x.size();i++)if(x[i])return 64*i+__builtin_ctzll(x[i]);return -1;};array<int,QN>order={0,1,2,3};sort(order.begin(),order.end(),[&](int a,int b){return Z[a].size()<Z[b].size();});array<int,QN>pick,bi;pick.fill(-1);int best=0;size_t nodes=0;array<size_t,QN+1>vis{};
 function<void(int,int,array<vector<U>,QN>const&)>dfs=[&](int d,int sum,array<vector<U>,QN>const&B){nodes++;vis[d]++;int ub=sum;for(int j=d;j<QN;j++){int i=order[j],k=first(B[i]);if(k<0)return;ub+=Z[i][k].n;}if(ub<=best)return;if(d==QN){best=sum;bi=pick;cerr<<"BEST "<<best<<" t "<<elapsed()<<"\n";return;}
  int i=order[d];int rest=ub-sum-Z[i][first(B[i])].n;for(int l=0;l<words[i];l++){U bits=B[i][l];while(bits){int q=64*l+__builtin_ctzll(bits);bits&=bits-1;auto& z=Z[i][q];if(sum+z.n+rest<=best)return;pick[i]=q;auto C=B;bool ok=true;
   for(auto&t:A){if(!(t.J>>i&1))continue;int s=0,un=0;for(int j=0;j<QN;j++)if(t.J>>j&1){if(pick[j]<0)un++;else s+=Z[j][pick[j]].a[t.idx[j]];}if(s+un>t.cap){ok=false;break;}
    for(int j=0;j<QN;j++)if((t.J>>j&1)&&pick[j]<0){int k=t.cap-s-(un-1);assert(k>=1);for(int l=0;l<words[j];l++)C[j][l]&=at(j,t.idx[j],k,l);if(first(C[j])<0){ok=false;break;}}if(!ok)break;}
   if(ok)dfs(d+1,sum+z.n,C);pick[i]=-1;
  }}
 };dfs(0,0,avail);cout<<"QUATERNARY 001122 MAX "<<best<<" rawconstraints "<<T.size()<<" memo "<<memo.size()<<" joinnodes "<<nodes<<" t "<<elapsed()<<"\n";for(int i=0;i<QN;i++)cout<<"BLOCK "<<i<<" "<<Z[i][bi[i]].n<<" "<<Z[i][bi[i]].tree<<"\n";}
