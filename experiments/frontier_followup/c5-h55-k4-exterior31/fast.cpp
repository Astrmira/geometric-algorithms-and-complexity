#define main generate
#include "dense.cpp"
#undef main
#include <bitset>
using S=bitset<6400>;
S budget[4096][7];int E;
struct M {int bad,zero;};
vector<M> patterns;
S initial;
V quads;
void setup(){
 for(int s=0;s<4096;s++)if(pc(s)==4)quads.push_back(s);
 for(int q=0;q<4096;q++)if(pc(q)==6||pc(q)==7){
  for(int z=0;z<=12;z++){
   int empty=z?(1<<(z-1)):0;
   if(pc(q)+pc(empty)!=E-25||(empty&~q))continue;
   int r=patterns.size();initial.set(r);patterns.push_back({q,empty});
   for(int s:quads)for(int d=pc(q&s)+pc(empty&s);d<7;d++)budget[s][d].set(r);
  }
 }
}
S test(const G&g){
 S good=initial;
 for(int m:quads){
  int total=0;for(unsigned z=m;z;z&=z-1)total+=pc(g[__builtin_ctz(z)]);
  if(total>=25)continue;
  int k=total-countIn(g,m)-14;
  if(k<0)return {};
  if(k<=4){good&=budget[m][k];if(good.none())return good;}
 }
 return good;
}
G graph;
int pass[4096],tick=0, touched[4096],crit[4096],dd,Z;
long long tested,accepted,found,tries,sa,sc;
vector<int> choices[16];
V triples,pairs;
bool basic(int m){
 if(abs(pass[m])==tick)return pass[m]>0;
 pass[m]=-tick;
 // No pair in M may have two further common neighbors in M or five in R.
 for(unsigned v=m;v;v&=v-1){
  int i=__builtin_ctz(v);
  for(unsigned z=v&(v-1);z;z&=z-1){
   unsigned w=graph[i]&graph[__builtin_ctz(z)];
   if(pc(w)>=5||pc(w&m)>1)return false;
  }
 }
 G g=graph;for(unsigned z=m;z;z&=z-1)add(g,12,__builtin_ctz(z));
 if(!ok(g,13)||!force(g,13))return false;
 pass[m]=tick;
 return true;
}
int validated[4096],classok[4096]; V components;
bool prep_classes(){
 components.clear();
 unsigned rest=dd;
 while(rest){
  unsigned part=rest&-rest;
  for(unsigned gen=part;gen;){
   unsigned more=0;
   while(gen){more|=graph[__builtin_ctz(gen)];gen&=gen-1;}
   gen=more&rest&~part;part|=gen;
  }
  rest^=part;components.push_back(part);
 }
 int count=0;
 for(int s=dd;;s=(s-1)&dd){
  bool good=true;
  for(int a:components){
   if(pc(a)<3)continue;
   for(int side:{a&s,a&~s}){
     if(pc(side)>3||(pc(side)==3&&countIn(graph,side)>0)){good=false;break;}
     if(pc(side)>=2)for(unsigned w=side;w;w&=w-1){
       int i=__builtin_ctz(w);
       for(unsigned j=w&(w-1);j;j&=j-1)
         if(pc(graph[i]&graph[__builtin_ctz(j)])>3)good=false;
     }
   }
   if(!good)break;
  }
  classok[s]=good;count+=good;if(!s)break;
 }
 return count;
}
V valid[8],asks[8],asks2[15];
bool one(int m){
 int degree=pc(m);
 for(int i=0;i<12;i++){
  int u=pc(graph[i]),v=pc(graph[i]&m),s=pc((1<<i)&m),q=1+((dd>>i)&1)-((Z>>i)&1);
  if(degree>u+33-E+s||v+q-s>5)return false;
 }
 for(int a:asks[degree])if(pc(m&~a)<crit[a])return false;
 for(unsigned v=dd;v;v&=v-1){
   int i=__builtin_ctz(v);
   if(pc(graph[i]&dd&(m>>i&1?m:~m))>1)return false;
 }
 return true;
}
bool two(int m,int n){
 if(pc(m&n)>3||pc(dd&~(m|n))>3||((m&n)&~dd))return false;
 for(int t:components)if((t&(m^n))&&(t&~(m^n)))return false;
 for(int a:asks2[pc(m)+pc(n)])if(pc(m&~a)+pc(n&~a)<crit[a])return false;
 return true;
}
bool admit(int m){
 if(!classok[m&dd])return false; if(abs(validated[m])!=tested) validated[m]=(one(m)&&basic(m))?tested:-tested;
 return validated[m]>0;
}
void prepare(int a){
 if(valid[a].empty()){
  for(int m:choices[a])if(!(m&Z)&&classok[m&dd]&&admit(m))valid[a].push_back(m);
  valid[a].push_back(-1);
 }
}
void decorate(int bad,int zero){
 dd=4095^bad;Z=zero;tested++; if(!prep_classes())return;
 for(int t:triples)crit[t]=19-touched[t]-pc(dd&t)+pc(Z&t);
 for(int t:pairs)crit[t]=17-touched[t]-pc(dd&t)+pc(Z&t);
 for(int i=0;i<8;i++){valid[i].clear();asks[i].clear();}
 for(int i=0;i<15;i++)asks2[i].clear();
 for(int t:triples) for(int i=0;i<8&&crit[t]>i-3;i++)asks[i].push_back(t);
 for(int t:pairs) for(int i=0;i<15&&crit[t]>i-4;i++)asks2[i].push_back(t);
 int total=49-E;
 for(int a=38-E;a>=5;a--) if((prepare(a),true))for(int m:valid[a]){
   if(m<0)break;
   sa++;
   G g=graph;for(unsigned v=m;v;v&=v-1)add(g,12,__builtin_ctz(v));
   for(int b=a;b*3>=total-a;b--)if((prepare(b),true))for(int n:valid[b]){
    if(n<0||(b==a&&n>m))break; if(!two(m,n))continue;
    tries++;
    G h=g;add(h,12,13);for(unsigned v=n;v;v&=v-1)add(h,13,__builtin_ctz(v));
    if(!ok(h,14)||!force(h,14))continue;
    sc++;
    unsigned full=dd&~(m|n),fre=(bad&~(Z|m|n))|(dd&(m^n));
    for(unsigned x=fre;;x=(x-1)&fre){
      int p=full|x,q=full|(fre^x),c=pc(p),d=pc(q);
      if(c<=b&&d<=c&&(c<b||p<=n)&&(d<c||q<=p)&&admit(p)&&admit(q)&&two(p,q)&&two(m,p)&&two(m,q)&&two(n,p)&&two(n,q)){
       G z=h;add(z,12,14);add(z,12,15);add(z,13,14);add(z,13,15);add(z,14,15);
       for(unsigned v=p;v;v&=v-1)add(z,14,__builtin_ctz(v));
       for(unsigned v=q;v;v&=v-1)add(z,15,__builtin_ctz(v));
       assert(ed(z,16)==55);accepted++;
       if(usable(z,16)&&touch12(z)){found++;cout<<"SURVIVOR";for(int u:z)cout<<" "<<u;cout<<endl;}
      }
      if(!x)break;
    }
   }
 }
}
int main(int argc,char**argv){
 E=atoi(argv[1]);setup();
 for(int i=0;i<4096;i++){
  choices[pc(i)].push_back(i);
  if(pc(i)==3)triples.push_back(i);
  if(pc(i)==2)pairs.push_back(i);
 }
 while(cin>>graph[0]){
   for(int i=1;i<12;i++)cin>>graph[i];tick++;
   auto A=test(graph);
   if(A.any()){
    for(int t:triples)touched[t]=pc(t)+countIn(graph,t)+between(graph,t,4095^t);
    for(int t:pairs)touched[t]=pc(t)+countIn(graph,t)+between(graph,t,4095^t);
    for(auto i=A._Find_first();i<6400;i=A._Find_next(i))decorate(patterns[i].bad,patterns[i].zero);
   }
   if(tick%1000==0)cerr<<tick<<" "<<tested<<" "<<sa<<" "<<tries<<" "<<sc<<" "<<accepted<<" "<<found<<endl;
 }
 cerr<<"done "<<tick<<" "<<tested<<" "<<sa<<" "<<tries<<" "<<sc<<" "<<accepted<<" "<<found<<endl;
}
