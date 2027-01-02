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
size_t visits=0,merges=0,split_attempts=0,maxstates=0;array<size_t,41>hist{};int depth_limit=40;bool allGates=false;auto start=chrono::steady_clock::now();double elapsed(){return chrono::duration<double>(chrono::steady_clock::now()-start).count();}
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

struct Tr{int p,l,r;bool fl,fr;};struct Ref{int id;bool flip;};struct Node{Key key;vector<Tr>edges;};vector<Node>graph;unordered_map<Key,int>ids;array<vector<int>,41>layers;vector<States>front;vector<int>refs;vector<vector<int>>needed;vector<int>outerh;
C reflect(C c,int n){if(c.first<0)return c;auto f=[&](int a){return 2*(n-1-a/2)+(a%2);};return{f(c.second),f(c.first)};}
string refltree(string const&t,int n){size_t j=0;function<string(int)>go=[&](int n){char a=t[j++];if(a=='.')return string(".");int p=a-'A';auto l=go(n+1),r=go(n+1);return char('A'+n-p)+l+r;};auto z=go(n);assert(j==t.size());return z;}
bool use_sym=true;
Ref build(Key const& raw){auto[H,D]=decode(raw);int n=0;for(auto[c,k]:D){assert(k<=5);n=max(n,c.first/2+1);n=max(n,c.second/2+1);}Key key=raw;bool flip=false;if(use_sym){assert(H[0]==0&&H[1]==1);Cap R0;for(auto[c,k]:D)R0[reflect(c,n)]=k;auto K=encode(H,R0);if(K<key){key=move(K);D=move(R0);flip=true;}}auto it=ids.find(key);if(it!=ids.end())return{it->second,flip};int id=graph.size();ids.emplace(key,id);graph.push_back({key,{}});int depth=n-6;layers[depth].push_back(id);
 if(depth<depth_limit)for(int p=0;p<=n;p++){
  if(!(!H[1]?p<=H[0]:(p>H[0]&&p<=n-1)))continue;int f=2*p;bool legal=true;for(auto[c,k]:D)if(k==5&&side(ins(c,p),f)){legal=false;break;}if(!legal)continue;
  Cap L,R0;auto H1=H;if(H1[0]>=p)H1[0]++;for(auto[c,k]:D){auto t=ins(c,p);L[t]=max(L[t],k);R0[t]=max(R0[t],k);if(side(t,f)){auto a=add(t,f,n+1),b=add(t,f+1,n+1);assert(a.first!=-2&&b.first!=-2);L[a]=max(L[a],k+1);R0[b]=max(R0[b],k+1);}}
  auto l=build(encode(H1,L)),r=build(encode(H1,R0));graph[id].edges.push_back({p,l.id,r.id,l.flip,r.flip});split_attempts++;
 }return {id,flip};
}
States compute(int id){auto[H,D]=decode(graph[id].key);vector<C>Cx;vector<int>caps;int n=0;for(auto[c,k]:D){assert(k<=5);Cx.push_back(c);caps.push_back(6-k);n=max(n,c.first/2+1);n=max(n,c.second/2+1);}int depth=n-6,full=Cx.size();assert(full<=512);vector<int>use=needed[id];int s=use.size();assert(s>0);Dict out;string ones(s,1);out.emplace(ones,State{1,ones,"."});State rootbest{1,ones,"."};
 for(auto tr:graph[id].edges){int p=tr.p,f=2*p;auto[HL,L]=decode(graph[tr.l].key);auto[HR,R0]=decode(graph[tr.r].key);vector<C>Cy;vector<int>g;for(int i=0;i<full;i++){auto c=ins(Cx[i],p);Cy.push_back(c);if(side(c,f))g.push_back(i);}
auto const&Ls=front[tr.l];auto const&Rs=front[tr.r];assert(!Ls.empty()&&!Rs.empty());sort(g.begin(),g.end(),[&](int a,int b){return caps[a]!=caps[b]?caps[a]<caps[b]:a<b;});map<C,int>li,ri;int j=0;for(auto[c,k]:L)li[c]=j++;j=0;for(auto[c,k]:R0)ri[c]=j++;auto idx=[&](int id,int j){auto&X=needed[id];auto p=lower_bound(X.begin(),X.end(),j);assert(p!=X.end()&&*p==j);return int(p-X.begin());};
  vector<int>lx,rx,l0,r0;for(int j:use){auto c=Cy[j];l0.push_back(idx(tr.l,li.at(tr.fl?reflect(c,n+1):c)));r0.push_back(idx(tr.r,ri.at(tr.fr?reflect(c,n+1):c)));}for(int i:g){auto a=add(Cy[i],f,n+1),b=add(Cy[i],f+1,n+1);lx.push_back(idx(tr.l,li.at(tr.fl?reflect(a,n+1):a)));rx.push_back(idx(tr.r,ri.at(tr.fr?reflect(b,n+1):b)));}
  struct Proj{int n;string a,b,c,t;};vector<Proj>A,B1;
 auto makeproj=[&](States const&Z,vector<int> const&I,vector<int>const&J,bool flip){
  vector<int>K=I;K.insert(K.end(),J.begin(),J.end());sort(K.begin(),K.end());K.erase(unique(K.begin(),K.end()),K.end());
  vector<Proj>V;
  if(Z.size()>=64&&K.size()<Z[0].a.size()){
   Dict D;for(auto const&q:Z){string z;z.reserve(K.size());for(int i:K)z+=q.a[i];auto it=D.find(z);if(it==D.end()||it->second.n<q.n)D[z]={q.n,z,q.tree};}
   auto W=prune(move(D),K.size());vector<int>i0,j0;for(int i:I)i0.push_back(lower_bound(K.begin(),K.end(),i)-K.begin());for(int j:J)j0.push_back(lower_bound(K.begin(),K.end(),j)-K.begin());
   for(auto&q:W){Proj z{q.n,{},{},{},flip?refltree(q.tree,n+1):q.tree};for(int i:i0)z.a+=q.a[i];for(int i:j0)z.b+=q.a[i];V.push_back(move(z));}
  }else for(auto const&q:Z){Proj z{q.n,{},{},{},flip?refltree(q.tree,n+1):q.tree};for(int i:I)z.a+=q.a[i];for(int i:J)z.b+=q.a[i];V.push_back(move(z));}
  return V;
 };
 A=makeproj(Ls,l0,lx,tr.fl);B1=makeproj(Rs,r0,rx,tr.fr);
  string t(s,0);size_t localpairs=0;vector<int>which(full,-1);for(int i=0;i<(int)g.size();i++)which[g[i]]=i;for(auto*X:{&A,&B1})for(auto&q:*X){q.c.resize(s);for(int i=0;i<s;i++){int j=which[use[i]];q.c[i]=j>=0?q.b[j]:0;}}
  if(depth==0){sort(A.begin(),A.end(),[](auto&a,auto&b){return a.n>b.n;});sort(B1.begin(),B1.end(),[](auto&a,auto&b){return a.n>b.n;});}
  auto emit=[&](Proj const&q,Proj const&r){int nn=q.n+r.n;if(depth==0&&nn<=rootbest.n)return;merges++;localpairs++;
    // Whole old-coordinate caps follow by child K inclusion; all enlarged sums by exact bitset/direct guard.
    for(int i=0;i<s;i++)t[i]=max(max(q.a[i],r.a[i]),char(q.c[i]+r.c[i]));
    if(depth==0){rootbest={nn,t,char('A'+p)+q.t+r.t};return;}
    auto it=out.find(t);if(it==out.end()||nn>it->second.n){string tree=char('A'+p)+q.t+r.t;if(it==out.end())out.emplace(t,State{nn,t,move(tree)});else it->second={nn,t,move(tree)};}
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
  
 if(depth==0)cerr<<"ROOT GAP "<<p<<" child "<<Ls.size()<<" "<<Rs.size()<<" pairs "<<localpairs<<" best "<<rootbest.n<<" t "<<elapsed()<<"\n";if(--refs[tr.l]==0)States().swap(front[tr.l]);if(--refs[tr.r]==0)States().swap(front[tr.r]);
 }
 auto Z=depth==0?States{rootbest}:prune(move(out),s);maxstates=max(maxstates,Z.size());hist[depth]++;if(++visits%1000==0)cerr<<"VISITS "<<visits<<" depth "<<depth<<" merges "<<merges<<" peak "<<maxstates<<" t "<<elapsed()<<"\n";return Z;
}


C rem(C a,int p){auto f=[&](int x){if(x<0)return x;assert(x/2!=p);return x/2>p?x-2:x;};return{f(a.first),f(a.second)};}
struct Query{int J,E;C c;};
void solve(vector<Key>const&roots,vector<vector<Query>>const&queries){
 vector<Ref> rr;for(auto&K:roots)rr.push_back(build(K));
 cerr<<"GRAPH "<<graph.size()<<" split "<<split_attempts<<" t "<<elapsed()<<"\n";ids.clear();front.resize(graph.size());refs.assign(graph.size(),0);needed.resize(graph.size());
 for(auto&v:graph)for(auto t:v.edges){refs[t.l]++;refs[t.r]++;}
 auto request=[&](int j){int id=rr[j].id;bool fl=rr[j].flip;auto[H,D]=decode(graph[id].key);map<C,int>I;int k=0;for(auto[c,w]:D)I[c]=k++;vector<int>X;for(auto Q:queries[j])X.push_back(I.at(fl?reflect(Q.c,8):Q.c));return X;};
 for(int j=0;j<(int)rr.size();j++){auto X=request(j);int id=rr[j].id;needed[id].insert(needed[id].end(),X.begin(),X.end());}
 size_t requested=0,allcoords=0,peakrequested=0;array<size_t,41>RD{},CD{};
 for(int d=2;d<=40;d++)for(int id:layers[d]){
  auto&N=needed[id];sort(N.begin(),N.end());N.erase(unique(N.begin(),N.end()),N.end());assert(!N.empty());
  auto[H,D]=decode(graph[id].key);vector<C>Cx;for(auto[c,k]:D)Cx.push_back(c);allcoords+=Cx.size();requested+=N.size();RD[d]+=N.size();CD[d]+=Cx.size();peakrequested=max(peakrequested,N.size());int n=d+6;
  for(auto t:graph[id].edges)for(int role=0;role<2;role++){int c=role?t.r:t.l;bool fl=role?t.fr:t.fl;auto[HH,DD]=decode(graph[c].key);map<C,int>I;int j=0;for(auto[a,b]:DD)I[a]=j++;auto push=[&](C a){needed[c].push_back(I.at(fl?reflect(a,n+1):a));};
   for(int i:N)push(ins(Cx[i],t.p));
   for(auto a:Cx){auto z=ins(a,t.p);if(side(z,2*t.p))push(add(z,2*t.p+role,n+1));}
  }
 }
 cerr<<"DEMAND "<<requested<<" / "<<allcoords<<" peak "<<peakrequested<<"\n";for(int d=2;d<=40;d++)if(CD[d])cerr<<"DEMAND_LAYER "<<d<<" "<<RD[d]<<" "<<CD[d]<<"\n";
 for(int d=40;d>=2;d--)if(!layers[d].empty()){cerr<<"LAYER "<<d<<" states "<<layers[d].size()<<"\n";for(int id:layers[d])front[id]=compute(id);if(d<40)for(int id:layers[d+1])States().swap(front[id]);}
 for(int i=0;i<(int)rr.size();i++){int id=rr[i].id;bool fl=rr[i].flip;auto X=request(i);vector<int>J;for(int k:X){auto j=lower_bound(needed[id].begin(),needed[id].end(),k);assert(j!=needed[id].end()&&*j==k);J.push_back(j-needed[id].begin());}
  Dict D;for(auto const&q:front[id]){string a;for(int j:J)a+=q.a[j];auto it=D.find(a);if(it==D.end()||q.n>it->second.n)D[a]={q.n,a,fl?refltree(q.tree,8):q.tree};}auto F=prune(move(D),J.size());sort(F.begin(),F.end(),[](auto&a,auto&b){return tie(a.n,a.a,a.tree)<tie(b.n,b.a,b.tree);});
  cout<<"QUERY "<<i<<" "<<queries[i].size()<<"\n";for(auto q:queries[i])cout<<q.J<<" "<<q.E<<"\n";
  cout<<"FRONT "<<i<<" "<<F.size()<<"\n";for(auto&q:F){cout<<q.n<<" ";for(char c:q.a)cout<<int(c);cout<<" "<<q.tree<<"\n";}cout.flush();
 }
 cout<<"END "<<graph.size()<<" "<<split_attempts<<" "<<merges<<" "<<maxstates<<"\n";
}

int main(int argc,char**argv){
 assert(argc>=3);int B=stoi(argv[1]);int m=2;assert(B==10||B==12||B==18||B==20);
 use_sym=B==12||B==18;depth_limit=40;vector<Key>roots;vector<vector<Query>>queries;
 for(int t=2;t<argc;t++){string S=argv[t];assert(S.size()==3);int g0=S[0]-'0',g1=S[1]-'0',g2=S[2]-'0';assert(g0>=0&&g0<=g1&&g1<=g2&&g2<=2);
 vector<int>pos={4,5,0,1,2};vector<int>h(6);int a=0,b=m;for(int j=0;j<5;j++){int i=(B>>j&1)?pos[a++]:pos[b++];h[i]=2*j+(!(B>>j&1));}h[3]=11;assert(h[0]==1&&ext(h,6).first==-2);
 array<int,3>G={g0,g1,g2},F;
 for(int j=0;j<3;j++){int p=1+2*G[j]+j;for(int&r:h)r=ins(r,p);F[j]=p;}
 int f01=F[0],f02=F[1],f12=F[2];int ray[3][3]={{-1,2*f01,2*f02},{2*f01+1,-1,2*f12},{2*f02+1,2*f12+1,-1}};array<int,3>omit={f12,f02,f01};
 array<Cap,3>DK;vector<vector<Query>>Q0(3);int base=0;
 for(int e=0;e<64;e++)for(int J=1;J<8;J++){vector<int>E;for(int i=0;i<6;i++)if(e>>i&1)E.push_back(h[i]);int k=__builtin_popcount((unsigned)J);array<C,3>A;bool ok=true;
  for(int i=0;i<3;i++)if(J>>i&1){auto D=E;for(int j=0;j<3;j++)if(j!=i&&(J>>j&1))D.push_back(ray[i][j]);auto c=ext(D,9);if(c.first==-2){ok=false;break;}A[i]=rem(c,omit[i]);}
  if(!ok)continue;if(E.size()+k>=7){assert(false);}base++;
  for(int i=0;i<3;i++)if(J>>i&1){DK[i][A[i]]=max(DK[i][A[i]],(int)E.size()+k-1);if(k>=2)Q0[i].push_back({J,e,A[i]});}
 }
 for(int i=0;i<3;i++){array<int,6>Hi={0,1,0,0,0,0};roots.push_back(encode(Hi,DK[i]));cerr<<"ROOT "<<i<<" contexts "<<DK[i].size()<<" queries "<<Q0[i].size()<<"\n";}

  cout<<"CASE "<<B<<" "<<g0<<g1<<g2<<" BASE "<<base<<"\n";for(auto&Q:Q0)queries.push_back(move(Q));
 }
 solve(roots,queries);
}
