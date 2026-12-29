import json,sys,itertools
import sympy as S
t=S.symbols('t')
# Run with a path to the exact public monograph witness data from experiments/cubic_seven_windows.json.
witness=json.loads(WITNESS) if 'WITNESS' in globals() else json.load(open(sys.argv[1]))
coeff=[list(map(S.Rational,c)) for c in witness['coefficients']]
P=[S.Poly(sum(c[k]*t**(k+1) for k in range(3))+c[3],t,domain='QQ') for c in coeff]
d=[c[4]-c[3] for c in coeff]; assert len(d)==7 and len(set(d))==7
ts=list(map(S.Rational,witness['times']));marks=witness['marks'];w=[list(map(int,z)) for z in witness['words']]
roots_count=ties_count=probe_count=0;isolated=[];previous=None
for slot,j in enumerate(marks):
 a,b,c,e=[ts[2*slot+k] for k in [0,1,14,15]]
 assert a<c<b<e and b-a==e-c and (previous is None or previous<a)
 previous=e;owner=w[0][j];assert owner==w[1][j]
 for layer,l,r in [(0,a,b),(1,c,e)]:
  left,right=w[layer][j-1],w[layer][j+1]
  pp=[P[i]+S.Poly(layer*d[i],t,domain='QQ') for i in range(7)]
  for k in range(7):
   if k==owner:continue
   q=pp[owner]-pp[k];qa,qb=q.eval(l),q.eval(r)
   assert qa>=0 and qb>=0 and q.eval((l+r)/2)>0;probe_count+=1
   assert (qa==0)==(k==left) and (qb==0)==(k==right)
   if qa==0:assert q.diff().eval(l)>0;ties_count+=1
   if qb==0:assert q.diff().eval(r)<0;ties_count+=1
   count=q.count_roots(l,r)
   assert count==int(qa==0)+int(qb==0),(layer,slot,k,count)
   roots_count+=1
 H,R=w[1][j-1],w[1][j+1];h=c-a
 assert d[H]>d[owner]
 F=S.Poly((P[owner]-P[H]).as_expr().subs(t,t+a)/(d[H]-d[owner]),t,domain='QQ')
 G=S.Poly((P[R]-P[owner]).as_expr().subs(t,t+b)/(d[owner]-d[R]),t,domain='QQ')
 assert F.eval(h)==G.eval(h)==1
 D=F-G
 if not D.is_zero:
  assert D.eval(h)==0
  order=0; z=D
  while z.eval(h)==0:order+=1;z=z.diff()
  isolated.append({'slot':slot,'owner':owner,'new_donors':[H,R],'difference_degree':D.degree(),'h_root_multiplicity':order})
assert len(isolated)>=1
# Mixed positive and negative displacements, both directions at one regular reference bank.
ep=S.Rational(1,10**18)
def intervals(q):return [(a,b,m) for ((a,b),m) in S.Poly(q,t,domain='QQ').intervals(eps=ep)]
def same_root(q,ref,br):
 z=S.gcd(S.Poly(q,t,domain='QQ'),S.Poly(ref,t,domain='QQ'))
 return z.degree()>0 and any(max(a,br[0])<=min(b,br[1]) for a,b,_ in intervals(z.as_expr()))
mixed=[];pairs_checked=0;exact_endpoint_roots=0;pair_root_boxes=0
for N in [5,7,9,11]:
 K=(N-1)//2;U=10*N;V=20*N;g=t*(t-U)*(t-V)
 aa=[2*j for j in range(N-1)]
 rates=[0]; pp=[S.Integer(0)]
 for j,a in enumerate(aa):
  delta=(-1)**(j//2)*10**(j//2)
  rates.append(rates[-1]-delta);pp.append(S.expand(pp[-1]+g.subs(t,t-a)))
 assert len(set(rates))==N
 eta=S.Rational(1,10**(K+2));marks=list(range(1,N-1,2))
 signs=[];records=[]
 for r in [0,V]:
  for j in marks:
   assert rates[j-1]-rates[j]==rates[j]-rates[j+1]
   v=(rates[j-1]-rates[j])*eta
   hh=[(a-r,b-r) for a,b,_ in intervals(g-v) if r-S.Rational(1,16)<a<=b<r+S.Rational(1,16)]
   assert len(hh)==1
   h0,h1=hh[0];assert h0>0 if v>0 else h1<0
   signs.append('right' if v>0 else 'left')
   records.append((r,j,h0,h1))
 for old in [True,False]:
  bank=[pp[k]+(0 if old else rates[k]*eta) for k in range(N)]
  allroots={(i,j):intervals(bank[i]-bank[j]) for i in range(N) for j in range(i)}
  for r,j,h0,h1 in records:
   L=aa[j-1]+r;R=aa[j]+r
   A=(S.Rational(L),S.Rational(L)) if old else (L+h0,L+h1)
   B=(S.Rational(R),S.Rational(R)) if old else (R+h0,R+h1)
   delta=(rates[j-1]-rates[j])*eta
   refA=t-L if old else g.subs(t,t-aa[j-1])-delta
   refB=t-R if old else g.subs(t,t-aa[j])-delta
   for k in range(N):
    if k==j:continue
    q=S.expand(bank[j]-bank[k]);assert q.subs(t,(A[1]+B[0])/2)>0;pairs_checked+=1
    for x,y,m in allroots[max(j,k),min(j,k)]:
     pair_root_boxes+=1
     if y<A[0] or x>B[1]:continue
     assert (max(x,A[0])<=min(y,A[1]) and same_root(q,refA,A)) or (max(x,B[0])<=min(y,B[1]) and same_root(q,refB,B))
     assert m==1;exact_endpoint_roots+=1
    if k==j-1:assert same_root(q,refA,A)
    if k==j+1:assert same_root(q,refB,B)
 assert len(records)==N-1 and 'left' in signs and 'right' in signs
 mixed.append({'N':N,'count':len(records),'right':signs.count('right'),'left':signs.count('left')})
print(json.dumps({'source_seven_label_marks':7,'actual_strict_mark_probes':probe_count,
'marked_pair_sturm_counts':roots_count,'simple_endpoint_ties':ties_count,'isolated_nonidentical_contact_marks':isolated,
'mixed_direction_stocks':mixed,'mixed_comparisons':pairs_checked,'mixed_pair_root_boxes':pair_root_boxes,
'mixed_exact_endpoint_gcds':exact_endpoint_roots},indent=2))
