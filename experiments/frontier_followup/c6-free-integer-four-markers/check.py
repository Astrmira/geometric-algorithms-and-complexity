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
check('four.txt',5,4,5)
check('columns.txt',5,5,5,{(0,4)})
s={tuple(t[:2]):t[2:] for t in [list(map(int,k.split())) for k in Path('columns.txt').read_text().splitlines()[:15]]}
v=[0]*3
h=0
for a,b,w in [((0,0),(2,0),301918341),((0,0),(1,1),728102314),((2,3),(2,0),113297314),((1,4),(2,0),88827083)]:
    assert (a[1]-4*a[0])%5==0 and (b[1]-4*b[0])%5 and w>0
    for i in range(3):
        v[i]+=w*(s[b][i]-s[a][i])
        h+=w*(s[b][i]**2-s[a][i]**2)
assert v==[0]*3 and h==-1068365431334096
print('omitted query: impossibility for this layout, signed square sum',h)
