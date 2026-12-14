from itertools import product
R=range(8)
for i,j in product(R,repeat=2):
    d=14-i-j
    assert 0<=d<=14 and 2*i+2*d==2*(14-j)
    assert 2*i+d==14+i-j and abs(i-j)<=7
count=0
for p in [11,13,17,19,23,29,31]:
    for h in range(1,p):
        for x in [0,1,p-1]:
            y=(p-1-h*x)%p
            A=[(y+2*h*i)%p for i in R]
            B=[(y+2*h*(14-j))%p for j in R]
            assert len(set(A))==len(set(B))==8
            for i,j in product(R,repeat=2):
                d=14-i-j;c=(A[i]-x*d)%p
                assert (c+x*d)%p==A[i] and (c+(x+2*h)*d)%p==B[j]
                assert ((c+(x+h)*d)%p==(y+14*h)%p)==(i==j)
                count+=1
print('modular query checks',count)
# Rows relative to r: 0 max<=r, 1 straddles r with max>r,
# 2 min>r. Columns all have min<−r; 1 means max>−r.
n=0
for rows in product(range(3),repeat=6):
    if rows.count(2)>1 or rows.count(1)>2: continue
    for cols in product(range(2),repeat=6):
        if sum(cols)>2:continue
        n+=1
        assert any(not a and not b for a,b in zip(rows,cols))
print('six-index interval profiles',n,'survivors 0')
