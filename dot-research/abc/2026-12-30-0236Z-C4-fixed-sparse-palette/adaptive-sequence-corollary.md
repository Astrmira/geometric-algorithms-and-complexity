# Matching order on the lacunary fixed palette along its distinguished sequence

For the fixed compact countable palette of theorem.md, along epsilon_n=(theta_n/gamma)^2 the lower H_epsilon_n(S)>=m_n is also attained up to a constant in order:
    H_epsilon_n(S) = Theta_{a,b,d,gamma}(m_n)
                   = Theta(epsilon_n^{-(d-2)/4}).
This uses the adaptive cap-cover upper from the separately proved local-cap theorem. Cover earlier clusters j<n by singleton actual-axis caps, costing at most sum_{j<n}m_j=o(m_n). Cover S_n by a constant number of caps at the permitted maximal radius c sqrt(epsilon_n) (its angular radius is gamma sqrt(epsilon_n)); their total budget is O(epsilon_n^{-(d-2)/4})=O(m_n). For later clusters j>n whose centers have r_j>=epsilon_n/8, there are only O(n²) of them, and for large n each lies in a single allowed cap of radius theta_j=o(sqrt(epsilon_n)). The adaptive budget sum of these is bounded by
    O(n²) + O(sum_{j>n}(theta_j/epsilon_n)^((d-2)/2))
    = o(m_n),
because theta_{n+1}/theta_n decreases exponentially in n and the subsequent lacunary tail is bounded by a constant times its first term. The remaining later clusters have r_j<epsilon_n/8 and theta_j<=r_j/100; together with north they lie in one O(epsilon_n)-radius cap, of constant budget. This proves the stated upper and hence matching order on the distinguished sequence. It does not assert an asymptotic order at all intervening epsilon for this fixed palette, nor any statement about the full orientation palette.

