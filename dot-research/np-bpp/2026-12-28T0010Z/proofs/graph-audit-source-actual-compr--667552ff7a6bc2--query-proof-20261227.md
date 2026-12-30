# Complete-coin direction bundles: exact compressed affine menu queries by integral flow

Abstract finite-menu theorem. This builds on the compressed old-menu evaluation and rank-drop membership result. All grouped directions and complete-coin tests are mechanically verifiable from the supplied chart. It is not a claim that arbitrary actual native charts admit such directions.

## 1. Exact evaluation matrix for any explicit old menu

Let P={p_1,…,p_m} be the nonempty old simultaneous Boolean menu, affine spanning F of dimension r. Encode affine functions by their evaluation vector b=(f(p_i))∈Q^m. The affine-evaluation map is injective with image E, a rational linear space of dimension r+1. Choose a rational matrix H with ker H=E, having m−r−1 independent rows. Choose a rational linear decoder J defined on all Q^m whose restriction to E inverts the evaluation map (obtain it from r+1 affinely independent points). Thus the complete old bank is exactly Hb=0, b∈{0,1}^m, with readout f=Jb. It is automatically integer-valued on aff_Z P.

On a supplied current affine subchart L', restrict through the actual projection y to obtain Rf, in any verified rational affine-form coordinate chart on aff_Q L'. The form includes its constant coordinate. Write C=RJ. A specific actual desired affine form g belongs to the restricted old bank iff (Hb,Cb)=(0,g), b binary. Given a specific normal subspace U rather than g, replace C by the quotient map testing homogeneous normals modulo U. This latter system describes the feasible binary evaluations whose restrictions have normal in U; if one wishes to retain the complete actual restricted form as well, keep its coordinates in an augmented output variable.

These are exact equivalences, not relaxations. Different decoders J agreeing on E yield identical bank semantics. No old-menu Boolean constraints are dropped after rank loss.

## 2. Mechanical complete-coin grouping

For a general rational column matrix A (e.g. [H;C]), clear denominators by invertible row scaling, also scaling the query right-hand side d. If the resulting d is fractional while A is integral, reject. Ignore zero columns (choose their original b_i=0). Partition nonzero integral columns by their rational one-dimensional span; this is deterministic using exact projective normalization.

For each group j choose a primitive integer direction w_j with first nonzero coordinate positive. Columns are a_i w_j with a_i nonzero integers: primitivity and Bezout ensure integrality. Set g_j=gcd_i |a_i|, v_j=g_j w_j, c_i=a_i/g_j. For each negative c_i replace b_i by 1−b_i, and for positive keep it. Consequently

    Σ_{i in j} A_i b_i = v_j (d_j + Σ_i |c_i| t_i),
    d_j=Σ_{c_i<0} c_i,    t_i∈{0,1}.

The shift v_j d_j is known. Sort the positive integers |c_i| as q_1≤…≤q_s and write S=Σ q_i. Their subset-sum set is exactly every integer in [0,S] if and only if q_1=1 and q_i≤1+Σ_{l<i}q_l for all i. Necessity: if some condition fails, prefix sum plus one is unavailable from prefix or any later coin. Sufficiency: induction, the old interval [0,T] and its translate [q_i,q_i+T] overlap or meet at adjacent integers. Reconstruction for any requested q∈[0,S] is exact reverse greed: when q exceeds the preceding total T choose the current coin and subtract it, otherwise omit it. In the former case q≥T+1≥q_i and q−q_i≤T, so the residual remains valid. This uses arithmetic polynomial in the binary bits even when S is huge.

If every group passes this verified test, the full A-image of independent binary choices is exactly

    d_0 + Σ_j v_j [0,S_j]_Z,
    d_0=Σ_j v_j d_j.

This is an exact integer zonotope image, not all integer points of its real zonotope unless further integrality applies. Every choice of integer bundle counts has explicit independent old bit backfill. If some groups fail, they may instead retain their exact subset-sum menu (via explicit listing or another exact oracle), but replacing them by intervals is generally unsound. Example coins 2,3 have gcd1 but possible sums 0,2,3,5 rather than all of 0..5. This exact failure exists already on a simplex restricted to y=(2t,3t). The gcd normalization is essential: coins 2,4 have gap in the ordinary Z interval but cover every multiple of2 in their own normalized interval.

For arbitrary P, use A=[H;C] to obtain grouped image of BOTH dependency equations and restricted affine coordinates. Impose dependency coordinate zero in the compressed query, not after an independent selection on C alone. For a query that keeps both U and full output coordinates, grouping can likewise use their joint augmented map. A grouping suitable solely for membership in a chosen U need not preserve full readout outputs; these are distinct queries. The complete-coin test, grouping, shifts, and exact bit reconstruction are polynomial in explicit matrix and menu encoding size.

