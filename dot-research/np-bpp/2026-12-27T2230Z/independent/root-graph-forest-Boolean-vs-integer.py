import itertools,json
R=[(0,1,2),(0,3,6),(1,4,7),(2,5,8)]
T=set()
for x in itertools.product((0,1),repeat=9):
 if all(sum(x[v] for v in r)==1 for r in R):T.add(tuple(x[3:6]))
I=set()
for a,b,c in itertools.product((0,1),repeat=3):
 x=[1,0,0,a,b,c,-a,1-b,1-c]
 assert all(sum(x[v] for v in r)==1 for r in R)
 I.add((a,b,c))
assert len(T)==7 and (1,1,1) not in T and len(I)==8
print(json.dumps({'rows':R,'Boolean_projection':sorted(T),'unbounded_integer_projection':sorted(I)},sort_keys=True))
