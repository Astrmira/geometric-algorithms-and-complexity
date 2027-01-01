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

unordered_set<Key>seen;array<size_t,41>hist{},edges{},term{};int maxdepth=0;size_t calls=0;auto start=chrono::steady_clock::now();double elapsed(){return chrono::duration<double>(chrono::steady_clock::now()-start).count();}
void walk(Key const&key){if(!seen.insert(key).second)return;auto[H,D]=decode(key);int n=0;for(auto[c,k]:D){assert(k<=5);n=max(n,c.first/2+1);n=max(n,c.second/2+1);}int depth=n-6;assert(depth>=0&&depth<=40);hist[depth]++;maxdepth=max(maxdepth,depth);bool has=false;
 if(depth<40)for(int p=0;p<=n;p++){if(!(!H[1]?p<=H[0]:(p>H[0]&&p<=n-1)))continue;int f=2*p;bool legal=true;for(auto[c,k]:D)if(k==5&&side(ins(c,p),f)){legal=false;break;}if(!legal)continue;has=true;edges[depth]++;
  Cap L,R0;auto H1=H;if(H1[0]>=p)H1[0]++;for(auto[c,k]:D){auto t=ins(c,p);L[t]=max(L[t],k);R0[t]=max(R0[t],k);if(side(t,f)){auto a=add(t,f,n+1),b=add(t,f+1,n+1);L[a]=max(L[a],k+1);R0[b]=max(R0[b],k+1);}}
  walk(encode(H1,L));walk(encode(H1,R0));}
 if(!has)term[depth]++;if(++calls%100000==0)cerr<<"VISIT "<<calls<<" maxdepth "<<maxdepth<<" t "<<elapsed()<<"\n";
}

int main(){int roots=0;for(int m=1;m<=4;m++)for(int B=0;B<32;B++)if(__builtin_popcount((unsigned)B)==m){vector<int> pos={4,5,0,1,2};vector<int>h(6);int a=0,b=m;for(int j=0;j<5;j++){int i=(B>>j&1)?pos[a++]:pos[b++];h[i]=2*j+(!(B>>j&1));}h[3]=11;assert(a==m&&b==5);
 if(ext(h,6).first!=-2)continue;int h0=h[0]/2,sign0=h[0]%2;array<int,6> H={h0,sign0,0,0,0,0};Cap D;for(int z=0;z<64;z++){vector<int>E;for(int i=0;i<6;i++)if(z>>i&1)E.push_back(h[i]);auto c=ext(E,6);if(c.first!=-2)D[c]=max(D[c],(int)E.size());}assert(all_of(D.begin(),D.end(),[](auto&t){return t.second<=5;}));size_t pre=seen.size();walk(encode(H,D));roots++;cout<<"ROOT "<<m<<" "<<B<<" h0 "<<h0<<" sign "<<sign0<<" new "<<seen.size()-pre<<" total "<<seen.size()<<" maxdepth "<<maxdepth<<" t "<<elapsed()<<"\n"<<flush;}
 cout<<"ROOTS "<<roots<<" STATE COUNT "<<seen.size()<<" MAXDEPTH "<<maxdepth<<" t "<<elapsed()<<"\n";for(int i=0;i<=40;i++)if(hist[i])cout<<i<<" "<<hist[i]<<" "<<edges[i]<<" "<<term[i]<<"\n";
}
