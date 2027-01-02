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
from collections import Counter
def spine(D,Z):
 P=[Z];X=list(Z)
 for k in range(len(D)-1,-1,-1):
  X[k]=D[k]
  if tuple(X)!=P[-1]:P.append(tuple(X))
 return P
def local(D,E,a,b):
 Z=W(E,a)
 if not sub(D,Z):return None
 P=spine(D,Z);Q=[T(X,b) for X in spine(T(D,a),T(Z,a))]
 assert safe(P) and safe([T(X,a) for X in Q])
 cost=(b-len(P)+1)+(a-len(Q)+1)
 return cost,set(P[:-1])|set(Q[:-1])
from random import Random
from collections import defaultdict
def word(E,a):
 prev=a;z=''
 for x in E:
  assert x<=prev;z+='H'*(prev-x)+'V';prev=x
 return z+'H'*prev
def rowprefix(vals,width,H,V):
 z='';prev=width
 for x in vals:
  if not 0<=x<=prev:return None
  z+=H*(prev-x)+V;prev=x
 return z
def patterns(D,a,b,H):
 P=Counter();Q=Counter();F=set();D0=T(D,a)
 for M in H:
  if not sub(D,M):continue
  if M[0]==a and M[-1]>0:
   E=tuple(x-1 for x in M[1:])+(0,);F.add(word(E,a));continue
  if M[0]==a:
   j=max(k for k in range(b) if M[k]!=D[k])+1
   v=[x-1 for x in M[1:j]]
   for e in range(D[j-1]+1):
    z=rowprefix(v+[e],a,'H','V')
    if z is not None:P[z]+=1
  elif M[-1]>0:
   N=T(M,a);j=max(k for k in range(a) if N[k]!=D0[k])+1
   v=[x-1 for x in N[1:j]]
   for e in range(D0[j-1]+1):
    z=rowprefix(v+[e],b,'V','H')
    if z is not None:Q[z[::-1]]+=1
 return P,Q,F
def solve(D,a,b,H):
 P,Q,F=patterns(D,a,b,H)
 pset={''}|{z[:i] for z in set(P)|F for i in range(len(z)+1)}
 qset={''}|{z[:i] for z in Q for i in range(len(z)+1)}
 pq={(p,c):(p+c if p+c in pset else '#') for p in pset|{'#'} for c in 'HV'}
 qq={(q,c):max((w for w in qset if (q+c).endswith(w)),key=len) for q in qset for c in 'HV'}
 qcost={q:sum(n for w,n in Q.items() if q.endswith(w)) for q in qset}
 erosion=tuple(max(0,w-1) for w in D[1:])+(0,)
 state={(a,0,'',''):P['']}
 for _ in range(a+b):
  nxt={}
  for (x,y,p,q),v in state.items():
   for c in 'HV':
    if c=='H':
     if not x:continue
     xx=x-1;yy=y;w=int(y>T(D,a)[x-1])
    else:
     if y==b or not erosion[y]<=x<=(a-1 if y<b-1 else 0):continue
     xx=x;yy=y+1
     w=max(D[y]-x-1,0)+int(y+1<b and D[y+1]>0 and x==D[y+1]-1)+int(x>D[y])
    p2=pq[p,c];q2=qq[q,c]
    key=xx,yy,p2,q2;v2=v+w+(P[p2] if p2!='#' else 0)
    nxt[key]=min(nxt.get(key,10**9),v2)
  state=nxt
 return min([v+qcost[q] for (x,y,p,q),v in state.items() if p not in F]+[None],key=lambda k:k if k is not None else 10**9)
def pathinfo(D,Z):
 P=spine(D,Z)
 I=[interval(x,y) for x,y in zip(P,P[1:])]
 good={P[k] for k in range(1,len(P)-1) if I[k-1][1]<=I[k][0]}
 bad={P[k] for k in range(1,len(P)-1) if I[k-1][1]>I[k][0]}
 return P,good,bad
def main():
 r=Random(89213);st=Counter()
 for a in range(2,7):
  for b in range(2,7):
   S=[d+(0,) for d in ideals(a-1,b-1)]
   for D in S if len(S)<=25 else r.sample(S,25):
    allchoices=[];er=tuple(max(0,x-1) for x in D[1:])+(0,)
    for E in S:
     if not sub(er,E):continue
     Z=W(E,a)
     P,G0,B0=pathinfo(D,Z)
     Q,G1,B1=pathinfo(T(D,a),T(Z,a))
     G1={T(x,b) for x in G1};B1={T(x,b) for x in B1}
     V=diff(tuple(max(x,y) for x,y in zip(D,E)),E) # D\E
     adj=sum((u+1,c) in V for u,c in V)+sum((u,c+1) in V for u,c in V)
     add=sum(x>y for x,y in zip(E,D))+sum(x>y for x,y in zip(T(E,a),T(D,a)))
     cost=a+b-(len(P)-1)-(len(Q)-1)+len(B0)+len(B1)
     assert cost==adj+add
     assert len(B0)==sum(x>y for x,y in zip(E,D))
     assert len(B1)==sum(x>y for x,y in zip(T(E,a),T(D,a)))
     allchoices.append((E,cost,G0|G1,Z,set(P[:-1])|{T(x,b) for x in Q[:-1]}))
    allholes=set.union(*[z for E,c,G,Z,z in allchoices])
    for _ in range(5):
     H=set(r.sample(sorted(allholes),r.randrange(min(12,len(allholes))+1)))
     P,Q,F=patterns(D,a,b,H);vals=[]
     for E,c,G,Z,z in allchoices:
      w=word(E,a)
      assert (w in F)==(Z in H)
      cnt=sum(n for q,n in P.items() if w.startswith(q))+sum(n for q,n in Q.items() if w.endswith(q))
      assert cnt==len(H&G),(a,b,D,E,H,P,Q,cnt,G)
      if Z not in H:vals.append(c+cnt)
      st["pattern_checks"]+=1
     expect=min(vals) if vals else None;actual=solve(D,a,b,H)
     assert actual==expect,(a,b,D,H,actual,expect)
     st["DP_checks"]+=1;st["all_outer_blocked"]+=expect is None
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()

