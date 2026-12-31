from random import Random
from fractions import Fraction as F
rng=Random(4912);stocks=swaps=wraps=0
for n in range(4,35):
    for d in [F(0),F(1,4),F(1,2),F(3,4),F(1)]:
        for j in range(30):
            e=[rng.randrange(-int(20*d),int(20*d)+1) for _ in range(n)]
            x=[20*i+v for i,v in enumerate(e)];P=20*n
            if len({v%P for v in x})<n:continue
            inv=[i for i in range(n) if x[i]>(x[i+1] if i<n-1 else x[0]+P)]
            assert all((i+1)%n not in inv for i in inv)
            y=x[:]
            for i in inv:
                if i<n-1:y[i],y[i+1]=x[i+1],x[i]
                else:y[i],y[0]=x[0]+P,x[i]-P;wraps+=1
            assert all(abs(y[i]-20*i)<=20*d for i in range(n))
            assert all(y[i]<y[i+1] for i in range(n-1)) and y[-1]<y[0]+P
            assert {v%P for v in x}=={v%P for v in y}
            stocks+=1;swaps+=len(inv)
print("Exact distinct stocks",stocks,"adjacent swaps",swaps,"wrap swaps",wraps)
print("MATCH")
