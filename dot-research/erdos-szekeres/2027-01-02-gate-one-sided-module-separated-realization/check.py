from pathlib import Path
from itertools import combinations,product
from collections import defaultdict
from functools import cmp_to_key,lru_cache
from random import Random
import hashlib,json,sys
from geometry import cross,orient,cr,ins,ext,physical,verify,types
P=Path(__file__).resolve().parent
H0=[(10000,0),(5000,8660),(-5000,8660),(-10000,0),(-5000,-8660),(5000,-8660)]

def sub(p,q):return (p[0]-q[0],p[1]-q[1])
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def side(p,q,h):z=det(p,q,h);assert z;return (z>0)-(z<0)

def ordered(P0):
 h=P0[:6];d=sub(h[0],h[3])
 x=lambda p:cross(p,d)
 Q=sorted(P0[6:],key=x)
 if len({x(p)for p in Q})!=len(Q):return None
 A=h+Q
 if not all(det(*T)for T in combinations(A,3)):return None
 if not all(det(h[i],h[(i+1)%6],A[j])>0 for i in range(6)for j in range(len(A))if j not in(i,(i+1)%6)):return None
 if not all(det(a,b,h[0])>0 and det(a,b,h[3])<0 for a,b in combinations(Q,2)):return None
 return A

def mask(P0,i,j):
 assert i<j and i>=6
 S=[p for p in range(6)if det(P0[i],P0[j],P0[p])<0]
 assert S[0]>=1 and 3 in S and S==list(range(S[0],S[-1]+1))
 return (S[0]-1,S[-1])

def mod_dp(A,relaxed=False):
 # Side prefix table, all stock pairs; true interval candidate excludes its own endpoints.
 n=len(A)-6
 PP={}
 for a,b in combinations(range(len(A)),2):
  p=[0];m=[0]
  for k in range(6,len(A)):
   d=det(A[a],A[b],A[k]);p.append(p[-1]+(d>0));m.append(m[-1]+(d<0))
  PP[a,b]=p,m
 good={}
 for l in range(n):
  for r in range(l+1,n+1):
   z=r-l
   good[l,r]=all(p[r]-p[l]==z or m[r]-m[l]==z for (a,b),(p,m)in PP.items()if not(l<=a-6<r or l<=b-6<r))
 @lru_cache(None)
 def dp(l,r):
  if r-l==1:return l+6,
  if not good[l,r] and not(relaxed and l==0 and r==n):return None
  for k in range(l+1,r):
   a,b=dp(l,k),dp(k,r)
   if a is not None and b is not None:return a,b
  return None
 T=dp(0,n)
 return T,good[0,n],sum(good.values())

def htype_at(A,p):
 H=A[:6];D=sub(H[3],p)
 Y=[]
 for i,h in enumerate(H):
  x=sub(h,p)
  if i==3:Y.append((i,1,(-D[0],-D[1])));continue
  t=cross(D,x);assert t
  Y.append((i,0 if t>0 else 1,x if t>0 else(-x[0],-x[1])))
 def cmp(a,b):
  if a[0]==b[0]:return 0
  z=cross(a[2],b[2]);assert z
  return -(z>0)+(z<0)
 Y.sort(key=cmp_to_key(cmp));assert Y[-1][0]==3
 h=[None]*6
 for j,(i,e,x)in enumerate(Y):h[i]=2*j+e
 assert ext(h,6)is None
 assert tuple(h)in {h for a,b,h in types()}
 return tuple(h)

def hgaps(h):
 a,b=h[0]//2,h[0]%2
 R={}
 for p in range(6):
  if not(p<=a if not b else a<p<=5):continue
  S=[i for i in range(6)if cr(2*p,ins(h[i],p))<0]
  assert 3 in S and 0 not in S and S==list(range(S[0],S[-1]+1))
  R[S[0]-1,S[-1]]=p
 return R

def chain(M):
 A=sorted(M);return all(b<=d for(a,b),(c,d)in zip(A,A[1:]))

def path_h(M):
 assert chain(M)and all(2<=b-a<=4 for a,b in M)
 for a,b,h in types():
  if M<=hgaps(h).keys():return h
 assert False

