#include "base.cpp"
using Key=vector<int>;
map<Key,vector<G>> rep;
bool iso(G const&g,G const&h){
 auto rec=[&](auto&& self,int i,int used,int*p)->bool{
  if(i==12)return true;
  for(int j=0;j<12;j++)if(!(used>>j&1)&&pc(g[i])==pc(h[j])){
   bool yes=true;for(int k=0;k<i;k++)if(((g[i]>>k)&1)!=((h[j]>>p[k])&1)){yes=false;break;}
   if(!yes)continue;p[i]=j;if(self(self,i+1,used|(1<<j),p))return true;
  }
  return false;
 };int p[12];return rec(rec,0,0,p);
}
bool novel(G const&g){
 Key k;
 for(int i=0;i<12;i++)for(int j=0;j<i;j++){
  int a=pc(g[i]),b=pc(g[j]);if(a>b)swap(a,b);
  k.push_back(10000*a+100*b+10*pc(g[i]&g[j])+((g[i]>>j)&1));
 }
 sort(k.begin(),k.end());auto&v=rep[k];
 for(auto&h:v)if(iso(g,h))return false;
 v.push_back(g);return true;
}
long long visits[5],surv=0;
V pool[13]; int E;
void rec(G const&g,int i,int left,int prev,int lim){
 visits[i]++;
 if(i==4){
  if(!left&&touch12(g)){surv++;{cout<<"SURVIVOR";for(int x:g)cout<<" "<<x;cout<<endl;}}
  return;
 }
 for(int d=min(prev,left);d*(4-i)+6-i*(i-1)/2>=left;d--){
  for(int m:pool[d]){
   if(d==prev&&m>lim)continue;
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12+i,__builtin_ctz(w));
   for(int t=0;t<(1<<i);t++){
     if(left-d-pc(t)>d*(3-i)+6-i*(i+1)/2||left<d+pc(t))continue;
     G a=h;
     for(unsigned j=t;j;j&=j-1)add(a,12+i,12+__builtin_ctz(j));
     if(all(a,13+i))rec(a,i+1,left-d-pc(t),d,m);
   }
  }
 }
}
int main(int argc,char**argv){
 E=atoi(argv[1]);int rows=0,n=0;
 G g{};
 while(cin>>g[0]){
  for(int i=1;i<12;i++){cin>>g[i];assert(cin);}
  rows++;assert(ed(g,12)==E&&all(g,12));
  if(!novel(g))continue;
  n++;
  for(auto&v:pool)v.clear();
  for(int m=0;m<4096;m++){
   G h=g;for(unsigned w=m;w;w&=w-1)add(h,12,__builtin_ctz(w));
   bool good=true;for(int j=0;j<12;j++)if(pc(m)>pc(h[j]))good=false;
   if(good&&all(h,13))pool[pc(m)].push_back(m);
  }
  rec(g,0,55-E,6,4096);
 }
 cout<<"E "<<E<<" rows "<<rows<<" unique "<<n<<" visits ";for(auto x:visits)cout<<x<<" ";cout<<"survivors "<<surv<<endl;
}
