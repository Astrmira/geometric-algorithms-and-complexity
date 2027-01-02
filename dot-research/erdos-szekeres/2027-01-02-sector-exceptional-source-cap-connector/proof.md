# Exceptional source-hole pair: a forced B edge and a three-edge cap connector

This is a partial structural supplement to sector-one-hole-bottom-chain-closure. It does not eliminate the exceptional paired residual.

Retain the precise exceptional source-hole notation there: M has row2,...,row j equal t≥1, j≥2, followed by a lower tail. D_* has first j rows t−1; ordinary duplicate D_s has bottom width s≥t and rows2,...,j equal t, with the same tail. Their duplicated first/last labels are p_*,q_* and p_s,q_s. All types except M are occupied. Define the occupied full-width type
    B_0 = S_(j−1)(D_*) = (a,t,...,t,t−1,tail,0),
where rows2,...,j−1 equal t, row j=t−1 (if j=2 there are no intervening t rows). Let z denote its actual label.

**Theorem.** The pair p_s→z is necessarily B with exact outgoing rank (u,c)=(t,j), and the chain p_s→z→p_*→q_* is a strict ordinary cap of three edges. This holds for every allowed j,t,s, including large bottom-width gap and j=b−1.

Proof: define E' from D_s by removing the cell in row j, column t, and if s>t also remove its last bottom-row cell in column s. If s=t retain bottom width t. This is a valid nonempty small ideal (the removal at row j preserves downclosure because the next row has width<t; bottom width s−1≥t when s>t). It differs from D_s by one or two removable corner cells, in distinct rows and columns. Thus W_E' (outer with its own inner E') is simultaneously interlaced with D_s: in row coordinates every changed row shortens by at most one, retaining width≥next row width of D_s; in columns the same holds because the removed cells are distinct corners and have distinct columns.

The own-inner canonical cap spine for E' has its penultimate source slot S_1=(a,E'_2,...,E'_(b−1),0)=B_0. Every earlier nonendpoint source slot retains row2 of the outer W_E', which is E'_1+1≥t+1, so none equals M with row2=t. B_0 itself differs from M at row j. Every label on this prefix through B_0 is full width a and hence pairwise B. Therefore there is a true B-cap from W_E' to z of b−1 edges. Its last outgoing cup rank is at most E'_1+1≤s+1 (it removes row2 down to E'_2).

If z precedes p_s, their edge is either B or C. In the B case, the ideal difference B_0\\D_s consists only of bottom-row cells in columns s+1,...,a. The exact outgoing rank cup coordinate is at least s+1 and at most s+1 because p_s outgoing Bcup maximum is s; hence equal. It is no less than the preceding prefix rank, forcing the cap turn. In the C case the negative edge also extends the B-cap. Thus W_E'→z→p_s is a cap of b edges, and appending C p_s→q_s gives b+1. The whole cap bound forces q_s to have no C outgoing, so the full sink cup from W_E' to q_s (all sink slots occupied by sole-source-hole premise, and the interlacing above) yields convex K+1. Contradiction.

Therefore p_s precedes z. Since z is full width, no C edge can target it. Their pair is B; D_s\\B_0 consists of just the cell (t,j), giving exact rank claimed.

The label z precedes p_* because its type B_0 contains D_* strictly and is full width (reverse B would violate exact separation; reverse C would target full width). If z→p_* is B, its outgoing cup rank is at least t because all cells of B_0\\D_* have cup coordinate≥t, and at most t because p_* outgoing Bcup maximum is t−1. Consequently that rank is exactly t, no smaller than that of p_s→z, forcing a cap turn. If z→p_* is C, the turn after p_s→z positive is automatically cap. Finally append p_*→q_* C; this is strict if preceding B by sign or preceding C by d1. Thus the three-edge cap connector exists.

In the still-open residual, attaching this connector to the short cap of b−1 edges from any ordinary W_h to p_s would exceed the whole ordinary cap bound b+1, so that short cap cannot make a cap turn into p_s→z. This forces a cup turn there whenever the short cap's last edge is positive (if it was negative, the cup turn is automatic). The missing ingredient is a suitably different prefix of b−2 cap edges ending at p_s with a cap turn into the connector and a common full a-cup to q_* (or another contradiction). No such universally valid prefix is yet established.

The result constrains actual slopes and C/B order, rather than deriving a false conclusion by simply adding missing type counts. Native shape checks cover all exceptional plateau/s choices and verify the two removed corners, the prefix avoidance of M, the simultaneous interlacing, both singleton/difference rank statements, and the precise edge rank bounds.
