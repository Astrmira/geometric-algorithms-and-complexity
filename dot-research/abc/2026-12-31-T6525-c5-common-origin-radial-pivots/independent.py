"""Independent literal triple coverage on all merged event words; no max-run criterion."""
import itertools as it,math,json,collections,sys
from functools import lru_cache
def partition(total,k):
 for div in it.combinations(range(1,total),k-1):
  a=(0,)+div+(total,);L=tuple(a[i+1]-a[i] for i in range(k))
  if all(x<=y for x,y in zip(L,L[1:])):yield L

def check(L,ap):
 n=sum(L);m=n+ap;starts=[sum(L[:r]) for r in range(len(L))]; R=len(L)
 F=list(it.combinations(range(m),5));fi={S:j for j,S in enumerate(F)}
 # Mark all five-subsets containing a literal candidate triple.
 T=[]
 for Q in it.combinations(range(m),3):
  S=set(Q);intervals=[];valid=True
  for r,k in enumerate(L):
   a=[j for j in range(k) if starts[r]+j in S]
   if not a:continue
   if len(a)!=a[-1]-a[0]+1:valid=False;break
   intervals.append((r,a[0],a[-1]))
  if not valid:continue
  hasO=ap and n in S
  if hasO and any(a!=0 for r,a,b in intervals):continue
  C=0
  for J in it.combinations(set(range(m))-S,2):C|=1<<fi[tuple(sorted((*Q,*J)))]
  T.append((hasO,tuple(intervals),C,Q))
 FULL=(1<<len(F))-1
 @lru_cache(None)
 def good(P):
  bad=0
  for o,I,C,Q in T:
   if o:
    if not any(P):bad|=C
   elif all(a<=P[r]<=b for r,a,b in I):bad|=C
  return FULL^bad
 # Enumerate all word interleavings by placing each chain into remaining positions.
 K=sum(k-1 for k in L);word=[-1]*K;hist=collections.Counter();badword=None;wordcount=0;witness=None
 def test():
  nonlocal badword,wordcount,witness
  P=[0]*R;C=good(tuple(P));wordcount+=1
  for r in word:
   P[r]+=1;C&=good(tuple(P))
  k=C.bit_count();hist[k]+=1
  if k==0 and badword is None:badword=word.copy()
  if witness is None or k<witness[0]:witness=(k,word.copy(),[j for j in range(len(F)) if C>>j&1])
 def fill(r,free):
  if r==R:
   test();return
  for idx in it.combinations(free,L[r]-1):
   S=set(idx)
   for j in idx:word[j]=r
   fill(r+1,tuple(k for k in free if k not in S))
 fill(0,tuple(range(K)))
 expected=math.factorial(K)
 for k in L:expected//=math.factorial(k-1)
 assert expected==wordcount
 return {'L':L,'apex':ap,'words':wordcount,'stages':good.cache_info().currsize,'hist':dict(sorted(hist.items())),'badword':badword,'witness':witness}
if __name__=='__main__':
 a=[]
 for ap in (0,1):
  base=json.load(open('results'+str(ap)+'.json'))
  for z in base:
   if z.get('easy'):continue
   P=tuple(z['L']);assert P in set(partition(16-ap,len(P)))
   r=check(P,ap);assert (r['badword'] is None)==z['safe']
   a.append(r);print(ap,P,r['words'],min(r['hist']),r['hist'].get(0,0),flush=True)
 with open('independent.json','w') as f:json.dump(a,f,indent=2)
 print('TOTAL',len(a),sum(r['words'] for r in a),sum(r['hist'].get(0,0) for r in a))
