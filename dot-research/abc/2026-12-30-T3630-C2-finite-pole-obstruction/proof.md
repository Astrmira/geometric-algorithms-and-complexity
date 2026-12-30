# A true collapsing rank-one mean-height family requires unboundedly many fixed opposite-pole threshold charts if all given witnesses are to be covered

This is a specific obstruction to extending the new opposite-pole threshold theorem by a finite menu of fixed physical poles. It is **not** a strong-net lower bound; in fact the actual heavy ranges below have a common single-label transversal. The obstruction remains even if the fixed menu is chosen after seeing the whole actual stock and all its given original query witnesses.

## 1. Genuine collapsing system and labeled sphere stock

Fix orthonormal physical spatial directions $e_1,e_2,e_3,n$. Let $0<s<1/16$ be a rational parameter tending to zero, and
\[
                  r=\frac{2s}{1+s^2},\qquad
                  d=\frac{1-s^2}{1+s^2},\qquad r^2+d^2=1.
\]
The actual affine plane is $n\cdot x=d$, with intersection a genuine sphere of radius r. Its local poles are $x_\pm=d n\pm r e_3$. In homogeneous physical coordinates put
\[
 J_0=(1,x_+),\quad J_1=(0,2r e_1),\quad
 J_2=(0,2r e_2),\quad J_3=(1,x_-).
\]
Use $\mathrm{sym}(a,b)=ab^{\mathsf T}+ba^{\mathsf T}$ and the actual four-dimensional evaluation complement
\[
 W=\operatorname{span}\{W_0,W_1,W_2,W_3\},\quad
 W_0=J_0J_0^{\mathsf T},\quad W_1=\mathrm{sym}(J_0,J_1),
 \quad W_2=\mathrm{sym}(J_0,J_2),\quad
 W_3=\mathrm{sym}(J_0,J_3)+J_1J_1^{\mathsf T}.
\]
This is exactly a fixed normalized exceptional rank-one four-space pushed to the collapsing physical plane sphere (the zero-error specialization of T2060's construction). The columns J are independent for r>0, and the four scalar pivot matrices are independent, hence W has rank four. Each displayed matrix lies in the correct sphere-restriction hyperplane: the first two respective tangent derivatives have zero relation, and for $W_3$ the Lorentz form of $\mathrm{sym}(J_0,J_3)$ contributes $-4r^2$ while $J_1J_1^{\mathsf T}$ contributes $4r^2$. All first columns lie in the genuine affine first-column space of the plane and have rank four, so the unique affine row is the intended collapsing plane. For example before choosing another orientation the rescaled independent generators
\[
          W_0,\quad W_1/(2r),\quad W_2/(2r),
                         \quad (W_3-2W_0)/(-2r)
\]
tend to the complete first jet at $(1,n)$, since $J_3-J_0=(0,-2r e_3)$ and $J_1J_1^{\mathsf T}=O(r^2)$. Thus this really is a full-first-jet limiting family, not an unrelated abstract height stock.

For fixed $a=1/16$ let the actual stock consist of rational plane-sphere points
\[
       x(u)=dn+r\,\frac{2u e_1+(1-u^2)e_3}{1+u^2},
                            \quad a\le u\le 2a.               \tag{1}
\]
Take $s=2^{-L}$, step $h=s/4$, and all keys $u_i=a+i h$ in this fixed interval, so $N=1+2^{L-2}=\Theta(1/r)$. Every key gives a distinct actual label; all lie exactly on the physical S³ sphere and plane. These are actual stereographic labels with $v=w=0$ in T2060's scaled chart, not substituted projected values.

## 2. The actual ten-equation mean residual is small enough

Let $X=(1,x)$ with $X=(J_0+u J_1+u^2 J_3)/(1+u^2)$. Expanding its numerator evaluation gives
\[
 (1+u^2)^2 XX^{\mathsf T}
   =W_0+u W_1+u^2 W_3
       +u^3\mathrm{sym}(J_1,J_3)+u^4 J_3J_3^{\mathsf T}.
\]
The respective true W approximation to the last two terms is $u^3W_1+u^4(W_3-W_0)$. Let $P=J_3-J_0$ (norm 2r). The exact numerator error is
\[
                 u^3\mathrm{sym}(J_1,P)
                            +u^4(PP^{\mathsf T}-J_1J_1^{\mathsf T}).
\]
In particular the physical Frobenius residual, defined by distance of the original $XX^{\mathsf T}$ to W rather than declared to be a normalized-coordinate noise,
satisfies
\[
       \delta_W(x(u))\le8r^2 u^3+8r^2 u^4
                  \le9r^2(1/8)^3<r^2/32                       \tag{2}
\]
for the entire stock. We used $\|J_1\|=\|P\|=2r$ and the true positive denominator at least one. The constants are independent of r, s, N and precision. The ten orthonormal quadratic restrictions exist as the orthogonal complement of W inside the fourteen-dimensional actual sphere-restriction hyperplane; their joint quadratic residual is exactly this distance in Frobenius norm.

## 3. Many distinct heavy original transverse witnesses at a common margin

Use the one fixed, genuine unit spatial normal $n_q=e_1$ for every query. It is entirely transverse to the collapsing plane normal n; its tangential norm/r is $1/r\to\infty$. Its actual stock scores before thresholding are
\[
                        v_i=r\,\frac{2u_i}{1+u_i^2}.
\]
The normalized scalar function $2u/(1+u^2)$ has derivative greater than one on the entire key interval $[1/16,1/8]$. Hence neighboring scores are strictly increasing and differ by at least $r h\ge r^2/8$, since $r\le2s$ and $h=s/4$. For $i=0,1,\ldots,\lfloor N/2\rfloor-1$, choose the true physical threshold
\[
                          k_i=(v_i+v_{i+1})/2 .
\]
These original tests have the strictly separated, distinct actual suffix traces consisting of keys after $u_i$. Every one contains at least half of the stock, and each has actual absolute margin at least $r^2/16$. Use the common physical margin $\gamma=r^2/32$; (2) gives the even stronger individual residual bound $\delta_i<\gamma$, and in particular the bare mean hypothesis. There are $\Theta(N)=\Theta(1/r)$ distinct such heavy actual query witnesses. Their threshold values differ successively by at least $r^2/8$. At the chosen original opposite pole $x_-$ they are bounded open-ball traces because $n_q\cdot x_-=0<k_i$; the actual sphere chart preserves their original signs.

The family is deliberately simple: choosing the label with largest u hits every heavy trace. Thus nothing here proves a lower bound on strong nets.

## 4. A fixed pole covers only a constant number of distinct given thresholds

In the recent projective opposite-pole chart result, any chosen physical opposite pole p of the small plane sphere can cover a given original witness only if
\[
                       |n_q\cdot p-k_i|\le K_*r^2
\]
for its fixed constant $K_*$. It suffices even to allow p to be *any* point in R⁴: its real value $n_q\cdot p$ is one scalar, so the threshold condition allows only an interval of length $2K_*r^2$ among the k_i. Since these are spaced by at least $r^2/8$, one fixed pole covers at most $\lfloor16K_*\rfloor+1$ of these distinct thresholds. Thus if a method demands that every given heavy witness satisfy this opposite-pole criterion at some member of a fixed pole menu, then its menu size must be at least
\[
                       \frac{\lfloor N/2\rfloor}
                            {\lfloor16K_*\rfloor+1}
                  =\Omega_{K_*}(1/r).                         \tag{3}
\]
This applies to menus specially optimized for the actual stock and family as well as preselected menus. Allowing finitely many pole frames for each pole location does not change the threshold's one scalar value. The same spacing obstruction holds for covering any specified positive fraction of these original witnesses.

In particular, the preceding strictly proved opposite-pole subclass, or any earlier result using finitely many fixed projective origins, cannot be turned into a full-transverse linear theorem solely by claiming a bounded pole menu covers every original witness with a uniform coefficient constant. The example does not preclude choosing different allowed witnesses which realize the same trace, covering only representative ranges by packing, a carefully analyzed query-dependent projection family, or exploiting the actual simple structure of these suffix ranges. Such an independent complexity or hitting argument would be needed.

## Exact replay

The exact rational replay checks six genuine moving rank-four physical spaces (24 rank, plane and full-first-jet basis checks each), 5,466 actual S³ labels, 90 exact numerator identities and independent true Frobenius Gram residuals with the claimed upper witness. It checks 5,460 adjacent-score gaps, 2,730 distinct heavy actual thresholds with 5,460 endpoint-margin inequalities, 2,730 actual positive-radius bounded balls and 10,914 ball-power identities and representative actual signs. A further 10,920 exact sliding interval checks determine the maximum number of thresholds covered by any real interval of width $2K_*r^2$, which is stronger than restricting its center to the value of an actual pole. At the largest tested stock N=4,097 there are 2,048 distinct heavy suffix thresholds; for K_*=1,2,4,8 the maximum per pole is 9,17,33,66, respectively, requiring at least 228,121,63,32 fixed poles to cover the given witnesses. All these ranges share a single-label net. The asymptotic obstruction follows from (3), not extrapolation of the controls.
