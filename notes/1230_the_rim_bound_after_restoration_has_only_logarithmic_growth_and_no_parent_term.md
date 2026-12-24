# 1230　恢复旧分界后，真实边界量只放大多对数，不添旧单形数项

2026-12-24 UTC · [单旧格估计](1227_one_rim_measure_and_two_contact_counts_in_a_single_old_simplex.md#cap) · [第二种放大](1229_restore_old_simplex_walls_only_inside_complex_chambers_of_the_merged_partition.md#second) · [English proof](#english)

<a id="main"></a>

## 1　第二种放大的另一半

**定理 1。** 采用 1229 的同一份输出。在放大率 $s$ 固定后，可以选 $\theta$ 使
$$
 \boxed{\displaystyle
       \frac{\mathbb E Y'}{s^{d-1}}
        \le C_d\log^{C_d}(2s)\,Y+B_s U .}                         \tag{1}
$$
主项常数不依赖 $\theta$。特别地，对任意 $\epsilon>0$，可取充分大的 $s$ 使主项系数至多 $s^\epsilon$，1229 式 (1) 的节省指数 $\beta_0$ 仍只依赖 $d$。

给定第一批。对可用旧格 $P$，令 $L_P\subseteq A_P$ 为**当前输入中**实际进入 $P^\circ$ 且没有任何真实边界面进入 $P^\circ$ 的标号表。名单在两次抽样前就已确定。可用性保证第一批在 $P$ 中所用的支撑恰来自该表的入样部分。

**引理 2。** 在一个普通窗 $Q$ 和其组成旧格 $P$ 的共同开部，最终支撑排列恰为将下列两份样本的并在 $L_P$ 上作完整排列，再限于这一共同开部。

* 全局的第一批指示；
* 该窗预备的全部第二批指示。

**证明。** 第一批已把 $P^\circ\cap Q^\circ$ 定为一只开小格，见 1229 引理 1。第二批中若有一道实际使用的支撑切过该开交，在 $Q^\circ$ 内它是完整实际截面，所以该位进入 $P^\circ$。普通性排除了它有任何真实边界面进入 $P^\circ$，故它在 $L_P$ 内。反过来，$L_P$ 中任何入选支撑若切过共同开部，实际部分必进 $Q^\circ$，所以第二批在那里确实使用它。其余墙对开交的细分没有影响。$\square$

<a id="ordinary"></a>

## 2　普通窗只需计算一次完整排列

在 $P$ 内按引理 2 看一只开排列室 $D^\circ$。它在唯一一只末室 $C$ 中。若 $C$ 需要恢复旧分界，则 $D=C\cap P$，实际在 $D$ 中使用 $O_d(v(D))$ 只单形。若 $C$ 不恢复，整只 $C$ 最多使用 $C_d s^{1/2}$ 只单形。

任一下一输入的边界面在普通窗中的开输出命中，可选一个命中点避开旧格骨架，故可指派给一只这样的 $D^\circ$。相对一般输入使得在截面的相对开部总能如此取点。对恢复的部分使用 1227 式 (6) 的逐室支付。对未恢复的部分，只要 $D^\circ$ 遇到一个边界面，就按 $C_d s^{1/2}$ 个开命中计。由 1227 式 (3) 乘 $C_d s^{1/2}$ 足够。两份支付均为非负上界，可以在所有 $D$ 上都算一遍。恢复部分即使只选部分单形，配额上界也按这批实际保留的单形使用。

这里须严格规定取期望的次序，以免多乘窗数或 $b$ 的正幂。

1. 给定第一批，逐窗计算上述收费的期望，去掉第二批的成功条件，每窗只乘二。取的是各窗非负数的**和**，没有对全部成功的联合事件求倒数。
2. 在上界中去掉普通性的指示。对每只组成旧格，只保留在其 $L_P$ 上计算的排列费用，限于属于本窗的第一批符号格。即使某份未筛选样本本来不会使用该排列，也可以计算这份非负上界。具体可取 1227 的逐子集开接触指示、室顶点数和配额代价上界，均由当前输入及两批指示确定。对小室开命中的接触指示，可先在一次公共的下一输入上计算，再按 1227 第 2 节退回当前指示。
3. 给定第一批，各窗未条件化的第二批指示的边缘律完全相同。为计算上界之和的期望，给所有窗换成**同一份**独立第二批指示。未断言原来筛选后的样本具有这个联合律。
4. 现在固定可用 $P$。各窗所用的第一批符号格恰是 $P$ 中互不重复的完整清单。第二批在 $P$ 内也相同。因此相加后只支付一次 $P$ 内的全部排列费用。去掉 $P$ 可用的限制，得到非负上界。至此才平均第一批。两批并集在预定 $L_P$ 上按位独立，入样率
$$
                      bq+\rho-bq\rho\le C_d p\log(2s).
$$

于是 1227 式 (3)、(6) 对全部旧格直接适用。普通窗总贡献至多
$$
                  C_d s^{d-1}\log^{C_d}(2s)Y+B_s U.              \tag{2}
$$
尤其没有为同一旧格的众多母窗再付一次排列费。

<a id="others"></a>

## 3　冻结窗与例外窗

冻结窗逐一在原 $P$ 上独立补抽。给定初批后，1227 式 (6) 直接适用。可把这些非负上界扩大到所有旧格，再平均初批。仍是 (2)。冻结格多只会在 1229 式 (1) 中使 $Y$ 的常数变大，不能在本式主项中带进 $\theta^{-1}$。

对例外窗，任何下一输入实际边界面若进入该窗中的一只输出开单形，就在当前输入中进入某只组成旧开格。由 1229 式 (2)，其全部可能数至多 $z_Q/q$。每窗成功输出只数至多 $B_s$，不依赖 $\theta$。例外窗概率至多 $2\rho z_Q/q$，这第二个因子是来自一个真实入样事件的概率上界。二者即使来自同一原片也可相乘，因为前者已按全部可能身份作确定性上界。条件于第一批，全部例外贡献至多
$$
          B_s\sum_Q \frac{\rho z_Q}{q}\frac{p z_Q}{q}
                   \le B'_s\sum_Q z_Q^2
                   \le B''_s\theta Y .                          \tag{3}
$$
现在令 $B''_s\theta\le1$，把 (3) 并入 (2) 即得 (1)。$\square$

<a id="scope"></a>

## 4　常数的用途

第二种放大不保证 $Y$ 也收缩。它保证 $F$ 的收缩幂次不随边界项允许的增长幂次趋于零，且 (1) 的右端完全没有来自 $F$ 的项。这样同一固定 $s$ 可反复使用许多次，而 $B_s$ 只作为非对角系数或外部项出现。

<a id="english"></a>

## English proof

In an ordinary window the active supports restricted to a constituent old simplex agree with the union of the two samples on its predetermined list of complete labels, restricted to the first sign cell. A selected partial label anywhere in a constituent would have made the window exceptional. Each restored piece uses a linear number of simplices in its own vertex count. An unrestored chamber uses only $O_d(s^{1/2})$ simplices in total.

Condition on the first draw. Bound the nonnegative charges of each ordinary window by twice the unconditioned expectation, then drop the ordinary-window indicator in these upper bounds. The unconditioned second draw has the same law at every window, so for the expectation of the sum use a common one. In a fixed usable old simplex the first sign cells now reassemble into a single full arrangement. Drop usability and average the first draw. Each label is in the union independently at rate at most $C_dp\log(2s)$. Apply Note 1227, with no window multiplicity.

Frozen parents obey the single-simplex estimate directly. In an exceptional window the probability of exception is $O_s(z_Q)$ and every outcome has at most $O_s(z_Q)$ possible rim charge. Summing gives $O_s(\theta)Y$. Choose the threshold last. This proves (1).
