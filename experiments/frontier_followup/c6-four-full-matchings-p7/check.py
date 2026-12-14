from pathlib import Path
def check(f,p,m,b,skip=set()):
 rows=[tuple(map(int,line.split())) for line in Path(f).read_text().splitlines()]
 n=2*p+m
 S={v[:2]:v[2:] for v in rows[:n]}
 Q={v[:2]:v[2:] for v in rows[n:]}
 assert len(rows)==n+p*b-len(skip) and len(S)==len(set(S.values()))==n
 assert all(len(w)==3 for w in S.values()) and all(0<=x<3 and 0<=y<p for x,y in S)
 assert all((x,i) in S for i in range(p) for x in (0,2))
 assert set(Q)=={(c,j) for c in range(p) for j in range(b)}-skip
 gap=[];ts=set()
 for (c,j),(a,d,e,r) in Q.items():
    assert r>0
    hits=[]
    for (x,y),(X,Y,Z) in S.items():
        h=(y==(c+j*x)%p)
        v=(X-a)**2+(Y-d)**2+(Z-e)**2-r
        gap.append(-v if h else v)
        if h:hits.append((x,y))
    if len(hits)==3:ts.add(tuple(hits))
 assert min(gap)>0 and len(ts)==m*b-len(skip)>n
 assert max(len(set(A)&set(B)) for A in ts for B in ts if A!=B)<=1
 print(f,'sites',n,'queries',len(Q),'triple demand',len(ts),'signs',len(gap),'min squared gap',min(gap))
check('four.txt',7,4,7)
S={(x,y):(a,b,c) for x,y,a,b,c in (map(int,l.split()) for l in Path('four.txt').read_text().splitlines()[:18])}
assert {y for x,y in S if x==1}=={2,3,4,5}
for (x,y),(a,b,c) in S.items():
    assert S[x,-y%7]==(-a,-b,c)
    assert S[2-x,y]==(a,-b,-c)
print('Klein half-turns hold on the full site set')
