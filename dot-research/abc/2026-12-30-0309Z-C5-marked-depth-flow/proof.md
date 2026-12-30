# A uniform polynomial-size marked-depth-path relaxation for scalar affine rank profiles

This generalizes the earlier sharp scalar tensor arguments at thresholds four, five, and six. It concerns ordinary one-dimensional affine score tables only; the exact physical lower witnesses and scope of the preceding tensor results are unchanged. It gives a polynomial-size linear extended formulation and an exact longest-path dual certificate for any linear support bound at arbitrary fixed maximum rank K. It does not assert that the relaxation profiles are all realizable or that maximizing a bilinear convolution over two such polytopes is a polynomial-time problem.

## 1. Marked-path coverage is a necessary geometric property

Let f_i(x)=a_i x+b_i be N generic affine lines, N≥K. For each label i let depth be the number of strictly lower labels on event intervals. Its downsteps come from larger-slope lines that were below and cross upwards, and upsteps from smaller-slope lines that cross downwards. At every state the depth equals the number of still-remaining downsteps plus the number of already processed upsteps. As proved in the prior scalar rank-profile theorem, the vector u_j(i) of lowest-j membership component counts and g_j(i) of simple gaps (one consecutive up/down pair going from depth j−1 to j and back) is recovered for j≤K by retaining the last K downs and first K ups, prepending artificial downs if initially fewer than K, and appending artificial ups if fewer than K in total. The resulting depth walk starts at K and ends at K. A label appearing on the lower envelope has the unique all-down then all-up path. Every other label never attains depth zero.

Call a genuine crossing event of a non-top1 label marked if the OTHER crossing line occurs on the lower envelope somewhere. At every genuine low-depth state (depth<K) of the non-top1 label at least one of its strictly lower lines is a lower-envelope label (the actual lowest line there). Such a lower line is either a remaining down or a processed up. It must be one of the retained events, because there are fewer than K of either category at that state. Its genuine crossing is marked.

Thus the marked retained events cover every low-depth state: a marked D event covers every state before that D has occurred; a marked U event covers every state after that U has occurred. From the complete set of genuine marked events retain only the latest marked D (if any) and earliest marked U (if any). These dominate the entire coverage of all marked events of their respective types. Consequently at most one marked D and one marked U suffice.

This property also holds for artificially extended or truncated states with depth<K. If more than K downs initially existed, before the first retained down the truncated depth is at least K; afterward all dropped downsteps have already occurred. Before K retained upsteps have occurred no dropped upstep has happened; afterward truncated depth is at least K. Thus low states in the retained actual-event region are genuine. If artificial downs were prepended, the original initial state has fewer than K downs and is covered by a genuine remaining marked down (a non-top1 label cannot have no initial lower label), which also covers all the added initial low states. The artificial final up extension is symmetric. The chosen actual marked events therefore cover all low states of the extended path. A marked retained event of rank j≤K has a genuine low state on one side and its calculated rank equals its actual physical affine crossing rank; high-rank marks need not be charged.

Let m_j(i) be the number of the chosen at-most-two marked events whose rank is j≤K. Each such event involves a unique non-top1 owner and one top1-occurring line. Distinct non-top1 owners cannot double-charge it; every top1-occurring line participates in at most two rank-j crossings since its own depth walk is all down before its minimum and all up afterward. Writing a_j=Σ_i u_j(i)=c_j+j−1 and a_1 for the number of top1-occurring labels, we obtain the universal constraints

 Σ_i g_j(i)≤a_{j−1}       (2≤j≤K, prior simple-gap injection),
 Σ_i m_j(i)≤2a_1          (2≤j≤K).

There are no rank-1 marks for non-top1 paths, because they cannot attain depth zero. Unlike individual ad hoc charges, the marked cover property encodes all low states simultaneously. For instance at every full-depth-extreme component the relevant lower-label events must be among these marked choices. The preceding C/E/F/H capacity arguments can instead be deduced as necessary particular consequences of this coverage property. We allow additional artificial-event marks in the abstract model, as a harmless relaxation; the proof above constructs a valid choice of genuine marks for every real table.