def local_tree(A,T,h):
 # Full tree nodes, mask per LCA, all ancestor inequality signs independently from all actual triples.
 V=[];E=[];checks=0
 def build(T,anc):
  if len(T)==1:return T[0],(T[0],)
  u=len(V);V.append(None)
  L,X=build(T[0],anc+[(u,0)]);R,Y=build(T[1],anc+[(u,1)])
  assert max(X)<min(Y)
  M={mask(A,i,j)for i,j in product(X,Y)};assert len(M)==1
  V[u]={'left':L,'right':R,'X':X,'Y':Y,'anc':anc,'mask':M.pop()}
  return (u,),X+Y
 # distinguish returned leaf marker as original index by using tuple of one index for leaf;
 # internal markers are also one tuple, but child type resolved using X/Y lengths below.
 build(T,[])
 for u,v in enumerate(V):
  for a,b in v['anc']:
   W=V[a]['X'] if b else V[a]['Y'] # opposite sibling of ancestor
   S=set()
   for i,j,k in product(v['X'],v['Y'],W):
    # s_u < s_a exact: if k follows then chi(i,j,k)>0; if k precedes then chi(k,i,j)<0
    S.add(det(A[i],A[j],A[k])>0 if k>j else det(A[k],A[i],A[j])<0)
    checks+=1
   assert len(S)==1
   e=(u,a)if S.pop()else(a,u)
   assert all(x<=y for x,y in zip(V[e[0]]['mask'],V[e[1]]['mask']))
   E.append(e)
 # topo sort within assigned root gaps, globally increasing gate group
 avail=set(range(len(V)));order=[];gp=hgaps(h)
 for _ in V:
  opts=[u for u in avail if all(b!=u or a not in avail for a,b in E)]
  assert opts
  u=min(opts,key=lambda i:(gp[V[i]['mask']],i));order.append(u);avail.remove(u)
 assert [gp[V[u]['mask']]for u in order]==sorted(gp[V[u]['mask']]for u in order)
 rank={u:i for i,u in enumerate(order)}
 def gen(u):
  v=V[u];p=gp[v['mask']]+sum(rank[a]<rank[u]for a,b in v['anc'])
  # internal left/right marker is 1-tuple; true leaves are 1-tuple too.
  return p,gen(v['left'][0])if len(v['X'])>1 else None,gen(v['right'][0])if len(v['Y'])>1 else None
 return (gen(0)if V else None),{'internal_nodes':len(V),'strict_comparisons':len(E),'actual_triple_choices':checks,'root_gaps':sorted(set(gp[v['mask']]for v in V))}

def isconv(S):
 if len(S)<=2:return True
 for i,a in enumerate(S):
  if not any(all(det(a,b,c)>0 for k,c in enumerate(S)if k not in(i,j)) for j,b in enumerate(S)if i!=j):return False
 return True

def check_case(A,T,root):
 A=ordered(A);assert A is not None
 T0,r,g=mod_dp(A,not root);assert T0 is not None and r==root
 if T is not None:assert T==T0
 M={mask(A,i,j)for i,j in combinations(range(6,len(A)),2)}
 assert chain(M)
 if root:
  h=htype_at(A,A[6]);assert all(htype_at(A,p)==h for p in A[6:])
 else:
  h=path_h(M)
 tr,D=local_tree(A,T0,h);Q,_=physical(tr,h)
 assert ordered(Q)==Q
 G=verify(A);G1=verify(Q)
 delta=0;comp=0;sub_count=0;changed_sub=0
 for i,j,k in combinations(range(len(A)),3):
  a=side(A[i],A[j],A[k]);b=side(Q[i],Q[j],Q[k])
  if a!=b:
   assert not root and i<6 and j<6 and k>=6
   delta+=1
  comp+=1
 # Independent actual physical support checks with all subset labels, for small cases.
 if len(A)<=13:
  for u in range(1<<len(A)):
   if (u>>6).bit_count()<2:continue
   S=[i for i in range(len(A))if u>>i&1];x=isconv([A[i]for i in S]);y=isconv([Q[i]for i in S])
   assert not y or x
   if root:assert x==y
   changed_sub+=x!=y;sub_count+=1
 if root:assert G['convexity']==G1['convexity']
 else:assert G1['convexity']<=max(6,G['convexity'])
 return {'n':len(A)-6,'root_uniform':root,'all_triples':comp,'changed_twoH_inner':delta,'subset_checks':sub_count,'changed_subsets':changed_sub,'good_intervals':g,'before_convexity':G['convexity'],'after_convexity':G1['convexity'],'type':list(h),'masks':[list(x)for x in sorted(M)],'tree':tr,'stats':D}

