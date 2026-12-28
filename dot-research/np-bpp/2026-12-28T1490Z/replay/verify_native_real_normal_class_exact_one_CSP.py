import sys,json,collections,hashlib,heapq
# Exact rational sign-line owner image saturation. Fixed actual math control only.
import json,sys,hashlib,collections,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];n=len(R)
def add(a,k,c):
 z=a.get(k,0)+c
 if z:a[k]=z
 elif k in a:del a[k]
def sub(a,b,c=1):
 for k,v in b.items():add(a,k,-c*v)
def reduce(a,B):
 a=dict(a)
 while True:
  z=[k for k in a if k in B]
  if not z:return a
  j=max(z);sub(a,B[j],a[j])
def ins(B,a):
 a=reduce(a,B)
 if not a:return False
 k=max(a);x=a[k];B[k]={j:F(v,x) for j,v in a.items()};return True
def chart(B,d):
 M=[];free=[]
 for i in range(d):
  if i not in B:M.append({len(free):F(1)});free.append(i);continue
  a={}
  for k,c in B[i].items():
   if k!=i:sub(a,M[k],c)
  M.append(a)
 return M,len(free)
def comp(M,K):
 ret=[]
 for row in M:
  a={}
  for j,c in row.items():sub(a,K[j],-c)
  ret.append(a)
 return ret
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
B={}
for row in R:ins(B,{i:F(1)for i in row})
M,d=chart(B,n);print('initial exact real rank',len(B),'dimension',d,flush=True)
adj=[[]for _ in range(n)]
for r in R:
 for v in r:adj[v].append(tuple(i for i in r if i!=v))
assert all(len(a)==3 for a in adj)

# Independent binary normal-class exact-one system, literal propagation with exhaustive branch.
normal=[tuple(sorted(a.items()))for a in M];T={};C=[]
for row in R:
 a=[]
 for i in row:
  k=normal[i]
  if k not in T:T[k]=len(T)
  a.append(T[k])
 C.append(tuple(sorted(a)))
C=list(sorted(set(C)))
V=len(T);nodes=conflicts=0;maxdepth=0;cap=100000
# Counts include repeated normal labels in a row; generic unique scope check.
assert all(len(set(r))==3 for r in C)
def solve(a,depth=0):
 global nodes,conflicts,maxdepth
 nodes+=1;maxdepth=max(maxdepth,depth)
 if nodes>cap:return None,'UNKNOWN'
 while True:
  changed=False
  for r in C:
   pos=sum(a[i]==1 for i in r);und=[i for i in r if a[i]<0]
   if pos>1 or (pos==0 and not und):conflicts+=1;return None,'NO'
   if pos==1:
    for i in und:a[i]=0;changed=True
   elif len(und)==1:a[und[0]]=1;changed=True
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
p={'scope':'independent exact binary normal-class quotient DPLL; exact NO only','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'variables':V,'distinct_rows':len(C),'status':status,'nodes':nodes,'conflicts':conflicts,'maxdepth':maxdepth}
print(p);open(sys.argv[2],'w').write(json.dumps(p,indent=2)+'\n')
