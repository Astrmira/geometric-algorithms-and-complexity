T=[]
for m in range(512):
 if all(not(m>>(u*3+c)&1) or all(m>>(i*3+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(m)
def cells(m):return {(u+1,c+1) for u in range(3) for c in range(3) if m>>(u*3+c)&1}
assert cells(T[5]&~T[4])=={(1,2)} and cells(T[4]&~T[1])=={(2,1)} and cells(T[5]&~T[2])=={(2,1)} and cells(T[2]&~T[1])=={(1,2)} and cells(T[7]&~T[2])=={(2,1),(2,2)} and cells(T[7]&~T[5])=={(2,2)}
print('MATCH exact central six sufficient difference domains')
