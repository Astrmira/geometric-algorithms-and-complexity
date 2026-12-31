"""Independent exact equality cone and per-facet charges on previous angular replay."""
import itertools as I,math,json,collections
from fractions import Fraction as F
from pathlib import Path
from shell import sphere,sub,cross,dot
from core import det
D=Path(__file__).parent
def coeff(B,r):
 # B rows are basis vectors. Solve r=sum c_i B_i via replacing respective rows.
 z=det(B);assert z
 c=[F(det([r if j==i else v for j,v in enumerate(B)]),z)for i in range(3)]
 assert all(sum(w*b[j]for w,b in zip(c,B))==r[j]for j in range(3))
 return c
def run():
 A=json.load(open(D/'input.json'));R=json.load(open(D/'replay.json'))
 Z=[];total=0;checks=0
 for x,V in zip(A,R['controls']):
  P=[tuple(F(a)*F(x['r'][i//8])for a in sphere(*v))for i,v in enumerate(x['parameters'])];charges={};records=[];strong=0
  scale=math.lcm(*(a.denominator for p in P for a in p));P=[tuple(int(a*scale)for a in p)for p in P]
  for a in range(8):
   for b in range(8,16):
    # Strong GP for all rank-three competitor systems, not only equality cases.
    J=[i for i in range(16)if i not in (a,b)]
    M=[sub(P[a if i<8 else b],P[i])for i in J]
    for K in I.combinations(range(len(M)),3):
     assert det([M[i]for i in K]);strong+=1
  for q in V['absent']:
   W=q['unlockers']
   if len(W)!=3:continue
   a,b=q['pair'];left=[i for i in W if i<8];right=[i for i in W if i>=8];assert sorted(map(len,(left,right)))==[1,2]
   if len(left)==2:
    side=0;anchor=a;neighbor=b;edge=right[0];tri=left
   else:
    side=1;anchor=b;neighbor=a;edge=left[0];tri=right
   B=[sub(P[anchor],P[i])for i in tri]+[sub(P[neighbor],P[edge])]
   C0={};
   for i in q['competitors']:
    if i in W:continue
    w=sub(P[a if i<8 else b],P[i]);c=coeff(B,w);assert max(c)<0;checks+=3;C0[i]=list(map(str,c))
   facet=tuple(sorted([anchor,*tri]));normal=cross(*B[:2]);z=dot(normal,B[-1]);assert z
   if z<0:normal=tuple(-u for u in normal)
   A0=list(range(8*side,8*side+8));B0=list(range(8*(1-side),8*(1-side)+8))
   h=dot(normal,P[anchor]);assert all(dot(normal,P[i])==h if i in facet else dot(normal,P[i])>h for i in A0)
   outward=tuple(-u for u in normal);assert dot(outward,P[edge])>dot(outward,P[neighbor]) and all(dot(outward,P[neighbor])>dot(outward,P[i])for i in B0 if i not in (edge,neighbor))
   assert (side,facet) not in charges;charges[side,facet]=[a,b]
   # Independent projection barycentric check: subtract w1 coefficient from displacement.
   projected={}
   for i in A0:
    if i in facet:continue
    c=coeff(B,sub(P[i],P[anchor]));assert min(c)>0
    p=[P[i][j]-c[2]*B[-1][j]for j in range(3)];bc=[1+c[0]+c[1],-c[0],-c[1]]
    assert all(sum(t*P[k][j]for t,k in zip(bc,[anchor,*tri]))==p[j]for j in range(3))
    assert bc[0]>1 and max(bc[1:])<0;projected[i]=list(map(str,bc))
   records.append(dict(pair=[a,b],charge_side=side,facet=facet,anchor=anchor,opposite_first=edge,opposite_second=neighbor,negative_basis_coefficients=C0,outward=list(map(str,outward)),projected_barycentric=projected))
  total+=len(records);cnt=[sum(r['charge_side']==i for r in records)for i in range(2)]
  print(x['name'],'strong GP',strong,'three unlocker charges',cnt,flush=True)
  Z.append(dict(name=x['name'],strong_gp=strong,charges=records,counts=cnt))
 print('TOTAL',total,'strict negative coeff',checks,flush=True)
 (D/'charge-replay.json').write_text(json.dumps(dict(controls=Z,total=total,strict_negative_coefficients=checks),indent=2,sort_keys=True))
if __name__=='__main__':run()
