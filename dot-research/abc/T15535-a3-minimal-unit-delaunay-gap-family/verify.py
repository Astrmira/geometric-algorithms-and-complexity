import json,random,itertools,math
from fractions import Fraction as F
P0=[(1,5),(0,4),(3,1),(9,7),(6,0)]
M0={(0,1),(2,4),(3,4)};FU={(0,4),(1,2)};FD={(0,2),(0,3),(1,2)}
DE0={(0,1),(0,2),(0,3),(1,2),(2,3),(2,4),(3,4)}
R0={frozenset([(0,2),(0,4)]),frozenset([(0,2),(1,2)]),frozenset([(0,3),(0,4)]),frozenset([(1,2),(1,4)])}
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def d2(a,b):return dot(sub(a,b),sub(a,b))
def e(i,j):return tuple(sorted((i,j)))
def circle4(a,b,c,d):
 x,y,z=[sub(p,d) for p in (a,b,c)]
 return det(x,y)*dot(z,z)-det(x,z)*dot(y,y)+det(y,z)*dot(x,x)
def interval(P,i,j):
 p,q=P[i],P[j];v=sub(q,p);w=(-v[1],v[0]);lo=hi=None
 for k,z in enumerate(P):
   if k in (i,j):continue
   A=dot(z,z)-dot(p,p)-dot((p[0]+q[0],p[1]+q[1]),sub(z,p));B=2*dot(w,sub(z,p))
   if B==0:
      if A<=0:return False,None,None
   elif B>0:
      t=F(A,B);hi=t if hi is None else min(hi,t)
   else:
      t=F(A,B);lo=t if lo is None else max(lo,t)
 return lo is None or hi is None or lo<hi,lo,hi
def witness(P,i,j,t):
 p,q=P[i],P[j];v=sub(q,p);w=(-v[1],v[0]);c=(F(p[0]+q[0],2)+t*w[0],F(p[1]+q[1],2)+t*w[1])
 assert d2(c,p)==d2(c,q);return c,d2(c,p)
def local(P):
 n=len(P);ds=[[d2(x,y) for y in P] for x in P];M=set();rows=set()
 for i in range(n):
   m=min(ds[i][j] for j in range(n) if j!=i)
   M|={e(i,j) for j in range(n) if j!=i and ds[i][j]==m}
 for i in range(n):
  for t in range(n):
   if i==t:continue
   R=frozenset(e(i,j) for j in range(n) if ds[j][t]<ds[i][t])
   if not R&M:rows.add(R)
 R={r for r in rows if not any(q<r for q in rows)}
 return M,R,{z for z in itertools.combinations(range(n),2) if interval(P,*z)[0]}
def meet(P,ab,cd):
 common=set(ab)&set(cd)
 a,b=[P[i] for i in ab];c,d=[P[i] for i in cd]
 if common:
   if ab==cd:return False
   x=next(iter(common));u=next(i for i in ab if i!=x);v=next(i for i in cd if i!=x)
   A,B=sub(P[u],P[x]),sub(P[v],P[x]);return det(A,B)==0 and dot(A,B)>0
 if max(a[0],b[0])<min(c[0],d[0]) or max(c[0],d[0])<min(a[0],b[0]) or max(a[1],b[1])<min(c[1],d[1]) or max(c[1],d[1])<min(a[1],b[1]):return False
 return det(sub(b,a),sub(c,a))*det(sub(b,a),sub(d,a))<=0 and det(sub(d,c),sub(a,c))*det(sub(d,c),sub(b,c))<=0
def rank_bank(stats):
 E=list(itertools.combinations(range(4),2));idx={e:i for i,e in enumerate(E)};uv=(0,1);idxuv=idx[uv]
 for order in itertools.permutations(E):
    rank=dict(zip(order,range(6)));M=set();R=[]
    for i in range(4):M.add(min((e(i,j) for j in range(4) if j!=i),key=lambda x:rank[x]))
    for s in range(4):
      for t in range(4):
       if s==t:continue
       R.append(sum(1<<idx[e(s,u)] for u in range(4) if u==t or (u!=s and rank[e(u,t)]<rank[e(s,t)])))
    opt=7;dopt=7
    for mask in range(1<<6):
       if all(mask&r for r in R):
         k=mask.bit_count();opt=min(opt,k)
         if not (mask>>idxuv&1):dopt=min(dopt,k)
    stats['rank_orders']+=1;stats['rank_subsets']+=64
    if uv in M:assert dopt==7;continue
    assert dopt<=5
    if opt<dopt:
      assert max(rank[(0,2)],rank[(1,2)])>rank[uv] and max(rank[(0,3)],rank[(1,3)])>rank[uv]
      stats['bad_abstract_ranks']+=1
 assert stats['bad_abstract_ranks']==24