## 2. A direct general bound on individual scalar rank counts

Independently of marked covers, consider a truncated rank-r path (r≥2). Each downstep ending at depth r−1 either follows an upstep (one of the simple gaps counted in g_r), or is the starting step, or immediately follows another downstep ending at depth r. In the last case the preceding down is a distinct extra step, outside those ending at depth r−1 and r−2. Among the r total downsteps there are therefore at least

 u_r + u_{r−1} + (u_r−g_r−1).

This proves the exact local inequality 2u_r+u_{r−1}−g_r≤r+1. Summing and using the simple-gap injection gives

  **a_r=c_r+r−1≤(r+1)N/2**, for every r≥2.

This is an elementary scalar affine table bound; no priority over all known planar k-set bounds is claimed. It does not assert that the bound is sharp for actual line arrangements at arbitrary r. At r=2 the alternating profile reaches the leading bound; higher-rank maxima of the relaxation are not realization claims.

## 3. Marked path types and the polynomial-size flow formulation

For fixed maximum rank K, let the finite type model contain the special unmarked top1 path D^K U^K with u_j=1,g_j=m_j=0, and all other K-down K-up paths avoiding depth zero with at most one marked down and at most one marked up such that every low state (depth<K) is covered. The path type records u=(u_1..u_K), g and m. At each low rank j, u_j counts downs ending at depth j−1, g_j those immediately preceded by an up, and m_j the selected marked crossing events of rank j.

The normalized profile of any real affine table is a convex combination of these types, with constraints g_j−u_{j−1}≤0 and m_j−2u_1≤0 on the average type (2≤j≤K). This follows directly from Section 1, with u_1=1 only at the special top1 path. Unmarked high-rank events need no charges. Multiple admissible marked paths or equal profiles do not matter.

The exponential list of types is unnecessary for linear support optimization. Use a directed acyclic graph with state

 (remaining downs d, processed ups u, pendingMarkedD, processedMarkedU, precedingStepU).

Here 0≤d,u≤K and the last three fields are binary. The initial state has (d,u)=(K,0), processedMarkedU=0 and precedingStepU=0, and can choose pendingMarkedD=0 or 1. Each downstep decreases d by one; if pendingMarkedD=1 it may optionally be chosen as the unique marked D and clears that flag. Each upstep increases u by one; if processedMarkedU=0 it may be chosen as the unique marked U and sets that flag. Track the preceding step type. Forbid depth-zero states (this part excludes the special top1 path), and at states of depth d+u<K require at least one of pendingMarkedD,processedMarkedU. End at d=0,u=K with pendingMarkedD=0. Optional marks and the two possible initial flags allow either mark or neither when valid. This exactly represents the admissible marked non-top1 paths. Each state has bounded outdegree; there are O(K²) states and arcs.

Put linear features on each arc as specified above. A nonnegative source-to-sink unit flow decomposes into a convex combination of paths (acyclic). Add one separate nonnegative top1 mass x, with flow mass 1−x, contributing x to each u coordinate and zero to all g,m. The normalized rank-profile relaxation is the projection of this flow polytope with O(K) further inequalities g_j≤u_{j−1} and m_j≤2x. Thus it has a polynomial-size rational LP extended formulation, using O(K²) variables and constraints. Ordinary linear support optimization in an explicitly supplied direction q is a rational LP of this size. This is not a claim about bilinear convolution optimization over two such polytopes.

For an exact, independently simple dual certificate, suppose nonnegative multipliers α_j,β_j (j=2..K) and a rational number B satisfy for every marked path type

 q·u − Σ α_j(g_j−u_{j−1}) − Σ β_j(m_j−2u_1) ≤ B.

