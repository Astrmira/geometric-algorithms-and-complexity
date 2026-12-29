import json,sys,itertools
from fractions import Fraction as F
D=json.loads(DATA) if 'DATA' in globals() else json.load(open(sys.argv[1]))
NEG=json.loads(NEGDATA) if 'NEGDATA' in globals() else json.load(open(sys.argv[2]))
S=D['denominator'];P=D['sites'];assert S==10**11 and len(P)==len(set(map(tuple,P)))==21 and all(len(v)==3 for v in P)
seen=set();checks=0;least=None;robust={h:None for h in [F(1,100000),F(1,10000),F(1,5000),F(1,2000)]}
def keep(i,j):return {i,7+j,14+4*(i+j)%7}
for i,j,*C,R in D['rows']:
 assert len(C)==3 and R>0 and (i,j) not in seen and 0<=i<7 and 0<=j<7
 seen.add((i,j))
 for k,p in enumerate(P):
  v=[a-b for a,b in zip(p,C)];d=sum(x*x for x in v)
  slack=R-d if k in keep(i,j) else d-R;assert slack>0
  least=slack if least is None else min(least,slack);checks+=1
  for h,l in robust.items():
   z=slack-2*S*h*sum(abs(x)for x in v)-3*S*S*h*h
   robust[h]=z if l is None else min(l,z)
assert len(seen)==D['count']==48 and checks==D['exact_checks']==1008 and str(least)==D['min_slack']
tied=set()
for row in NEG:
 i,j=row['query'];terms=row['terms'];tied.add((i,j));weights=[F(w)for a,b,w in terms]
 assert len(terms)==4 and all(w>0 for w in weights) and sum(weights)==1
 pos=[F(0)]*3;const=F(0)
 for (a,b,_),w in zip(terms,weights):
  assert a in keep(i,j) and b not in keep(i,j) and 0<=b<21
  for d in range(3):pos[d]+=w*(P[b][d]-P[a][d])
  const+=w*(sum(x*x for x in P[b])-sum(x*x for x in P[a]))
 assert pos==[0,0,0] and const<0 and str(const)==row['weighted_difference']
assert seen|tied==set(itertools.product(range(7),repeat=2)) and not seen&tied
print(json.dumps({'count':len(seen),'exact_checks':checks,'min_integer_slack':str(least),'missing_queries':sorted(map(list,tied)),'margin_after_independent_coordinate_error':{str(h):str(l)for h,l in robust.items()}},indent=2))
