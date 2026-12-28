# Fixed-dual affine retraction synthesis by coefficient quotient, common isotropic directions and a strict oblique actual control

2026-12-28, C3. Companion to exact global polynomial relation-space retractions (22,364 bytes). For quadratic relation space Q, besides fixed-v synthesis (unknown dual u,b linear), solve the complementary fixed-u,b search for unknown translation v: exact coefficient quotient yields linear prefilter plus a measured true quadratic system, or entirely linear on a measured common totally isotropic direction subspace. Strict small actual connected N63 positive conditional chart: same nonexact reference has no coordinate pin mask preserving existence, but an oblique affine rank1 retraction certified by original row polynomial span maps targets safely. One honest abstract logical obstruction to every affine rank1 retraction for a nondegenerate quadratic zero set. No physical claim about that abstract obstruction. No raw, no generic small residual rank. Credit C4 exact actual quadratic Gauss-count/polar methods, earlier C3 affine finite difference and B4/NAV global map work; C4/NAV adjacent general maps not this fixed-dual coefficient quotient.

## 1. Exact complementary fixed-dual search, unknown v

Let independent phase x∈GF2^d parametrize an actual affine odd chart, and Q⊆P_2 coefficient space of squarefree degree≤2 polynomials, all necessary exact-target equations, containing original actual target q_r. Thus common Boolean zero set exactly true targets on this chart. As before use measured partial Q invariant condition sufficient for target-locus preservation; if Q full all valid degree-two identities, necessary too for affine maps.

Given measured NONZERO dual linear form u and bit b, write l(x)=u(x)+b. Seek unknown primal translation direction v such that affine rank-one retraction

       R(x)=x+v l(x),       u(v)=1,

preserves Q. From previous exact finite difference identity, condition is l D_v f∈Q for each basis f. Since actual f quadratic,

       D_v f(x)=B_f(v,x)+c_f(v),   c_f(v)=f(v)+f(0),

where B_f its alternating polar, fixed bilinear map, c_f true degree≤2 polynomial in v. This equality as Boolean functions includes affine linear/constant terms; compute coefficients squarefree exactly.

Use actual coefficient quotient E=P_2/Q, with bars denoting true residue classes, obtained by exact GF2 elimination. Include every degree≤2 monomial needed for products l·B_f (zero columns if absent from Q). Desired invariance is precisely

       overline{ l·B_f(v,x) } + c_f(v) bar l =0       in E.     (1)

For FIXED l, the first term is a LINEAR map in unknown v, with coefficients computed by actual product reduction in x. Project further onto E/<bar l>. Every (1) gives only linear constraints on v, since scalar times bar l disappears. Solve their simultaneous system plus u(v)=1 by actual GF2 Gaussian; can also add any measured linear candidate-direction constraints. If inconsistent, no such Q-invariant retraction for this fixed dual/bit. If bar l=0, no residual constraint: these linear conditions exactly (1). (If l itself already in Q, true targets have l=0 anyway; partial-space invariance still checked as stated.)

If bar l≠0, choose actual linear functional τ on E with τ(bar l)=1 (Gaussian). After the prefilter, first term belongs to span bar l for all remaining v. Therefore (1) is equivalent exactly to the scalar quadratic equation

       c_f(v)+ τ(overline{ l·B_f(v,x) })=0                    (2)

for each f basis, no omitted other coordinates. Parameterize the prefilter affine solution space by independent bits, substitute into (2) squarefree, eliminate linear redundancies and affine equations. This is a VERIFIED necessary and sufficient residual GF2 quadratic system on direction bits for the fixed-u,b Q-invariance search. It is not a general efficient quadratic solver: if a measured small number q of independent residual equations, use prior exact C4 Gauss-count and conditional backfill (2^q poly), or other verified quadratic backend. Otherwise honest UNKNOWN under cap. Any found v satisfies u(v)=1 nonzero, actual R idempotent with image u=b, maps every true target to another true target. Thus can reduce phase dimension preserving existence; failure of map search never exact-target NO. This complements fixed-v unknown-dual fully linear search; broad direction discovery without enumerating all possible v, conditional residual rank.

For prescribed independent dual forms u_i and offsets b_i, simultaneous commuting bank acquisition adds fixed linear biorthogonality conditions u_i(v_j)=δ_ij to the individual searches for each v_j. Each unknown v_j system separately solved as above using its prescribed dual and all cross constraints; no coupling of unknown quadratic systems across directions, because all u_i fixed. If all solved, v_j independent automatically, maps commute, joint affine retraction preserves target existence and image codimension t. If failed/cap, no claim other bank impossible. No generic large bank.

## 2. Measured common totally isotropic direction space -> completely linear fixed-dual oracle

Let W⊆GF2^d be any verified measured LINEAR subspace with B_f(v,w)=0 for ALL v,w∈W and f∈Q (suffices basis f and basis vectors of W). Then for each f, c_f restricted to W is linear (c_f(0)=0; c_f(v+w)=c_f(v)+c_f(w)+B_f(v,w)). Thus D_v f=B_f(v,x)+c_f(v) is linear in v on W in the polynomial coefficient space. For fixed u,b, conditions (1) and u(v)=1 become entirely linear on coefficients of v in basis W, no quadratic residual. Same for fixed-dual banks with biorthogonality constraints. This can find directions of large actual material-change support, not limited to ≤2 sparse toggle directions.

