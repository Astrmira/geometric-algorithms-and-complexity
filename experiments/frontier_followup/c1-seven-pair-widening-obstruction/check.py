def rot(x):return [x[i:]+x[:i] for i in range(3)]
P=rot((0,3,3))+rot((3,1,1))
Q=rot((0,4,4))+rot((5,1,1))
def test(v):return {j for j,x in enumerate(P+Q) if all(y<=z for y,z in zip(x,v))}
for i in range(6):
    assert test(list(map(max,zip(P[i],Q[i]))))=={i,i+6}
    assert test(list(map(max,zip(*P,Q[i]))))==set(range(6))|{i+6}
count=0
for a in range(8):
 for b in range(a+4,a+10):
  for c in range(b+4,b+10):
   D=c+3
   L=[(h,(2*i)<<(h-4),0) for h in (b,c) for i in range(7)]
   for i in range(7):
    s=(2*i)<<(D-4)
    for j,E in [(a,{i,i+7}),(b,set(range(7))|{i+7}),(c,set(range(14)))]:
        assert {k for k,(h,x,y) in enumerate(L) if x%2==y%2==0 and (x>>j)==(s>>(D-max(h-j,0)))}==E
        count+=14
print("six-pair sharpness passed; widened incidence checks",count)
