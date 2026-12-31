"""Deterministic saturated-chord label isolation replay from true physical chord controls."""
from pathlib import Path
import hashlib,json,itertools as I,collections
from fractions import Fraction as F
D=Path(__file__).parent
C=I.combinations
def sign(x):return (x>0)-(x<0)
def sub(a,b):return [x-y for x,y in zip(a,b)]
def ori(P,x,y,a,p):
 u,v,w=[sub(P[i],P[x])for i in (y,a,p)];q=u[0]*(v[1]*w[2]-v[2]*w[1])+u[1]*(v[2]*w[0]-v[0]*w[2])+u[2]*(v[0]*w[1]-v[1]*w[0]);assert q
 return sign(q)
def before(hb,hp,kp):return (hp>0 and hb<0)or(hp==hb and kp<0)
def cross_bits(hb,hc,hd,kc,kd):return before(hb,hc,kc)!=before(hb,hd,kd)
def alternating(A,B,O):
 a,b=sorted(O.index(x)for x in A);c,d=sorted(O.index(x)for x in B)
 return a<c<b<d or c<a<d<b
def synthetic_signs():
 # Literal full-circle rational directions, independent check of signs vs cyclic order.
 V=[F(x,10007)for x in [308,2610,5204,8497,13373,22529,51049,-324221,-38343,-19234,-11781,-7485,-4442,-1958]]
 P=[((1-t*t)/(1+t*t),2*t/(1+t*t))for t in V];n=len(P)
 s={(i,j):sign(P[i][0]*P[j][1]-P[i][1]*P[j][0])for i in range(n)for j in range(n)if i!=j};assert all(s.values())
 stats=collections.Counter();patterns=set()
 for a,b,c,d in I.permutations(range(n),4):
  bits=(s[a,b],s[a,c],s[a,d],s[b,c],s[b,d]);z=cross_bits(*bits);assert z==alternating((a,b),(c,d),list(range(n)))
  patterns.add(bits);stats['ordered_quadruples']+=1;stats['crossings']+=z
 bad=[b for b in I.product((-1,1),repeat=5)if cross_bits(*b)]
 assert len(bad)==12;stats['realized_bit_patterns']=len(patterns);stats['forbidden_minimal_assignments']=len(bad)
 return dict(stats=dict(stats),forbidden=bad)
def one(x,P):
 M={tuple(z['edge']):z for z in x['edges']};R=collections.defaultdict(set);stats=collections.Counter();out=[]
 for e,z in M.items():
  for ab in z['missing_pairs']:R[tuple(ab)].update(e)
  x0,y0=e
  for A,B in C(z['missing_pairs'],2):
   if len(set(A+B))<4:continue
   a,b=A;c,d=B
   bits=[ori(P,x0,y0,a,b),ori(P,x0,y0,a,c),ori(P,x0,y0,a,d),ori(P,x0,y0,b,c),ori(P,x0,y0,b,d)]
   assert not cross_bits(*bits) and not alternating(A,B,z['link_order'])
   stats['physical_five_bit_checks']+=1
 S={ab:r for ab,r in R.items()if len(r)==3};assert all(len(r)<=3 for r in R.values())
 stars=set();centers=collections.defaultdict(set)
 for ab,r in sorted(S.items()):
  stats['saturated_pairs']+=1
  for a in ab:
   q=tuple(sorted(r|{a}));assert q not in stars;stars.add(q);stats['private_tetrahedra']+=1
  for e in C(sorted(r),2):
   z=next(iter(r-set(e)));d=M[e];O=d['link_order'];a,b=ab;i=O.index(z);j=O.index(a);k=O.index(b)
   if d['boundary']:assert 0<i<len(O)-1 and {j,k}=={i-1,i+1}
   else:assert {j,k}=={(i-1)%len(O),(i+1)%len(O)}
   assert all(z not in p for p in d['missing_pairs']);stats['isolated_third_vertex_checks']+=1;stats['isolated_chord_comparisons']+=len(d['missing_pairs'])
   assert z not in centers[e];centers[e].add(z)
  out.append(dict(missing_pair=ab,repair_triangle=sorted(r)))
 for e,Z in centers.items():
  s=M[e];O=s['link_order'];v=len(O);stats['distinct_ear_links']+=1
  for a,b in C(Z,2):
   i,j=O.index(a),O.index(b);assert abs(i-j)!=1
   if not s['boundary']:assert abs(i-j)!=v-1
   stats['nonadjacent_ear_pairs']+=1
  assert len(Z)<=(v-1)//2 if s['boundary'] else len(Z)<=v//2
 return dict(name=x['name'],stats=dict(stats),saturated=out)
def main():
 # These are generated outputs of the preceding true-coordinate two-repair
 # packet. The entry first independently regenerates both there.
 names=['replay.json','sharp-replay.json'];expected=['14a68d5567ab6ca61bd76e1e7b7c0f4409ea2f4e02930c2a674248804aea15fd','20774b42a7c9625a4d038f2b5d89859b76dbd198e8ef69ff00c914c2c9ea83aa']
 for f,h in zip(names,expected):assert hashlib.sha256((D/f).read_bytes()).hexdigest()==h
 real=json.load(open(D/'replay.json'));P=[z['P']for z in json.load(open(D/'banks.json'))]
 for z in json.load(open(D/'sharp-replay.json'))['controls']:real.append(z['actual']);P.append(z['physical'])
 out=[one(x,p)for x,p in zip(real,P)];st=collections.Counter()
 for x in out:st.update(x['stats']);print(x['name'],x['stats'],flush=True)
 v=synthetic_signs();print('TOTAL',dict(st),'rank2 bit controls',v['stats'],flush=True)
 (D/'saturated-replay.json').write_text(json.dumps(dict(total=dict(st),controls=out,sign_formula=v),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
