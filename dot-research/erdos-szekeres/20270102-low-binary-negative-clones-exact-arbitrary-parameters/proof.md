# Exact arbitrary-parameter binomial theorem for low binary positive joins with negative clones

This resolves the restricted recursive architecture from sector-negative-clone-low-binary-exact-dp, previously computed only for finite parameters. It is not the unrestricted sector theorem or Erdős–Szekeres conjecture.

**Theorem.** Let a,b≥1 and K≥a+b be integers. Start with an arbitrary rooted ordered full binary tree of positive-coordinate-increasing parent sites, whose cross slopes at each internal node are positive and strictly lower than every internal slope in either child. Replace each leaf parent by a nonempty tiny negative strict-cap cluster. Among these actual stocks satisfying Xcup≤a, rotated cup≤b, and convex size≤K, the exact maximum number of points is

    C(a+b,a)+(K−a−b) C(a+b−2,a−1).                    (1)

Whole ordinary Xcap is NOT required for this upper or equality. At K=a+b, the ordinary all-positive Pascal stock attains C(a+b,a), and also satisfies the original extra-Xcap≤b+1. Thus the original d1 extra-Xcap sector bound is now analytically closed for this entire recursive negative-clone architecture in arbitrary dimensions/parameters. Imposing extra Xcap for positive slack may change the optimum; (1) is not claimed sharp with that extra requirement.

All paths are counted in edges, convex sizes in vertices. Every finite ordered full binary tree is realizable with rational GP coordinates: build the positive child stocks recursively, translate the right child upward by a fixed rational amount so every right Y exceeds every left Y, then translate it sufficiently far right so every cross slope is positive and below every existing internal slope in either child. Every mixed triple has one cross edge and one higher internal edge, so is noncollinear. At each parent p_i insert the finite local cluster p_i+(εt,−εt²), 0≤t≤e_i, with a sufficiently small positive rational ε. Internal cluster slopes strictly decrease and are negative. Cross-parent slopes remain positive, all distinct-parent triple orientations and all low-join inequalities remain strict, and triples with two same-parent labels are noncollinear by their mixed slope signs. A common sufficiently small ε exists by finiteness. Thus every tree and multiplicity attaining the state recurrences has actual rational GP geometry.

## 1. Exact physical tree parameters

A leaf cluster has e+1 points, e≥0. Let f=1 if e>0. Its pure Bcup maximum is A=0; its rotated-cup maximum Y=f; its incoming coordinate Z=e; its actual Xcup maximum X=f. Let Fg denote whether any leaf is cloned. (Fg is not the optimization function F below.)

For any subtree, A is the maximum pure positive cup length; Y is the maximum pure positive outgoing cap rank plus the leaf's clone flag; Z is the maximum pure positive incoming cup rank plus the leaf's e. The actual rotated-cup maximum equals Y: under rotation (-Y,X), a positive B cap reverses order and becomes a negative-slope cup, whereas a negative C edge keeps order and becomes positive. A rotated cup can have the reversed B segment followed by at most one C edge, since each negative clone cluster remains strict cap after rotation. The B segment's original start and subsequent C edge can be chosen at any appropriate clone of the same parent. The entire actual Xcup maximum is X.

At a positive low join L,R,

    A=max(A_L,A_R+1),  Y=max(Y_L+1,Y_R),  Z=max(Z_L,Z_R+1),
    Fg=Fg_L or Fg_R,
    X=max(X_L,X_R,A_R+1+Fg_L).                          (2)

Indeed a crossing cup cannot use a positive edge on the left before crossing but may use a negative edge there and continue with a maximal pure cup on the right. The positive outgoing cap and incoming cup each increase by one on the respective left and right leaves. Every choice of extremal path in these crossing formulas can be independently attained because all cross slopes are strictly below the positive internal slopes but above all intra-leaf negative slopes.

For endpoints in different parents i∈L,j∈R, a fixed-endpoint ordinary cup can insert at most one negative edge at its start; a fixed-endpoint cap can insert the entire terminal negative track. Projecting any other edges to parents preserves their turns. Conversely both extensions are possible. The exact largest convex size across the join is therefore

    2+Y_L+Z_R.                                          (3)

The fixed-endpoint maximal cup and cap occupy opposite sides of their common endpoint chord, so their union has this exact convex size. Within a leaf the size is e+1. Thus all these state recurrences are necessary and sufficient, not estimates. In particular convex size≤K forces Z≤K−1 by induction using (2),(3): the Z_L branch uses the child bound, and Z_R+1≤K−1−Y_L≤K−1. A leaf has e≤K−1.

## 2. Auxiliary unrestricted-convex capacity G