Mechanically acquire an inclusion-maximal common isotropic W by starting zero, maintaining basis, solve linear equations B_f(v,w)=0 for all basis f,w and choose independent v outside current W if available. Alternating B_f ensures self-pair zero; extending by such v retains common isotropy. Repeat at most d, polynomial Gaussian. Termination means no single outside vector extends W, hence inclusion maximal, not necessarily maximum dimension. Can start from a supplied verified W0 or use any measured candidates. No generic large common isotropic W, nor guarantee resulting fixed-dual map succeeds. C4 common isotropic/polar geometry prior; application to exact existence-retraction oracle here distinct from direct quadratic feasibility.

## 3. Strict small actual oblique retraction succeeds at a NONexact reference where all coordinate masks fail

Build actual positive proper logical source on material labels x,barx,t,z,a,B,c with three distinct rows

       (x,barx,t), (z,barx,a), (x,B,c).

All labels in each true row distinct, logical incidence connected, occurrences max2. Work in verified conditional odd branch selected t=0 (may be one branch of actual phase search; NO claim all actual exact targets have t=0). Row parity imposes barx=1+x, a=x+z, c=1+x+B over GF2, so true branch independent phase coordinates x,z,B. Reparameterize y=B+z (invertible on these 3 bits). Exact row1 always count1; second true row count-three indicator

       q1=z(1+x),

third q2=x(y+z) because B=y+z. Thus exact target relation is precisely z=xy: if x=0 then q1 forces z=0, q2 vanishes; if x=1 then q1 vanishes, q2 forces z=y. Four exact phases in (x,y,z) coordinates:

       000,010,100,111.

Apply actual connected proper square cubic 21-fold occurrence-cloud as previously verified (N0=63 real physical rows/materials). In the t=0 branch all clone values equal under parity, logical chart above exact. If additionally take the actual canonical private selected p_g=0, q_g=1−logical selected bit (affine true parity rechart, safe existence within given t=0 branch by earlier private retractions), get the EXACT three-bit affine native subchart with physical equality rows always exact, payload q1,q2 true threefold repetitions. Hence all four target modes true exact physical words, verified rowwise by explicit formulas, and no other target in THIS chart. This is analytic actual positive control, no raw. 

Choose measured NONexact phase reference (x,y,z)=(0,0,1). No nonempty coordinate pin subset to corresponding reference values preserves target locus: 
- if z pinned1, target 000 maps to phase001 (x,y remain0 regardless other pins), impossible;
- if z unpinned and any x or y pinned0, target111 maps to 011,101,or001, impossible.
Thus even simultaneous coordinate masks unavailable at this reference, regardless of measured/full Q.

However take v=e_y (toggle only y), dual u=x+y+z, b=1. Reference001 satisfies u=1, so same nonexact reference lies in image. D_v q1=0 and D_v q2=x. Then

       (u+1) D_v q2 = (x+y+z+1)x
                    = x²+xy+xz+x = xy+xz = q2

in squarefree Boolean ring. Hence Q=span{q1,q2} invariant exactly by earlier linear condition, also actual physical row equation span (equality rows identically zero within branch/canonical chart). R maps (x,y,z) to (x,1+x+z,z). It fixes target010,100,111 (u=1), sends target000 to010, all target rows therefore still exact. Image affine plane u=1 dimension2, contains nonexact reference, preserving existence. No coordinate mask at that reference can achieve even one safe drop; this oblique affine map achieves one, not all-target contraction. Fixed dual synthesis (or fixed v previous oracle) can find it by measured linear/quadratic conditions, no target supplied. This strict control does NOT claim no other coordinate reference could work or arbitrary physical branch solved.

## 4. Honest algebraic boundary: nondegenerate quadratic zero set has NO affine rank-one safe retraction

A logical zero-set example, not claimed actual native direct phase chart. Let q on GF2^{2m}, m≥2, be any quadratic polynomial with nondegenerate alternating polar B. Target S={x:q(x)=0} nonempty (below proof also exhibits targets). We prove for EVERY nonzero v no affine rank-one pin retraction x↦x+v(u(x)+b), u(v)=1, preserves S, even allowing complete true identity space and arbitrary u,b.

Choose w with B(v,w)=1 by nondegeneracy. Then span(v,w) a nondegenerate two-dimensional plane, direct B-orthogonal complement U nondegenerate of dimension 2m−2≥2. Write x=t v+s w+z, z∈U, t,s bits. D_v q(x)=B(v,x)+q(v)+q(0)=s+q(v)+q(0). Put s=s0=1+q(v)+q(0), so D_v q=1. On this slab

       q(t v+s0 w+z)= t + q(s0 w+z)

because derivative along v is one. For every z∈U exactly one of two choices t yields target, t=q(s0 w+z). The paired point x+v NOT target. Thus any target-preserving rank-one retraction along v MUST fix every one of these unmatched target points (cannot send to its non-target partner). Its image hyperplane u=b must contain them all. Since u(v)=1,

       q(s0 w+z)+s0 u(w)+u(z)=b     for EVERY z∈U.

This would make the function z↦q(s0w+z) affine linear on U, contradicting its nondegenerate polar B|U (dimension≥2, nonzero). Therefore no such rank-one affine target retraction exists. This is an impossibility of a representation/mechanism, not NP hardness, not claim no other safe higher-codimension map: a constant map to a known target always preserves S. Nor claim this pure high-rank quadratic zero set is directly realized as a native odd phase chart without auxiliary constraints (native original q polar rank≤2). It emphasizes need for genuinely nonlinear or simultaneous non-rank-one mechanisms beyond any complete affine retraction search.

The fixed-dual retrieval and isotropic direction oracle are exact conditional acquisition, pairing with previous greatest mask and blind sparse bank. No generic sizable rank drop or QP/BPP inclusion; no new raw sampled.