Then every real normalized scalar rank profile v obeys q·v≤B. To verify the exponentially many inequalities, give each downstep ending at depth j−1 the cost q_j+α_{j+1} (where α_{K+1}=0), subtract α_j if it is a simple-gap return, and subtract β_j on a marked event of rank j≤K. The non-top1 paths have u_1=0; check the separate top1 path directly with cost Σq_j+Σα_j+2Σβ_j. A longest path in the O(K²) marked DAG verifies the maximum exact rational cost. The inequality constraints require α,β≥0 and the proposed B; no numerical optimization needs to be trusted. This supplies polynomial-size certificates for weighted scalar profile support. The accompanying replay uses exact rational simplex on an explicit finite type list for the small tested cases and independently rechecks its dual bound by this DAG dynamic program.

## 4. Exact controls and scope

For K=2 through 8 a physical-affine replay takes 37 literal line tables (including four explicit nine-line owner-path tests) from the prior scalar package, recomputes every actual crossing and hull-occurring label, builds every truncated owner path, chooses the earliest genuine hull-marked U and latest genuine hull-marked D, and checks all actual low states, equality of charge rank, uniqueness of charges, capacities and the direct individual-rank inequality. This tests the new uniform condition, not just a handpicked special path.

For K=2..7 an independent type enumerator directly checks all monotone paths and possible at-most-two mark choices, then (only as an optimization) discards coordinatewise dominated mark-load vectors for identical u,g on a path. The retained finite types give exact support optimization by revised rational simplex with a known top1 feasible basis and slack variables, verified primal/dual equality and every retained column inequality. Dominance is legitimate because mark loads only appear in upper-capacity inequalities. As a second independent verification, the longest-path DP uses NO enumerated type list, counts all admissible marked paths before dominance, agrees with the direct enumeration, tests all dual inequalities and reproduces the exact bound in every case. Individual-rank support objectives for K=2..7 give maxima 3/2,2,5/2,3,7/2,4, agreeing with the elementary general upper of Section 2. These are exact relaxation optima, not all claimed realizable.

Five additional weighted support directions at K=6 are the reversed profiles of known scalar rank tables (alternating, trinary, quaternary, quinary), useful in optimizing possible seven-trace tensor products against a fixed first table. The certified relaxation support values 27/4,48/7,41/6,13/2,139/20 are upper bounds on the complementary profile product, not witness counts. They are conditional method bounds only; the prior exact four/five/six method constants and actual ball-trace lower results remain the achieved physical statements.

The construction is a uniform mechanism for future fixed-rank improvements and exact dual certification. No unrestricted finite H16 result, no higher unproved two-surface single-threshold ball upper, and no assertion of full scalar profile realizability follows.

Exact aggregate:
{
  "stocks": 37,
  "rankChecks": 1059568,
  "pathChecks": 4963,
  "lowChecks": 21855,
  "marks": 4196,
  "individual": [
    {
      "K": 2,
      "types": 4,
      "iters": 2,
      "value": "3/2"
    },
    {
      "K": 3,
      "types": 10,
      "iters": 7,
      "value": "2/1"
    },
    {
      "K": 4,
      "types": 28,
      "iters": 10,
      "value": "5/2"
    },
    {
      "K": 5,
      "types": 79,
      "iters": 30,
      "value": "3/1"
    },
    {
      "K": 6,
      "types": 225,
      "iters": 34,
      "value": "7/2"
    },
    {
      "K": 7,
      "types": 628,
      "iters": 159,
      "value": "4/1"
    }
  ],
  "weighted": [
    {
      "K": 6,
      "a": [
        "1/2",
        "3/2",
        1,
        1,
        1,
        1
      ],
      "value": "27/4"
    },
    {
      "K": 6,
      "a": [
        "1/2",
        "1/2",
        1,
        2,
        1,
        1
      ],
      "value": "48/7"
    },
    {
      "K": 6,
      "a": [
        "1/3",
        1,
        "5/3",
        1,
        1,
        1
      ],
      "value": "41/6"
    },
    {
      "K": 6,
      "a": [
        "1/4",
        "3/4",
        "3/4",
        "5/4",
        2,
        1
      ],
      "value": "13/2"
    },
    {
      "K": 6,
      "a": [
        "2/5",
        "4/5",
        "9/5",
        1,
        1,
        1
      ],
      "value": "139/20"
    }
  ],
  "dualChecks": 11
}
