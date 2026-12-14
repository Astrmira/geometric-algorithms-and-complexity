from math import comb
for M in range(1,2500):
    assert sum(comb(M,j) for j in range(6))<=6*M**5
n=0
for B in (0,1,4,10,100):
    A=128*(B+10)
    assert B+11-A//8 <= -3 # log2 N >= ln N
    c_den=4096
    C=A*c_den
    for d in range(16,128):
        D=2**d
        p=D-8
        t=(2*D)//5
        assert D*d <= 2**(2*d) and 2*d<=p+t
        for j in range(d):
            h=C*D*(2**j)
            assert h<=D**5 and h>=A*c_den*D*2**j
            assert 2**j*d<=D*d
            n+=1
print('VC trace checks 2499, price and threshold controls',n)
