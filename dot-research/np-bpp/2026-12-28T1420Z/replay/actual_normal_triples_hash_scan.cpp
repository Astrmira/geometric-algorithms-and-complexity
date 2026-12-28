#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 if(argc!=3)return 2;ifstream in(argv[1],ios::binary);uint32_t n=0;in.read((char*)&n,4);vector<uint64_t> a(n);in.read((char*)a.data(),8*n);
 size_t cap=1;while(cap<4ull*n)cap*=2;vector<uint64_t>key(cap);vector<int>id(cap,-1);
 auto hash=[&](uint64_t x){x^=x>>33;x*=0xff51afd7ed558ccdULL;x^=x>>33;x*=0xc4ceb9fe1a85ec53ULL;x^=x>>33;return x&(cap-1);};
 for(uint32_t i=0;i<n;i++){auto pos=hash(a[i]);while(id[pos]>=0){if(key[pos]==a[i])return 3;pos=(pos+1)&(cap-1);}key[pos]=a[i];id[pos]=i;}
 ofstream out(argv[2],ios::binary);uint64_t count=0;for(uint32_t i=0;i<n;i++)for(uint32_t j=i+1;j<n;j++){uint64_t x=a[i]^a[j];size_t p=hash(x);while(id[p]>=0&&key[p]!=x)p=(p+1)&(cap-1);if(id[p]>(int)j){uint32_t k=id[p];out.write((char*)&i,4);out.write((char*)&j,4);out.write((char*)&k,4);count++;}}cerr<<"candidate triples "<<count<<" labels "<<n<<"\n";
}
