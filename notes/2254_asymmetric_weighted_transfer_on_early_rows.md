# 2254　点传到行可削去三分之一，行传到点可削去一半

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) · [2253](2253_local_activation_from_the_product_of_degrees.md) · [有限核验](../experiments/handbook_20261223/early_batches_marginals_and_torus_decoding.py)

<a id="main"></a>

<a id="s1"></a>

## 1　带权转移

取 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md) 的早段图 $G$，在任一方向上以 $V$ 表示输入侧，$W$ 表示输出侧。设 $K(w,v)\ge0$ 只支撑在面旗上，行和至多一，单项至多 $m^{-1+o(1)}$。其列和至多 $m^{o(1)}$。令
$$
    k=\begin{cases}3& V\text{ 是点侧},\\ 2& V\text{ 是行侧},\end{cases}
         \qquad \lambda(x)=\min(x/k,1).
$$

**定理。** 给有限族非负函数 $f_\alpha$，在 $V$ 上处处有 $\sum_\alpha f_\alpha\le1$。若固定 $x\ge0$，有
$$
         f_\alpha\le b,\qquad
         \mathbb E_V f_\alpha\le b\,m^{-x+o(1)}
$$
对所有 $\alpha$ 一致成立，则对每个固定 $\delta>0$，某个 $c>0$ 满足
$$
  \mathbb E_W\sum_\alpha
       (K f_\alpha-b\,m^{-\lambda(x)+\delta})_+\le m^{-c}.           \tag{1}
$$
平均均为均匀平均。$b$ 可随 $m$ 变且允许大于一。与 [1929 第 3 节](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#density) 不同，此处只在早段的剩余图上作转移。证明需要所有过度集中的名单合在一起看。

<a id="s2"></a>

## 2　很多带权矩形可以去重

只须考虑 $\lambda(x)>\delta$ 且 $b>0$。设反之，沿子列有 $m^{-o(1)}$ 的总损失。将 $f_\alpha/b$ 作二进分档，在每个输出、每个标号上，只计单档贡献大于 $b m^{-\lambda(x)+3\delta/4}$ 的档。其余档合计不超过 (1) 的截断门槛，这里将低于 $m^{-2}$ 的尾部作为一档合并。故有某一档仍贡献 $m^{-o(1)}$ 的总平均。

这一档在各 $V$ 上的支撑记为 $S_\alpha$，函数值在 $[c_0,2c_0]$ 中，$c_0=b m^{-t+o(1)}$，沿子列取极限。则 $0\le t\le\lambda(x)-3\delta/4$。令
$$
                     z=\lambda(x)-t-\delta/2 .
$$
每个计入的输出顶点都有至少 $m^{1-z}$ 个邻居在 $S_\alpha$，收集为 $T_\alpha$。将 $|S_\alpha|$ 再二进分档，留下一档仍有 $m^{-o(1)}$ 的总平均。可设其中
$$
 |S_\alpha|=m^{5-v+o(1)},\qquad
 v\ge x-t,\qquad
 |T_\alpha|\le m^{5-v+z+o(1)}.                                    \tag{2}
$$
末式由最大度得到。注意 $v-kz\ge k\delta/2$ 且 $0\le z<1$。

每个矩形 $S_\alpha\times T_\alpha$ 只看其中的面旗，赋权 $c_0$。因 $K$ 的单项上界，面旗的加权总数至少 $m^{6-o(1)}$。每面旗的重叠权至多一，因为输入处有 $\sum f_\alpha\le1$。同时由 (2)，所有矩形的权重之和至多 $m^{v+o(1)}$。

以各自权重为概率独立抽取，每面旗至少以其重叠权的 $1-e^{-1}$ 倍的概率被盖。故存在至多 $m^{v+o(1)}$ 个矩形的并，覆盖 $m^{6-o(1)}$ 面不同的旗。为同时保证两项，可用期望抽取数乘以一个足够大的亚幂作上限，使超出上限的概率乘以总旗数小于期望覆盖数的一半。

<a id="s3"></a>

## 3　打包后用两种种子界

取 $kz<u\le v$ 且 $u<3$，并令 $u$ 与 $kz$ 相差一固定正数。例如可取 $u=\min(v,k-k\delta/4)$。把这些矩形分成至多 $m^{u+o(1)}$ 批，每批至多 $m^{v-u+o(1)}$ 个。每面被盖的旗只交给能盖它的一批。各批用到的输入顶点至多 $m^{5-u+o(1)}$ 个，输出顶点至多 $m^{5-u+z+o(1)}$ 个，所得面旗至多 $m^{6-u+o(1)}$ 面。保留面旗数至少为总数除以两倍批数的批，仍有至少半数旗，每个余批有 $m^{6-u+o(1)}$ 面旗。

在每批中用 [2253 式 (1)](2253_local_activation_from_the_product_of_degrees.md#s1)。该式中的 $L=u$，点侧与行侧的缺额分别为
$$
        (u,u-z)\quad(k=3), \qquad
        (u-z,u)\quad(k=2).
$$
两个最小度的指数下界为 $1,1-z$，次序依方向而定。故每批只需
$$
                     m^{1-u+kz+\epsilon}
$$
条种子行即可在固定轮数内得知至少半数所得旗的点。取 $0<\epsilon<(u-kz)/2$。各批所得旗互不重复，所知点的并至少有 $m^{5-o(1)}$ 个。批数和每批种子数又分别比三次、一次少一固定幂，与 [2252](2252_batch_activation_of_early_rows_requires_cubically_many_batches.md#s1) 矛盾。得 (1)。
