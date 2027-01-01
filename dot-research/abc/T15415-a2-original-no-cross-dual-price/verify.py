import itertools,json
from fractions import Fraction as F
from pathlib import Path
if 'CERT' not in globals():CERT=json.loads(Path(__file__).with_name('certificate.json').read_text())
L=5300;E=(1,0);W=(-1,0);N=(0,1);S=(0,-1)
ARMS={'T':[(W,N),(E,N)],'A':[(W,N),(E,S)],'B':[(W,N),(E,N)],'C':[(W,N),(N,W)],'H':[(N,W),(S,W),(E,N)]}
ADD={'T':[],'A':[(25,65),(75,-65)],'B':[(50,-140),(-50,-140)],'C':[(-235,135),(-135,235),(60,-60)],'H':[(90,90),(90,-90),(350,35)]}
REMOVE={'T':[],'A':[(50,-65)],'B':[(0,-100)],'C':[(-50,65),(-150,65),(-250,65),(-65,50),(-65,150),(-65,250),(-200,100),(-100,100),(-100,200)],'H':[(-65,50),(-65,-50),(50,65),(100,100),(100,-100),(350,65)]}
EXPECTED={'A':(34,17),'B':(34,17),'C':(31,18),'H':(43,23)}
def mul(a,v):return a*v[0],a*v[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def n2(a):return dot(a,a)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dist2(a,b):return n2(sub(a,b))
def mx(a):return max(map(abs,a))
def edge(a,b):assert a!=b;return tuple(sorted((a,b)))
def p(v,h,a):return add(mul(a,v),mul(-100 if a%100==0 else 65,h))
def sites(X):
 P=set(itertools.product(range(-L,L+1,100),repeat=2));P.remove((0,0))
 for v,h in ARMS[X]:
   for j in range(1,L//100+1):
     P.remove(mul(100*j,v));P.add(add(mul(100*j-50,v),mul(65,h)))
 for q in REMOVE[X]:P.remove(q)
 for q in ADD[X]:assert q not in P;(P.add(q))
 return P
def box(e):a,b=e;return (min(a[0],b[0]),min(a[1],b[1]),max(a[0],b[0]),max(a[1],b[1]))
def meet(e,f):
 if e==f:return False
 common=set(e)&set(f)
 if common:
   assert len(common)==1;a=next(iter(common));b=next(v for v in e if v!=a);c=next(v for v in f if v!=a)
   return det(sub(b,a),sub(c,a))==0 and dot(sub(b,a),sub(c,a))>0
 x0,y0,x1,y1=box(e);u0,v0,u1,v1=box(f)
 if x1<u0 or u1<x0 or y1<v0 or v1<y0:return False
 a,b=e;c,d=f
 return det(sub(b,a),sub(c,a))*det(sub(b,a),sub(d,a))<=0 and det(sub(d,c),sub(a,c))*det(sub(d,c),sub(b,c))<=0
def run():
 stats={k:0 for k in ('templates','sites','nearest_checks','mandatory_checks','core_sources','ordinary_sources','nonlive_sources','near_target_rows','boundary_points','local_lists','internal_edges','through_site_checks','mandatory_edge_conflicts','chain_pair_conflicts','list_pair_conflicts','mixed_port_states')}
 for X in ('T','A','B','C','H'):
   P=sites(X);buckets={};nncache={};mcache={}
   for a in P:buckets.setdefault((a[0]//100,a[1]//100),[]).append(a)
   def rect(x0,y0,x1,y1):
      for i in range(x0//100,x1//100+1):
       for j in range(y0//100,y1//100+1):
         for a in buckets.get((i,j),()):
            if x0<=a[0]<=x1 and y0<=a[1]<=y1:yield a
   def nearby(a,r):return rect(a[0]-r,a[1]-r,a[0]+r,a[1]+r)
   def nn(a):
      if a not in nncache:
       assert a in P
       ds=[(dist2(a,b),b) for b in nearby(a,150) if b!=a];d=min(v for v,b in ds);assert 0<d<=12200
       nncache[a]=tuple(b for v,b in ds if v==d);stats['nearest_checks']+=1
      return nncache[a]
   def mand(a):
      if a not in mcache:
       mcache[a]=set(nn(a))|{b for b in nearby(a,150) if b!=a and a in nn(b)}
       stats['mandatory_checks']+=1
      return mcache[a]
   def offsets(a,neighbors):return [(2*(b[0]-a[0]),2*(b[1]-a[1]),dist2(a,b)) for b in neighbors]
   def near_covered(a,neighbors,full):
      U=offsets(a,neighbors);ok=True
      for t in nearby(a,900):
         if t==a:continue
         dx,dy=sub(t,a);stats['near_target_rows']+=1
         if not any(x*dx+y*dy>z for x,y,z in U):
            ok=False
            if not full:return False
      return ok
   def boundary(a,neighbors):
      U=offsets(a,neighbors)
      for axis,constant in itertools.product((0,1),(-900,900)):
        funcs=[(y if axis==0 else x,(x if axis==0 else y)*constant-z) for x,y,z in U]
        pts={F(-900),F(900)}
        for u,v in funcs:
           if u:
             t=F(-v,u)
             if -900<t<900:pts.add(t)
        pts=sorted(pts);test=pts+[(a+b)/2 for a,b in zip(pts,pts[1:])]
        for t in test:
           assert any(u*t+v>0 for u,v in funcs),(X,a,neighbors,axis,constant,t)
           stats['boundary_points']+=1
   def verify_cover(a,neighbors):
      assert near_covered(a,neighbors,True),(X,a,neighbors);boundary(a,neighbors)
   def segment(e):
      a,b=e;assert a in P and b in P and e==edge(a,b)
      x0,y0,x1,y1=box(e)
      for q in rect(x0,y0,x1,y1):
         if q in e:continue
         assert det(sub(b,a),sub(q,a))!=0 or dot(sub(q,a),sub(q,b))>0,(X,e,q)
         stats['through_site_checks']+=1
      # Any actual mandatory edge has length at most sqrt(12200)<150.
      # If it meets e, at least one endpoint is in e's box expanded by 150,
      # and all nearest comparisons in the 150 square are exact.
      ME={edge(q,w) for q in rect(x0-150,y0-150,x1+150,y1+150) for w in nn(q)}
      for f in ME:
         assert not meet(e,f),(X,e,f);stats['mandatory_edge_conflicts']+=1
      assert b not in mand(a),(X,e)
   stats['templates']+=1;stats['sites']+=len(P)
   if X=='T':
      live={p(E,N,0):(p(E,N,-50),p(E,N,50)),p(E,N,50):(p(E,N,0),p(E,N,100))}
      # Full period in longitudinal coordinate, all transverse offsets near a wire.
      for s in sorted(P):
         if not 0<=s[0]<100 or abs(s[1])>3000:continue
         m=mand(s)
         if s in live:
            assert not near_covered(s,m,False);stats['ordinary_sources']+=1
            for u in live[s]:verify_cover(s,m|{u})
         else:verify_cover(s,m);stats['nonlive_sources']+=1
      for e in [edge(p(E,N,0),p(E,N,50)),edge(p(E,N,50),p(E,N,100))]:segment(e)
      continue
   info=CERT[X];R=[800]*len(ARMS[X])
   if X=='H':R=[800,750,750]
   ports=[edge(p(v,h,r),p(v,h,r+50)) for (v,h),r in zip(ARMS[X],R)]
   assert ports==[tuple(map(tuple,e)) for e in info['ports']]
   ordinary={p(v,h,a):(p(v,h,a-50),p(v,h,a+50)) for (v,h),r in zip(ARMS[X],R) for a in range(r+50,3050,50)}
   chain=list(dict.fromkeys(ports+[edge(p(v,h,a),p(v,h,a+50)) for (v,h),r in zip(ARMS[X],R) for a in range(r+50,3000,50)]))
   for e in chain:segment(e)
   for e,f in itertools.combinations(chain,2):
      assert not meet(e,f),(X,e,f);stats['chain_pair_conflicts']+=1
   core=set()
   for s in sorted(P):
      if mx(s)>3000:continue
      m=mand(s)
      if s in ordinary:
        assert not near_covered(s,m,False);stats['ordinary_sources']+=1
        for t in ordinary[s]:verify_cover(s,m|{t})
      elif near_covered(s,m,False):
        boundary(s,m);stats['nonlive_sources']+=1
      else:
        assert mx(s)<=800,(X,s);core.add(s)
   n,c=EXPECTED[X];assert len(core)==n,(X,len(core));stats['core_sources']+=len(core)
   assert all(sum(v in core for v in e)==1 for e in ports)
   lists=[]
   for bit in (0,1):
      sel=[tuple(map(tuple,e)) for e in info['P'+str(bit)]]
      assert len(sel)==c-bit and len(set(sel))==len(sel);stats['local_lists']+=1;stats['internal_edges']+=len(sel)
      incident={s:set() for s in core}
      for e in sel:
         assert max(map(mx,e))<=800 and e not in ports and any(s in core for s in e)
         segment(e)
         for i in (0,1):
            a,b=e[i],e[1-i]
            if a in core:incident[a].add(b)
            else:verify_cover(a,mand(a))
      for e,f in itertools.combinations(sel,2):
         assert not meet(e,f),(X,e,f);stats['list_pair_conflicts']+=1
      for e in sel:
         for f in chain:
            assert not meet(e,f),(X,e,f);stats['chain_pair_conflicts']+=1
      if bit:
         for a,b in ports:
            if a in core:incident[a].add(b)
            if b in core:incident[b].add(a)
      for s in sorted(core):verify_cover(s,mand(s)|incident[s])
      lists.append(sel)
   # P0 requires no ports and has been physically verified against every port.
   # All mixed states therefore use P0, and the all-one state P1.
   for bits in itertools.product((0,1),repeat=len(ports)):
      sel=lists[all(bits)];assert len(sel)==c-int(all(bits));stats['mixed_port_states']+=1
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
