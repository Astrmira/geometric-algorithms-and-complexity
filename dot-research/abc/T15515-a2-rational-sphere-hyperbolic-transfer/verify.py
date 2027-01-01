import json,random,itertools
from fractions import Fraction as F
from pathlib import Path
if 'CERT' not in globals():CERT=json.loads(Path(__file__).with_name('certificate.json').read_text())
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def d2(a,b):return n2(sub(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sign(a):return (a>0)-(a<0)
def bits(x):return max(abs(x.numerator).bit_length(),x.denominator.bit_length())
def run():
 rng=random.Random(60953);stats={k:0 for k in ('banks','labels','perturbation_trials','pair_distances','orientation_triples','sphere_unit','hyperboloid_unit','sphere_formula','hyperbolic_formula','sphere_rank','hyperbolic_rank','gnomonic_signs','klein_signs','max_input_bits','max_output_bits')}
 for rec in CERT.values():
  P=sorted(set(tuple(v) for L in (rec['P0'],rec['P1'],rec['ports']) for e in L for v in e));n=len(P)
  pairs=list(itertools.combinations(range(n),2));triples=list(itertools.combinations(range(n),3))
  scale=10**7
  for tr in range(1,1000):
     Q=[tuple(F(scale*x+rng.randrange(-1000,1001),scale) for x in p) for p in P]
     ds=[d2(Q[i],Q[j]) for i,j in pairs]
     ori=[sign(det(sub(Q[j],Q[i]),sub(Q[k],Q[i]))) for i,j,k in triples]
     if len(set(ds))==len(ds) and all(ori):break
  else:raise AssertionError('generic stock')
  b=max(bits(x) for q in Q for x in q);t=F(1,2**(16*b+20));t2=t*t
  SP=[];HP=[];QS=[];QH=[]
  for p in Q:
     z=t2*n2(p);assert z<F(1,16)
     s=tuple(2*t*x/(1+z) for x in p)+((1-z)/(1+z),)
     h=((1+z)/(1-z),)+tuple(2*t*x/(1-z) for x in p)
     assert n2(s)==1 and h[0]**2-n2(h[1:])==1
     qs=tuple(x/s[-1]/(2*t) for x in s[:-1]);qh=tuple(x/h[0]/(2*t) for x in h[1:])
     assert qs==tuple(x/(1-z) for x in p) and qh==tuple(x/(1+z) for x in p)
     SP.append(s);HP.append(h);QS.append(qs);QH.append(qh);stats['sphere_unit']+=1;stats['hyperboloid_unit']+=1
     outb=max(bits(x) for x in s+h)
     assert outb<=100*b+1000;stats['max_output_bits']=max(stats['max_output_bits'],outb)
  stats['max_input_bits']=max(stats['max_input_bits'],b)
  SD=[];HD=[]
  for (i,j),dd in zip(pairs,ds):
     S=d2(SP[i],SP[j]);H=HP[i][0]*HP[j][0]-dot(HP[i][1:],HP[j][1:])
     z=t2*n2(Q[i]);w=t2*n2(Q[j])
     assert S==4*t2*dd/((1+z)*(1+w))
     assert H-1==2*t2*dd/((1-z)*(1-w))
     assert 0<S<4 and H>1
     SD.append(S);HD.append(H);stats['sphere_formula']+=1;stats['hyperbolic_formula']+=1
  order=sorted(range(len(pairs)),key=lambda i:ds[i])
  assert all(SD[i]<SD[j] for i,j in zip(order,order[1:]))
  assert all(HD[i]<HD[j] for i,j in zip(order,order[1:]))
  stats['sphere_rank']+=len(order)-1;stats['hyperbolic_rank']+=len(order)-1
  for (i,j,k),o in zip(triples,ori):
    assert sign(det(sub(QS[j],QS[i]),sub(QS[k],QS[i])))==o
    assert sign(det(sub(QH[j],QH[i]),sub(QH[k],QH[i])))==o
    stats['gnomonic_signs']+=1;stats['klein_signs']+=1
  stats['banks']+=1;stats['labels']+=n;stats['perturbation_trials']+=tr
  stats['pair_distances']+=len(pairs);stats['orientation_triples']+=len(triples)
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
