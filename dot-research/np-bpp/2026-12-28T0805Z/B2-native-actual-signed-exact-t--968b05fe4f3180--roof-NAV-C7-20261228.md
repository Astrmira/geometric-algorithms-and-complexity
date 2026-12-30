# Signed exact-two projective axis quotient and integer-parity/real alias saturation

2026-12-28 NAV. Companion to actual signed exact-two-of-four real Hadamard axis coloop/cover and nonlocal component solver. Credit C7 general cross-field real/GF2/GF3 local hull and integral affine projection/SNF saturation; C7 confirms the following projective phase-cycle quotient of these symmetric six-state tuples distinct. Specialization uses activation parity of actual signed axis readouts, yields new strict dynamic coverage beyond homogeneous coloop alone. No general small residual or new raw inventory.

## 1. Exact three-state projective quotient, cycle affine chart and legal near backfill

A true signed tuple's four signed spins w_j=h_j X_j are +/-1, exactly two plus. Hadamard axes (A,B,C)=(w_1+w_j)/2, j=2,3,4: exactly one nonzero, value +/-1. Thus local six states = onehot activation vector alpha∈GF2^3 (which axis nonzero) and one phase p∈GF2 (sign bit of w_1). Extend to all EVEN PARITY signed spin patterns (eight states, including all plus/all minus) by requiring alpha_1+alpha_2+alpha_3=1 over GF2, not local at-most-one. For ordinary spin X_i=(-1)^{z_i}, signed bit s_j=z_j+eta_j with eta_j=[h_j=-1]. Define

    p=s_1,  alpha_{j-1}=1+s_1+s_j  (j=2,3,4),
    ell_1=0, ell_j=1+alpha_{j-1}  (j=2,3,4).
    z_j = p+ell_j+eta_j.

Even parity sum s=0 gives sum alpha=1, and this mapping is bijective (inverse displayed) on eight local states. For alpha onehot, exactly two signed plus/two minus, matching actual Hadamard active axis. For alpha=111, ell_{2,3,4}=0 so all four signed bits same, local count zero or4. No hidden state ambiguity.

Every genuine equality wire between occurrences (v,j),(u,k) becomes

    p_v+p_u = eta_vj+eta_uk+ell_vj(alpha_v)+ell_uk(alpha_u)

an actual affine equation. Represent tuple wire graph with parallel edge owners separately. Eliminate phase variables using a spanning forest: for each cycle basis edge outside tree, XOR around its fundamental cycle must vanish on RHS. These are actual affine linear equations on alpha (loops within a tuple require RHS0). Conversely if all cycle equations hold, choose root p per connected component and solve tree edge equations, all wire equations then exact. Include local sum alpha=1 per tuple. Thus a mechanically acquired affine GF2 chart of alpha contains true onehot target patterns, and EVERY onehot pattern in chart backfills an exact actual source spin word. This is exactly equivalent under source chart, not a relaxation claimed exact without onehot.

For arbitrary alpha in this chart, backfill p and signs exact on all actual equality wires. Only tuples alpha=111 violate signed exact-two there; each repairs by exactly two bit flips to true local menu if allsame. At max d wires per source bit and q=#such tuples, at most 2d q wire disagreements after local repairs. Prior actual positive exact-two tuple/wire gadget and cubic occurrence-cloud backfill makes every violated wire contribute exactly three zero-count physical rows, no overfull; legal W=N/3-b and D=3b<=6d q. Area N actual verified carrier. In particular minimizing alpha total selected weight n+2q in this affine chart is a meaningful nonlocal near objective, but not solved generically. Standard measured finite-group syndrome DP when residual affine equation rank small, or actual prior onehot chart backend, applies; no new generic bound, no duplicate DP theorem.

## 2. Exact integer solution-lattice mod2 image on current REAL chart

Let X ordinary spin variables, current homogeneous real chart L=ker M, M comprises actual signed local sum K, equality differences W, plus verified necessary homogeneous real rows (axis pins, signed pair aliases, etc.). Every exact sign target retained by induction. Clear rational row denominators, reduce common gcd to actual integer rows. Convert X=1-2z, z∈Z^m for integer extension; true target z∈{0,1}. Solve exact integer system

    M z = (M 1)/2

by Smith/Hermite or exact integer lattice basis. If RHS not integer, or no integer solution, exact NO. Otherwise all integer solutions z=z0+B t (integer column kernel basis B, arbitrary integer parameters). Their exact mod2 IMAGE is affine chart

    C= z0 mod2 + span_GF2(B mod2).

Both directions trivial: any integer t reduces modulo2, and any binary parameter combination lifts to actual integer solution. Not simply reducing each input row mod2 (division/saturation may yield additional relations). True sign targets included, extra integer pseudo values allowed. Complement z->1-z also an integer solution due homogeneous M, so nonempty C has allones direction. Thus no individual ordinary spin bit is constantly pinned on this target-preserving homogeneous chart; signed pair and activation pins are meaningful. If actual connected source, kernel of projection z mod2 -> alpha has exactly the common global complement direction when restricted to C: same alpha leaves only phase differences, W equality propagates by connected graph. This is elementary and optional, no general small rank.

