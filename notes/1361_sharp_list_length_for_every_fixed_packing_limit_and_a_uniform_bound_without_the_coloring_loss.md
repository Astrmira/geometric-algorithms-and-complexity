# 1361　固定装填数的表长紧阶，变动装填数时免去着色损失

2026-12-24 UTC · 手册第 2 问 · [三门槛估计](1360_conditional_entropy_pays_for_small_losses_and_rare_survivals_at_different_rates.md#main) · [确定性分支](1351_deterministic_branch_depth_and_the_two_integer_packing_bounds.md#tree) · [下界](1352_internal_prefix_lines_and_the_exact_packing_staircases_away_from_their_jumps.md#threshold) · [随机平移](1350_the_shared_mass_in_a_shifted_tree_gives_the_sharp_exponent_for_horizontal_exclusion.md#charge) · [English proof](#english)

<a id="main"></a>

## 1　结论

沿用 1352 的三个极值量。对每个固定整数 $s\ge1$，把余下装填数限制在 $s$ 以内所需的最小逐线表长满足
$$
 \boxed{\,L_s(M)=\Theta_s(M^{1/r}),\qquad
  r=\begin{cases}
      \lfloor\log_2 s\rfloor+1 &\text{异斜率共点或正高分离},\\
      \lfloor\log_2(s+1)\rfloor &\text{正长不交}.
  \end{cases}}                                                       \tag{1}
$$
正高分离可以只给横表。正长不交时每种表均允许同一长度。这里解决的是固定 $s$ 时的量级，精确乘法常数未定。

另有一致上界。记 $V=\log(2M)$，$4\le u\le V$。可取
$$
           |X_i|\le C e^u(V/u)^2,\qquad
           |H_i|+|D_i|\le C e^u V/u                               \tag{2}
$$
使三种装填数均至多 $C 2^{V/u}$，前两种只用横表。另一选择是让 $H_i,D_i$ 的总长降为 $O(V)$，此时第三种上界额外乘 $V$。后一选择沿用 1350 第 4 节。

设 $F(M)$ 为表长与装填数共用的最小预算。取 $a=\log2$，由 1357 和 (2)，三种任务均有
$$
       \sqrt{aV}-\tfrac18\log V-O(1)
          \le\log F(M)\le\sqrt{aV}+\tfrac12\log V+O(1).             \tag{3}
$$
上界取 $u=\sqrt{aV}-\tfrac12\log V$，注意 $aV/u=\sqrt{aV}+\tfrac12\log V+O(1)$。

<a id="test"></a>

## 2　坏分支的三种证据

令 $\theta=e^{-u}$。对两个损失 $A,B\in[0,1)$ 检查以下坏事件：
$$
 \begin{array}{ll}
   A\ge\sqrt\theta,\ B\ge\sqrt\theta,&\\
   1-A\le\sqrt\theta,\ B\ge\theta,&\\
   1-B\le\sqrt\theta,\ A\ge\theta.&
 \end{array}                                                         \tag{4}
$$
按 1360 取权重。固定 $i,t$，在所有整数对 $(j,k)$ 上用 $A=A_i^{(t)}(j),\ B=B_i^{(t)}(j+k)$。由该篇式 (1)，满足 (4) 至少一项的整数对总数至多
$$
                         C(t+1)^6 e^u(V/u)^2 .                       \tag{5}
$$
这里第二种用的是**小保留率**与**小损失门槛**的乘积，第一种用两份平方根门槛。

若条件在某父矩形内，两个坐标在子侧 $b$ 的概率为 $p_b,q_b$，两侧互补。每侧均有一个标号，其余侧概率 $1-p_b,1-q_b$ 各由此标号的 $A,B$ 控制且未触发 (4)。则每侧必有 $\min(p_b,q_b)<\theta$。否则对某侧两者均至少为 $\theta$，看这侧标号的第一种检查，得 $p_b$ 或 $q_b$ 大于 $1-\sqrt\theta$。于是对面标号触发第二或第三种检查，矛盾。因而每个子矩形的联合质量小于父质量的 $\theta$ 倍。

<a id="fixed"></a>

## 3　确定性树给出紧阶

在 1351 的树中仅对 $m=s+1$ 个区间考虑，取 $t=\lceil\log_2(256m)\rceil$，将 (5) 的全部 $k$ 记入横表。两张正值表分别记下 $A_i^{(t)}(j)\ge\theta$、$B_i^{(t)}(j)\ge\theta$ 所在 $j$ 及左右各 $t+2$ 个相邻档。后两者共至多 $C_s e^u V/u$ 项。

空隙分支由第 2 节得质量下降，长区间取出分支则由两张正值表分别得到同一倍数。取 $u=V/r+1$，对固定 $s$ 和大 $M$ 有 $u\ge4$。1360 不要求 $u\le V$。树深至多 $r-1$。叶数至多 $2^{r-1}$，节点数至多 $2^r-1$，所需情形均排除 $s+1$ 项。表长至多 $C_s M^{1/r}$。结合 1352 式 (3) 下界得到 (1)。

<a id="variable"></a>

## 4　用随机平移统一控制所有真分支

仍取 1360 的权重。对每个 $i,k$，将触发 (4) 的所有 $(t,j)$ 的 $4\cdot 2^{-t}$ 相加。总和超过 $1/8$ 的 $k$ 放入 $X_i$。由 (5) 对 $t$ 求和得 (2) 的横表界。

在给定 $x,y$ 处对两个端点 $z_i=a_i,\ w_i=(y-b_i)/x$ 使用 1350 的共同随机平移。给长度 $2^j$ 的子格，按端点距子格边界的最小距离属于 $[2^{j-t-1},2^{j-t})$ 选择 $t$。若两端点同入此子格，其父格条件下走入另一半的两份概率由 $A_i^{(t)}(j),B_i^{(t)}(j+[x])$ 控制。每个 $t,j$ 所用距离事件的概率至多 $4\cdot2^{-t}$。故在从根到指定格的整条路径上，未排除横档的标号触发一次 (4) 的概率至多 $1/8$。

分离情形取与 1350 第 3 节相同的层，保留至少一半成员的路径后，每次真分支的两个孩子各被一条保留路径使用。由第 2 节，质量均下降至少 $e^u$ 倍，故原族至多 $2\cdot2^{V/u}$ 项。

<a id="chains"></a>

## 5　长区间在只有一个方向继续时的计数

对正长不交情形，给每个区间指定格长在 $[16d_i,32d_i)$ 的一层，$d_i=w_i-z_i$。要求两个端点各距所在格边界至少 $d_i$，且同格。随机平移失败率至多 $3/16$，因为只要从 $z_i-d_i$ 到 $w_i+d_i$ 之间没有格边界即可。共同根层足够大，全族同根失败率至多 $1/16$。加上上节的 $1/8$，一次平移可使全族同根且至少一半成员均保留。取通向这些指定格的路径树，在成员的指定格处记录该成员，允许一条路径的终点在另一条路径的内部。每格至多 32 个记录，因各长度大于格长的 $1/32$ 且不交。

仍给格 $J$ 赋予全部标号中两端点同在 $J$ 的总质量。在有某个记录 $i$ 的格 $J$ 内，条件化在两端同入该格。写 $j=[d_i]$。第一坐标的小球半径 $2^{j-4}$，第二坐标小球半径 $2^{[h_i]-4}/x$，均至多 $d_i/16$，含于各自的格内。为使外球也能覆盖整个格，取 $t=7$ 及尺度 $j+6,[h_i]+6$，并把上述正值表按此尺度与宽度定义，具体为
$$
 D_i=\{j:A_i^{(7)}(j+6)\ge\theta\},\qquad
 H_i=\{j:B_i^{(7)}(j+6)\ge\theta\}.                                 \tag{6}
$$
由 1360 得 (2) 的正值表长界。于是任一坐标在相应小球外的概率至多 $\theta$。向下六层或更多的后代格长小于 $d_i/2$，必避开两个小球之一，联合质量至多 $\theta$ 倍。此论证无需后代格自身有记录。

按严格祖先中真分支的个数 $b$ 对节点分组。同一 $b$ 至多 $2^b$ 条不分叉的链，每链可把末端分支节点计入链内。链首质量至多 $\theta^b$。在每链中从上到下选第一个有记录的节点，跳过接下来五层，重复。相邻入选节点间质量比至多 $\theta$，故每链有记录的节点总数至多 $6(1+\lfloor V/u\rfloor-b)$。因为所有非空节点质量至少 $1/(2M)$，总记录数至多
$$
           192\sum_{b=0}^{\lfloor V/u\rfloor}
                     2^b(1+\lfloor V/u\rfloor-b)=O(2^{V/u}).
$$
把初始保留率计入常数，即得 (2)。$\square$

<a id="english"></a>

## English proof

Let $V=\log(2M)$ and $\theta=e^{-u}$. The least per-list length for a fixed packing limit $s$ is given by (1). For varying $4\le u\le V$ the lengths (2) give packing at most $C2^{V/u}$. The first two tasks only require the horizontal list. These estimates and 1357 imply (3).

For the three tests (4), the conditional estimates of 1360 bound the number of pairs $(j,k)$ triggering any test for $A_i^{(t)}(j),B_i^{(t)}(j+k)$ by (5). At a split let $p_b,q_b$ be the two conditional marginal probabilities of side $b$, and assume a witness on each side with losses dominating the two opposite probabilities and passing the tests. If both $p_b,q_b\ge\theta$, the first test on side $b$ forces one above $1-\sqrt\theta$. At the opposite witness the second or third test fails. Thus each joint child mass is less than $\theta$ times the parent mass.

For fixed $s$ apply the padded rectangles of 1351 to $m=s+1$ intervals, excluding all $k$ in (5) for the specified constant width $t$. For long intervals use losses at threshold $\theta$ and enlarge the resulting lists by $t+2$ on both sides. Both ways of splitting now reduce mass by the factor $\theta$. At $u=V/r+1$ depth is at most $r-1$, giving the upper bound in (1) by counting leaves or vertices. Use 1352 for the lower bound.

For the uniform estimate, for each $k$ sum $4\cdot2^{-t}$ over all bad $(t,j)$ and exclude sums above $1/8$. Equation (5) gives (2). Use the common shifted grid from 1350. At every nonexcluded label the probability of a bad test anywhere on its path is at most $1/8$. Retain at least half the family with common root and endpoints in their prescribed cells. At each true branching both child masses fall by a factor at least $e^u$. For separated families the stopping cells are disjoint, giving the claim.

For disjoint positive intervals use (6). At each stopping cell of length in $[16d_i,32d_i)$ additionally require an endpoint margin $d_i$, still retaining at least half since failure probability is at most $3/16$ and common-root failure at most $1/16$. The small balls in (6) fit in that cell, the outer balls cover it, and each coordinate has conditional mass at most $\theta$ outside its own small ball. A descendant six levels below misses at least one of these balls, so has mass at most $\theta$ times the stopping cell mass. Each cell receives at most 32 records. With $b$ strict branching ancestors there are at most $2^b$ chains. Each contains at most $6(1+\lfloor V/u\rfloor-b)$ recorded cells by taking them six levels apart. The resulting geometric sum proves (2). $\square$
