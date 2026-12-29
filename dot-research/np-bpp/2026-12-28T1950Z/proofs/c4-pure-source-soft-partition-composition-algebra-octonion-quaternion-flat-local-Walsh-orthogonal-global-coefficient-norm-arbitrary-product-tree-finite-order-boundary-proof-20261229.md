# Source soft partition through quaternion and octonion composition algebras

A pure exact representation, with no generic contraction evaluator. Unlike a purely formal complex phase weighting, every local Fourier profile has the same norm, while the full original coefficient L2 is preserved exactly.

## 1. Explicit composition algebra and automorphism

Use quaternion basis u_a=i^(a_1)j^(a_2), a in GF(2)^2. Products are u_a u_b=(-1)^(a1 b1+a2 b2+a2 b1)u_(a+b); u_0=1, other basis elements imaginary. Conjugation fixes 1 and negates the other units. Quaternion Euclidean squared norm is multiplicative, by conjugation reversing product and a abar=||a||². Real part of a product is cyclically invariant (Re(ab)=Re(ba), associativity).

Construct octonions as quaternion pairs:
(a,b)(c,d)=(ac-dbar b, da+b cbar), conjugation (a,b)bar=(abar,-b), squared norm |a|²+|b|². Expanding the two squared norms, the cross terms -2 Re(ac bbar d) and +2 Re(da c bbar) cancel by quaternion cyclic invariance. Hence octonion squared norm is multiplicative. Also z zbar=||z||²·1 directly from the formula. This does NOT make octonion multiplication associative. Fix any binary tree on the ordered factors (each local factor appears exactly once); its product map is real multilinear because every multiplication is bilinear, and its norm is the product of the factor norms by induction. Parenthesization may change the vector value but cannot change its norm.

Index the eight orthonormal units e_a by GF(2)^3, taking (u_(a1,a2),0) for a3=0 and (0,u_(a1,a2)) for a3=1. The four multiplication cases in the displayed pair formula give e_a e_b=±e_(a+b). The seven nonidentity units are pure imaginary. Thus for each y the diagonal sign map D_y(e_a)=(-1)^(a dot y)e_a preserves multiplication exactly on every pair of basis vectors and therefore on the whole algebra by bilinearity. It is an orthogonal involutive automorphism. For quaternions the corresponding GF(2)^2 action is given by inner conjugations by the four Pauli/quaternion units, up to their central signs. No analogous inner-conjugation claim is needed for octonions.

## 2. All ternary OR clauses, including signs

Consider n Boolean variables and m clauses, each on three distinct material variables. Let b_i in GF(2)^3 be the unique bad local word of clause i (literal signs included). Let s in [0,1], t=s², E(x)=number of bad clauses. Define the **actual octonion local amplitude** for local word u by
f_i(u)=s e_0 if u=b_i, else e_(u+b_i).
For a full source assignment x, let A(x) be the fixed binary-tree octonion product of all f_i(x restricted to i). Exactly ||A(x)||²=s^(2E(x))=t^E(x). In particular the vector-valued coefficient norm squared equals the original positive scalar soft partition Z_t=sum_x t^E(x). At s=0 the amplitudes of bad assignments are exactly zero, and all true assignments have norm 1. There is no replacement of the target norm by a relaxation.

Use unnormalized Walsh transform over each local incidence triple:
F_i(y)=sum_u (-1)^(y dot u) f_i(u)
=(-1)^(y dot b_i) D_y(s e_0+sum_(a nonzero) e_a).
Therefore every F_i(y) has identical squared norm s²+7, even for s=0. Crucially the sign action D_y is an actual algebra automorphism. Norm equality does not say the vectors are independent, collinear or interchangeable.

For the full vector-valued Walsh transform ahat(h)=sum_x (-1)^(h dot x) A(x), Parseval componentwise gives sum_h ||ahat(h)||²=2^n Z_t. Write y for all 3m incidence bits and partial(y)_v for their XOR at variable v. There is an exact hidden-chart contraction
ahat(h)=2^(n-3m) sum_(y: partial(y)=h) ProductTree(F_i(y_i)).
To see it, expand each F_i using bilinearity of the same fixed product tree. Summing incidence bits y in the affine fiber factors over variables, kills any list of local words inconsistent on the incidences of one variable, and for a consistent list contributes 2^(d_v-1)(-1)^(h_v x_v) for each variable of positive occurrence degree d_v. For degree zero, h_v must be zero and the original x_v sum contributes a factor 2; the same displayed formula holds (empty affine fiber otherwise). Equivalently apply unnormalized H on both ends of every incidence, variable COPY including readout leg becomes 2 times even parity signature, and each edge inversion contributes 1/2. Product parenthesization is preserved, and all real COPY factors commute as scalars. For random readout fields, sum over h with product_v G_(v,h_v), or directly use product_v G_(v,partial(y)_v) in the incidence contraction. This is exact but may still require an exponentially large sum.