Every z in integer solution lattice has signed integer values hX odd (not necessarily +/-1), sum0 at each tuple. Their signed half-bit s_j=(1-h_j X_j)/2 integers sum2, hence even parity modulo2; W exact gives bit wire equality. So any point of C projects to the affine phase-cycle chart of Section1. True target alpha and sign cycles retained. If C projected onto alpha has any onehot alpha, inverse phase representation gives exact source sign word (choose a lifted parity z in C / solve cycle p); not necessary to solve for an integer vector with literally zero inactive axes. For arbitrary projected alpha odd, same physical near bound by q=111. This cross-checks exact source semantics; no general low-weight code solver.

## 3. Automatic spin pair aliases and activation pins; polynomial alternating saturation

From actual C compute affine readouts z_i. If z_i+z_j constant b (GF2 normal equality), then every true Boolean target has X_i=(-1)^b X_j. Add verified homogeneous REAL row X_i-(-1)^b X_j=0 to M. This does not assert all real or integer solutions of old chart already obey it; only true sign targets. For each local axis A_{j-1}=(h_1 X_1+h_j X_j)/2, its actual parity activation linear form on integer z is

    alpha_{j-1} = ((h_1+h_j)/2 mod2) + z_1+z_j  (mod2),

since signs +/-1 reduce same modulo2. On true exact tuple alpha=onehot (axis zero vs magnitude1). If this form constant0 on C, axis zero necessary real pin. If constant1, other two axes zero necessary real pins. Optionally test exact finite onehot patterns of local alpha projection and add corresponding impossible activation zeros (same proof; projection outer). These are true activation statements without assuming arbitrary sign word valid. Use known homogeneous coloop closure (non-coloops cannot be unique active, force zeros) on enlarged actual real chart, recompute exact integer lattice and C, repeat. At any step exact target survives; rank/zero-reference contradictions exact NO. Add only independent new actual rows from pair aliases (two coefficients +/-1) and local axis pins (two signed coefficients), not arbitrary giant generated rows. Each productive round decreases dim L, at most m rounds, SNF/HNF and GF2/real elimination polynomial exact bit (fixed small coefficient row bank plus original). Pair scan O(m^2) or grouped readout dictionary. No need store exponentially many congruence constraints. This is a special activation-aware alternating real/integer parity effect of general cross-field hull, credited C7; not asserting all-prime closure new.

At fixed point, apply deterministic actual pair-cover source rounding (generic rational nonzero X, signed sums and W exact; covered local zero axis signs valid, uncovered repair<=1 with no coordinate zeros) to get physical legal D<=3d u. If no uncovered, exact solve; if below promised gap, measured true decision. Or use component/cut paid methods on enlarged chart. Exact-only new pins do NOT imply arbitrary physical legal word obeys them; no robust lower load claim. This is target-safe acquisition and constructive output.

## 4. Strict connected source where static AND coloop real closure stall but mod2 alias succeeds

For t motifs each two tuple owners, actual distinct occurrence bits with equality wires for shared phase labels a_i,b_i,c_i (one wire each between corresponding owners). The first all-plus (a,b,c,d), second (a,b,c,e) signs ++-+ imposes a+b-c+e=0. Chain a-phase between motifs through first tuple a occurrence (t-1 wires). No direct equality path between d and e, or to c; their roles distinct, max wire degree<=3. Actual connected tuple network with shared phases only for description.

Original real chart after W elimination:

    a+b+c+d=0,   a+b-c+e=0,
    b=-a-c-d,   e=2c+d.

Common a through chain, c_i,d_i free, dim2t+1. Each tuple's three axis readouts linearly independent. First axes (-(c+d)/2,(a+c)/2,(a+d)/2); second signed axes (-(c+d)/2,(a-c)/2,(a+2c+d)/2); determinant nonzero in each free triple (a,c,d), directly checked by combining equations. All readouts nonzero, no zero axis, no non-coloop, so neither static real pair cover nor dynamic real coloop closure can progress initially. Integer spin parity conversion of first row gives z_a+z_b+z_c+z_d=0 (sum signs4 half2 even), second gives z_a+z_b+z_c+z_e=1 (sum signs2 half1 odd). XOR yields z_d+z_e=1. This is a true alias of every sign target, also present in exact mod2 integer solution lattice image (necessary congruence). Add REAL d+e=0. Using e=2c+d gives d=-c,e=c,b=-a. One independent gain per motif, new dimension t+1; both local signed patterns (a,-a,c,-c) or (a,-a,-c,c) already two opposite pairs. All tuples covered; generic nonzero real vector sign gives true exact solution. Actual true target phases exist (a common +/-1 and independent c_i +/-1), all target-safe relations correct. This is strict parity-to-real gain not obtainable by initial local axis dependency: d,e are not proportional on original chart, original axis rank3 all tuples.

Counts: per motif 17 all-plus logical rows and 18 one-negative tuple rows (total35), three internal wires, chain t-1 -> m=4t-1, each five rows. R=35t+5(4t-1)=55t-5, N=21R proper connected square cubic positive physical base from actual prior compiler, exact legal D=0 backfill. No raw generation or highgirth claim. Exact real/coloop gain and parity relation symbolic for all t>=1. This is activation-aware source-specific cross-field saturation, not general GF2 onehot/NP solver.