def run():
 rng=random.Random(61343);stats={k:0 for k in ('rank_orders','rank_subsets','bad_abstract_ranks','family_banks','generic_banks','labels','local_stocks','local_intervals','empty_circles','outside_circle_tests','gabriel_tests','external_exclusion_checks','navigation_rows','plane_pairs','third_site_checks','strict_pairs','strict_triples','strict_quadruples')}
 rank_bank(stats)
 assert local(P0)==(M0,R0,DE0)
 assert len({d2(a,b) for a,b in itertools.combinations(P0,2)})==10
 assert all(det(sub(b,a),sub(c,a)) for a,b,c in itertools.combinations(P0,3))
 assert all(circle4(a,b,c,d) for a,b,c,d in itertools.combinations(P0,4))
 ts={}
 for i,j in DE0:
    ok,lo,hi=interval(P0,i,j);assert ok
    ts[i,j]=hi-1 if lo is None else lo+1 if hi is None else (lo+hi)/2
 for m in (1,2,4,8,16,32):
   for generic in ((False,True) if m<=8 else (False,)):
    S=10**12*m if generic else 1
    P=[(S*(x+1000*i),S*y) for i in range(m) for x,y in P0];n=len(P)
    if generic:
       orig=P
       for tr in range(100):
         P=[(x+rng.randrange(-10**6,10**6),y+rng.randrange(-10**6,10**6)) for x,y in orig]
         ds=[d2(a,b) for a,b in itertools.combinations(P,2)]
         if len(set(ds))!=len(ds):continue
         if any(not det(sub(b,a),sub(c,a)) for a,b,c in itertools.combinations(P,3)):continue
         if any(not circle4(a,b,c,d) for a,b,c,d in itertools.combinations(P,4)):continue
         break
       else:raise AssertionError('generic perturbation')
       stats['generic_banks']+=1;stats['strict_pairs']+=math.comb(n,2);stats['strict_triples']+=math.comb(n,3);stats['strict_quadruples']+=math.comb(n,4)
    stats['family_banks']+=1;stats['labels']+=n
    cross={(5*i+3,5*(i+1)+1) for i in range(m-1)}
    U=cross|{(5*i+a,5*i+b) for i in range(m) for a,b in M0|FU}
    D=cross|{(5*i+a,5*i+b) for i in range(m) for a,b in M0|FD}
    assert len(U)==6*m-1 and len(D)==7*m-1
    for i in range(m):
       Q=P[5*i:5*i+5];assert local(Q)==(M0,R0,DE0)
       stats['local_stocks']+=1;stats['local_intervals']+=10
       for a,b in M0|FD:
         c,r=witness(P,5*i+a,5*i+b,ts[a,b]);stats['empty_circles']+=1
         for j,z in enumerate(P):
           if j in (5*i+a,5*i+b):continue
           assert d2(c,z)>r;stats['outside_circle_tests']+=1
       for s in range(5*i,5*i+5):
         far=min((d2(P[s],P[t]) for t in range(n) if t//5!=i),default=None)
         # For each target, every outside candidate is farther than every own point.
         if far is not None:
           assert far>max(d2(P[s],q) for q in Q);stats['external_exclusion_checks']+=1
    for a,b in cross:
      for j,z in enumerate(P):
        if j in (a,b):continue
        assert dot(sub(z,P[a]),sub(z,P[b]))>0;stats['gabriel_tests']+=1
    for G in (U,D):
      adj=[[] for s in P]
      for a,b in G:adj[a].append(b);adj[b].append(a)
      for i,s in enumerate(P):
        for j,t in enumerate(P):
          if i==j:continue
          assert any(d2(P[u],t)<d2(s,t) for u in adj[i]),(m,generic,i,j,G);stats['navigation_rows']+=1
      for a,b in G:
        for j,z in enumerate(P):
          if j in (a,b):continue
          assert det(sub(P[b],P[a]),sub(z,P[a]))!=0 or dot(sub(z,P[a]),sub(z,P[b]))>0
          stats['third_site_checks']+=1
      for x,y in itertools.combinations(sorted(G),2):
        assert not meet(P,x,y),(m,generic,x,y);stats['plane_pairs']+=1
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
