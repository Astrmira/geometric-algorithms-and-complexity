# 2185　从平面曲线取一条分支，把读数延伸到整条实轴

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) · [2137](2137_eliminating_private_variables_and_a_common_linear_block.md) · [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) · [有限核验](../experiments/handbook_20261223/ordered_walks_tangent_exceptions_and_dual_curves.py)

<a id="main"></a>

<a id="s1"></a>

## 1　投影方向可以后选

用 [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1) 的共同表和短式。在平面给出一个多项式 $P$，总次数和系数按该节计，允许先代入固定个由短式得到的常数，代入后不是零多项式。取 $P(z)=0$。固定一个分量 $a(z)$，也可以是给定的仿射函数。投影 $\pi$ 是以后选取的非恒定仿射函数。两份仿射函数的系数均可由短式读出。

在看到投影以前，可只依赖 $P,z$ 选一个非零向量 $v$。以后若
$$
           \partial_v\pi\ne0,\qquad
              |\partial_v a|\le L|\partial_v\pi|,\qquad L>0 ,        \tag{1}
$$
则能从短式中选一个全实轴上的函数 $G$，使
$$
               G(\pi z)=a(z),\qquad \operatorname{Lip}(G)\le2L .    \tag{2}
$$
这里 $L$ 可由短式读出。函数的实输入只有一个，选式可以看 $z$，执行时不带入 $z$。这一点对路径的中间顶点重要。

<a id="s2"></a>

## 2　重根与端点

取在 $z$ 处非零的最低阶偏导数，阶数至少为一。从这个求导式去掉一次求导，得 $Q$，使 $Q(z)=0$ 且 $\nabla Q(z)\ne0$。取 $v$ 垂直于该梯度。此后只用 $Q$ 在该点的零集，不要求 $P$ 与 $Q$ 在旁边有相同的零集。

取 $w=\pi z$ 及一个补足坐标 $t$，可用原坐标中的一个。在这份坐标下 $Q_t\ne0$。近旁有解析分支 $t=t(w)$，把 $a$ 也写成这两坐标的函数，沿支的导数为 $a_w-a_t Q_w/Q_t$。在目标点固定 $Q$ 的各个 $t$ 导数的符号。用
$$
     Q=0,\quad\text{指定的导数符号},\quad
          |a_w Q_t-a_t Q_w|\le 2L|Q_t|
$$
选根。每个 $w$ 最多选到一个 $t$，因已指定 $Q_t$ 非零，且有 [2184 第一节](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1) 的根判别。

下面说明可以用短式选到包含目标值的一段。先将选根条件投影到 $w$ 轴。对每种完整导数符号，记录它是否出现在某个实根上，同时记录 $Q$ 的实际次数。用 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s1) 消元，按所得非恒零的一元多项式的根，再加选根条件投影的边界分点，切成点与开区间。所有有限分点均可由短式给出。若目标值是分点，直接用该点及指定根给出常值函数。

开区间上各根的次序不变，指定的简单根是一条解析分支。具体地，实根总数、各重数及实根的重数之和不变。根在局部有界，且每个实根的小邻域内按重数计的复根总数不变，非实根在小扰动下不碰实轴。因此每个实根小邻域内恰有一个不同的实根。沿这些连续根，任何指定阶的导数为零的根数恒定，非零条件又开，故每个符号局部不变。由隐函数定理和唯一性即得。选中分量在这一整段的导数模至多 $2L$。

在每个有限端点取内侧极限，在相应外侧作常值延伸。有限极限由 Lipschitz 性保证，极限本身可用固定个量词表达。合成所得正是 (2)。上述各步对公共实数没有分离性要求。用补足坐标作变换时可先清去非零分母。
