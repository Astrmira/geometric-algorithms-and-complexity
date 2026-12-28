import itertools,json,hashlib
labels='x0 x1 y0 y1 z0 z1 w0 w1 e0 e1 e2 e3'.split()
A=[('x0','y0','z0'),('x1','y1','z1'),('w0','e0','e1'),('w1','e2','e3')]
B=[('y0','w0','w1'),('y1','x0','e0'),('z0','x1','e1'),('z1','e2','e3')]
C=[('x0','x1','e0'),('y0','y1','e1'),('z0','z1','e2'),('w0','w1','e3')]
rows=A+B+C
assert len(set(tuple(sorted(r)) for r in rows))==12
assert all(len(set(r))==3 for r in rows)
assert all(sum(t in r for r in P)==1 for P in (A,B,C) for t in labels)
profile=[]
for x,y,z,w in itertools.product((0,1),repeat=4):
 p=dict(zip(labels,[x,1-x,y,1-y,z,1-z,w,1-w,0,0,0,0])); t=[sum(p[v] for v in R) for R in rows]
 assert t[8:]==[1]*4 and sum(p.values())==4
 d=sum(abs(a-1) for a in t);D=sum(a%2==0 for a in t)
 fA0=-(1-x)*int(y or z);fA1=-x*int((1-y) or (1-z));fB0=-(1-y);fB1=-x*y;fB2=-(1-x)*(1-z)
 assert fA0+fA1+fB0+fB1+fB2==-2+y*z and d==4+2*y*z
 profile.append(dict(phase=[x,y,z,w],row_counts=t,Dabs=d,D=D,negative_factors=[fA0,fA1,fB0,fB1,fB2]))
exact=[]
for bits in itertools.product((0,1),repeat=12):
 p=dict(zip(labels,bits))
 if all(sum(p[v] for v in R)==1 for R in rows):exact.append([t for t in labels if p[t]])
print(json.dumps(dict(rows=rows,labels=labels,profiles=profile,actual_exact_words=exact),sort_keys=True,separators=(',',':')))
