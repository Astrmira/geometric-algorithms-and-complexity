# 1035　三维单表充分条件中的双对数由三次降为二次

2026-12-23 UTC · [新旧端点](937_a_nearly_second_log_moment_for_unrestricted_spatial_cycles.md#main) · [优先数分档](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#budget) · [固定实际对](943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md#uses) · [分开终点](1031_the_single_blue_contact_log_moment_suffices_without_any_pair_moment.md#main) · [短段总价](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#cost) · [English proof](#english)

<a id="main"></a>

## 1　现在只需平方

在 1031 的三维一般位置设置中，有
$$
       \boxed{\displaystyle
        \tau(S,r)=
        O\left(N+\mathbb E\sum_b L(w_b)J(w_b)^2\right),}            \tag{1}
$$
其中 $N=r^2+m(r/n)^3$，$L(w)=1+\log(1+w)$，$J(w)=1+\log L(w)$，$w_b$ 是**原蓝接触**内全部直接和横侧横穿数。退化情形仍按 151 取一般位置的统一界。例如对某个 $\eta>0$ 有
$$
       \mathbb E\#\{b:w_b\ge 2^i\}\le
          \frac{C N}{(1+i)(1+\log(2+i))^{3+\eta}}\qquad(i\ge0)      \tag{2}
$$
就足够在三维达到手册目标。还没有对所有输入证明此尾界。

## 2　按登记次数检查全部平方

令 $b_i=1+\log(2+i)$，$i_o=\lfloor\log_2 w_o\rfloor$，步宽按 937 §2。改用
$$
               E_2=N+\mathbb E\sum_o b_{i_o}^2.
$$
沿用 940 的选择规则，即蓝并在 $x_B\le A b_{i_o}$ 时取整棵子树，否则仅处理本步，$A$ 为足够大常数。令 $u_o$ 为 937 的短名单和。由该篇 (3)–(4)，
$$
   \mathbb E\sum_o\left(
           u_o^2+
           {\bf1}_{u_o>A b_{i_o}}
                      (u_o^3+(1+i_o)^3)\right)=O(E_2).              \tag{3}
$$
事实上阈值以下的第一项每步只付 $A^2 b_{i_o}^2$。超阈部分以 $O((1+i)N)$ 的逐档指数矩吸收固定次幂后，取大 $A$ 使各档尾和为 $O(N/(2+i)^2)$。同理，登记一次的每个价格在它本身的登记档收平方，乘 $b_i$ 的一次价格也可用平方和。各登记都有不小于原档的对应步，步上被登记次数有界。

1. 红拆由 1034 §4 第一条按 $O(1+u_o^2)$ 支付。未成批的蓝并仍可用原立方估计。此时 $u_o>A b_{i_o}$，按 937 式 (5) 拆开旧端价，$(1+i_o)^3$ 已在 (3) 中；同距树的 $(1+j_o)^3$ 用 839 式 (1)，超额三次矩合计 $O(N)$。
2. 成批子树以 1034 §4 第二条代替 936 式 (4)。入边项只剩 $h_B(1+x_B+x_B^2)$，故 $O(h_B b_{i_o}^2)$ 足够。树的叶数 $h_B$ 至多为内部步数两倍，向下各步的档不减。叶图用两个端价及原边检验的平方。每道原分界最多给两叶。全局 $Z$ 只付一次，因成批父体和单付的实际父体开部不交，所有标记原边均被 629 排除。延长部分不作实际切割。
3. 940 式 (1) 的原边和用 $2x_B S_B\le h_B x_B^2+\sum_J\omega(V_J)^2$，根图用根的两端及两份原边检验。所选根互不嵌套，其端记录各至多使用两次。
4. 贯穿的前两类按 942 式 (1) 只用平方。第 3、4 类的阈值本来就是 $C b_i^2$，见 943 式 (3)–(4)。分别按原分界、批根付这一项，超额仍按实际对截尾。第 5 类中 1029 §4 已用 $O(\sum_A b_a^2)$ 加可和尾，故可将 1029 的 $E_0$ 换成 $E_2$。真面终点按 1030 式 (3) 恰好给 (1) 右端。

这里没有用不同登记档的两个高价格的乘积小于较小档的平方。所有允许相乘的位置都取两边的平方之和，或已按 942 的五类拆开。

最后，937 §5 在从任一蓝端第 $j$ 道横穿成为纪录的条件下，对紧邻旧宽 $W'$ 给出 $\mathbb E L(W')\le C L(j)$。$t\mapsto(1+\log t)^2$ 在 $t\ge1$ 上凹，故 $\mathbb E J(W')^2\le C'J(j)^2$。每条接触从两端付
$$
             O\left(1+\sum_{j\le w_b}J(j)^2/j\right)
                 =O(L(w_b)J(w_b)^2).
$$
每道红接触的起始块按 $j=1$ 的无条件界，蓝并宽度由对应旧块控制，归入同一旧块次数有界。中间体和最后列复原仍用 841 §3。故 (1) 成立。分部求和给 (2)。$\square$

<a id="english"></a>

## English proof

Keep the selected-subtree rule of Note 940 and replace its step budget by $E_2$ with exponent two. Below the threshold the ordinary prices need only their squares. Above it the exponential moments of Note 937 still cover the cubic tail (3), including the polynomial in the scale index. Red splits use the constant-complexity part of Note 1034. A standalone blue merge is above threshold. The old endpoint is handled as before by the equal-distance tree, the cubic excess and (3).

For a selected subtree Note 1034 removes the cubic rim charge of Note 936. Its remaining rim term is at most a constant times the number of leaves times the square of the selection threshold, paid by descendant steps. These and the standalone bodies are interior-disjoint and exclude all marked rims, so the global excess is paid once. Leaves and selected roots require bounded uses of their endpoint records. The first two through-pair classes only require squares. Classes three and four already use squared thresholds in Note 943. The proof for physical stops in Note 1029 uses only squares and a summable tail. Real stops are covered by Note 1030 with exponent two.

Finally apply Jensen to the concave function $(1+\log t)^2$ for $t\ge1$, with the conditional logarithmic width estimate of Note 937. Summing the record probabilities from both ends gives (1). This changes the sufficient width tail but does not establish it.
