"""Independent physical witnesses for all nonempty subsets of angular cross-pair unlockers."""
from fractions import Fraction as F
from pathlib import Path
import math,itertools as I,json,collections
from shell import sphere,sub,dot,cross
from core import mask,det,facets
D=Path(__file__).parent
C=I.combinations
def strict_direction(rows):
 rays=[];u=[0,0,0]
 for i,j in C(range(len(rows)),2):
  w=cross(rows[i],rows[j])
  if not any(w):continue
  z=[dot(w,r)for r in rows]
  if all(v>=0 for v in z):u=[a+b for a,b in zip(u,w)];rays.append([i,j,1])
  elif all(v<=0 for v in z):u=[a-b for a,b in zip(u,w)];rays.append([i,j,-1])
 assert min(dot(u,r)for r in rows)>0
 g=math.gcd(*u);u=[v//g for v in u];return u,rays
def run():
 B=json.load(open(D/'input.json'));A=json.load(open(D/'replay.json'));O=[];tot=collections.Counter()
 for x,V in zip(B,A['controls']):
  P=[tuple(F(a)*F(x['r'][i//8])for a in sphere(*v))for i,v in enumerate(x['parameters'])]
  scale=math.lcm(*(p.denominator for v in P for p in v));P=[tuple(int(x*scale)for x in p)for p in P];n=len(P)
  radius=[dot(P[0],P[0]),dot(P[8],P[8])];assert radius[1]>radius[0]
  E=set(map(tuple,V['cross']));Y=set(V['mixed_traces']);Z=set(V['mixed_triangles']);F0=[]
  for layer in (range(8),range(8,16)):
   H=facets(P,list(layer));Fs=[]
   for f in H:
    t=tuple(i for i in layer if dot(f[:3],P[i])==f[3]);assert len(t)==3;Fs.append(t)
   F0.append(set(Fs))
  stats=collections.Counter();bank=[]
  for q in V['absent']:
   a,b=q['pair'];U=q['unlockers'];J=q['competitors'];W=[sub(P[a if i<8 else b],P[i])for i in J]
   if not U:continue
   fullmask=mask(U);R=[]
   for k in range(1,len(U)+1):
    for S in C(U,k):
     rows=[tuple((-1 if i in S else 1)*v for v in r)for i,r in zip(J,W)]
     u,rays=strict_direction(rows);p=[dot(u,x)for x in P]
     assert all(((dot(u,r)<0)==(i in S)) and dot(u,r)!=0 for i,r in zip(J,W))
     stats['directions']+=1;stats['strict_direction_comparisons']+=len(J)
     traces=[]
     for f,g in I.product((0,1),repeat=2):
      T=set(S)|({a}if f else set())|({b}if g else set());th=[]
      for group in (range(8),range(8,16)):
       L=[p[i]for i in group if i in T];H=[p[i]for i in group if i not in T];assert H
       t=F(max(H)+min(L),2)if L else F(max(H)+1)
       if L:assert max(H)<t<min(L)
       th.append(t)
      c=F(th[1]-th[0],radius[1]-radius[0]);z=c*radius[0]-th[0]
      assert all(((p[i]+z-c*dot(P[i],P[i])>0)==(i in T)) and p[i]+z-c*dot(P[i],P[i])!=0 for i in range(n));stats['signed_trace_comparisons']+=n
      stats['all_shadow_traces']+=1;stats['ordinary' if c>0 else 'exterior' if c<0 else 'halfspace']+=1
      if len(T)==2 and any(i<8 for i in T)and any(i>=8 for i in T):assert tuple(sorted(T))in E
      if len(T)==3 and any(i<8 for i in T)and any(i>=8 for i in T):assert mask(T)in Y
      traces.append(dict(trace=mask(T),c=str(c),constant=str(z)))
     if k==2:
      i,j=S
      if i//8==j//8:
       anchor=a if i<8 else b;other=b if i<8 else a;f=tuple(sorted((anchor,i,j)))
       assert f in F0[i//8];assert mask((i,j,other))in Z
       stats['same_side_facet_face']+=1
      else:
       assert tuple(sorted((i,j)))in E and mask((a,i,j))in Z and mask((i,b,j))in Z
       stats['opposite_rectangle']+=1
     R.append(dict(reversed=list(S),direction=u,compatible_extreme_rays=rays,trace_coefficients=traces))
   bank.append(dict(pair=[a,b],unlockers=U,subsets=R))
  tot.update(stats);print(x['name'],dict(sorted(stats.items())),flush=True);O.append(dict(name=x['name'],stats=dict(stats),witnesses=bank))
 print('TOTAL',dict(sorted(tot.items())),flush=True)
 (D/'reversal-replay.json').write_text(json.dumps(dict(controls=O,total=dict(tot)),indent=2,sort_keys=True))
if __name__=='__main__':run()
