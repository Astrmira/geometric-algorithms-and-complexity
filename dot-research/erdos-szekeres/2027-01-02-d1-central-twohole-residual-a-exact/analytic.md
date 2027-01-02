# Pure geometric proof of both central A residuals

Same role, rank and length conventions as B compact analytic proofs. Here W21=(3,2,1), A1=(3,1,0) present; W0=(3,1,1), A2=(3,2,0) absent. Remaining labels W22=(3,2,2), W31=(3,3,1), W33=(3,3,3), B0=(3,0,0), T02=(1,1,1), V21=(2,2,1), Ts1=(2,2,2). The two equal-shape pairs p_R→q_R and p_s→q_s are negative, with R=(1,0,0), D_s either vertical domino (1,1,0) or square (2,2,0). All named W isolated, A1/B0 negative sources (no negative incoming), T02/V21/Ts1 negative sinks (no negative outgoing). The maximum x-cup length is 3, maximum x-cap length 4, maximum convex size 6. A positive edge's actual rank lies in source ideal minus target ideal, and u≤1+target width, c≤1+target height.

## Common rank forced by the R track

W21→A1 is positive by containment and role, rank(1,3) or(2,2). A1→B0 positive rank(1,2). B0 precedes p_R because reverse positive edge impossible by containment and reverse negative impossible by source role. If B0→p_R positive, exact rank(2,1), since p_R width1 excludes (3,1); otherwise negative. Suppose W21→A1 had rank(1,3). Then W21,A1,B0,p_R,q_R is cap4, using nondecreasing cup ranks of consecutive positive edges, or mixed negative transitions, and final negative edge. If q_R precedes T02, their edge negative by containment, extending cap5. Otherwise T02→q_R positive rank(1,2) because sink role and q_R height1 excludes (1,3). W21→V21→T02 positive, ranks (3,1),(2,c) with c=1,2. Hence W21,V21,T02,q_R is cup3, forming convex7 with cap4. Both impossible. Thus W21→A1 exact rank(2,2).

Furthermore W22→W21 positive rank(2,3), hence W22,W21,A1 cap2.

## A1: vertical domino D_s=(1,1,0)

A1 contains D_s, and A1 has no incoming negative edge; hence A1 precedes p_s. If the edge A1→p_s is positive, exact rank(2,1) because p_s width1 excludes (3,1). If negative the turn after W21→A1 also cap. Appending p_s→q_s negative to W22,W21,A1,p_s gives cap4. If q_s precedes T02, negative continuation by containment gives cap5. Otherwise T02→q_s positive rank(1,3) and W22→Ts1→T02 positive with ranks(3,1),(2,c),1≤c≤3, followed by T02→q_s gives cup3. Contradiction convex7. No special D_s pair-before assumptions or maximal-cell witness needed.

## A2: square D_s=(2,2,0)

Suppose A1 precedes p_s. Its edge is negative or positive rank(3,1), the only difference cell. Continue the common cap2 W22,W21,A1 via p_s,q_s to cap4. If q_s precedes V21, negative by containment gives cap5. Otherwise V21→q_s positive rank(1,3); W22→Ts1→V21 have ranks(3,1),(2,3), giving cup3 to q_s and convex7 contradiction. Therefore p_s precedes A1 and also B0.

W31→W21 positive rank(3,2), so W31,W21,A1,B0 is cup3 from cap coordinates 2,2,2. W33→W31 positive by containment/isolation. The first turn W33,W31,W21 must be cap, else a cup4 to B0. Thus W33,W31,W21 cap2. W21→p_s positive by containment/isolation, rank(1,3) or(3,1). The latter forces cap continuation after W31→W21, then p_s→q_s negative extends to cap4. If q_s precedes V21, cap5 as before; otherwise W33→Ts1→V21→q_s positive with ranks (3,c) (c≤3), (2,3),(1,3), forms cup3, convex7. Therefore W21→p_s rank(1,3).

Since p_s precedes B0 and B0 has no negative incoming, p_s→B0 positive rank(u,2) with u=1 or2. Thus W21,p_s,B0,p_R,q_R cap4, by same B0→p_R rank or negative case in common proof. The same q_R→T02 negative cap5 or W21,V21,T02,q_R cup3 contradiction applies.

These analytic arguments exclude both central A residuals. They use only the listed real geometric roles and rank types, the two actual negative pairs, and exact directional/convex bounds. They do not use the extra vertical-pair order assumptions or full maximal-rank witness clauses of the independent machine certificates. Broader parameter extension being independently examined by A1, not claimed here.
