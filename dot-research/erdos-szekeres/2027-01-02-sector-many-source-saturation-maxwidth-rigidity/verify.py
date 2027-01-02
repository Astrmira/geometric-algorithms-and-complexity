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
 for a in range(2,9):
  for b in range(2,9):
   st["dimensions"]+=1
   for d in ideals(a-1,b-1):
    D=d+(0,);w=D[0];c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    if c<2:continue
    Ms=[S(D,a,i) for i in range(1,c+1)]
    if w<a-1 and c>=3:
     E=(w+1,)+D[1:]
     P=rem(W(E,a),D,b-1,1)+[D]
     assert len(P)-1==b-1 and safe(P) and all(valid(x) for x in P)
     assert not(set(P)&set(Ms)) and all(x[1]==w+2 for x in P[:-1])
     st["raised_bottom"]+=1;st["raised_steps"]+=len(P)-1
    if w!=a-1:continue
    Ds=(w-1,)*c+D[c:]
    assert valid(Ds) and sub(Ds,D)
    B=S(Ds,a,c-1);E=list(D);E[c-1]-=1;E=tuple(E)
    assert valid(E) and inter(T(D,a),T(E,a))
    P=rem(W(E,a),B,b-1,0)
    assert len(P)-1==b-1 and P[-1]==B and safe(P)
    assert set(P)&set(Ms)=={Ms[-1]}
    P2=[x for x in P if x!=Ms[-1]]
    assert len(P2)-1==b-2 and safe(P2)
    assert diff(D,B)=={(w,c)}
    assert diff(B,D)=={(a,1)}
    Suf=[S(Ds,a,k) for k in range(c-1,-1,-1)]
    assert safe(Suf) and not(set(Suf)&set(Ms))
    assert interval(Suf[0],Suf[1])[0]>=w
    A=S(Ds,a,c+1)
    Pre=[S(Ds,a,k) for k in range(b,c,-1)]
    Det=rem(W(D,a),A,b-1,0)
    assert len(Pre)-1==b-c-1 and Pre[-1]==A and safe(Pre)
    assert len(Det)-1==b-1 and Det[-1]==A and safe(Det)
    assert not((set(Pre)|set(Det))&set(Ms))
    assert diff(A,D)=={(a,1)}|{(u,c+1) for u in range(D[c]+1,w+1)}
    assert len(Pre)-1+1+1+len(Suf)-1+1==b+1
    st["maxwidth_exception"]+=1;st["exception_steps"]+=len(P)-1+len(Suf)-1+len(Pre)-1+len(Det)-1
 # Independent cylinder pair scan. A minimal prefix is determined by the
 # fixed corner bits, not by a chosen occurrence index.
 for a in range(2,7):
  for b in range(2,7):
   bank=[d+(0,) for d in ideals(a-1,b-1)]
   events={D:source_events(D,a,b) for D in bank}
   for D in bank:
    if D[0]!=a-1:continue
    c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    if c<2:continue
    Ms=[S(D,a,i) for i in range(1,c+1)]
    for E,(n,ev) in events.items():
     supp=[(i,X,ev[X]) for i,X in enumerate(Ms,1) if X in ev]
     for i,X,C in supp:
      if E[0]<=a-3:raise AssertionError((D,E,i))
      if E[0]==a-2:
       assert i==1
       if len(C)==n:assert E==(a-2,)*c+D[c:]
      elif E!=D:assert len(C)<n
     if E==D or E[0]!=a-1:continue
     def prefix(C):
      z=list(C);k=next((j for j in range(len(z[0])) if len({x[j] for x in z})>1),len(z[0]))
      p=z[0][:k]
      assert len(C)==n//2**k and all(x[:k]==p for x in C)
      return p
     P=[(i,prefix(C)) for i,X,C in supp]
     for (i,p),(j,q) in combinations(P,2):
      if len(p)==len(q) and len(p)>0 and p[:-1]==q[:-1] and p[-1]!=q[-1]:
       assert j==i+1
       st["sibling_pairs"]+=1
     st["type_pairs"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
