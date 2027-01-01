# 269. Uniform perturbation stability of the typical-query saddle obstruction

This addendum to 268 proves that its actual-ball obstruction is not a fragile equality artifact. On the same base-eight reverse-bit stock, arbitrary independently chosen perturbations of every physical point at a uniform small multiple of the relevant scale 8^(-L) leave the identical error lower bound. No regularity, lattice or saddle relation is required of the perturbed points. The result still concerns a small neighborhood of the specific raw/fixed-affine architecture, not arbitrary re-embeddings.

## 1. Statement

Use the notation N=2^n, 6<=L<=n, G=n-L+1, signed digital target T(q), M disjoint blocks and s good blocks from 268. There is a universal constant c0>0 (the proof permits c0=10^-61) such that, for any distinct perturbed labelled points p'_w with

    max_w ||p'_w - (X_w,Y_w,X_wY_w)||_infinity <= c0 8^(-L),

every actual ordinary ball B, open or closed, has

    | (B∩P') symmetric-difference T(q) | >= s 2^(n-L)/32.           (1)

All query targets retain their original binary labels; there is no assumption that the perturbed stock still admits a physical shell realizing T(q). The same expectation and high-probability typical-query bounds as in 268 consequently hold. In particular a single stock of arbitrary address-dependent corrugations of amplitude at most c0 8^(-n) obeys (1) simultaneously at every growing level. For any one fixed invertible affine image of the original stock, there exists c(M)>0 and L0(M) such that the same statements hold for L>=L0 and arbitrary physical perturbations of size c(M)8^(-L) around that image.

A stronger anisotropic sufficient condition is local: in every good block/filler hybrid baseline and its designated word list, write the actual changes relative to its fixed original baseline through the affine inverse formula (5) of 268. If the perturbation of each of the resulting coordinates (U,V,W) is at most 10^-60, the same distinct-error counting argument proves (1). The perturbed W need not equal UV. This local form explicitly accommodates scale anisotropy. The ordinary global amplitude condition above is a convenient uniform sufficient condition.

## 2. Normalize the full physical lift, not a symmetric restriction

For one local good-block/filler list, use its fixed original baseline, scales alpha,beta and invertible shear/sign matrix from 268. Express physical points as p=p*+M_*diag(alpha,beta,alpha beta) Z, where Z=(U,V,W), and incorporate a fixed global affine transformation into M_* if present. Write the positive-definite unscaled form Q_*=M_*^T M_* and

    A=Q11 alpha², B=Q22 beta², a=A+B>0,
    t=A/a,
    d=2Q12 alpha beta/a,
    h1=2Q13 alpha² beta/a, h2=2Q23 alpha beta²/a,
    h3=Q33 alpha² beta²/a.

The full normalized physical lifted feature is f=(U,V,W,q), where

    q=t U²+(1-t)V²+d(UV-W)+h1 UW+h2 VW+h3 W².                    (2)

Even for perturbed Z, this is exactly the true squared physical displacement divided by a, minus dW. Hence on every labelled point, for arbitrary actual ball center/radius, the ball power is an affine linear expression in f; conversely affine separation in the full f-space is a necessary condition for strict ball separation. This formula is important: the UV-W term vanishes on the original saddle but must not silently be discarded for perturbed physical points.

We have 0<t<1 and |d|<=1 from positive definiteness and the arithmetic-geometric mean inequality. In the raw geometry at L>=6, and eventually uniformly over all baselines for any fixed affine image, the bounds

    |h1|, |h2|, h3 <= 1/100,    h3>=0                          (3)

hold by the estimates in 268. The compact box allowing even t=0 or 1 will provide uniform quantitative bounds. The normalized feature map (2) is considered on that entire box, whether each parameter tuple is physically realizable or only a limit.

## 3. Strictly positive convex weights on all eleven designated labels

Use the five original desired labels indexed by r=-2,-1,0,1,2, and the six original excluded labels C,C',Z0 with their reflected partners, all precisely as in 268. Put v=8^(-G), W*=(1+v)². On original lists W=UV. Reflection r↦G-r swaps U,V, so averaging paired features f gives the same moments used in 268. In (2) the average q is one half of the 268 Qsym minus W; the parameters there are gamma=h1+h2 and eta=2h3. These identities hold even at t=0 or 1.

In the full compact parameter box (3), the strict moment bracket from 268 still holds: its middle expression lies in (8-0.82,14+0.82), its lower chord is below 6, and its upper chord exceeds 22. Both chords are positive, and the upper chord is less than 40. Let theta in (0,1) be the interpolation weight of the upper chord yielding exact equality of all four normalized physical features between the positive and negative mixtures, after equally splitting each nontrivial reflection pair. Then theta>1/40 and 1-theta>7/40.

The excluded weights before splitting are (1-lambda)(1-1/16),(1-lambda)/16,lambda, with 3/25<lambda<3/20. The desired low chord places fraction u/(S_B-S_A) on the B pair, the upper places u/(S_F-S_A) on the F pair, where 1/3<u<1/2, 6<S_B-S_A<8 and 62<S_F-S_A<73. After pairing and chord interpolation, each of the five desired labels and each of the six excluded labels has weight at least m=1/20000. For the smallest potentially relevant F weight use theta/2 times u/(S_F-S_A)>1/(80*219)>m. The other weights exceed m by larger margins; A's weight is at least 1-(1/2)/6. Thus their convex hulls meet at a point with uniformly positive weights on all listed labels, not merely on selected faces.

The strict moment estimates extend to v=0 by the very same rational bounds from 268. This endpoint need not correspond to a finite stock; it controls the uniform limit.

## 4. Full affine rank and a uniform interior ball in the convex difference

The five desired original normalized labels have

    U=(1+v)8^e, V=(1+v)8^(-e), W=W*,
       e=-2,-1,0,1,2.

In the hyperplane W=W* their q coordinate is tU²+(1-t)(W*)²/U² plus an affine linear expression in U,V. Multiplying a hypothesized affine relation in (U,V,q) by U² gives a polynomial of degree at most four with five distinct roots. Its degree-four and degree-zero coefficients force the q coefficient to vanish for every 0<=t<=1, and then all remaining coefficients vanish. Thus their affine span is exactly the full three-dimensional hyperplane W=W*. Any excluded singleton has W=v !=W*, yielding full four-dimensional affine span of the union. This already proves qualitative robust overlap by compactness; we now give explicit conservative bounds so no effective margin is hidden.

For four of the sorted desired U values u_1<u_2<u_3<u_4, subtract the affine part of q in (U,V) and multiply each row of (1,U,V,q) by U². The determinant is, up to a fixed sign,

    W* product_{i<j}(u_j-u_i)
       [t product_i u_i - (1-t)(W*)²] / product_i u_i².

This follows by expanding the last column into tU^4 and (1-t)(W*)², and recognizing two Vandermonde determinants; their relative sign is negative. For the smallest four e the product is (W*)²/64, and for the largest four it is 64(W*)². If t<=1/2 choose the former; if t>=1/2 choose the latter. The absolute bracket is at least (W*)²/4. Every pair gap is at least 7/64, each U is at most 72, and W*>=1. Consequently a four-row determinant of (1,U,V,q) has absolute value at least

    D=(7/64)^6/(4*72^8) > 0.                                   (4)

Add any one original excluded singleton and reinsert W as a column. The five-row determinant of (1,U,V,W,q) has absolute value at least D, because the first four W are W*, and W*-v=1+v+v²>=1.

All four feature coordinates of the union have absolute value less than 10000 under (3): the original U and V are at most 73, W<=9, and UV-W=0. Take the four difference vectors from any one reference row of those five affinely independent rows. Their 4-by-4 matrix has determinant absolute value >=D and entries bounded by H=20000. Its largest singular value is at most 4H, so its smallest is at least D/(4H)^3. For any unit vector a the width of the projected union of the eleven features is therefore at least

    w0=D/[2(4H)^3],                                          (5)

since some one of the four row differences has scalar projection at least half the smallest singular value in absolute value.

Let K+ and K- be the convex hulls of the five desired and six excluded normalized features. Their positive convex weights from section 3 give a common projection mean mu in every direction a. In particular their projection intervals overlap. The support of the convex difference K+-K- is

    h(a)=max_{K+} a·x - min_{K-} a·y
         >= m(width(K+ in direction a)+width(K- in direction a))
         >= m width(K+ union K- in direction a) >= m w0.

For the first inequality the maximum positive minus mean is at least m times the positive width (the minimum label has weight >=m); the mean minus minimum negative similarly uses the maximum negative label. Overlapping intervals justify the second inequality, even if one is contained in the other. Therefore K+-K- contains the closed Euclidean ball of radius m w0 about zero, by the halfspace characterization of a compact convex body. This establishes genuine interior overlap margin in the full four-dimensional lifted feature space.

## 5. Perturbations and physical conclusion

If every actual local Z coordinate changes from its original value by at most delta<=1 in infinity norm, each new coordinate lies in |U|,|V|<=74, |W|<=10. The derivatives of (2) on this box and all parameters in (3), |d|<=1, 0<=t<=1 obey the crude bounds

    |∂q/∂U|, |∂q/∂V| < 223,   |∂q/∂W| < 3.

Thus each full feature f changes in Euclidean norm by less than 1000 delta. Supports of the two convex hulls vary by at most this amount, so every unit-direction support of their convex difference remains at least m w0-2000 delta. Taking delta=10^-60 makes this strictly positive by (4),(5) and the explicit m,H. Consequently zero is interior to the perturbed convex difference. Equivalently the perturbed desired and excluded hulls meet, ruling out any strict affine separator in the true normalized physical lifted space, and hence any ordinary ball correctly classifying this entire local list. Finite open/closed trace strictification as in 268 applies also to the perturbed distinct labels.

For raw base-eight points M_* has bounded inverse infinity operator norm <=2, and alpha,beta<=1, so every physical perturbation of infinity norm <=10^-61 alpha beta yields coordinate perturbation <=2*10^-61<delta. Since alpha beta=8^-L, the bound in section 1 suffices for every baseline, filler and split block simultaneously. For a fixed global invertible affine image M, the uniform bound on ||(M M_*)^-1||_infinity gives a corresponding positive physical amplitude c(M)8^-L. The normalization coefficients then lie in (3) for all sufficiently large L by the same fixed positive-definite bounds from 268. These constants do not depend on n, query, block, filler or the particular independently perturbed labels.

Finally the entire binary good-block/filler proof of 268 is unchanged: each local list forces an erroneous true binary incidence; labels from different fillers of the same block are disjoint and each label participates in at most two blocks. This proves (1) and all prior uniform-query conclusions. No inference is made about larger anisotropic movements or a completely different physical embedding.

The native check verifies determinant formula and full affine rank at both t endpoints, explicit uniform mixture weights, and actual exact convex-intersection certificates after independently perturbing all normalized coordinates of all eleven labels (including UV != W). The analytical width bound, rather than the sampled perturbations, proves the uniform theorem.
