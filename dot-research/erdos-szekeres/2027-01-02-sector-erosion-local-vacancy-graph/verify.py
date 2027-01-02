from itertools import combinations_with_replacement,product,combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def S(D,a,j):return W(D,a)[:j]+D[j:]
def sub(A,B):return all(x<=y for x,y in zip(A,B))
def E(D):return tuple(max(0,x-1) for x in D[1:])+(0,)
def near(A,B):return sub(E(A),B) and sub(E(B),A)
def dd(A,B):return sum(max(0,x-y) for x,y in zip(A,B))
def path(W0,D,start,stop):
 r=list(W0);P=[tuple(r)]
 for i in range(start,stop,-1):r[i]=D[i];P.append(tuple(r))
 return P
def source_events(D,a,b):
 c=[k for k in range(b-1) if D[k]>D[k+1]];E=defaultdict(set)
 for bits in product([0,1],repeat=len(c)):
  r=list(D)
  for k,v in zip(c,bits):r[k]-=v
  w=W(r,a)
  for j in range(1,b):E[w[:j]+D[j:]].add(bits)
 return len(c),E
def main():
 st=defaultdict(int)
 for a in range(2,8):
  for b in range(2,8):
   for d in ideals(a-1,b-1):
    D=d+(0,)
    c,E=source_events(D,a,b);words={}
    for M,z in E.items():
     k=c
     while k and len({v[k-1] for v in z})>1:k-=1
     pre=next(iter(z))[:k]
     assert len(z)==2**(c-k) and all(v[:k]==pre for v in z)
     words.setdefault(pre,[]).append(M);st["prefix_events"]+=1
    for p,Ms in words.items():
     if not p or p[-1]:continue
     for M in Ms:
      for N in words.get(p[:-1]+(1,),[]):
       assert min(dd(M,N),dd(N,M))<=1 and near(M,N)
       st["sibling_hole_pairs"]+=1
       if not(sub(M,N) or sub(N,M)):st["incomparable_siblings"]+=1
   for d in ideals(a,b-2):
    M=(a,)+d+(0,);t=M[1] if b>=3 else 0
    for h in range(t,a):
     D=(h,)+d+(0,)
     A=(a,h+1)+D[2:] if b>=3 else W(D,a)
     P=path(W(D,a),A,b-1,1)
     assert P[-1]==A and all(sub(M,v) and M!=v and near(M,v) for v in P)
     st["ordinary_super_slots"]+=len(P)
    if b<3 or not t:continue
    j=2
    while j<b-1 and M[j]==t:j+=1
    D0=(t-1,)*j+M[j:];W0=W(D0,a);A0=S(D0,a,j+1);B0=S(D0,a,j-1)
    assert dd(M,B0)==1 and sub(B0,M)
    for h in range(t,a):
     Ds=(h,)+M[1:];Ws=W(Ds,a);E=list(Ds);E[j-1]-=1
     if h>t:E[0]-=1
     E=tuple(E);Cpre=path(W(E,a),B0,b-1,0)
     assert Cpre[-1]==B0 and all(sub(B0,v) and dd(M,v)<=1 and near(M,v) for v in Cpre)
     Pref=[S(D0,a,k) for k in range(b,j,-1)]
     Suf=[S(D0,a,k) for k in range(j-1,-1,-1)]
     Det=path(Ws,A0,b-1,0)
     assert all(sub(M,v) and M!=v and near(M,v) for v in Pref+Det)
     assert all(sub(v,M) and M!=v and near(M,v) for v in Suf)
     st["exceptional_detour_cases"]+=1
     st["connector_single_deficit_slots"]+=len(Cpre)
   H=[(a,)+d+(0,) for d in ideals(a,b-2)]
   for M,N in combinations(H,2):
    if sub(M,N) or sub(N,M):
     if not near(M,N):st["comparable_far_source_pairs"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
