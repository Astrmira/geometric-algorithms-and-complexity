# Depth padding removes the gap conditions for three prescribed powers

In [the transverse triple](../c1-braided-transverse/README.md), let 1>γ₁>γ₂>γ₃>0 be any fixed powers, k_i=ceil(N^{γ_i}). We retain **table-wide injection** to every earlier bank. The extra high bits select a phase, not a new angular subaddress.

Use M₀=1 and successively take

    p_i=floor(log₂(N/(M_{i−1}k_i)))−7,    d₁=p₁,    d_i=min(p_i,floor(d_{i−1}/2)) for i>1,
    a_i=floor(d_i/8),   C_i=2^{p_i−d_i},   m_i=a_i·2^{d_i−2},    M_i=M_{i−1}C_i m_i.

Then p_i∼(γ_{i−1}−γ_i)log₂ N where γ₀=1, and d_i,a_i are Θ(log N) for these fixed powers. Indeed M_i lies between a_i N/(1024 k_i) and a_i N/(512 k_i) by N/256<M_{i−1}2^{p_i}k_i≤N/128. Use actual table depths d_i in the earlier geometry and horizontal widths a_i. In particular d_{i−1}−a_{i−1}−1>2a_i+d_i eventually. Use C_i copies of every child mask c, assigning to the **same** parent labels as before, and replace integer(c) in the phase time by C_i·integer(c)+copy with copy=0,…,C_i−1. The XOR address does not include copy. Foreign copies even of an identical mask are strictly excluded by the foreign-mask penalty in both kinetic charts; the arguments use only distinct integer phases and their minimum gap. Copy adds O(log N) bits to phase indices, leaving the stated O(log⁴ N) bound valid after time scaling. Each actual table is still injective into earlier labels.

There are M_{i−1}C_i actual tables of bank i, with 4^{d_i} indexed rows each. Each terminal group has degree 2^{d_i} in that bank, not 2^{p_i}. Each bank-i label has M₃/M_i terminal descendants: the parent has one child of each address **for each copy**. Thus both the incidence charge and the avoiding path count use precisely

    M_{i−1} C_i 2^{d_i} = M_{i−1} 2^{p_i}.

Starting with q=floor(N/M₃), the same deletion proof charges at most (2/q)Σ_i M_{i−1}2^{p_i} k_i≤3M₃/32 groups to light rows and ≤M₃/8 to sparse earlier fibres. Refill and project as in [the common-core argument](../c1-braided-triple/README.md#5-shared-heavy-core), with M_{i−1} C_i 2^{d_i−1} avoiding rows. Every site participates in ≥2^{d_i−1} indexed heavy rows of each bank. Fewer than M_i/4 selected sites miss a heavy row, giving Ω((N/k_i)log(N/k_i)). Each heavy row visits Ω(log N) different labels of every earlier bank. The additional disjoint copies are **inside** a bank; no mass is allocated exclusively to one threshold.

Run python3 -B check.py for asymmetric power and phase-count controls.
