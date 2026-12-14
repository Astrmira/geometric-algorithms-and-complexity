#include "shell.hpp"
long long visits[5],surv=0;
V pool[13]; int E;
void rec(G const&g,int i,int left,int prev,int lim){
 visits[i]++;
 if(i==4){
  if(!left){surv++;{cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<endl;}}
  return;
 }
 for(int d=min(prev,left);d>=0&&d*(4-i)+6-i*(i-1)/2>=left;d--){
  for(int m:pool[d]){
   if(d==prev&&m>lim)continue;
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12+i,__builtin_ctz(w));
   for(int t=0;t<(1<<i);t++){
     if(left-d-pc(t)>d*(3-i)+6-i*(i+1)/2||left<d+pc(t))continue;
     G a=h;
     for(unsigned j=t;j;j&=j-1)add(a,12+i,12+__builtin_ctz(j));
     if(safe(a,13+i)&&cliques(a,13+i).size()<=2)rec(a,i+1,left-d-pc(t),d,m);
   }
  }
 }
}
int main(int argc,char**argv){
 E=atoi(argv[1]);int rows=0,n=0;
 G g{};
 int q;while(cin>>q>>g[0]){
  for(int i=1;i<12;i++){cin>>g[i];assert(cin);}
  if(q!=E)continue;rows++;assert(ed(g,12)==E&&safe(g,12));

  n++;
  for(auto&v:pool)v.clear();
  for(int m=0;m<4096;m++){
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12,__builtin_ctz(w));
   bool good=true;for(int j=0;j<12;j++)if(pc(m)>pc(h[j]))good=false;
   if(good&&safe(h,13))pool[pc(m)].push_back(m);
  }
  rec(g,0,54-E,6,4096);
 }
 cout<<"E "<<E<<" rows "<<rows<<" unique "<<n<<" visits ";for(auto x:visits)cout<<x<<" ";cout<<"survivors "<<surv<<endl;
}
