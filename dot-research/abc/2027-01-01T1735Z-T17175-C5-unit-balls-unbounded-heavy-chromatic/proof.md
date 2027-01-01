# Candidate complete negative solution for heavy colouring by UNIT balls in R³

## Statement

For all integers c>=1 and k>=2 there exists a finite set of distinct points in R³ and a finite collection of actual Euclidean balls of radius EXACTLY 1 whose strict exact-k trace hypergraph is not properly c-colourable. Consequently χ_big of unit balls in R³ is infinite; by a common similarity the same holds for every single positive radius and hence every NONEMPTY allowed positive-radius set. This is stronger than the prior variable-radius and focal-depth theorems. In particular it would refute the speculative finite-focal-depth upper-colouring conjecture, even on a singleton radius set. The underlying mathematical claim and all proofs below are submitted for independent audit; they are not an external peer-reviewed priority claim.

The proof has three logically separate parts:
1. an ordered stage forest realisable by a new parabolic-parameter range family in R³;
2. an exact rational reduction of that range family to a rank-one model with unit normal on a circle;
3. a genuine unit-ball transfer preserving all finite strict signs.

No approximation of ball radius is used. The two geometric scaling steps are allowed to depend on the already chosen finite stock and witness family.

## 1. Combinatorial amplification

Fix k>=2. The ordinary ordered stage forest is the one in Damásdi, *Coloring Questions on Axis-Parallel Rectangles and Arithmetic Progressions*, arXiv:2602.18235v1, §2 and Lemma 2.1. If H_{c-1} is a k-uniform hypergraph on m vertices not properly (c-1)-colourable, order its vertices. Create m^k roots in lexicographic order of [m]^k. A stage at level j has m^{k-j} vertices, ordered and partitioned into consecutive m-blocks. If j<k-1, for every choice of one vertex from each block create a separate child stage, each selected parent receiving one child in that stage. Children inherit order. Different choices create distinct child stages even when they share parents. Process all child stages of a parent stage together. Stop at level k-1. Put one hyperedge on each full root-to-level-(k-1) ancestor path (k vertices), and a copy of H_{c-1} in each m-block of each stage.

In any proper c-colouring of this hypergraph, every stage block must contain all c colours, since otherwise it would give a proper (c-1)-colouring of its H_{c-1} copy. Choose one fixed colour and repeatedly select a vertex of this colour in every block, following the corresponding child stage. This produces a full monochromatic path, contradiction. Thus H_c is not properly c-colourable. Start H_1 with one k-point edge.

## 2. Fixed-curvature path lemma (not straight halfplanes)

The following elementary lemma for downward parabolic graphs is independent of the later parameter model.

Given any finite ordered stage forest of the above form, place the roots with distinct prescribed X-coordinates on one horizontal line. For each nonroot X-coordinate one may prescribe an arbitrarily small positive bound on its displacement from its parent. Then the vertices can be placed on mutually distinct horizontal stage lines in a real (X,Y)-plane, and every full path can be selected by a strict subgraph of a downward parabola of FIXED leading coefficient -1. All incidence signs are strict, and the actual within-stage order is inherited from the roots.

Proof: Maintain for each placed vertex p=(X_p,Y_p) its endpoint witness
    f_p(X)=Y_p+m_p(X-X_p)-(X-X_p)^2, m_p>0,
selecting exactly its ancestor path by Y\le f_p(X), with p on the boundary and all other signs strict. Initially choose 0<m_p< minimum root abscissa gap; every other root at the same height is strictly above f_p (for displacement Δ nonzero to the right, m_pΔ-Δ²<0, and to the left both terms negative).

Take any unprocessed placed stage S. Its vertices have no placed descendants. Choose distinct new stage heights Y_j=Y_S+d_j, where δ≤d_j≤2δ with δ>0 sufficiently small, avoiding all existing distinct stage heights. The children of each p in S lie on the strictly convex auxiliary curve
    g_p(X)=Y_p+δ/2+m_p(X-X_p)+K(X-X_p)^2
with K>0 fixed, say 1. For each designated new stage j, place its child q at unique X_q>X_p with g_p(X_q)=Y_j. Uniqueness follows because g_p increases on X>=X_p. The displacement Δ=X_q-X_p satisfies 0<Δ<=3δ/(2m_p) and hence tends to zero, so the prescribed horizontal bounds and stage order can all be met. Put m_q=g_p'(X_q)>0 and define its witness with the SAME curvature:
    f_q(X)=Y_j+m_q(X-X_q)-(X-X_q)^2.
The old parent's parabola excludes q strictly:
    Y_j-f_p(X_q)=δ/2+(K+1)Δ²>0.