Let G(p,b,z) maximize count with pure A≤p, Y≤b, Z≤z, imposing neither actual X nor convex K. For nonnegative integers, G(p,0,z)=1 and G(p,b,0)=1. If p=0,b>0, it is the single leaf z+1. For p,b,z≥1, exact recurrence from (2) is

    G(p,b,z)=G(p,b−1,z)+G(p−1,b,z−1).                   (4)

The joined value is at least the lone leaf z+1: already G(p−1,b,z−1)≥z and the left supplies at least one. The exact closed form for b≥1 is

    G(p,b,z)= C(min(p,z)+b,min(p,z))
              +(z−p)_+ C(p+b−1,p).                     (5)

This follows by Pascal's identity in (4), separating z<p from z≥p. The formula holds including p=0 and z=0. Binomial coefficients with nonnegative top smaller than the bottom are zero. In particular for s≥p and s≥1, the backward unit difference G(p,b,s)−G(p,b,s−1) equals C(p+b−1,p); at s=p this also follows from Pascal. For b=0 that difference is zero.

## 3. Convex-bounded pure capacity F and exact optimization

Let F(p,b,K,z) also impose convex size≤K, but still not actual X. Throughout this section p,b≥0, K≥p+b+1, and 0≤z≤K−1. The zero b or zero z cases are one; p=0,b>0 gives z+1. For p,b,z≥1,

    F(p,b,K,z)
       =1+sum_{j=1}^b G(p−1,j,min(z−1,K−j−1)).         (6)

In particular if z≤K−b there is no convex restriction beyond (2): every subtree has crossing size≤Y+Z≤K, so F=G. Formula (6) agrees.

We prove (6) by induction on p+b. Any join has left Y≤t for some integer 0≤t≤b−1. The exact right Z bound from (2),(3) is

    u_t=min(z−1,K−2−t).

Hence the best joined value is the maximum over t of

    F(p,t,K,z)+F(p−1,b,K,u_t).                          (7)

Conversely optimizing child stocks with these upper bounds can always join: their actual Y_L may be smaller than t, which only helps. The lone leaf is also allowed.

We show (7) is nondecreasing in t, so t=b−1 suffices. By the inductive formula the increase of its left term from t to t+1 is

    G(p−1,t+1,min(z−1,K−t−2)).

If u_t is unchanged there is nothing to offset. Otherwise u_t=K−2−t and u_(t+1)=u_t−1. Here t≤b−2, so u_t≥K−b≥p+1. The right decrement is C(p+t,p−1). For p=1 this is immediate since F(0,b,K,u)=u+1. For q=p−1≥1, apply (6) to the right term. Exactly its j≤t+2 summands have argument decreasing by one, and these arguments before decrement are u_t−1≥q. By (5) and hockey-stick their decrement sums to

    sum_{j=1}^{t+2} C(q+j−2,q−1) = C(q+t+1,q).

This is C(p+t,p−1). The left increment has argument u_t−1≥p−1, so (5) makes it at least C(p+t,p−1), paying the entire decrement. This proves monotonicity.

At t=b−1, the right Z cap u≤K−b−1, so the right F=G. The resulting recurrence is exactly (6). It gives at least z+1 already at b=1 (G(p−1,1,z−1)=z), and larger b can only add nonnegative terms. Thus a lone leaf cannot improve it. All boundary cases and inductive domains are valid: both child parameter sums decrease, K still satisfies their weaker bounds, and u_t≥0 here.

## 4. Exact actual-cup capacity H, including pure boundary leaves

Let H(a,b,K,z) maximize count with actual Xcup≤a, Y≤b, convex size≤K and Z≤z, omitting ordinary Xcap. Assume a≥1,b≥0,K≥a+b, 0≤z≤K−1. A pure A≤a−1 stock automatically has X≤a by (2). Hence F(a−1,b,K,z) is one attainable class.

If b=0 or z=0, H=1. For b,z≥1 define

    J(a,b,K,z)
      = C(min(a,z)+b−1,min(a,z))
        +G(a−1,b,min(z−1,K−b−1)).                    (8)

Then the exact answer is

    H(a,b,K,z)=max(F(a−1,b,K,z), J(a,b,K,z)).           (9)

Both terms are attainable. The J stock uses a pure all-singleton Pascal left stock with pure A≤min(a,z), Y≤b−1, plus a right stock optimizing F(a−1,b,K,u_(b−1)); this F=G since u≤K−b−1. The pure left stock's convex size is at most a+b−1≤K, and its Z≤z. At the join, the left has no clone, so the crossing X bound is A_R+1≤a; all other constraints follow from (2),(3). This gives J. The F term is attainable by its definition and A≤a−1.

For the upper bound, induct on b, and as in (7) split by t=Y_L≤b−1 and u_t=min(z−1,K−2−t). Let m=min(a,z), and P_t=C(m+t,m), the maximum pure left count. Write J_t=J(a,t,K,z), J_0=1.

