#!/usr/bin/env python3
"""Exact generic top-down sphere refinement: rank controls, actual facets, circle cover."""
from itertools import combinations
from fractions import Fraction as Q
from math import gcd,lcm
from functools import cmp_to_key
from random import Random
import json
rng=Random(2026123102)
def det(A):
 n=len(A);M=[list(r) for r in A];den=1;sg=1
 if not n:return 1
 for k in range(n-1):
  i=next((i for i in range(k,n) if M[i][k]),None)
  if i is None:return 0
  if i!=k:M[i],M[k]=M[k],M[i];sg=-sg
  p=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=M[i][j]*p-M[i][k]*M[k][j];assert v%den==0
    M[i][j]=v//den
   M[i][k]=0
  den=p
 return sg*M[-1][-1]
def ints(r):
 r=list(map(Q,r));D=lcm(*(x.denominator for x in r));a=[int(D*x) for x in r];g=gcd(*a)
 return [v//g for v in a] if g else a
def cofactor(A):
 n=len(A)+1
 return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(n))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,c):return tuple(c*x for x in a)
def cross(a,b):return(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def phi(x):
 x=tuple(map(Q,x));r=dot(x,x);return tuple(2*v/(1+r) for v in x)+((1-r)/(1+r),)
NORTH=(0,0,0,1)
def hh(p):
 v=sub(NORTH,p);vv=dot(v,v)
 return (lambda x:x) if not vv else (lambda x:sub(x,mul(v,2*dot(v,x)/vv)))
def randp():
 return phi([Q(rng.randint(-50,50),rng.randint(10,50)) for _ in range(3)])
def gptest(P,d):
 A=[ints([1,*p]) for p in P];s=min(d+1,len(P))
 return all(any(det([[A[i][j] for j in J] for i in I]) for J in combinations(range(d+1),s)) for I in combinations(range(len(P)),s))
def facets(P,d):
 if len(P)<=d:return {},0
 A=[ints([1,*p]) for p in P];F={};tests=0
 for I in combinations(range(len(P)),d):
  c=cofactor([A[i] for i in I]);assert any(c)
  S=[dot(c,r) for r in A];assert all(S[i]==0 for i in I)
  assert all(S[j]!=0 for j in range(len(P)) if j not in I)
  tests+=len(P)-d
  if max(S)==0:F[I]=c
  if min(S)==0:F[I]=mul(c,-1)
 return F,tests
def child_edges(V):
 if len(V)<=4:return set(combinations(range(len(V)),2))
 F,_=facets(V,3)
 return {e for T in F for e in combinations(T,2)}
def sort_rays(R):
 def half(a):return 0 if a[1]>0 or (a[1]==0 and a[0]>0) else 1
 def cmp(a,b):
  if half(a)!=half(b):return -1 if half(a)<half(b) else 1
  s=a[0]*b[1]-a[1]*b[0]
  return -1 if s>0 else 1 if s<0 else 0
 return sorted(R,key=cmp_to_key(cmp))
def forest(shapes,lacunary):
 nodes=[];leaves=[];roots=[]
 def build(shape,i,path):
  if not shape:
   l=len(leaves);leaves.append((i,path));return ('L',l)
  u=len(nodes);nodes.append(None)
  children=[build(t,i,path+[(u,c)]) for c,t in enumerate(shape)]
  a=2**len(path) if lacunary else len(path)+1
  nodes[u]={'i':i,'path':dict(path),'children':children,'a':a,
   'V':[tuple(rng.randint(-100000000,100000000) for _ in range(3)) for _ in shape]}
  return ('U',u)
 for i,t in enumerate(shapes):roots.append(build(t,i,[]))
 return nodes,leaves,roots
def selected(nodes,leaves,S):
 groups={};br={}
 for l in S:
  i,path=leaves[l];groups.setdefault(i,[]).append(l)
  for u,c in path:br.setdefault(u,set()).add(c)
 branching={u:sorted(C) for u,C in br.items() if len(C)>=2}
 return groups,branching
def constraints(P,H,nodes,leaves,S):
 groups,br=selected(nodes,leaves,S);r=len(groups);w=None
 def frame(i,v):return H[i]((*v,0))
 drows=[]
 if r>=2:
  ids=list(groups)
  drows=[sub(P[i],P[ids[0]]) for i in ids[1:]]
  for u,C in br.items():
   V=nodes[u]['V'];i=nodes[u]['i']
   drows.extend(frame(i,sub(V[c],V[C[0]])) for c in C[1:])
 else:
  w=min(br,key=lambda u:len(nodes[u]['path']));V=nodes[w]['V'];C=br[w]
  v0=V[C[0]]
  drows=[(*sub(V[c],v0),dot(V[c],V[c])-dot(v0,v0)) for c in C[1:]]
  for u,D in br.items():
   if u==w:continue
   v=V[nodes[u]['path'][w]];W=nodes[u]['V']
   for d in D[1:]:
    diff=sub(W[d],W[D[0]])
    drows.append((*diff,2*dot(v,diff)))
 A=[ints(a) for a in drows];assert len(A)==len(S)-1
 if len(S)==5:return det(A)!=0,None,w,groups,br,0
 n=cofactor(A);ok=any(n);checks=0
 def grad(u,n):
  if w is None:return H[nodes[u]['i']](n)[:3]
  v=nodes[w]['V'][nodes[u]['path'][w]]
  return add(n[:3],mul(v,2*n[3]))
 if not ok:return False,None,w,groups,br,0
 for u,node in enumerate(nodes):
  if u in br:continue
  if w is None:
   if node['i'] not in groups:continue
  else:
   if w not in node['path'] or node['path'][w] not in br[w]:continue
  g=grad(u,n)
  if not any(g):return False,None,w,groups,br,checks
  for c,d in combinations(node['V'],2):
   checks+=1
   if dot(g,sub(c,d))==0:return False,None,w,groups,br,checks
 return True,(n,grad),w,groups,br,checks
def pairgraphs(nodes):
 hull=[child_edges(n['V']) for n in nodes];G=[set() for n in nodes];arcs=0
 # compare all edges from different nodes; no parallel directions, exactly
 for i,j in combinations(range(len(nodes)),2):
  for c,d in combinations(range(len(nodes[i]['V'])),2):
   D=sub(nodes[i]['V'][c],nodes[i]['V'][d])
   for a,b in combinations(range(len(nodes[j]['V'])),2):
    if not any(cross(D,sub(nodes[j]['V'][a],nodes[j]['V'][b]))):return None,0
 def descend(ch,g):
  while ch[0]=='U':
   z=ch[1];node=nodes[z];S=[dot(g,v) for v in node['V']]
   assert S.count(max(S))==1
   ch=node['children'][S.index(max(S))]
  return ch[1]
 for u,node in enumerate(nodes):
  U=node['V']
  for c,d in sorted(hull[u]):
   D=sub(U[c],U[d])
   r=next(cross(D,e) for e in [(1,0,0),(0,1,0),(0,0,1)] if any(cross(D,e)))
   s=cross(D,r);rays=set()
   for z,Z in enumerate(nodes):
    if u not in Z['path']:continue
    for a,b in hull[z]:
     v=sub(Z['V'][a],Z['V'][b]);A=dot(r,v);B=dot(s,v)
     assert A or B
     ray=(-B,A);g=gcd(*ray);ray=tuple(x//g for x in ray)
     rays.update((ray,mul(ray,-1)))
   R=sort_rays(rays)
   if not R:params=[(1,0)]
   else:
    params=[]
    for a,b in zip(R,R[1:]+R[:1]):
     q=add(a,b)
     if not any(q):q=(-a[1],a[0])
     assert any(q);params.append(q)
   for a,b in params:
    g=add(mul(r,a),mul(s,b));assert dot(g,D)==0
    i=descend(node['children'][c],g);j=descend(node['children'][d],g)
    G[u].add(tuple(sorted((i,j))));arcs+=1
 return G,arcs
def stock(P,H,nodes,leaves,eps):
 ans=[]
 for i,path in leaves:
  x=(Q(0),Q(0),Q(0))
  for u,c in path:x=add(x,mul(nodes[u]['V'][c],eps**nodes[u]['a']))
  ans.append(H[i](phi(x)))
 return ans
def balanced(b,h):return [] if h==0 else [balanced(b,h-1) for _ in range(b)]
# Cases include pure binary, pure ternary, many-child first divergence,
# two- and three-macro repeats, four oriented macro sides, five top macros.
banks=[
 ([balanced(2,4)],False),
 ([balanced(3,2)],True),
 ([[balanced(2,2),balanced(2,2),[[],[],[]],[],[]]],False),
 ([balanced(2,2),balanced(2,2),balanced(2,2)],True),
 ([balanced(2,1),balanced(2,1),balanced(2,1),balanced(2,1)],False),
 ([balanced(2,2),[[],[],[]],balanced(2,2),[],[]],False),
]
for bank,(shape,lacunary) in enumerate(banks):
 b0=len(shape)
 while True:
  P=[randp() for _ in shape]
  if gptest(P,4):break
 H=list(map(hh,P))
 for attempt in range(1,21):
  nodes,leaves,roots=forest(shape,lacunary);N=len(leaves)
  if not all(gptest(n['V'],3) and gptest([(*p,dot(p,p)) for p in n['V']],4) for n in nodes):continue
  PG,arcs=pairgraphs(nodes)
  if PG is None:continue
  generic={};rank4=rank5=unused=0;ok=True
  for s in (4,5):
   for S in combinations(range(N),s):
    c=constraints(P,H,nodes,leaves,S)
    if not c[0]:ok=False;break
    if s==4:generic[S]=c;rank4+=1;unused+=c[-1]
    else:rank5+=1
   if not ok:break
  if ok:break
 else:raise RuntimeError('generic increments failed')
 oldtop=set(facets(P,4)[0]) if b0>=5 else set()
 oldlocal={u:set(facets([(*v,dot(v,v)) for v in n['V']],4)[0]) for u,n in enumerate(nodes) if len(n['V'])>=5}
 for K in (30,50,70,90):
  S=stock(P,H,nodes,leaves,Q(1,2**K))
  assert len(set(S))==N and all(dot(x,x)==1 for x in S)
  if not gptest(S,4):continue
  F,outs=facets(S,4);G=set().union(*PG) if PG else set();first={};good=True;rep=pure=macro=distinct=pathChecks=0
  for T in F:
   ok,(n,grad),w,groups,br,_=generic[T]
   assert ok
   if w is None:macro+=1
   else:pure+=1
   if w is None and len(groups)==4 or w is not None and len(br[w])==4:
    m=tuple(sorted(groups)) if w is None else tuple(br[w]);b=b0 if w is None else len(nodes[w]['V'])
    old=oldtop if w is None else oldlocal.get(w,set())
    assert b>=4
    if b>=5 and m not in old:good=False;break
    key=(w,m);first[key]=first.get(key,0)+1
    if first[key]>(2 if b==4 else 1):good=False;break
    G.add(T[:2]);distinct+=1;continue
   # terminal branching u, not the first pure-macro divergence
   u=next(u for u in br if u!=w and not any(u in nodes[z]['path'] for z in br))
   ch=br[u][:2];inds=[]
   for c in ch:
    L=[l for l in T if dict(leaves[l][1]).get(u)==c];assert len(L)==1;inds.append(L[0])
   pair=tuple(sorted(inds))
   if pair not in PG[u]:good=False;break
   # Explicit limiting-sign consistency, not merely same pair found elsewhere.
   valid=False
   for sign in (-1,1):
    g=mul(grad(u,n),sign);V=nodes[u]['V'];scores=[dot(g,v) for v in V]
    if any(scores[c]!=max(scores) for c in br[u]):continue
    vv=True
    for l in inds:
     for z,c in leaves[l][1]:
      if u not in nodes[z]['path']:continue
      a=[dot(g,v) for v in nodes[z]['V']];pathChecks+=1
      if a.count(max(a))!=1 or a[c]!=max(a):vv=False;break
     if not vv:break
    if vv:valid=True;break
   if not valid:good=False;break
   rep+=1
  if not good:continue
  F2,outs2=facets(S,4);assert F2==F and all(any(e in G for e in combinations(T,2)) for T in F2)
  print(json.dumps(dict(bank=bank,vertices=N,top_macros=b0,nodes=len(nodes),lacunary=lacunary,attempt=attempt,eps_exp=K,
   generic_rank4=rank4,generic_rank5=rank5,unused_tie_checks=unused,actual_gp5=rank5,actual_facets=len(F),
   actual_outsider_signs=outs,independent_root_signs=outs2,pure_facets=pure,cross_macro_facets=macro,distinct_four=distinct,
   repeat_facets=rep,circle_arcs=arcs,fixed_pair_graph_edges=len(set().union(*PG)),final_graph_edges=len(G),limiting_path_checks=pathChecks,
   double_distinct_patterns=sum(v==2 for v in first.values())),sort_keys=True),flush=True)
  break
 else:raise RuntimeError("no certified physical scale")
