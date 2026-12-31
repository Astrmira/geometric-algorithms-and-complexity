#include <bits/stdc++.h>
using namespace std;
using I16=array<int,16>;
struct Q5{array<int,5>a;bool pole;}; struct C6{array<int,6>a,id;};struct F5{int m;array<int,10>t;};
vector<Q5>five;vector<C6>six;vector<F5>fs;int id5[1<<17],id3[1<<17];int triMask[680];mt19937_64 rng(615192);
struct Score{int minH,pole,totalH,numT;double cost()const{return minH+.001*totalH;}};
void init(){
 fill(id5,id5+(1<<17),-1);fill(id3,id3+(1<<17),-1);int ni=0;
 for(int m=0;m<(1<<17);m++)if(__builtin_popcount((unsigned)m)==3){id3[m]=ni;triMask[ni++]=m;}else if(__builtin_popcount((unsigned)m)==5){Q5 q{};q.pole=m>>16;int k=0;for(int i=0;i<17;i++)if(m>>i&1)q.a[k++]=i;id5[m]=five.size();five.push_back(q);}
 for(int m=0;m<(1<<17);m++)if(__builtin_popcount((unsigned)m)==6){C6 q{};int k=0;for(int i=0;i<17;i++)if(m>>i&1){q.a[k]=i;q.id[k++]=id5[m^(1<<i)];}six.push_back(q);}
 for(int m=0;m<(1<<17);m++)if(__builtin_popcount((unsigned)m)==5){F5 q;q.m=m;int k=0;for(int t=m;t;t=(t-1)&m)if(__builtin_popcount((unsigned)t)==3)q.t[k++]=id3[t];fs.push_back(q);}
}
Score eval(const I16 &e,const I16 &s){
 array<int8_t,6188>sg{};int k5=0;
 for(auto &I:five){
  int p=-1,q=-1;int lim=I.pole?4:5;
  for(int h=0;h<lim;h++)if(p<0||e[I.a[h]]<e[I.a[p]]){q=p;p=h;}else if(q<0||e[I.a[h]]<e[I.a[q]])q=h;
  if(I.pole)sg[k5++]=((p&1)?-1:1)*s[I.a[p]];
  else sg[k5++]=(((p+q)&1)?-1:1)*(p>q?1:-1)*s[I.a[q]];
 }
 bitset<680>bad;
 for(auto &J:six){int m=0,p=0;
  for(int k=0;k<6;k++){int a=sg[J.id[k]]*((k&1)?-1:1);m|=1<<J.a[k];if(a>0)p|=1<<J.a[k];}
  if(id3[p]<0||id3[m^p]<0)abort();
  bad.set(id3[p]);bad.set(id3[m^p]);
 }
 int total=0;array<int,17>inside{};
 for(auto &F:fs){bool z=1;for(int t:F.t)if(!bad.test(t)){z=0;break;}if(z){total++;int k=F.m;while(k){int i=__builtin_ctz((unsigned)k);inside[i]++;k&=k-1;}}}
 int pole=max_element(inside.begin(),inside.end())-inside.begin();return {total-inside[pole],pole,total,680-(int)bad.count()};
}
double U(){return generate_canonical<double,53>(rng);}
void save(const I16&e,const I16&s,Score q,int it){
 ofstream f("/tmp/c5_circle_lex/best.txt");f<<q.minH<<" "<<q.pole<<" "<<q.totalH<<" "<<q.numT<<" "<<it<<"\n";for(int x:e)f<<x<<" ";f<<"\n";for(int x:s)f<<x<<" ";f<<"\n";
 cerr<<"BEST "<<it<<" safe "<<q.minH<<" pole "<<q.pole<<" total "<<q.totalH<<" triples "<<q.numT<<"\n";
}
int main(int argc,char**argv){
 init();int loops=argc>1?atoi(argv[1]):60000;I16 e,s,be,bs;Score best{9999,0,9999,0},cur;int ct=0;
 for(int i=0;i<16;i++){e[i]=i;s[i]=1;}cur=eval(e,s);best=cur;be=e;bs=s;save(be,bs,best,0);
 for(int it=1;it<=loops;it++){
  if(it%2000==1){
   if(it%6000==1){iota(e.begin(),e.end(),0);shuffle(e.begin(),e.end(),rng);for(int &a:s)a=U()<.5?1:-1;}
   else{e=be;s=bs;for(int i=0;i<3;i++)swap(e[rng()%16],e[rng()%16]);}
   cur=eval(e,s);
  }
  I16 a=e,b=s;int r=rng()%100;
  if(r<45)swap(a[rng()%16],a[rng()%16]);
  else if(r<70){int k=rng()%15;int i=find(a.begin(),a.end(),k)-a.begin(),j=find(a.begin(),a.end(),k+1)-a.begin();swap(a[i],a[j]);}
  else b[rng()%16]*=-1;
  Score q=eval(a,b);double temp=20*pow(.015,double(it%2000)/2000.);
  if(q.cost()<=cur.cost()||U()<exp((cur.cost()-q.cost())/temp)){e=a;s=b;cur=q;}
  if(q.cost()<best.cost()){best=q;be=a;bs=b;save(be,bs,best,it);if(!best.minH)break;}
  if(it%4000==0)cerr<<"STEP "<<it<<" "<<cur.minH<<" best "<<best.minH<<"\n";
 }
}
