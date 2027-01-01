from itertools import product
T=[{(u+1,c+1) for u,c in product(range(3),repeat=2) if m>>(u*3+c)&1} for m in range(512) if all(not(m>>(u*3+c)&1) or all(m>>(i*3+j)&1 for i in range(u+1) for j in range(c+1)) for u,c in product(range(3),repeat=2))]
expected={(5,4):{(1,2)},(4,0):{(1,1),(2,1)},(6,5):{(1,3)},(6,2):{(1,3),(2,1)},(2,0):{(1,1),(1,2)},(7,5):{(2,2)},(5,2):{(2,1)},(8,6):{(2,2)},(8,7):{(1,3)}}
assert len(T)==20
for (i,j),v in expected.items(): assert T[j]<T[i] and T[i]-T[j]==v
print('EXACT MATCH',len(T),len(expected))
