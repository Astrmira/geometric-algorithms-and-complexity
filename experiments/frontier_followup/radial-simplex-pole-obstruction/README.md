# C7: a universal pole obstruction for the radial opposite simplex family

This is a structural obstruction to a particular route in notes/29 §3.2 and 132 C7(5), **not** a proof for arbitrary ten 3D points. Choose any affinely independent unit sites v_0,...,v_4 on S³, and any strict interior point q of their simplex. Let a_i be the second intersection with S³ of the line from v_i through q. For i≠j require the trace E_ij consisting of a_i and the three v_k with k≠i,j. There is no common stereographic pole on S³ from which all 20 traces become bounded open balls, even with the separating cap for every trace reselected after choosing the pole. This includes all regular and nonregular antipodal simplices containing the origin, and all noncentral radial opposite choices. In particular the old regular simplex and antipodes (which do realize all 20 by spherical caps) cannot give a bounded-ball solution by changing the projection pole alone.

## Proof

Write q=Σ λ_k v_k with λ_k>0 and Σ λ_k=1. Define z_i=(q−λ_i v_i)/(1−λ_i), a strict positive combination of the other four sites, hence inside the unit ball. On the ray v_i through q the points appear in order v_i, q, z_i, a_i. Thus a_i=q+τ_i(q−v_i) with τ_i>λ_i/(1−λ_i). Write c_i=1+1/τ_i, so

$$a_i=(c_i q-v_i)/(c_i-1),\qquad 1<c_i<1/\lambda_i.$$

For a pole p, write its barycentric coordinates u with Σu=1. If all u_k≥0, equality in the unit ball triangle inequality forces p to be one of the existing v_k, which is not a usable stereographic pole. Therefore choose i minimizing u_i/λ_i=−x<0. Set w_k=u_k+xλ_k so w_i=0, w_k≥0 and Σw=1+x. Choose j≠i minimizing w_j/λ_j=m among the four indices other than i.

Assume a bounded ball cuts out E_ij from the projected sites. Its inverse stereographic image is an open cap with affine score F such that F(p)<0: at the pole the score equals a strictly negative multiple of the Euclidean quadratic coefficient's magnitude after clearing the positive inverse stereographic denominator. More explicitly, with p=e_4, x=(X_1,X_2,X_3)/(1-X_4), the Euclidean score r²−||x-c||² multiplied by 1−X_4 equals (r²−||c||²)(1−X_4)+2c·X_{1:3}−(1+X_4), which takes the value −2 at p. All ten sample inequalities can be taken strict by slightly shrinking the radius, since every member originally has positive distance margin. In particular F(v_j)<0 and F(a_j)<0, hence F(q)<0 because q lies between those sites. Rescale F to F(q)=−1. Put f_k=F(v_k). Inclusion F(a_i)>0 implies f_i<−c_i; since Σλ_k f_k=−1,

$$\sum_{k\ne i}\lambda_k f_k > \lambda_i c_i-1.$$

Among the f_k with k≠i only f_j is negative, and w_j=mλ_j while all other w_k≥mλ_k. Consequently Σ_{k≠i}w_k f_k≥mΣ_{k≠i}λ_k f_k. Since F(p)=x+Σ_{k≠i}w_k f_k<0, first m>0, and then

$$m>\frac{x}{1-\lambda_i c_i}.$$

It follows that e_k=w_k−xλ_k/(1−λ_i c_i)>0 for all k≠i. Write

$$d=\frac{x\lambda_i(c_i-1)}{1-\lambda_i c_i}>0.$$

We have Σ_{k≠i}e_k=1−d>0 and

$$
p=-xq+\sum_{k\ne i}w_kv_k
 =d a_i+\sum_{k\ne i}e_kv_k.
$$

This is a strict convex combination of at least two distinct unit vectors, so ||p||<1, contradiction. Thus for every eligible pole at least one of the demanded labels is impossible. The min-ratio rule explicitly selects an impossible label from the pole without cap search. No hypothesis on cap directions, cap sizes or additional traces is used.

The witness is compatible with the earlier 19-label bounded-ball lower bound, which moved the sites away from this restricted model. We do not find an unrestricted 20-label construction or impossibility proof here.
