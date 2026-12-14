from fractions import Fraction as F
t=F(76954,100000);b=(1-t)/3
assert b==F(3841,50000) and 10*b<1 and 3*(1-b)==F(138477,50000) and (1-b)**9<F(27,55)
p=(F(1,4),)*4;c=tuple(map(F,[-3,2,1,1]));u=min(p_i/c_i for p_i,c_i in zip(p,c) if c_i>0)
assert u==F(1,8) and tuple(x-u*y for x,y in zip(p,c))==(F(5,8),F(0),F(1,8),F(1,8))
print('exact new segment depth 3841/50000; K3 gap 138477/50000 and barycentric control')
