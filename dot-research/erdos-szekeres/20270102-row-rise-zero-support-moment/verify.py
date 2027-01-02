from itertools import combinations_with_replacement, product, combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def S(D,a,j):return W(D,a)[:j]+D[j:]
def valid(D):return all(x>=y for x,y in zip(D,D[1:]))
def sub(D,E):return all(x<=y for x,y in zip(D,E))
def inter(D,E):return all(D[k]>=E[k]>=(D[k+1] if k+1<len(D) else 0) for k in range(len(D)))
def diff(A,B):return {(u,k+1) for k,(x,y) in enumerate(zip(A,B)) for u in range(y+1,x+1)}
def interval(A,B):
 assert sub(B,A) and A!=B
 d=diff(A,B);return min(u for u,c in d),max(u for u,c in d)
def safe(P):
 R=[interval(x,y) for x,y in zip(P,P[1:])]
 return all(x[1]<=y[0] for x,y in zip(R,R[1:]))
def rem(W0,D,start,stop):
 R=list(W0);P=[tuple(R)]
 for i in range(start,stop,-1):R[i]=D[i];P.append(tuple(R))
 return P
def source_events(D,a,b):
 c=[k for k in range(b-1) if D[k]>D[k+1]];E=defaultdict(set)
 for bits in product([0,1],repeat=len(c)):
  d=list(D)
  for k,v in zip(c,bits):d[k]-=v
  w=W(d,a)
  for j in range(1,b):E[w[:j]+D[j:]].add(bits)
 return 2**len(c),E
def main():
 st=defaultdict(int);ex=None
 for a in range(2,8):
  for b in range(3,8):
   for d in ideals(a-1,b-1):
    D=d+(0,);W0=W(D,a);gap=[(a-1 if r==0 else D[r-1])-D[r] for r in range(b-1)]
    assert sum(gap)==a-1-D[-2]
    seen={}
    for r in range(1,b):
     for m in range(1,gap[r-1]+1):
      E=list(D);E[r-1]+=m;E=tuple(E);Z=W(E,a)
      assert valid(E) and sub(D,E)
      P=[Z[:j]+D[j:] for j in range(b,-1,-1)]
      assert len(set(P))==b+1
      I=[interval(x,y) for x,y in zip(P,P[1:])]
      bad={b-k for k in range(1,b) if I[k-1][1]>I[k][0]}
      assert bad=={r}
      for j in range(1,b):
       X=Z[:j]+D[j:]
       if j<=r:assert X==W0[:j]+D[j:]
       else:
        assert not sub(X,W0)
        assert {i for i in range(b) if X[i]>W0[i]}=={r}
        assert X[r]-W0[r]==m
        assert X not in seen or seen[X]==(r,m)
        seen[X]=(r,m);st["zero_source_slots"]+=1
      assert not sub(Z,W0)
      assert Z not in seen
      seen[Z]=(r,m)
      st["raised_choices"]+=1
    # Weighted row rise sum = cumulative width deficiency at first e−2 missing slots.
    for bits in product([0,1],repeat=b-1):
     I=[i+1 for i,z in enumerate(bits) if z]
     fs=[sum(bits[:r-1]) for r in range(1,b)]
     for e in range(3,b+2):
      q=e-2
      J=(I+[b-1]*q)[:q]
      left=sum(g*max(0,q-f) for g,f in zip(gap,fs))
      right=sum(a-1-D[j-1] for j in J)
      assert left==right
      msum=sum(g for g,f in zip(gap,fs) if f<q)
      assert msum==a-1-D[J[-1]-1]
      st["moment_identities"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