## 3. Integral flow / LP query

Let V have the columns v_j after grouping. A specific image query A b=d is now equivalent to the bounded integer feasibility system

    V q=d−d_0,      0≤q_j≤S_j,     q integer.

If the actual post-normalization direction matrix V is totally unimodular in the supplied integer coordinate system, the real bounded polyhedron is integral, by the usual integral-vertex theorem for TU matrices with integral right-hand sides. For clarity, adding unit bound rows and ± equality copies preserves TU; any vertex solves a full rank square subsystem of determinant ±1 and integral right-hand side and is therefore integral. The box is bounded, so any nonempty feasible polyhedron has a vertex. A polynomial-bit exact LP feasibility/vertex computation supplies q, or proves there is no such old-bank member. Group reconstruction yields original binary b, verified on all dependency equations and the exact requested readout. One can mechanically check TU using the standard exact TU recognition algorithms, or use an explicitly verified signed incidence matrix directly. There is no claim that arbitrary rational scaling, coordinate change, augmenting dependency rows, or quotienting by U preserves TU: the matrix actually used for the query must have the certified property.

For a signed node-edge incidence matrix (possibly one vertex coordinate deleted per component) with columns e_u−e_v, bounded feasibility is ordinary capacitated transshipment. Integral capacities and supplies yield integral flow, with a standard lower-capacity shift if desired; total divergence zero is checked in each connected component. This supplies a direct graph implementation avoiding any general matrix recognizer.

If the query is only whether some bank member has a normal in supplied U, use the quotient normal map and dependency rows; if actual V there is TU, the same feasibility test applies. If a more specific actual restricted form is required, include its coordinates before grouping and test the actual enlarged V. No assertion that the simpler TU matrix automatically supports arbitrary augmented queries.

## 4. Strict noncoordinate supplied simplex carrier with binary-large capacities

Let H be any connected simple graph on n≥3 vertices, orient its edges, choose root potential t_o=0 and integer potentials t_v at all other vertices. Let L≥1 be an integer. Use r=2L|E(H)| distinct old coordinates

    y_{e,j,+}= 2^j(t_u−t_v),   y_{e,j,−}=−2^j(t_u−t_v),
    e=(u,v), j=0,…,L−1.

The old stable integer menu is the actual abstract simplex P={0,e_1,…,e_r}; its full affine integer hull is Z^r. The supplied current integer chart is the image of Z^{n−1} by this map, and is isomorphic to Z^{n−1}: if all edge differences zero, connectedness and fixed root imply all potentials zero. This is a proper rank drop because r≥2(n−1)>n−1. No claim that such a chart follows from any source constraint or preserves arbitrary old exact targets.

The old barycentric forms are λ_i(y)=y_i for i≥1 and λ_0=1−Σ_i y_i. All old Boolean affine functions are subset sums of these forms. On the current chart Σ_i y_i=0, so λ_0=1 and all other forms have zero offset. The actual signed edge direction groups have normalized coins 1,1,2,2,…,2^{L−1},2^{L−1}, and gcd1. They pass the complete-coin condition. Each edge group thus contributes any integer multiple q_e(t_u−t_v) for −S≤q_e≤S, S=2^L−1. Equivalently one can choose the positive/negative binary expansions directly. Independently choose the constant bit b_0∈{0,1}.

The actual restricted bank is precisely all affine forms

    b_0 + Σ_e q_e(t_u−t_v),  b_0∈{0,1}, q_e∈[−S,S]_Z.

In potential coordinates, the nonconstant coefficient vector is B q, with a signed incidence matrix B with root row removed. Given any actual g(t)=b+d·t, reject unless b=0 or1 and d integral; solve the bounded transshipment B q=d, then reconstruct all original simplex coefficients by signed binary expansion. This is polynomial in graph size and L, although capacity S is exponential in L. It works for arbitrary connected H, not only trees, and uses a genuinely noncoordinate family of directions (on any edge with both endpoints nonroot, a column has two nonzero opposite signs). There is no need to list the full restricted bank.

For a spanning tree T, its reduced incidence columns are independent. Vary q only on T in [−S,S] independently, set other edge counts zero; all resulting coefficient vectors are distinct. Thus there are at least (2S+1)^{n−1} distinct slopes. The finite compact network representation can be exponentially smaller than its bank, while specified membership is exactly tractable. This illustrates actual arithmetic structure, not a general algorithmic separation or a physical native carrier.

## 5. Scope

The theorem exploits verified complete denomination structure plus a verified actual integral direction matrix. Gaps in coin sums, extra old-menu dependency equations, arbitrary projection directions and non-TU matrices cannot be silently dropped. If a condition fails, this particular compressed integral backend need not decide membership; exact original enumeration or other certified procedures remain valid. There is no claim of a universal small number of groups, small integer coefficients, or general NP inclusion.
