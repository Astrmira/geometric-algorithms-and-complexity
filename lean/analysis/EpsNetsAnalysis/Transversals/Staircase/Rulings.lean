module

public import EpsNetsAnalysis.Transversals.Staircase.Spectrum

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Filter Topology
variable {I J : Type}

-- 在截线的四个独立射影坐标和横向坐标中读出一个三次表。
def chartRead (p : Fin 4 → ℝ) (s : ℝ) : ((Fin 4 → ℝ) × ℝ) →ₗ[ℝ] ℝ where
  toFun z := z.2 / s^4 - ∑ j, p j * (z.1 j / s ^ j.val)
  map_add' x y := by
    simp only [Prod.fst_add, Prod.snd_add, Pi.add_apply,add_div,mul_add,sum_add_distrib]
    ring
  map_smul' a x := by
    simp only [Prod.smul_fst, Prod.smul_snd, Pi.smul_apply, smul_eq_mul, RingHom.id_apply]
    rw [mul_sub,mul_sum, mul_div_assoc]
    congr 1
    refine sum_congr rfl (fun i _ => ?_)
    ring

-- 双边严格符号只需所给有限张表的归一化坐标极限，尺度对所有行列共用。
theorem ruled_table [Fintype I] [Fintype J] (Z : ℝ → I → (Fin 4 → ℝ) × ℝ)
    (x y : I → ℝ) (p : J → Fin 4 → ℝ)
    (hx : ∀ i j, Tendsto (fun s => (Z s i).1 j / s ^ j.val)
      (𝓝[>] (0:ℝ)) (𝓝 (x i ^ j.val)))
    (hy : ∀ i, Tendsto (fun s => (Z s i).2 / s^4) (𝓝[>] (0:ℝ)) (𝓝 (y i)))
    (ht : ∀ i l, y i - ∑ j, p l j * x i ^ j.val ≠ 0) :
    ∀ᶠ s in 𝓝[>] (0:ℝ), ∀ i l, chartRead (p l) s (Z s i) < 0 ↔
      y i - ∑ j, p l j * x i ^ j.val < 0 := by
  refine eventually_all.mpr fun i => eventually_all.mpr fun l => ?_
  have hh : Tendsto (fun s => chartRead (p l) s (Z s i))
      (𝓝[>] (0:ℝ)) (𝓝 (y i - ∑ j, p l j * x i ^ j.val)) := by
    exact (hy i).sub (tendsto_finsetSum _ fun j _ => (hx i j).const_mul (p l j))
  rcases lt_or_gt_of_ne (ht i l) with hn|hp
  · filter_upwards [hh.eventually (gt_mem_nhds hn)] with s hs
    exact iff_of_true hs hn
  filter_upwards [hh.eventually (lt_mem_nhds hp)] with s hs
  exact iff_of_false (not_lt_of_ge (le_of_lt hs)) (not_lt_of_ge hp.le)

end
end EpsNets3D.Transversals.Staircase
