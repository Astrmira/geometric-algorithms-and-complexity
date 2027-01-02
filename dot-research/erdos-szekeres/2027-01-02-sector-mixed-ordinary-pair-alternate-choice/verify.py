from itertools import combinations_with_replacement,product,combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def S(D,a,j):return W(D,a)[:j]+D[j:]
def V(D,a,b,i,E=None):
 if E is None:E=D
 w=T(W(E,a),a);d=T(D,a)
 return T(w[:i]+d[i:],b)
def diff(A,B):return {(u,k+1) for k,(x,y) in enumerate(zip(A,B)) for u in range(y+1,x+1)}
def interval(A,B):
 assert all(x>=y for x,y in zip(A,B)) and A!=B
 d=diff(A,B);return min(u for u,c in d),max(u for u,c in d)
def safe(P):
 R=[interval(x,y) for x,y in zip(P,P[1:])]
 return all(x[1]<=y[0] for x,y in zip(R,R[1:]))
def rem(W0,D,start,stop):
 q=list(W0);P=[tuple(q)]
 for i in range(start,stop,-1):q[i]=D[i];P.append(tuple(q))
 return P
def choices(D):
 yield D
 for k in range(len(D)-1):
  if D[k]>D[k+1]:
   q=list(D);q[k]-=1;yield tuple(q)
def main():
 st=defaultdict(int)
 for a in range(2,8):
  for b in range(2,8):
   allV={T((b,)+d+(0,),b) for d in ideals(b,a-2)}
   for tail in ideals(a,b-2):
    M=(a,)+tail+(0,);t=M[1] if b>=3 else 0
    opts={}
    for x in range(t,a):
     D=(x,)+tail+(0,);opts[x]=[]
     for E in choices(D):
      eta=E[0]+1;A=(a,eta)+D[2:]
      P=rem(W(E,a),A,b-1,1)
      assert len(P)-1==b-2 and P[-1]==A and safe(P) and M not in P
      if b>2:assert interval(P[-2],A)[1]<=t+1
      assert eta>=t+1
      hits={V(D,a,b,i,E) for i in range(1,a)}
      opts[x].append((eta,hits))
      st["short_cap_prefixes"]+=1
    for r,s in combinations(opts,2):
     for N in allV:
      er=[e for e,h in opts[r] if N not in h];es=[e for e,h in opts[s] if N not in h]
      if not(er and es):continue
      st["avoidable_pairs"]+=1
      if max(es)<=min(er):
       assert r==0 and s==1 and not any(tail)
       assert any(V((1,)+(0,)*(b-1),a,b,k)==N for k in range(2,a))
       st["sole_adjacent_exceptions"]+=1
      else:
       eta_r=min(er);eta_s=max(es);Ar=(a,eta_r)+(tail[1:]+(0,) if b>=3 else ())
       As=(a,eta_s)+Ar[2:]
       Ds=(s,)+tail+(0,)
       assert eta_s>eta_r and max(u for u,c in diff(As,Ar))<=s+1
       assert all(u>=t+1 for u,c in diff(Ar,Ds))
       st["strict_eta_pairs"]+=1
   C=defaultdict(set)
   for r in range(1,a):
    for c in range(1,b):
     D=(r,)*c+(0,)*(b-c);E=list(D);E[c-1]-=1;E=tuple(E)
     for m,n in [(D,E),(E,D)]:
      wt=W(m,a)
      for j in range(c+1,b):
       M=wt[:j]+D[j:]
       for i in range(r+1,a):
        N=V(D,a,b,i,n);C[(M,N)].add(D)
   assert all(len(z)==1 for z in C.values())
   st["complement_rectangle_pairs"]+=len(C)
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
