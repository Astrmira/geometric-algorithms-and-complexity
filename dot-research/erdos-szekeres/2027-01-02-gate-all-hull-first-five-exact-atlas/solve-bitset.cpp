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
States prune(Dict D,int s){int w=(s+63)/64;vector<Packed>Z;Z.reserve(D.size());for(auto&[a,q]:D){Packed p{move(q)};planes(p,w);Z.push_back(move(p));}sort(Z.begin(),Z.end(),[](auto const&a,auto const&b){if(a.z.n!=b.z.n)return a.z.n>b.z.n;if(a.sum!=b.sum)return a.sum<b.sum;return a.z.a<b.z.a;});vector<int> keep;for(int i=0;i<(int)Z.size();i++){bool ok=true;for(int j:keep)if(dom(Z[j],Z[i],w)){ok=false;break;}if(ok)keep.push_back(i);}States out;out.reserve(keep.size());for(int i:keep)out.push_back(move(Z[i].z));return out;}
States const& solve(Key const&key){auto it=memo.find(key);if(it!=memo.end())return it->second;auto[H,D]=decode(key);vector<C>Cx;vector<int>caps;int n=0;for(auto[c,k]:D){assert(k<=5);Cx.push_back(c);caps.push_back(6-k);n=max(n,c.first/2+1);n=max(n,c.second/2+1);} // -1/2 truncates, harmless
 assert(n>=6&&n<=46);int depth=n-6,s=Cx.size();assert(s<=512);Dict out;string ones(s,1);out.emplace(ones,State{1,ones,"."});State rootbest{1,ones,"."};
 if(depth<depth_limit)for(int p=0;p<=n;p++){
  if(!(!H[1]?p<=H[0]:(p>H[0]&&p<=n-1)))continue;int f=2*p;
  bool legal=true;for(auto[c,k]:D)if(k==5&&side(ins(c,p),f)){legal=false;break;}if(!legal)continue;split_attempts++;
  Cap L,R0;array<int,6>H1=H;if(H1[0]>=p)H1[0]++;vector<C>Cy;vector<int>g;for(int i=0;i<s;i++){auto c=ins(Cx[i],p);Cy.push_back(c);L[c]=R0[c]=D.at(Cx[i]);if(side(c,f))g.push_back(i);}for(int i:g){auto c=Cy[i];C a=add(c,f,n+1),b=add(c,f+1,n+1);assert(a.first!=-2&&b.first!=-2);int k=D.at(Cx[i])+1;L[a]=max(L[a],k);R0[b]=max(R0[b],k);}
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

int main(int argc,char**argv){assert(argc>=3);int m=stoi(argv[1]),B=stoi(argv[2]);assert(m>=1&&m<=4&&__builtin_popcount((unsigned)B)==m);vector<int> pos={4,5,0,1,2};vector<int>h(6);int a=0,b=m;for(int j=0;j<5;j++){int i=(B>>j&1)?pos[a++]:pos[b++];h[i]=2*j+(!(B>>j&1));}h[3]=11;assert(ext(h,6).first==-2);array<int,6>H={h[0]/2,h[0]%2,0,0,0,0};Cap D;for(int z=0;z<64;z++){vector<int>E;for(int i=0;i<6;i++)if(z>>i&1)E.push_back(h[i]);auto c=ext(E,6);if(c.first!=-2)D[c]=max(D[c],(int)E.size());}
 auto&Z=solve(encode(H,D));auto q=max_element(Z.begin(),Z.end(),[](auto&a,auto&b){return a.n<b.n;});cout<<"TYPE "<<m<<" "<<B<<" MAX "<<q->n<<" stock "<<q->tree<<" memo "<<memo.size()<<" splits "<<split_attempts<<" merges "<<merges<<" peak "<<maxstates<<" t "<<elapsed()<<"\n";for(int i=0;i<=depth_limit;i++)if(hist[i])cout<<"HEIGHT "<<i<<" "<<hist[i]<<"\n";
}