### 4a. The left has no clone

The joined count is bounded by

    P_t+F(a−1,b,K,u_t).                                (10)

It is nondecreasing in t. When u falls by one, t≤b−2 and u_t≥K−b≥a, so z≥a+1 and m=a. The same exact derivative calculation as in Section 3 (with pure p replaced by a) gives the right decrement C(a+t,a−1). The pure left increment P_(t+1)−P_t is exactly that binomial. If a=1 the decrement is one, still equal. If u does not fall, monotonicity is immediate. At t=b−1 expression (10) equals J.

### 4b. The left contains a clone

This case requires a≥2, since its crossing cup length is at least two. Its right pure A≤a−2. By induction its left count is at most max(F(a−1,t,K,z),J_t), and the joined upper is that maximum plus F(a−2,b,K,u_t).

The F contribution is a valid candidate in the recurrence (7) for F(a−1,b,K,z), hence is bounded by that term of (9).

If z≤a, J_t=P_t for all t<b, by (5), (8), Pascal, and K−t−1≥a. The remaining contribution is then bounded by the no-clone branch (10), since F(a−2,b,K,u)≤F(a−1,b,K,u). Thus only z>a remains.

Put s=z−a>0 and L=K−a≥b. For every j=0,...,b, formula (8) becomes

    m_j=min(s,L−j),    J_j=C(a+j,a)+m_j C(a+j−2,a−1).  (11)

At j=0 the latter binomial with top a−2 is zero, correctly giving J_0=1. For j≥1 use min(z−1,K−j−1)≥a−1 and (5). Define d=m_t−m_(t+1)∈{0,1}. Pascal gives

    J_(t+1)−J_t
      = C(a+t,a−1)
        +m_(t+1) C(a+t−2,a−2)−d C(a+t−2,a−1)
      ≥ C(a+t−1,a−2).                                (12)

When u_t decreases, the right F(a−2,b,K,u_t) decrement is exactly C(a+t−1,a−2), by Section 3's summation of its j≤t+2 derivatives; its arguments are in the same valid range, since u_t≥a. For a=2 that right F has p=0 and decrement one. Thus (12) proves

    J_t+F(a−2,b,K,u_t)

is nondecreasing on t=0,...,b−1. At t=b−1, let μ=m_b=min(s,L−b), and d=m_(b−1)−m_b∈{0,1}. The right cap is u=a−1+μ. Since u≤K−b−1 its F=G. Equation (5) gives

    G(a−2,b,u)=C(a+b−2,a−2)+(μ+1) C(a+b−3,a−2).

Subtracting this from J_b−J_(b−1) using (12)'s exact equality yields exactly

    (1−d) C(a+b−3,a−1)≥0.                            (13)

This holds also b=1 with the usual zero-binomial convention (the top is then a−2). Therefore the whole J contribution is at most J_b. This completes the induction in both clone cases. A single leaf is already feasible in F, and (9) follows. For a=1 the cloned-left branch is absent, and (10) plus the single-leaf/F possibility already proves the same formula.

## 5. Evaluation and scope

Every feasible stock has Z≤K−1. Set z=K−1 and c=K−a−b≥0. When a≥2, (6) for p=a−1 gives

    F=1+sum_{j=1}^b [C(a+j−2,a−2)
                   +(b+c−j+1) C(a+j−3,a−2)].

The unweighted first sum plus one equals C(a+b−1,a−1). Split the weighted second sum into c times the hockey-stick sum C(a+b−2,a−1), and the sum with weights b−j+1. The latter is a double hockey-stick sum C(a+b−1,a). Thus F equals (1). For a=1 the F term is K=z+1, the same expression. At z=K−1, (8) also equals (1): if z≤a this is exactly b=1,c=0, and Pascal gives a+1; otherwise (11) at j=b gives m_b=c. Hence (9) yields the exact law.

At zero slack the upper theorem omitted Xcap entirely; the standard positive Pascal tree with pure A≤a and pure Bcap≤b is an admissible actual stock and has C(a+b,a) leaves, proving equality under the original extra-Xcap as well. The general positive-slack equality is for the explicitly weaker Xcup/rotated-cup/convex architecture only. Neither arbitrary positive base stocks nor arbitrary d1 sector point sets are assumed to admit such a binary low-slope decomposition. The unrestricted original Erdős–Szekeres problem and its general sector reductions remain open.

The independent native verifier enumerates unoptimized exact states (A,Y,Z,X,clone flag) by full tree composition and independently checks all finite parameter capacities against (5),(6),(8),(9). It also checks the integer derivative identities and final slack formula at larger dimensions. These finite checks do not replace the arbitrary-parameter induction above.
