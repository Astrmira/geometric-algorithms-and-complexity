# 450　原边真正穿过的凸通道，收窄尾部的相对净空紧界

2026-12-18 · [English proof](#english) · [通道定义](267_inserting_crossings_in_convex_slice_channels.md#setup) · [到最宽列的线性上界](448_linear_relative_clearance_until_the_last_widest_section.md#whole) · [换坐标后的递归表](449_grounded_envelopes_with_relative_separation_after_inversion.md#main)

<a id="main"></a>

## 1　可以把全部困难放在任意细的尾部

在平面上取 $N$ 条一般位置非竖直真段和一条不作障碍的水平参考段 $e$。只从真段自由端点发竖线至首次碰撞或外框。取开内部与 $e$ 相对内部相遇的全部凸通道。写一条通道的竖截为
$$
               L_D(x)<z<U_D(x),\qquad W_D=U_D-L_D,\qquad
               H_D=\max W_D .
$$
取 $0<c,\eta<1$。每条所选通道上以两条折线夹出较小的带，要求
$$
     L_D\le L'_D\le U'_D\le U_D,\qquad U'_D-L'_D\ge c W_D .     \tag{1}
$$
按通道相加，数折线的总仿射片数。自由选择分点。

**定理 1。** 最坏最小片数为 $\Theta(N\alpha(N))$。下界只需在每通道最后的最宽列右边、$0<W_D<\eta H_D$ 的一批有限取样列要求 (1)。所用通道均向右离开参考线以上，所有取样列上的下沿都是直线，上沿的实际获胜支撑斜率均为负。常数和规模门槛不依赖 $c,\eta$。

上界保留真实上下沿。[269 §2](269_pricing_slice_channels_and_lateral_switches.md#price) 的开缝论证把各条链的内部换线保留在同一个面的边界，每侧另加线性数量的链端。也可在 $e$ 与各段相交处开小缝，让所有指定内点和真折点各通过通道内部接到该面。每个真折点的重数至多为常数。用[单面复杂度上界](https://arxiv.org/abs/2512.11445)得所需阶。

[448](448_linear_relative_clearance_until_the_last_widest_section.md#main) 对每个固定 $\eta$ 在余下的主体部分只花线性费用。下面把下界放在这个分界之后。

<a id="fan"></a>

## 2　把水平带接到参考线

取 [449](449_grounded_envelopes_with_relative_separation_after_inversion.md#main) 参数 $c/2,\theta$ 的表，其中 $0<\theta<\eta/8$。取 $C>2\max_v A_v$，用
$$
                   x=\frac1{C-X},\qquad z=-\frac{Y}{C-X}.        \tag{2}
$$
带 $[l_g,h_g]$ 的下、上两根界线变成
$$
                   B_g(x)=-h_g x,\qquad G_g(x)=-l_g x ,
$$
这里下、上指新坐标。各真段变成
$$
                 z=\frac{1-(C-A_v)x}{B_v} ,                     \tag{3}
$$
全在 $[1/C,2/C)$ 内，斜率负。在每个取样点 $x_i=1/(C-X_i)$，带内靠下的间隙上界为
$$
                u_i=-Y_i x_i,\qquad u_i-B_g(x_i)=x_i w_i .
$$
这是因为每条跨带线在 $X_i$ 处的逆函数值都至多 $Y_i$，且恰有一条取等。未跨带的实际段完全在带外。到本带最后取样列为止，所有在场的上支撑在底边之上。这也直接来自 (3) 递减、底边递增和最后一列的严格间距。

取闭区间 $J\subset(0,2/C)$，内部含 $1/C$ 和**所有带的全部取样横标**。将每根 $B_g,G_g$ 都做成真段，向两端延伸到覆盖 $[0,2/C]$ 的稍大区间。记这些界线统一为 $z=\lambda x$，$\lambda>0$ 互异。把它们改为
$$
                     z=\lambda(x-b_\lambda),\qquad
                       b_\lambda=\rho/\lambda^2,\qquad \rho>0.   \tag{4}
$$
$\lambda$ 越大，过零点越靠左。对 $x\ge0$，大小次序严格不变，因为新高度为 $\lambda x-\rho/\lambda$。取 $\rho$ 足够小，使全部过零点都在 $J$ 之左，并保留 $J$ 内所有取样点的严格胜者、界线之间的严格分隔和下文用到的严格余量。所有真段端点原本与各带的闭部有正间距，故各端点仍不落入这些带。这里及下文仍以 $B_g,G_g$ 表示改后的两根界线。取 $e$ 在 $z=0$ 上，跨过全部过零点和 $J$。

<a id="fences"></a>

## 3　端点竖线不会把取样列切走

对一带，从 $G_g$ 的过零点和 $B_g$ 的过零点之间任选一点作起始横标。稍大的横区间上两根界线都是真段。在两界线之间，其他界线始终在外。每条 (3) 的端点要么在这两界线之外，要么横标不在所查范围。特别地，从端点向带内发竖线必先碰到界线。界线自身的端点都在所查范围以外。

从起始横标到最后取样列，在 $B_g$ 之上取 $G_g$ 和全部跨带直线 (3) 的最小值作上界。凡延拓落在开带中的地方，该线确有真段。确切地说，跨带段的起点在上界线之上，终点在下界线之下，它向右递减。未跨带段的两端同在带的一侧。故这条开间隙没有真段或端点竖线穿入，且始终为正。它从含 $e$ 内点的一列起，连续到达该带的每个指定位置。因此所有这些列确在**同一条实际选中通道**内。不同带给出不同通道。比如在 $1/C$ 列附近，各带之间有真界线隔开。

在 $\rho=0$ 的极限，$x=1/C$ 处带宽为 $(h_g-l_g)/C$，这里没有端点在带内。每个取样列在其右边，且所查间隙宽度至多为
$$
                  (2/C)w_i<2\theta(h_g-l_g)/C.
$$
小正 $\rho$ 仍使各取样宽度小于 $1/C$ 列宽度的 $\eta$ 倍。通道宽度凹，右侧一列已比左侧一列严格窄，故该右列严格在最后一根最宽列之后。这个结论不需要控制通道在指定范围以外如何终止。

<a id="charge"></a>

## 4　一条仿射片至多接住两列

在 (2) 中，一条 $x$ 的仿射函数除以 $x$ 后是 $X$ 的仿射函数。故 (1) 给出的上沿在 $\rho=0$ 时，减去 $B_g$ 再除以 $x$，必须在所负责的各 $X_i$ 上落在 $[c w_i,w_i]$ 中。449 的三点比较使同一带中任意三点都做不到。等价地，在新横标上，对取样宽度 $W_i$ 有
$$
       \frac{x_k-x_j}{x_k-x_i}W_i+
       \frac{x_j-x_i}{x_k-x_i}W_k<c W_j\qquad(i<j<k).            \tag{5}
$$
该严格不等式在小正 $\rho$ 和充分小的一般位置扰动后仍保持。可以在每个取样横标旁另取小开区间，使任取三个不同区间中的各一点仍满足 (5)。各指定点的真实上下支撑在这些区间内固定。

所加界线只有每带两条，故用 449 中线性规模的表即得 $\Omega(N\alpha(N))$。若需恰好 $N$ 条，余段放在所查区域之外。全部段可最后微扰到一般位置，保持界线覆盖、端点分离、过零次序和所有严格比较。$\square$

**用于三维的额外性质。** 每一对界线都覆盖同一个 $J$。这个共同区间隔开各带，即使各带的取样横标互相穿插也无妨。[451](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#charge) 利用它给三角面计数。

<a id="english"></a>

## English proof

### Statement

Use the endpoint fences of [267](267_inserting_crossings_in_convex_slice_channels.md#setup) on $N$ nonvertical segments in general position. Select only convex channels whose open interiors meet the relative interior of a horizontal reference segment $e$, which is omitted from the obstacles. In each selected channel with boundaries $L_D,U_D$ and width $W_D=U_D-L_D$, ask for two piecewise affine functions satisfying (1). For any $0<c,\eta<1$, the worst minimum total number of pieces is $\Theta(N\alpha(N))$. The lower bound only needs finitely many columns to the right of the last widest column of their channels, with $0<W_D<\eta\max W_D$. They lie in right extensions above the reference line. Each extension used has an affine floor there, and every winning upper segment at a query has negative slope. The constants and size threshold can be taken independent of $c,\eta$.

The exact boundaries give the upper bound. Open small slits at crossings with $e$ as in [269 §2](269_pricing_slice_channels_and_lateral_switches.md#price), removing the fences. The true interior switches can still reach a common face through the channel interiors. Their multiplicities are bounded and there are only linearly many chain ends. Use the [single-face bound](https://arxiv.org/abs/2512.11445). By [448](448_linear_relative_clearance_until_the_last_widest_section.md#whole), the central part up to any fixed positive width fraction on the narrowing side has a linear relative approximation for fixed error.

### Transform and separate the channels

Take the table of [449](449_grounded_envelopes_with_relative_separation_after_inversion.md#english) with parameters $c/2$ and $0<\theta<\eta/8$. For $C>2\max_v A_v$ set
$$
              x=1/(C-X),\qquad z=-Y/(C-X).
$$
A strip $[l_g,h_g]$ gives floor $B_g=-h_gx$ and guard $G_g=-l_gx$. The transformed segments have equations $z=(1-(C-A_v)x)/B_v$ on subintervals of $[1/C,2/C)$. At $x_i=1/(C-X_i)$ the gap above the floor ends at $u_i=-Y_ix_i$ with width $x_iw_i$. Indeed, the largest inverse value in the spanning list at $X_i$ is $Y_i$ and no other real segment enters the strip. Each spanning line stays above the floor up to the last query since it decreases and the floor increases.

Choose one closed interval $J\subset(0,2/C)$ containing $1/C$ and all query abscissae in its interior. Realize every floor and guard by a segment covering slightly more than $[0,2/C]$. Change their equations $z=\lambda x$ to $z=\lambda x-\rho/\lambda$ with $\rho>0$ sufficiently small. Their slopes are distinct and positive. Larger slopes cross zero earlier and give higher values throughout $x\ge0$. All roots lie to the left of $J$. All endpoint separations from closed strips and the strict query comparisons persist. Use the same names for the new lines. Take $e$ on $z=0$ covering all roots and $J$ in its interior.

### Why the endpoint fences do not intervene

Start at any abscissa between the zero of $G_g$ and that of $B_g$. The two lines there straddle the reference point. Up to the final query take the gap between $B_g$ and the minimum of $G_g$ and all extended spanning lines. The gap stays positive. Every spanning segment starts above the guard and ends below the floor. Thus its line inside this strip is always real. Both endpoints of every nonspanning segment are on the same side. Every endpoint over the interval in question is outside the closed strip, so a vertical fence toward the gap hits its floor or guard first, if it gets that far. All floor and guard endpoints are outside the interval. This proves that the entire gap reaches the query columns in a single selected channel. Different strips have different channels, separated for instance near $1/C$.

At $\rho=0$ the width at $1/C$ is $(h_g-l_g)/C$ and all queries lie to its right with widths at most $2w_i/C<2\theta(h_g-l_g)/C$. At small positive $\rho$ the ratio to the width at $1/C$ is still below $\eta$. By concavity a column strictly narrower than an earlier one lies after the last widest column.

### Counting

Dividing an affine function of $x$ by $x$ gives an affine function of $X$. At $\rho=0$, subtracting $B_g$ from the proposed upper boundary and dividing by $x$ puts its values in $[cw_i,w_i]$. Three points in one strip are impossible on a single piece by 449. Equivalently, the actual widths satisfy the strict three-point inequality (5). The inequality persists at small positive $\rho$, then under small general-position perturbations. Each query can be enlarged to a small open interval with fixed true supports, retaining (5) for every choice of one abscissa from each of three different intervals of the same strip.

There are only two added segments per strip. Take the table size a constant fraction of $N$ and place any spare segments away from the construction. All covering, endpoint, root-order and strict comparison conditions survive general position. This proves the lower bound. The shared interval $J$ separating strips will also be used in [451](451_a_quadratic_barrier_even_for_fractional_crossed_channel_walls.md#english). $\square$