## 3. NAE clauses and quaternion version

When every clause is complement-symmetric (not-all-equal on three signed literals), local quotient coordinates u=(x_1+x_3,x_2+x_3) in GF(2)^2 have one bad quotient mode b_i. Use quaternion amplitudes s at that mode and i,j,k at the other three mode differences. Norm multiplicativity again yields exactly Z_t. The unnormalized three-bit incidence Walsh transform is zero for odd total y parity, and for even y is
2 (-1)^((y_1,y_2) dot b_i) D_(y_1,y_2)(s+i+j+k).
Nonzero local Fourier profiles thus have squared norm 4(s²+3). Hidden chart includes ordinary even parity at each clause as well as variable parity constraints. Same full Walsh contraction and Parseval identity apply. This particular complement-symmetric source also admits scalar matchgate/Ising representations; the composition-algebra flattening itself is different.

If desired, the bounded-uniform signed multilinear log-small-ball bridge extends to these 4- or 8-dimensional coefficient vectors by evaluating all scalar coordinates: the largest scalar coefficient-norm squared is at least 1/8 of the vector norm squared, and a constant-size union of upper second-moment bounds plus the lower log bound for that largest coordinate gives an O(n) log estimate from the largest absolute scalar contraction. Alternatively add a constant-size independent Gaussian projection block. The exact source lower norm bound and coefficient magnitude <=2^n (unnormalized Walsh) give polynomial-bit fields/precision as before. This is CONDITIONAL on evaluating the vector contraction, not accomplished by flat local norms.

## 4. Finite group or finite Moufang loop shortcut is not automatic

Let d=4 or 8 and Q_y=D_y(s e_0+sum_(a nonzero)e_a)/sqrt(s²+d-1), omitting the external linear source-offset sign. All Q_y have norm 1. For distinct y,z, direct orthonormality and character summation give
Re(Q_y conjugate(Q_z))=(s²-1)/(s²+d-1).
For rational s² in [0,1), this rational number lies strictly between -1/2 and 0. A unit quaternion or octonion U=a+v (v pure imaginary) has v²=-||v||², so real span{1,v} is an associative complex-like algebra (or a real line for v=0). Consequently its powers are ordinary rotations with real part cos(theta)=a. If it had finite order, 2a would be a rational algebraic integer and hence integer: this also follows directly because the monic integer recurrence P_0(X)=2,P_1(X)=X,P_(j+1)=X P_j-P_(j-1) gives P_k(2a)=2 for the finite order k. This contradicts -1<2a<0.

Any finite set of unit elements closed under multiplication and conjugation containing all Q_y would contain Q_y conjugate(Q_z) and all its powers, an impossibility. This argument uses only the one-unit associative complex span; no unjustified associativity among arbitrary octonions. Thus a finite group (quaternion) or finite unit Moufang-loop (octonion) representation by these actual Q_y does not follow at low temperature. At s²=1 the obstruction disappears, but no useful low-temperature result follows. This does not exclude other encodings, projective approximations, or special finite algebra backends.

For contrast, with one forbidden quotient mode and three unit good modes at s=0, a complex scalar length-four row tensor cannot have all four Walsh magnitudes equal: flat Walsh magnitude forces each nonidentity translated autocorrelation sum zero. Because one coordinate is zero, each such autocorrelation is twice the real inner product of a distinct pair of the three nonzero complex entries. Thus the three unit vectors would be mutually orthogonal in R², impossible. Composition-algebra dimension genuinely adds a norm-preserving flattening unavailable to scalar complex phases. Flat local norms alone do not remove global interference.

## 5. Exact integer replay

The companion code implements signed XOR multiplication tables directly from quaternion/Cayley-Dickson basis cases. It tests 720 exact norm/conjugate identities, 2,160 automorphism identities, and 240 local flat Walsh profiles over quaternion and octonion modes, multiple bad offsets, and scaled amplitudes (bad 0,1,4; good 4). It additionally checks pair inner products. Explicit nonassociativity: (e1 e2)e4=e7 while e1(e2 e4)=-e7, same norm. On two fixed local ternary clause families with (n,m)=(4,3),(6,4), each of OR/NAE, bad amplitude 0 or 1 versus good amplitude 4, left-associated or balanced product tree, independently evaluate every original vector coefficient and full Walsh transform; separately enumerate every incidence profile and contract row transforms. All 640 vector coefficient equalities with scale 2^(3m-n) and all Parseval/norm identities pass exactly. Integer weights represent s=0 or 1/4 after common per-row scaling. No external input, no generic contraction evaluator or complexity containment.
