from random import Random
R=Random(77)
def run(labels,D):
    ranks=sorted(set(b for w,a,b in labels))
    L=len(ranks); B=64**(L+2); C=B**(D+1); Q=C*C*64**L
    def loc(w): return sum(int(v)*B**(D-i) for i,v in enumerate(w))
    cnt=0
    for w,a,b in labels:
        h=B**(D-len(w)); br=ranks.index(b)+1
        x=4*h*h*64**(L-br); y=(loc(w)-h)*(Q//C)
        for t in range(2**D):
            z=bin(t+2**D)[3:]
            dy=y-loc(z)*(Q//C)
            neg=x*x+dy*dy
            for u in range(L+1):
                power=2*x*64**u*Q-neg
                assert power and (power>0)==(z.startswith(w) and br<=u)
                cnt+=1
    return cnt
D=6
random=[(bin(R.randrange(1,2**(D+1)))[3:],R.randrange(10),R.randrange(13)) for _ in range(95)]
print("arbitrary ordered disk controls",run(random,D))
M=1<<D
rows=[(bin(j+2**i)[3:],u,-u-2**i+1) for i in range(D+1) for j in range(0,2**i,2) for u in range(0,M,2**(i+1))]
assert len(rows)==M*(D+3)//4
print("even roster controls",run(rows,D))