def controls():
 rng=Random(50032)
 U=[];V=[];full_types=set();Raw=[];attempts=0
 # Independent geometry: arbitrary random finite inner points, no generated separated template.
 # Choose a generic p0 in a hull chamber then narrowly spread x along y: many true gate stocks, sparse valid trees.
 for _ in range(9000):
  n=rng.randrange(3,9);cx=rng.randrange(-5200,5201);cy=rng.randrange(-5200,5201);R=rng.randrange(80,1800)
  A=ordered(H0+[(cx+rng.randrange(-max(3,R//13),max(4,R//13)),cy+rng.randrange(-R,R+1))for _ in range(n)])
  attempts+=1
  if A is None:continue
  M={mask(A,i,j)for i,j in combinations(range(6,len(A)),2)}
  T,root,g=mod_dp(A,True)
  if T is None or not chain(M)or not all(2<=b-a<=4 for a,b in M):continue
  if root and(len(U)<35 or htype_at(A,A[6])not in full_types):
   D=check_case(A,T,True);U.append(D);full_types.add(htype_at(A,A[6]));Raw.append(A)
  elif not root and len(V)<18:
   D=check_case(A,T,False)
   if D['changed_twoH_inner']:V.append(D);Raw.append(A)
  if len(U)>=35 and len(V)>=18 and len(full_types)>=10:break
 assert len(U)>=35 and len(V)>=12 and all(x['changed_twoH_inner']>0 for x in V)
 # True incomparable mask obstruction even though all proper nodes are genuine modules.
 B=ordered(H0+[(-4251,5414),(-4250,5415),(1434,-1627),(1435,-1625)])
 T,root,g=mod_dp(B,True);assert T and not root;assert mod_dp(B,False)[0]is None
 M={mask(B,i,j)for i,j in combinations(range(6,len(B)),2)}
 assert (1,3)in M and (0,4)in M and not chain(M)
 G=verify(B);assert G['convexity']==6
 # Distinct source/target stocks never used as theorem hypothesis.
 return {'attempts':attempts,'full_n':len(U),'full_types':len(full_types),'relaxed_n':len(V),'full':U,'relaxed':V,'raw_actual_stocks':Raw,'obstruction':{'stock':B,'tree':T,'masks':[list(x)for x in sorted(M)],'physical':G,'good_intervals':g}}

if __name__=='__main__':
 M=P/'manifest.json'
 if '--make'not in sys.argv:
  for k,v in json.loads(M.read_text())['files'].items():
   f=(P/k).read_bytes();assert len(f)==v['bytes'] and hashlib.sha256(f).hexdigest()==v['sha256'],k
 R=controls()
 if '--make'in sys.argv:(P/'result.json').write_text(json.dumps(R,indent=2)+'\n')
 else:assert json.loads(json.dumps(R))==json.loads((P/'result.json').read_text())
 print('MATCH actual uniform tree realization',R['full_n'],'full stocks',R['full_types'],'H types',R['relaxed_n'],'root-relaxed stocks',sum(x['all_triples']for t in ('full','relaxed')for x in R[t]),'triple signs;',sum(x['stats']['actual_triple_choices']for t in ('full','relaxed')for x in R[t]),'nested representative checks;',sum(x['subset_checks']for t in ('full','relaxed')for x in R[t]),'actual subset checks;',sum(x['changed_twoH_inner']for x in R['relaxed']),'changed twoH-inner signs;', 'genuine 10-point chain obstruction',R['obstruction']['physical'])
