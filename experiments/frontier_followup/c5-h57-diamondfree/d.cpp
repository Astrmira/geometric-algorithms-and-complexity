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
V first(V const&M,int a){V r;auto p=aut(a);for(int m:M){bool ok=true;for(auto f:p){int z=0;for(int i=0;i<4;i++)z|=((m>>(4*i))&15)<<(4*f[i]);if(z<m)ok=false;}if(ok)r.push_back(m);}return r;}
int main(int argc,char**argv){
 int E=atoi(argv[1]);assert(E==28||E==29||E==30||E==31);
 map<tuple<int,int,int,bool>,V> store;
 auto M=[&](int a,int b,int e,bool both)->V const&{
  auto k=make_tuple(a,b,e,both);auto it=store.find(k);
  if(it==store.end()){V r;for(int m:masks(a,b,e,both,true)){
    G g{};block(g,0,a);block(g,4,b);cross(g,0,4,m);
    if(df(g,8)&&force(g,8))r.push_back(m);
  }it=store.emplace(k,r).first;}
  return it->second;
 };
 const V types={30,39,7,11,19,3,12,1,0};
 long long charts=0,valid=0;
 for(int a:types)for(int b:types)for(int c:types){
  int da=pc(a),db=pc(b),dc=pc(c),e=E-da-db-dc;
  if(da!=4||a!=30||da<db||db<dc||e>24)continue;
  for(int bc=e-16;bc<=8;bc++){
   long long h=0;
   for(int m:normal(M(b,c,bc,db==dc),b,c)){
    G B{};block(B,0,b);block(B,4,c);cross(B,0,4,m);
    if(choose4(B,8)>db)continue;
    for(int ab=e-bc-8;ab<=8;ab++){
     int ac=e-bc-ab;
     for(int u:first(M(a,b,ab,da==db),a))for(int v:M(a,c,ac,da==dc)){
      charts++;
      G g{};block(g,0,a);block(g,4,b);block(g,8,c);cross(g,0,4,u);cross(g,0,8,v);cross(g,4,8,m);
      if(!df(g,12)||!ok(g,12)||(da<4&&choose4(g,12)>da))continue;
      h++;valid++;
      if(novel(g)){cout<<"witness "<<a<<","<<b<<","<<c<<" "<<ab<<","<<ac<<","<<bc<<" ";for(int t=0;t<12;t++)cout<<g[t]<<" ";cout<<endl;}
     }
    }
   }
   if(h)cout<<"profile "<<a<<","<<b<<","<<c<<" BC="<<bc<<" count "<<h<<endl;
  }
 }
 cout<<"charts "<<charts<<" all survivors "<<valid<<endl;
}
