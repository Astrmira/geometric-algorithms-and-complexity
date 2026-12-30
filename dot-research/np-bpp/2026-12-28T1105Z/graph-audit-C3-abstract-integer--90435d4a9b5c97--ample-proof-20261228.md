# Integer sign patterns are exactly real kernel topes, and deterministic sign acquisition without an integer witness

Pure finite-dimensional linear algebra on a verified square cubic incidence matrix. Complements C3's integer property-B sign split, exact shore XOR/pin solves and legal 4e trim. The distinction is that the sign split can be acquired directly from the homogeneous real kernel, and its entire realizable sign family is characterized when the integer affine lattice is nonempty. No generic small excess or exact shore solver.

## 1. Actual homogeneous sign split and exact lattice-tope equivalence

Let A be an actual nonempty proper square cubic incidence matrix with three ones per row and column. The particular real solution of Ax=1 is x0=(1/3)·1. Let V=ker_R A, a rational linear space. For any integer solution z of Az=1,

h=3z−1

lies in V and has every coordinate nonzero. Precisely h_i>0 iff z_i>=1, h_i<0 iff z_i<=0. Thus every integer positivity split is a strict sign orthant realized by the homogeneous real kernel.

Conversely suppose at least one integer solution z0 is available (e.g. the exact Smith/Hermite preprocessing of C3). For any strict sign vector σ∈{+1,−1}^N realized by a real h in V, the rational linear system

A h=0,  σ_i h_i>=1 for every i

is feasible: scale the original strict homogeneous direction by a sufficiently large positive scalar. Exact rational LP yields a rational h with those signs, and multiplying by a positive common denominator gives integer h'∈ker A with the same signs. Choose an integer t sufficiently large, for example t>max_i |(z0)_i| since |h'_i|>=1. Then z=z0+t h' is integer, satisfies Az=1, and every coordinate has strict sign σ. Its positive versus nonpositive pattern is the prescribed split.

Hence conditional on integer feasibility, the set of all sign patterns of integer solutions (positive/nonpositive) is exactly the set of strict real homogeneous sign topes of V. No integer magnitude bound restriction is used; exact rational LP and scaling have polynomial-bit witnesses for a fixed prescribed sign pattern in the displayed input. The theorem does not acquire an optimal tope over all sign choices, and strict topes may be numerous.

If integer feasibility fails, there is of course no true binary exact target; real sign topes can nevertheless exist. Thus the equivalence explicitly requires the nonempty integer affine lattice for the reverse direction.

## 2. Deterministic target-free full-support direction

There is no need to solve the integer affine lattice to acquire some actual property-B sign split. Compute a rational basis matrix T for V by exact Gaussian elimination, with d columns. If some row T_i is identically zero, every real solution of Ax=1 has x_i=1/3. This certifies exact Boolean NO. In particular d=0 on a nonempty inventory is handled by this case.

Otherwise every row is a nonzero rational vector. Define the one-variable moment curve

h(t)=T (1,t,t²,...,t^{d−1})^T.

For each actual coordinate i, h_i(t) is a nonzero rational polynomial of degree at most d−1. It has at most d−1 distinct rational roots. Among the N(d−1)+1 integers t=0,1,...,N(d−1) at least one avoids every coordinate root (union bound on distinct zeros), including d=1 with the sole choice t=0. Evaluate exactly and return any such h. All evaluated integers and powers have polynomial bit lengths (O(d log(Nd+1)) plus the rational basis encoding) and there are polynomially many evaluations. This is deterministic linear-algebra avoidance, with no random sign assignment or lattice search.

For any such full-support h, each actual row sums to zero and consists of three nonzero real entries. It must contain at least one positive and one negative. Thus P={i:h_i>0}, Q={i:h_i<0} is a genuine actual property-B split. Its positivity clamp b=1[P] has each row count one or two. If N divisible by3, the identity 3|P|=N+#count2 gives e=|P|−N/3>=0 integer and all C3 graph trim/shore exact and approximate arguments apply unchanged, since their premises depend only on this row split. If N is not divisible by3, exact Boolean YES already impossible by cubic incidence counting; one may handle that case first. This provides sign preprocessing even on integer-infeasible stocks, but such a stock can be rejected exactly by the stronger separate integer feasibility test.

Taking h or −h exchanges signs, so one may choose the smaller positive side. This guarantees no more than N/2 positive vertices, hence e<=N/6, but does not give a useful generic small-gap bound or exact target. If e=0 the sign clamp is itself exact, as every row already has at least one positive and total weight N/3. If e small, the earlier verified greedy trim supplies D<=4e. No claim all possible YES have a balanced or low-excess direction easily found; although a true target x itself yields homogeneous h=3x−1 with exactly N/3 positives, finding that tope is the difficult condition.

## 3. Exact orthant feasibility certificate and property-B converse failure

For prescribed σ, set B=A diag(σ). Existence of a strict kernel orthant is equivalent to existence of u with Bu=0,u>=1. This is a rational LP. By the elementary Farkas alternative applied to u=1+v, v>=0, it is infeasible exactly when there is a y with B^T y>=0 and B^T y nonzero: the Farkas strict separating inequality for Bv=−B1 says y^T(−B1)<0, equivalent to the nonnegative vector B^T y having strictly positive sum. Conversely such a vector has positive inner product with every u>=1, contradicting Bu=0. Thus the exact obstruction is a rowspace vector A^T y nonnegative after the prescribed sign flips and nonzero. Both conditions have polynomial-bit rational witnesses. This is the standard subspace alternative, not a graph-colorability equivalence.

A property-B split need not be a realized strict orthant even on an actual integer-feasible true YES stock. Consider six materials r0,r1,a,b,c,d and six actual rows:

(r0,a,b), (r0,b,c), (r0,c,a),
(r1,d,a), (r1,d,b), (r1,d,c).

They are proper distinct triples, each material degree3, connected. Selecting r0,r1 and no others is a true exact target (and integer affine solution). The partition with positive set {r1,a,b} and negative set {r0,c,d} is property-B: each of the three r0 rows has at least one of a,b positive and r0 negative; each r1 row has r1 positive and d negative. Nevertheless every homogeneous solution forces h_a=h_b=h_c, by subtracting the first three equations. Hence it cannot have a,b positive and c negative. The prescribed property-B split is not a tope and, by §1, cannot arise from any integer solution's positivity clamp. An explicit counterexample to any inference that rowwise no-monochromatic coloring suffices for integer-realizable sign acquisition.

## 4. Scope

The moment-curve algorithm acquires one feasible actual sign split on every stock that passes the necessary nonzero-kernel-normal check, without requiring a supplied integer solution. The tope equivalence relates all possible integer sign assignments to real hyperplane arrangement cells, permitting separate measured enumeration or decomposition algorithms only when their parameters are verified. The exact orthant LP tests a prescribed pattern, not all patterns efficiently. No generic small excess, easy minimization of positive side size, one-shore exact solvability, or complexity-class implication is claimed. The six-row counterexample is a pure explicit proper cubic control, not a new random stock or highgirth assertion.
