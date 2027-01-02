# Canonical budget under any strict safe infinitesimal split: exact tight-path obstruction

For a fixed actual GP no-four-cap stock and fixed nonnegative costs, define H_ab=U_ab+C_ab. The minimal legal budget is

    E_j^*=max(u_j,max_{i<j}(E_i^*+H_ij−1−t_i)),
    S_j^*=E_j^*−t_j,
    D^*=max(0,max_j(S_j^*+v_j)).

This is exact by monotone induction on pair lower bounds. Equivalently, for every increasing sequence P=(v_0,...,v_k) of constraint vertices (not a claim about a particular geometric cup path), define

    L(P)=u_(v_0)+v_(v_k)+Σ_{r<k}(H_(v_r,v_{r+1})−1)−Σ_{r=0}^k t_(v_r).

Then D^*=max(0,max_P L(P)) by expanding the recurrence.

Choose any strict safe infinitesimal two-clone orientation at old point p according to the preceding complete orientation criterion. Replace its cost by (t_p+1,t_p+1), preserving mass, and compute minimal D_new on the actual new stock with arbitrary new legal E,F.

## Theorem: D_new<=D^*+1; exact characterization of +1 case

Consider a new constraint-vertex path and project it to an old one by identifying clones, removing duplicate if both occur.

- If the path contains no clone, external C ranks unchanged, external U rank gains at most one and only across a<p<b. At most one consecutive path edge crosses p. An initial u gain requires its source after p, and a terminal v gain requires its endpoint before p. These three cases (crossing U, initial u, terminal v) are mutually exclusive in an increasing path. Therefore L_new<=L_old+1.
- If the path contains exactly p^-, its incoming pair rank is unchanged and u^- unchanged. Its outgoing pair rank H can gain at most one, or v^- can gain at most one if it is the endpoint. Its cost increases by one. Thus L_new<=L_old. For p^+ the symmetric incoming H/u increment at most one, outgoing H/v unchanged, same conclusion. A singleton clone path obeys the same bound.
- If path contains both clones, they are consecutive. Its incoming edge to p^- and outgoing edge from p^+ are unchanged, and start/end ranks unchanged if applicable. New internal pair contributes H−1=1. Its cost changes from t_p to 2(t_p+1), increasing by t_p+2. Thus L_new=L_old−t_p−1<=L_old.

Taking maxima gives D_new<=D^*+1. Since all values integer, D_new>D^* iff some old maximizing constraint-vertex path avoiding p (its vertex list does not contain p) acquires exactly one of the three external gains above. Conversely any such original maximizing path projects to itself in new stock and gains one, so it certifies D_new=D^*+1. Its crossing H-edge may internally traverse p on an old maximal geometric cup; "avoiding" refers only to explicit path vertices.

In particular if original legal budget D>D^*, every safe direction at every point can preserve that budget after arbitrary label reoptimization. If every maximizing constraint path contains p, every safe split at p has D_new<=D^*. A high-cost split that decreases D^* while mass stays fixed can thus unlock previously blocked low splits, since it creates one unit of budget slack. This is only a sufficient unlocking mechanism, not universally attainable (positive-budget equality stocks cannot all normalize to min2, as already proved).

## Exact forward/backward blocker DP

Define suffix scores Q_i=max(v_i−t_i, max_{j>i}(H_ij−1−t_i+Q_j)), so D^*=max(0,max_i(u_i+Q_i)). Then the above blocker test is equivalent to existence of any of:

1. a<p<b with U_ab increasing under split and S_a^*+H_ab−1+Q_b=D^*;
2. b>p with u_b increasing and u_b+Q_b=D^*;
3. a<p with v_a increasing and S_a^*+v_a=D^*.

The maximizing prefix to a and suffix from b of case 1 automatically avoid p by x-order; similarly entire paths in cases 2/3 avoid p. All other paths cannot produce a budget increase by the projection argument. This is exact canonical obstruction, not limited to fixed initial clone labels or binary retiming. It permits efficient split screening and describes every blocked direction by original tight paths.

The native control uses the exact actual sign-table split operation (realizable by sufficiently small perturbation) on every safe direction at every point in sampled stocks, with arbitrary t≥1. It compares exact reoptimized D_new with this three-class blocker test, including cases where every maximizing vertex path contains p, and observes actual strict budget decreases. It does not assert all low points are splittable; earlier explicit counterexamples remain.
