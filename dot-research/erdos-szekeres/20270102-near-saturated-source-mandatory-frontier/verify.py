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
 st=defaultdict(int)
 for a in range(2,8):
  for b in range(3,8):
   bank=[d+(0,) for d in ideals(a-1,b-1)]
   ev={D:source_events(D,a,b) for D in bank}
   for D in bank:
    w=D[0];c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    if w!=a-1 or c<4:continue
    Ms=[S(D,a,i) for i in range(1,c+1)]
    cand=[]
    for E in bank:
     if E==D or E[0]!=w:continue
     n,F=ev[E];sp=[i+1 for i,M in enumerate(Ms) if M in F]
     if len(set.union(set(),*(F[Ms[i-1]] for i in sp)))!=n:continue
     p=next((k for k in range(1,b) if E[k-1]>E[k]),b-1)
     assert sp==[p,p+1] and all(len(F[Ms[i-1]])*2==n for i in sp)
     j=max(k+1 for k in range(b) if Ms[p-1][k]>E[k]);v=E[p]
     loss=p-1 if j==c and p==c-1 else p
     cand.append((E,p,j,v,loss))
    for bits in product([0,1],repeat=c):
     H={i+1 for i,t in enumerate(bits) if t};h=len(H)
     if h<4:continue
     out=[]
     for E,p,j,v,loss in cand:
      if not {p,p+1}<=H:continue
      skip=int(j==c and (c in H or v<w-1))
      k=max([0]+[i for i in range(1,p) if i not in H])
      hl=sum(i<k for i in H)
      L=b-loss-skip+k+h-1-hl
      survives=L<b+1
      exact=(p==c-1 or (c not in H and p+1==max(H)) or (c in H and p+1==sorted(H)[-2]))
      assert survives==exact,(a,b,D,H,E,p,j,v,L)
      if survives:out.append((E,p))
      st["evaluated"]+=1;st["survivors"]+=survives
     if not {c-1,c}<=H:
      assert len(out)<=1
      st["closed_patterns"]+=1
     else:st["boundary_pair_patterns"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