The new parabola contains p strictly:
    f_q(X_p)-Y_p=δ/2-(K+1)Δ²>0
for sufficiently small δ. Every other sibling q' is strictly excluded:
    g_p(X_{q'})-f_q(X_{q'})=(K+1)(X_{q'}-X_q)^2>0.
The coefficients of f_q tend to those of f_p. Therefore all proper ancestors of p stay strictly inside, all old nonancestors stay strictly outside, and all new children of other parents stay outside (they tend to old vertices of the same stage, which are nonancestors). Conversely every old witness excludes the new children of every different old vertex p because that p was either its own endpoint (the first check) or a strictly excluded label: an unprocessed-stage vertex has no already placed descendants, so cannot be a proper ancestor of any old endpoint. All these continuity choices involve finitely many points at each step; one sufficiently small δ works. This completes the finite induction.

After placement move each full-path parabola slightly upward (increase its constant) to include its terminal label strictly, preserving all strict outside signs. Thus each path witness score is
    X²+Y-2U X+C<0
for some real U,C. The path lemma is proved. The root-isolation step specifically uses downward parabolas; straight halfplanes on a horizontal root line would not suffice.

A final simultaneous sufficiently small generic horizontal perturbation keeps all stage heights and all path signs, and may ensure all abscissae of the whole stock are distinct. We will account for the perturbation size in the inherited lexicographic matching.

## 3. The parabolic-parameter family

Define a family on data (x,y,z) in R³ by the inequalities
    F_{a,u,C}(x,y,z)=x²-2a y-a² z-2u x+C<0,    a>0,
with arbitrary real u,C. These are only an auxiliary geometric model, not asserted to be Euclidean balls at this stage.

**Lemma.** For each c,k the stage-forest hypergraph H_c (or any prior k-uniform non-(c-1)-colourable template) admits a finite strict realisation in this family, with all x-coordinates mutually distinct and only positive a parameters.

### Base and horizontal preparation

For H_1 choose k distinct x-coordinates on [0,1], y=z=0, and one witness a=1 whose quadratic in x is negative throughout [0,1]. Thus the base is immediate.

Inductively take a fixed finite strict template realisation of H_{c-1} on m points (X_i,Y_i,Z_i), with fixed strictly increasing X_i. We may normalise X_i into [0,1]: replace x by (x-b)/L, and (y,z) by (y/L²,z/L²), with L>0. Dividing the witness score by L² and adjusting u,C for the horizontal translation gives exactly the same family with the same a. Thus the normalisation is a family symmetry. All template points and witness parameters are finite and fixed.

Since template signs are strict, choose e>0 sufficiently small that changing each X_i independently by at most e, while keeping (Y_i,Z_i) fixed, preserves every witness sign. We may assume e<=1. In fact by compactness of the finite horizontal perturbation intervals the absolute margins there have a positive common lower bound. Also choose M>=2 so large that for every template witness (ā,ū,Ć) and every template label i,
    T²-2ū T+Ć-2āY_i-ā²Z_i > 1   whenever |T|>=M.
This is possible since each is a monic quadratic in T and there are finitely many such combinations. It is an important bound for points from OTHER blocks, not a claim that the geometric ranges are bounded in all variables.

Write g=min(X_{i+1}-X_i)>0. Choose common root scales λ_1=1, λ_{l+1}=qλ_l, q>0 sufficiently small that
   q/(1-q)<min(g/4,e/8),
   (g/2)/q > M+4 .
Give root (i_1,...,i_k) the abscissa sum_l λ_l X_{i_l}. The first differing digit dominates the whole remaining tail, so this is precisely lexicographic order. Apply the fixed-curvature path lemma with each per-edge shift <eλ_k/(8k). Then choose a final distinct-abscissa perturbation of total size per coordinate <eλ_k/8 preserving every path sign. Freeze this path stock (X_v, Ÿ_{S(v)}) and all its strict path witnesses. All X_v are distinct. Each stage has its fixed distinct height Ÿ_S.

If a stage is at level j, put L=k-j. The inherited labels are precisely the prefixes of length L of the roots: every selection of one per block removes the last digit and preserves all earlier prefixes. For a block with first L-1 digits fixed, put b=sum_{l<L}λ_l X_{i_l}. Its i-th actual point satisfies
    |X_v-(b+λ_L X_i)| < eλ_L/2,
because its arbitrary fine root tail is <eλ_L/8, ancestor shifts <eλ_k/8 and last perturbation <eλ_k/8. Distinct block bases in the same stage, when L>=2, differ by at least (g/2)λ_{L-1}>(M+4)λ_L. Hence for any point in a different block of that stage one has
    |(X_v-b)/λ_L|>M,
since its discrepancy from its own base is at most λ_L(1+e/2). For L=1 there is one block. These are purely frozen horizontal estimates.

### Stage supports and a preliminary embedding of the path geometry

Use a common auxiliary compression λ>0 (to be chosen sufficiently small), and choose an anchor stage height Y_*=-1 and anchor parameter a_*=1+1/(2Y_*)=1/2. Set
    A_*=(1-1/a_*)²=1,    μ=A_*λ²,
    x_v=λ X_v,   Y_S=Y_*+μ Ÿ_S,
    a_S=1+1/(2Y_S).
For sufficiently small λ, all Y_S<-1/2, so a_S is positive and <1. The Y_S are distinct, and so are the a_S (the map has nonzero derivative). Define the two-component vectors
    w_S=( -(Y_S+Y_S²)/2,  Y_S² ),
    v_S=(1/a_S, -1/a_S²),
and abbreviate b(a)=(2a,a²). Then
    -b(a)·w_S = g_a(Y_S)=aY_S+a(1-a)Y_S²,
    1-b(a)·v_S=(1-a/a_S)²=: A_S(a) .
For a=a_S, the quadratic g_a(Y) is strictly convex because 0<a_S<1; its derivative is a_S[1+2(1-a_S)Y], vanishing exactly at the chosen Y_S. Consequently
    g_{a_S}(Y_{S'})-g_{a_S}(Y_S)
      =a_S(1-a_S)(Y_{S'}-Y_S)^2>0       for S'≠S.
This is the strict stage support gap. Its size can be very small; we first fix λ, making the finitely many gaps positive, before choosing any subsequent ε.

First put the two remaining data coordinates of each v equal to the baseline vector
    w_v^0 = (y_v^0,z_v^0)=v_S x_v²+w_S.
On these baseline data the score of any model witness with parameter a equals
    A_S(a)x_v²+g_a(Y_S)-2u x_v+C.
To implement an old frozen strict path parabola X²+Ÿ-2U X+C_0<0, choose model witness
    a=1,    u=μ U/λ,    C=μ C_0-Y_*.
Since g_1(Y)=Y, its baseline score divided by μ is
    [A_S(1)/A_*] X_v²+Ÿ_S-2U X_v+C_0.
As λ→0, every a_S→a_*, so A_S(1)/A_*→1. Therefore one fixed sufficiently small positive λ preserves every finite strict path incidence on the baseline stock. This is precisely why fixed-curvature path parabolas, rather than line halfplanes, are used. Freeze that λ and all intermediate data before further insertion.

### Realising all block templates by a self-similar second-order focal blow-up

Let B be a block in stage S, with frozen base b and scale λ_L. Write
    x_B=λ b,       ℓ_B=λ λ_L .
For its point corresponding to template label i, perturb the baseline vector by Δw_{S,B,i}=(Δy,Δz) defined by the two linear equations
   b(a_S)·Δw = (ℓ_B² ε²/a_S²) Z_i,
   b'(a_S)·Δw = (2ℓ_B² ε/a_S²) Y_i ,
where ε>0 is one common small parameter for all blocks and b'(a_S)=(2,2a_S). The determinant of these two rows is 2a_S²>0, so each vector exists uniquely. Since all geometry and template data are fixed, Δw=O(ε) uniformly. More precisely Δz/ℓ_B²=O(ε), with constants depending on the fixed finite data, not ε. Set the final data point equal to (x_v,w_v^0+Δw).

For any template witness (ā,ū,Ć), with ā>0, take the corresponding model witness for B:
    a=a_S+ε/ā,    A=A_S(a)=ε²/(a_S²ā²)>0,
    u=A(x_B+ℓ_B ū),
    C=A(x_B²+2ℓ_Bū x_B+ℓ_B²Ć)-g_a(Y_S).
All a parameters are strictly positive and finite. For any vertex in the SAME stage S and its own template label i, the normalised horizontal coordinate relative to B is T=(x_v-x_B)/ℓ_B. Every block of this same stage uses the SAME ℓ_B and SAME linear perturbation map (only its horizontal base changes). The score calculation is EXACT:
   b(a)·Δw
      = b(a_S)·Δw+(a-a_S)b'(a_S)·Δw+(a-a_S)²Δz
      = (ℓ_B² ε²/a_S²) Z_i
        +(2ℓ_B² ε²/(a_S²ā))Y_i
        +(ε²/ā²)Δz.
Substituting u,C and dividing the whole score by the strictly positive Aℓ_B² gives
   T² -2ū T+Ć -2āY_i-ā²Z_i - a_S²Δz/ℓ_B².
The last term is O(ε) uniformly for all finite witnesses and labels. This self-similarity of the parameter parabola is the critical algebraic mechanism.

For points of the intended block, |T-X_i|<e/2 from the frozen horizontal estimate. Its template score has its correct sign with uniformly positive absolute margin throughout these tolerated perturbations. Thus choosing ε sufficiently small preserves all intended block incidences. For points of a DIFFERENT block of the same stage, |T|>M, and the first five terms are >1 by the uniform bound chosen before the root layout. The same O(ε) residual therefore keeps all such points strictly OUTSIDE the witness. This handles all same-stage outsiders, despite the auxiliary ranges being unbounded in some coordinates.

For any point of a DIFFERENT stage S', its unnormalised score tends, as ε→0, to
   A_{S'}(a_S)x_v²+g_{a_S}(Y_{S'})-g_{a_S}(Y_S)>0.
Indeed a→a_S, A→0, u→0, C→-g_{a_S}(Y_S), and all Δw→0; the first term is a square coefficient times x_v² and nonnegative, the remaining gap strictly positive. All these parameters except ε are already frozen. Thus one sufficiently small common positive ε excludes all different-stage outsiders simultaneously; no uniform-in-λ margin is needed.

Finally, every old full-path model witness is unchanged. The perturbations Δw tend uniformly to zero on the finite stock, so path signs stay strict by their frozen positive margins. This completes the induction. New abscissae are fixed distinct x_v, and all the new a parameters remain positive. These are exactly the induction hypotheses for the next step. Notice all steps use ordinary real parameter choices in finite families; there is never a claim that unbounded auxiliary range traces are ordinary balls.

We have proved unbounded heavy chromatic number for the parabolic-parameter family for every exact k.

## 4. Exact rational circular-normal reduction

Consider a finite strict model realisation just constructed. For every common sufficiently small ζ>0, define a rank-one feature stock in (x,w_1,w_2)-coordinates by
    w_1=x²/2+ζ² z/4,    w_2=ζ y/2.
For each model witness (a,u,C) with a>0, set
    h=ζ/(2a),
    n=((1-h²)/(1+h²),2h/(1+h²)),
    A=1-n_1=2h²/(1+h²)>0,
    U=A u,    K=A C.
Here n is an EXACT unit vector, rational whenever the inputs are rational. Direct algebra, with no trigonometric approximation, gives
    [x²-2n·w-2U x+K]/A
       = x²-2a y-a² z-2u x+C + ζ² z/4 .
In particular the residual is independent of the witness parameter a. For a finite strict stock and witness family it tends uniformly to zero as ζ→0. Thus every chosen trace is strictly preserved by the rank-one range
    G=x²-2n·w-2U x+K<0,      ||n||=1.
The feature map is injective on the distinct x labels (indeed for ζ>0 it is globally invertible given x).

## 5. Actual Euclidean UNIT balls

Take the fixed finite rank-one realisation above. For common sufficiently small δ>0 put the actual points in Euclidean R³ at
    P_δ=(δ x,δ² w_1,δ² w_2).
For each rank-one witness (n,U,K), choose
    t_δ=√(1+δ²(K-U²))>0,
    c_δ=(δ U,t_δ n_1,t_δ n_2).
The ball has radius EXACTLY 1. By ||n||=1 and t_δ²=1+δ²(K-U²),
    ||P_δ-c_δ||²-1
       = δ² G
          + 2δ²(1-t_δ)n·w
          + δ^4||w||².
Since t_δ=1+O(δ²), the last two terms are O(δ^4) uniformly over the finite stock and family. One sufficiently small common positive δ makes every radicand positive and every true sphere power sign equal to the corresponding strict G-sign. No radius variation is used: every actual sphere is a unit sphere by construction. All physical points are distinct, and every chosen exact-k edge is an actual exact-k ball trace. They are thus not properly c-colourable. The same proof makes the physical point stock arbitrarily close to the origin.

By varying c,k this proves the stated infinite heavy chromatic number for unit balls, and scaling gives the same for any prescribed positive radius. The prior variable-radius theorem then follows, but the new statement is strictly stronger and would settle the unit-ball direction mentioned as unknown in Damásdi et al., arXiv:2512.09509v1, §6 lines 483–489, beyond Problem 6.5/9.7 itself. An ordinary variable-radius theorem alone would not have implied this.

The original C5 finite H(16,3) question is distinct: arbitrarily large non-c-colourable exact-k stocks neither imply nor establish the existence of a 16-point stock with every five-set containing an exact 3-ball trace. No claim of that finite original closure.
