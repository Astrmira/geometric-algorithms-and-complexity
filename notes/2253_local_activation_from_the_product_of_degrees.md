# 2253　一个稠密子图内部，点度与行长的乘积可以用两次

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) · [1932](1932_the_number_of_interpolation_rounds_up_to_an_additive_constant.md) · [有限核验](../experiments/handbook_20261223/early_batches_marginals_and_torus_decoding.py)

<a id="main"></a>

<a id="s1"></a>

## 1　局部种子数

沿用 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) 的 $G$。固定非负实数 $x,w,L$。有一个子图含 $m^{6-L+o(1)}$ 面旗，至多 $m^{5-x+o(1)}$ 个点、$m^{5-w+o(1)}$ 条行。设
$$
             a=1+x-L>0,\qquad b=1+w-L>0.
$$
其中点度平均至少 $m^{a-o(1)}$，行长平均至少 $m^{b-o(1)}$。

**结论。** 可保留至少半数面旗，使得对每个固定 $\epsilon>0$，用至多
$$
       m^{5-w-2(a+b)+\epsilon}=m^{1-2x-3w+4L+\epsilon}              \tag{1}
$$
条种子行，在有界轮数内就可知道所保留的全部点。若 $5-w-2(a+b)<0$，这样的子图不存在。

实际上令 $D$ 为两侧最小度的乘积，$J$ 为行数，均在剥去度数小于各自初始平均度四分之一的顶点之后计。即使限制在余图内激活，所需的种子行也至多为 $m^\epsilon J/D^2$。而 $J\ge D^2 m^{-o(1)}$ 可直接数从某一行出发、两次换行的路径，见 [2252 第 3 节](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s3)。

<a id="s2"></a>

## 2　不规则度数下的共同抽样

用 [1932 第 2 节](1932_the_number_of_interpolation_rounds_up_to_an_additive_constant.md#tree) 的恢复树。令 $k=2^t$，$t$ 固定。指定一条余行为树根，以下每个内部结点从该行经过两个不同点各走到一条子行。若有父行，所经过的两点均须区别于来点。行标号全树互异。按先父后子、兄弟有序，逐步在允许选择中均匀抽取。每次排除固定个点和已用行后仍有 $(1-o(1))D$ 以上的选择，给定下一行最多对应一个交点。

固定 $l\ge1$ 个叶位以及各自的目标行。两者都符合的概率至多
$$
                           m^{o(1)}D^{-(2-2/k)l}.                  \tag{2}
$$
把指定叶分解成极大满子树。满子树内每个位置都由固定个叶行在 $t$ 轮内激活，在 $G$ 中只有 $m^{o(1)}$ 种候选。每棵满子树的父结点若有入边，亦只有 $m^{o(1)}$ 种候选。因为在暴露这个父结点时，它上方的行已经给定，和满孩子的任一候选行一起，由两个不同交点便能激活它。每个这样的位置除整树根外，可以收取一次 $m^{o(1)}/D$ 的条件概率上界。

若整树满，计入 $2k-2$ 个位置。否则设极大满子树有 $u$ 棵，它们的父结点不同，共可计入 $2l-u+u=2l$ 个位置，除非其中一个父结点为整树根。这时减一，但有 $l\ge k/2$。得 (2)。

令每行独立以概率 $p=\min(1,m^{\epsilon/2}/D^2)$ 入样。取 $k>16/\epsilon$，用 $D\le m^{2+o(1)}$。若 $p<1$，给定样本后记上述随机树的叶全部入样的概率为 $X$。则 $\mathbb E X=p^k$。独立抽两棵树，先固定第一棵，在第二棵按公共叶数展开，由 (2) 得
$$
  \frac{\mathbb E X^2}{p^{2k}}\le
  1+\sum_{l=1}^k\binom kl k^l m^{o(1)}
             (p^{-1}D^{-2+2/k})^l=1+o(1).
$$
全部估计对余图和根一致。由二阶矩法，一次样本以至少一半概率激活指定的根。取 $O(\log m)$ 份独立样本的并，以趋于一的概率激活每一行，并以至少一半概率只用期望总数的两倍以内的种子。由此得到 $m^\epsilon J/D^2$ 的版本。以较小的 $\epsilon$ 应用它，得 (1)。
