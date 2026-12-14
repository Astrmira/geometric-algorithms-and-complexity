module

public import EpsNetsAnalysis.Transversals.Result16.Estimates

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


/-- 使用共同首项的固定相对误差，直接恢复二进制构造的三个阈值。 -/
theorem binary_consequences : ∃ T : ℝ, 8 ≤ T ∧
    ∀ {d : ℕ}, T ≤ d →
      (binaryRate d (kappa d) ≤ worst d (kappa d) ∧
        worst d (kappa d) ≤ leading d (kappa d)+336*d*log (2*d)) ∧
      (∀ w : ℝ,T ≤ w → binaryRate d (min (kappa d) w) ≤ worst d w) ∧
      ∀ {N : ℕ},T ≤ N →
        Example d N (kappa d) (min (binaryRate d (kappa d)) (log N / log 2 / 8)) ((N:ℝ)^285) := by
  obtain ⟨U,c,g⟩ := Window16.uniform_both (by norm_num : (0:ℝ)<1/4)
  obtain ⟨V,q,r⟩ := unrestricted (by norm_num : (0:ℝ)<1/4)
  refine ⟨max U V,c.trans (le_max_left ..),?_⟩
  intro d p
  have f := (le_max_left ..).trans p
  have i := (le_max_right ..).trans p
  have m : 4 ≤ d := by exact_mod_cast (show 4 ≤ (d:ℝ) by linarith)
  have z : 1 ≤ (kappa d:ℝ) := by linarith [axes d]
  refine ⟨⟨(binary_bound z).trans (r i).2.1.1,explicit_upper m⟩,?_,?_⟩
  · intro w t
    have e : 1 ≤ min (kappa d:ℝ) w := le_min z (by linarith [le_max_left U V])
    exact (binary_bound e).trans ((r i).1 w ((le_max_right ..).trans t)).1
  intro N j
  have t := (le_max_left ..).trans j
  apply (g f t).2.2.mono le_rfl _ le_rfl
  rw [totalBase,mul_min_of_nonneg _ _ (by norm_num : (0:ℝ)≤1-1/4)]
  exact min_le_min (binary_bound z) (binary_size (by have := value_two c t;omega))

def normalized (d : ℕ) := worst d (kappa d)/(d:ℝ)^2

theorem relative (e : 0 < δ) (b : δ ≤ 1) :
    ∀ᶠ d : ℕ in atTop, (1-δ)*(growth/6) ≤ normalized d ∧ normalized d ≤ 2 := by
  obtain ⟨T,c,q⟩ := unrestricted e
  filter_upwards [tendsto_natCast_atTop_atTop.eventually (eventually_ge_atTop T)] with d p
  have m : 6 ≤ d := by exact_mod_cast (show 6 ≤ (d:ℝ) by linarith)
  have u : 0 < d := by omega
  have s : 0 < (d:ℝ)^2 := by positivity
  have a : (d:ℝ)^2*(growth/6) ≤ leading d (kappa d) := by
    unfold leading
    linarith only [mul_le_mul_of_nonneg_left (exponential m) (Nat.cast_nonneg (α:=ℝ) d)]
  have h : leading d (kappa d) ≤ (d:ℝ)^2 := by
    have v : log (kappa d) ≤ (d:ℝ)*2 := by
      refine (exponential_cap u).trans (mul_le_mul_of_nonneg_left ?_ (Nat.cast_nonneg _))
      linarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3)]
    unfold leading
    linarith only [mul_le_mul_of_nonneg_left v (Nat.cast_nonneg (α:=ℝ) d)]
  obtain ⟨l,r⟩ := (q p).2.1
  rw [normalized,worst]
  constructor
  · rw [le_div_iff₀ s]
    apply le_trans _ l
    linarith only [mul_le_mul_of_nonneg_left a (sub_nonneg.mpr b)]
  rw [div_le_iff₀ s]
  exact r.trans (le_trans (mul_le_mul_of_nonneg_left h (by linarith : 0 ≤ 1+δ))
    (mul_le_mul_of_nonneg_right (by linarith) s.le))

theorem growth_liminf : growth/6 ≤ liminf normalized atTop := by
  have v := isCoboundedUnder_ge_of_eventually_le atTop
    ((relative (by norm_num : (0:ℝ)<1) le_rfl).mono (fun _ h => h.2))
  apply le_of_forall_pos_le_add
  intro ε h
  have p : 0 < growth/6 := div_pos growth_pos (by norm_num)
  let δ := min 1 (ε/(growth/6))
  have a : 0 < δ := lt_min zero_lt_one (div_pos h p)
  have j := le_liminf_of_le v ((relative a (min_le_left ..)).mono (fun _ b => b.1))
  have b : δ*(growth/6) ≤ ε := (le_div_iff₀ p).mp (min_le_right ..)
  linarith only [j,b]

theorem numeric_liminf :
    log Oct16.base / log 2 / 32 ≤ liminf normalized atTop ∧
    log (4/3) / log 2 / 32 ≤ liminf normalized atTop := by
  have p : 0 < log 2 := by linarith [log_floor]
  have b : (7:ℝ)/32 ≤ growth := by
    unfold growth
    convert one_sub_inv_le_log_of_pos (by norm_num : (0:ℝ)<32/25) using 1
    norm_num
  have u : Oct16.base ≤ (4:ℝ)/3 := by
    norm_num [Oct16.base,Oct16.mean,Oct16.average,Oct16.ratio]
  have v := log_le_log (zero_lt_one.trans Oct16.base_bounds.1) u
  have c : log (4/3) / log 2 ≤ 2/3 := by
    rw [div_le_iff₀ p]
    linarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ)<4/3),log_floor]
  have j : log (4/3) / log 2 / 32 ≤ liminf normalized atTop :=
    le_trans (by linarith only [c,b]) growth_liminf
  exact ⟨le_trans (div_le_div_of_nonneg_right (div_le_div_of_nonneg_right v p.le)
    (by norm_num)) j,j⟩


end
end EpsNets3D.Transversals.Navigation16
