# Independent exact matrix, chain-rule and finite transfer checks.
from fractions import Fraction as F
from itertools import product
letters=[(j,e) for j in range(1,5) for e in [-1,1]]
def mul(A,B):
    return tuple(tuple(sum(A[i][k]*B[k][j] for k in range(2)) for j in range(2)) for i in range(2))
def direct(word,y):
    d=F(1)
    for j,e in reversed(word):
        den=3*j+y;d*=2/(den*den);y=2*e/den
    return y,d
def transfer(y,k):
    if k==0:return F(1)
    return sum(2/(3*j+y)**2*transfer(2*e/(3*j+y),k-1)
               for j,e in letters)
total=0
for k in range(1,5):
    U=F(0);L=F(0)
    for w in product(letters,repeat=k):
        A=((1,0),(0,1))
        for j,e in w:A=mul(A,((0,2*e),(1,3*j)))
        c,d=A[1]
        assert c>0 and d>=2*c
        M=F(2**k,(d-c)**2);m=F(2**k,(d+c)**2)
        assert M<=9*m
        U+=M;L+=m
        for x in [-1,F(-3,5),F(0),F(2,7),1]:
            y,v=direct(w,F(x))
            assert y==F(A[0][0]*x+A[0][1],c*x+d)
            assert v==F(2**k,(c*x+d)**2) and m<=v<=M
            total+=1
    assert U==transfer(F(-1),k) and L==transfer(F(1),k)
    print("depth",k,"words",len(letters)**k,"finite transfer endpoint equality")
print("Exact matrix/chain-rule checks:",total)
print("MATCH")
