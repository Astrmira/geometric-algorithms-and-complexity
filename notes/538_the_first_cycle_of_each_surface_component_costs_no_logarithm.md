# 538　填充时每个分支的第一个回路都可以免去对数

2026-12-18 · [English proof](#english) · [两图填充](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) · [永久切口](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) · [多次切面](537_cutting_an_active_roof_by_complete_plane_sections.md#main)

<a id="main"></a>

## 1　逐分支截断

在 387 的两图条件下，对每个连通分支 $U$ 用该篇的 $M_U,P_U,s_U,\beta_U,Y_U$，$M=\sum M_U,\ P=\sum P_U,\ Y=\sum Y_U$。令
$$
 f_U=s_U+(\beta_U-1)_+,\qquad
 L=\log_2(2+Y/M),\qquad W=1+\log^*(2+L).
$$

**定理 1。** 四面体填充费用至多
$$
       O\left(M+P W+
          \sum_U f_U\min\{L,\log_2(2+f_U)\}\right).               \tag{1}
$$
在每个分支的 $s_U$ 可单独选取时，就用各自指定的保护集。允许有任意多个圆环。若不作第二重截断，和式为 $(s+e(S))L$，其中 $e$ 见 537。

**证明。** 令 $L_U=\log_2(2+Y_U/M_U)$。每对开三角形只按是否有交计一次，故 $Y_U\le M_U+M_U^2$，$L_U=O(\log(2+M_U))$。分支对数的上浮满足
$$
              \sum_U M_U (L_U-L)_+=O(M).
$$
确实有正差时用 $\log_2 x\le x/\ln 2$，以 $(2+Y_U/M_U)/(2+Y/M)$ 代入并求和。$W_U=1+\log^*(2+L_U)$ 也至多是 $W+O(1+(L_U-L)_+)$，可在二以上用相邻迭代门槛之差至少一。由 $P_U+s_U+\beta_U=O(M_U)$ 可统一用全局参数，代价 $O(M)$。

逐分支应用 387。回路与保护点项中每个分支至多一个额外单位，付 $L_U=O(M_U)$ 即可。其余为 $f_U L_U$。一方面可用 $f_U L$ 加上刚才估计的上浮量。另一方面，
$$
        f_U L_U\le O\big(M_U+f_U\log_2(2+f_U)\big),
$$
因为 $f_U\log_2(1+M_U/f_U)=O(M_U)$，$f_U=0$ 时直接略过。对每个分支取较小者，求和即得 (1)。$\square$

<a id="cut"></a>

## 2　在实际屋面上按负欧拉示性数计费

沿用 463 的三维一般位置、$N,X,L,W$ 及任意一对保留子曲面 $Q$。此处取 $L=\log_2(4+X/N),\ W=1+\log^*(2+L)$。令 $j_U=(\beta_1(U)-1)_+$，$M_0=N+H+J+V$。则
$$
 \boxed{\tau_0=O\left(M_0+PW+
        \sum_{U\in\pi_0(Q)}j_U\min\{L,\log_2(2+j_U)\}\right).}     \tag{2}
$$

**证明。** 463 得到的两图有 $M=O(M_0)$、$Y=O(M_0(2+X/N)^6)$，且总保护点数 $s=O(1+n+N/(2+X/N)^2)$。若无保留片，直接按该篇付 $O(M_0)$。否则式 (1) 的全局对数至多
$$
           O\big(L+\log_2(1+M_0/M)\big).
$$
后一项乘 $O(M)$ 已是 $O(M_0)$，迭代对数按上节同理。对 $s_U\ge j_U$ 的分支，$f_U\le 2s_U$，用 $sL=O(N)$。对其余分支，$f_U\le2j_U$，保留两种截断。得到 (2)。若重画等高片后有零厚度三角形，仍按同一曲面计数，毋须先挖去。$\square$

式 (2) 的边界项仍有 $W$。一只复杂圆盘虽不再有回路费，边界仍可能很长。

<a id="english"></a>

## English proof

**The first cycle per component.** Under [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#english) take componentwise parameters $M_U,P_U,s_U,\beta_U,Y_U$, with totals $M,P,Y$. Write $f_U=s_U+(\beta_U-1)_+$, $L=\log_2(2+Y/M)$ and $W=1+\log^*(2+L)$. The filling cost is
$$
         O\left(M+PW+\sum_U f_U\min\{L,\log_2(2+f_U)\}\right).   \tag{1}
$$

Indeed $L_U=\log_2(2+Y_U/M_U)=O(\log(2+M_U))$, since the open-triangle incidence count charges any pair at most once. Also
$$
                    \sum_U M_U (L_U-L)_+=O(M).
$$
On positive terms apply $\log_2 x\le x/\ln2$ to $(2+Y_U/M_U)/(2+Y/M)$ and sum. The iterated logarithm satisfies $W_U\le W+O(1+(L_U-L)_+)$ by spacing of successive thresholds. As $P_U+s_U+\beta_U=O(M_U)$ the total surcharge is linear.

Apply 387 componentwise. At most one extra unit per component in the cycle and protection term costs $L_U=O(M_U)$. For the rest use either $f_U L$ with the above surcharge or
$$
                  f_U L_U=O(M_U+f_U\log_2(2+f_U)),
$$
using $f_U\log_2(1+M_U/f_U)=O(M_U)$ when $f_U>0$. Take the smaller estimate on each component to obtain (1).

**Actual roofs.** With $Q,N,X,H,J,V,P$ as in [463](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#english), take $M_0=N+H+J+V$, $L=\log_2(4+X/N)$, $W=1+\log^*(2+L)$, and $j_U=(\beta_1(U)-1)_+$. Then
$$
 \tau_0=O\left(M_0+PW+
          \sum_{U\in\pi_0(Q)}j_U\min\{L,\log_2(2+j_U)\}\right).   \tag{2}
$$
The meshes of 463 have $M=O(M_0)$, $Y=O(M_0(2+X/N)^6)$ and $s=O(1+n+N/(2+X/N)^2)$. Empty retained surfaces need only the base cost. Otherwise the logarithm of (1) is $O(L+\log_2(1+M_0/M))$, and the excess term times $O(M)$ is $O(M_0)$. The iterated logarithm is handled in the same way. Where $s_U\ge j_U$ charge $2s_U$ using $sL=O(N)$. Else $f_U\le2j_U$ and both truncations remain. One can keep zero-thickness triangles when counting components. The boundary multiplier $W$ is still present. $\square$
