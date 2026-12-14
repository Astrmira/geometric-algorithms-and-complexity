from itertools import combinations
E=[(0,1),(2,3)]+[(a,b) for a in (0,1) for b in (4,5,6)]+[(2,p) for p in (4,5,7)]+[(3,p) for p in (5,6,7)]+[(8,p) for p in (5,7)]
E=set(E);n=9
N=[{b if a==i else a for a,b in E if i in (a,b)} for i in range(n)]
assert all(sum((i,j) in E for i,j in combinations(V,2))<6 for V in combinations(range(n),4))
Q={};sig=set()
for a,b in combinations(range(n),2):
 W=N[a]&N[b]
 assert len(W)<=5 and all(len(N[w]&W)<=1 for w in W)
 if len(W)==5:assert sum(len(N[w]&W) for w in W)<=2
 if (a,b) in E:
  assert not any(N[w]&W for w in W)
  F={x for x in range(n) if x not in (a,b) and len(N[x]&W)>=2}
  assert all(x not in N[a]|N[b] for x in F)
  assert len(F)<=3
  if len(F)==3:
   assert not any(e in E for e in combinations(sorted(F),2))
   assert tuple(sorted(F)) not in sig; sig.add(tuple(sorted(F)))
  Q[a,b]=F
assert Q[0,1]=={2,3} and Q[2,3]=={8}
bad=[]
for ab,F in Q.items():
 for xy in combinations(sorted(F),2):
  if xy in E and Q[xy]-set(ab):
   bad.append((ab,xy,tuple(sorted(Q[xy]-set(ab)))))
assert bad==[((0,1),(2,3),(8,))]
print(f'{n} vertices, {len(E)} H edges, old filters pass, reciprocal violations = {bad}')
