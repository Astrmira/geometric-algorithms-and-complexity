from fractions import Fraction as F
assert F(18,512)<F(1,20)
assert 2*(64+8+F(8,7))<150
assert F(15,16)**2-F(1,400)>F(4,5)
assert F(15,64)*(F(15,8)-F(1,4))>F(38,100)
for z in [F(1,8),F(78)]:
    assert F(15,4)*z/(z+F(8,7))**2>=F(1,22)
assert F(21,22)*F(15,16)**2<F(24,25)*(F(15,16)**2-F(1,400))
assert F(49,50)**575<F(1,100000)
assert F(4,5)*8**14>25*65536*200000
for d in (13,599,600,840,1000):
    M=1<<d
    m=d-1
    R=list(range(m-2,4,-1))
    assert len(R)==d-7
    for i in R:
        end=M//2**(i+1)
        assert end< M//2**i
        assert 3*2**(i+1)<M
print("PASS Cantor spacing, release loss, near/far budgets and roster depths 13,599,600,840,1000")
