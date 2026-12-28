import sys,json,collections,hashlib,heapq
# Exact rational sign-line owner image saturation. Fixed actual math control only.
import json,sys,hashlib,collections,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=D['rows'] if 'rows'in D else D['physicalRows'];n=len(R)
B={}
for r in R:
 z=sum(1<<i for i in r)
 while z:
  j=z.bit_length()-1
  if j in B:z^=B[j]
  else:B[j]=z;break
M=[];d=0
for i in range(n):
 if i not in B:M.append(1<<d);d+=1;continue
 z=B[i]^(1<<i);w=0
 while z:
  b=z&-z;w^=M[b.bit_length()-1];z^=b
 M.append(w)
assert all(M[i]^M[j]^M[k]==0 for i,j,k in R)
print('GF2 rank',len(B),'phase dimension',d,flush=True)
# Independent binary normal-class exact-one system, literal propagation with exhaustive branch.
normal=M;T={};C=[]
for row in R:
 a=[]
 for i in row:
  k=normal[i]
  if k not in T:T[k]=len(T)
  a.append(T[k])
 C.append(tuple(sorted(a)))
C=list(sorted(set(C)))
V=len(T);nodes=conflicts=0;maxdepth=0;cap=10000
# Counts include repeated normal labels in a row; generic unique scope check.
print('normal classes',V,'distinct rows',len(C),'repeated scopes',sum(len(set(r))!=3 for r in C),flush=True)
def solve(a,depth=0):
 global nodes,conflicts,maxdepth
 nodes+=1;maxdepth=max(maxdepth,depth)
 if nodes>cap:return None,'UNKNOWN'
 while True:
  changed=False
  for r in C:
   pos=sum(a[i]==1 for i in r);und=list(set(i for i in r if a[i]<0))
   if pos>1 or (pos==0 and not und):conflicts+=1;return None,'NO'
   if pos==1:
    for i in und:a[i]=0;changed=True
   elif len(und)==1:
    if r.count(und[0])!=1:conflicts+=1;return None,'NO'
    a[und[0]]=1;changed=True
   else:
    for i in und:
     if r.count(i)>1:a[i]=0;changed=True
  if not changed:break
 if all(v>=0 for v in a):return a,'YES'
 freq=collections.Counter(i for r in C if not any(a[j]==1 for j in r) for i in r if a[i]<0)
 v=max(freq,key=lambda i:(freq[i],-i))
 for z in (1,0):
  b=a.copy();b[v]=z;w,q=solve(b,depth+1)
  if q!='NO':return w,q
 return None,'NO'
w,status=solve([-1]*V)
if w:
 x=[w[T[k]]for k in normal];assert all(sum(x[i]for i in row)==1 for row in R)
p={'scope':'raw complement GF2 normal alias quotient exact-one DPLL; capped UNKNOWN','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'variables':V,'distinct_rows':len(C),'status':status,'nodes':nodes,'conflicts':conflicts,'maxdepth':maxdepth}
if w is not None:
 p['word_bit_string']=''.join(map(str,x));p['word_sha256']=hashlib.sha256(bytes(x)).hexdigest();p['W']=sum(x);p['actual_exact_rows']=sum(sum(x[i]for i in row)==1 for row in R)
print({k:v for k,v in p.items()if k!='word_bit_string'});open(sys.argv[2],'w').write(json.dumps(p,indent=2)+'\n')
