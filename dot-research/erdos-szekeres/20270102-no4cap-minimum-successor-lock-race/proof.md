# Minimum-successor race: later true locks strictly exceed every earlier unlocked column plus one

## Theorem

In an actual finite GP no-four-cap legal two-bit weak-anchor stock, let q be an independently unlocked exact of row y and absolute e_q=c. Let p be any later same-row actual genuinely locked exact, necessarily e_p>c. Then every genuine admissible weak expiry h_R of p satisfies

    R > c+1.

In particular every chosen later true lock in one row is automatically strictly later than all earlier unlocked absolute columns, with no direct-path shape assumption. This improves the independent straight-gap splice lemma. It uses **only genuine type1 obtained from a small actual A edge score**, not any blanket assertion that an incoming edge to a zero anchor is type1. When appending one weak anchor, the preceding incoming edge's true type1 is always proved explicitly.

We rely on the already established actual backward edge dichotomy: actual type2 edge has A_ij>=e_i+1, a real cap successor, and every preceding actual turn cup (else no4cap). Actual type1 has A_ij=lambda_j and every successor turn cup. Actual A_ij>=lambda_j and singleton lambda_i=min(E_i,min_{j>i}(A_ij-1)). These are the actual recurrence consequences, not the false implication that mere A=lambda always gives type1.

## 1. Positive-offset actual minimum successor

If an actual vertex x has e_x>lambda_x, then E_x>=e_x>lambda_x, so its singleton minimum is attained at an actual later successor z with A_xz=lambda_x+1. Since A_xz<e_x+1, the type2 alternative is impossible; this is a genuine type1 edge. In particular lambda_z=lambda_x+1, and every subsequent turn through this edge cups. Thus iterating genuine minimum successors from a positive-offset point creates an actual consecutive-row type1 cup as long as the visited points have positive offset.

If such a chain from independently unlocked exact q meets a weak zero after i>=2 steps and at row y+i<=c+1, it gives a forbidden admissible weak expiry length i. If it meets a weak zero after i=1, the incoming genuine minimum edge is true type1, so append exactly one subsequent weak anchor h_(y+2); the new turn is a real cup by that type1, giving a forbidden length2 expiry (y+2<=c+1 because q has positive offset). **No claim that the appended zero-to-zero edge itself is true type1 is needed**, and no series of automatic zero-anchor extensions is used.

## 2. Normalizing the later locked point's chosen cup

Assume toward contradiction that p has a genuine admissible expiry R<=c+1. Let its actual tight cup p=v_0,...,v_k=h_R have length k=R-y. As in straight-splice lemma its actual scores satisfy A_(v_(i-1),v_i)=y+i, since the first is >=y+1, every actual cup turn increases the lower score by at least one, and last <=E_(h_R)=R.

Until this cup's **first** zero-offset vertex, all prior vertices have positive offset, and each step increases lambda by exactly one. Indeed inductively lambda_(v_(i-1))=y+i-1 and e_prev>y+i-1. A_i=y+i<e_prev+1, hence the actual edge must be true type1 and lambda_(v_i)=A_i=y+i. Stop at the first actual zero on this cup, necessarily h_(y+j) by uniqueness of weak zero in each row.

- If j>=2, truncate the cup at that zero. This is another genuine admissible p expiry R0=y+j<=R, with every edge along its prefix a real consecutive-row type1.
- If j=1, the actual p→h_(y+1) edge was proved true type1 because p has positive offset and A=y+1<e_p+1. Append just the next actual weak anchor h_(y+2), whose physical order is later. The turn is real cup through the preceding true type1. The length2 cup supplies admissible expiry R0=y+2<=R. Its two row transitions increase lambda exactly one; there is no need to assert the second zero-to-zero edge is type1.

In either case there is an actual tight p cup v_0,...,v_K=h_(R0) with K=R0-y, y+2<=R0<=R<=c+1 and lambda_(v_i)=y+i at every step. Beyond its necessary first actual turn/edge properties the race below only needs its actual cup suffixes. We have not normalized any longer zero chain.

## 3. Genuine type1 minimum successor must precede a type2 target of the same next row

Suppose x has positive offset, v later with lambda_v=lambda_x+1, and x→v actual type2. Let z be an actual minimum successor of x as in Section1, so lambda_z=lambda_v and x→z true type1. Then z<v physically.

Proof: equality impossible by edge types. If v<z, their equal row forces v→z genuine type2 (strict increasing native e), hence there exists actual k>z with v,z,k cap. Since x→z is true type1, the actual x,z,k turn is cup. Consequently slope(x,z)<slope(z,k)<slope(v,z); secant weighted averaging gives slope(x,v)<slope(x,z). The assumed x→v actual type2 forces every earlier h,x,v turn cup. Thus for every h<x,

    slope(h,x)<slope(x,v)<slope(x,z),

so every h,x,z is an actual cup. The actual backward cup term yields A_hx<=A_xz-1=lambda_x for every predecessor. Therefore e_x<=lambda_x (including the empty-predecessor case by definition), contradicting positive offset. Hence z<v. This is an actual no4cap slope/recurrence proof.

## 4. The race to the later locked weak endpoint

Start q=z_0, physically before v_0=p in the same row. As long as q's actual minimum-successor chain z_0,...,z_i has not hit a weak zero, it is an actual type1 cup, lambda_(z_i)=y+i. By Section1, encountering a first zero at any step <=K is already a forbidden q lock (if first step, append only one weak anchor using the actual preceding true1).

Inductively z_i<v_i in physical order. For i<K, consider edge z_i→v_(i+1); it is a real forward edge, with target lambda=y+i+1. If it were genuine type1, concatenate q's type1 chain of i steps, this actual type1 edge, and p's remaining real cup suffix v_(i+1)→...→h_(R0). The preceding genuine type1 edges guarantee the junction cup turns, and the suffix itself is already an actual cup. Length is i+1+(K-i-1)=K=R0-y, yielding the forbidden true expiry R0 of q because R0<=c+1.

Thus z_i→v_(i+1) is actual type2. Section3 applies to actual positive-offset z_i and its actual minimum successor z_(i+1), giving z_(i+1)<v_(i+1). This advances induction.

At step K, either q's chain already hit zero (forbidden), or its actual same-row vertex z_K has lambda=R0 and precedes v_K=h_(R0). The actual weak zero is the smallest e in its row, and row e strictly increases with physical order. No actual same-row vertex can precede it. Contradiction. Therefore R<=c+1 was impossible, proving the theorem.

## Consequences and scope

This is stronger than straight-gap splice and independently avoids any use of old false automatic incoming-zero type1. In dense-prelock-direct-straight and dense-bottom-mixed-upper-prelock, every later genuine locked anchor automatically has expiry R>its earlier unlocked source's absolute c+1, so all former late-lock simultaneous-suffix hypotheses are removed even before considering that direct source's actual first gap.

For a monotonically *bent* direct path whose final c'<=original c, the final gap row r<c'<=c, and the later actual locked anchors in original source row have expiry R>c+1>r. Thus the same absence of subsequent-lock native/virtual suffix at that true final gap row holds for bent contributors too, provided base partitions after the original direct source do not inherit earlier anchors across it. This does not solve their independent mass-merging and ordinary virtual-table capacity issues.

The theorem does not assert any actual lock for q, does not prove unrestricted weighted ES, and does not waive the unaligned E-gap first-prefix repair problem. It is a structural ordering of genuine locked/unlocked source rows.
