module

public import EpsNetsAnalysis.InternalTests
public import Mathlib.MeasureTheory.Integral.Bochner.Set
public import Mathlib.MeasureTheory.Measure.Lebesgue.Basic

@[expose] public section

namespace EpsNets3D.Substitution
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


open MeasureTheory

variable {α : Type} {P : Finset α} {T : Finset (Finset α)}

/-- 最小网从真实叶集中选取，测试族只含树内指定的有限迹。 -/
def certSize (P : Finset α) (T : Finset (Finset α)) (ε : ℝ) : ℝ :=
  (sInf {n : ℕ | ∃ N : Finset α, N ⊆ P ∧
    (∀ S ∈ T, ε*P.card ≤ S.card → ∃ x ∈ N, x ∈ S) ∧ N.card = n} : ℕ)

def unitBand (n k : ℕ) : Set ℝ := Set.Ioc ((k:ℝ)/n) ((k+1:ℝ)/n)

theorem band_iff {n k : ℕ} {x : ℝ} (hn : 0 < n) :
    x ∈ unitBand n k ↔ ⌈x*n⌉₊ = k+1 := by
  have p := Nat.cast_pos (α := ℝ) |>.mpr hn
  rw [unitBand,Set.mem_Ioc,div_lt_iff₀ p,le_div_iff₀ p,← Nat.lt_ceil,← Nat.cast_one (R := ℝ),
    ← Nat.cast_add,← Nat.ceil_le]
  omega

theorem band_subset {n k : ℕ} (h : k < n) : unitBand n k ⊆ Set.Ioc 0 1 := by
  intro x hx
  exact ⟨lt_of_le_of_lt (by positivity : 0 ≤ (k:ℝ)/n) hx.1,
    hx.2.trans ((div_le_one (by exact_mod_cast Nat.zero_lt_of_lt h : (0:ℝ) < n)).mpr
      (by exact_mod_cast Nat.succ_le_of_lt h))⟩

theorem cert_band {k : ℕ} {ε : ℝ} (hp : P.Nonempty) (h : ε ∈ unitBand P.card k) :
    certSize P T ε = demand P T k := by
  have e (S : Finset α) : ε*P.card ≤ S.card ↔ k < S.card := by
    rw [← Nat.ceil_le,(band_iff (card_pos.mpr hp)).mp h]
    exact Nat.succ_le_iff
  simp only [certSize,demand,Accept,e,and_assoc]

theorem cert_partition (hp : P.Nonempty) (T : Finset (Finset α)) :
    (Set.Ioc (0:ℝ) 1).indicator (certSize P T) =
      fun x => ∑ k ∈ range P.card, (unitBand P.card k).indicator (fun _ => (demand P T k:ℝ)) x := by
  have hn := card_pos.mpr hp
  funext x
  by_cases e : x ∈ Set.Ioc (0:ℝ) 1
  · have l := Nat.ceil_pos.mpr (mul_pos e.1 (by exact_mod_cast hn : (0:ℝ) < P.card))
    have u : ⌈x*P.card⌉₊ ≤ P.card :=
      Nat.ceil_le.mpr (mul_le_of_le_one_left (Nat.cast_nonneg _) e.2)
    let k := ⌈x*P.card⌉₊-1
    have r : x ∈ unitBand P.card k := (band_iff hn).mpr (by unfold k; omega)
    rw [Set.indicator_of_mem e,sum_eq_single_of_mem k (mem_range.mpr (by unfold k; omega)),
      Set.indicator_of_mem r,cert_band hp r]
    intro j _ ne
    exact Set.indicator_of_notMem (fun h => ne (Nat.succ.inj
      (((band_iff hn).mp h).symm.trans ((band_iff hn).mp r)))) _
  rw [Set.indicator_of_notMem e]
  exact (sum_eq_zero fun _ hk =>
    Set.indicator_of_notMem (fun h => e (band_subset (mem_range.mp hk) h)) _).symm

theorem band_integrable (n k : ℕ) (a : ℝ) :
    Integrable ((unitBand n k).indicator (fun _ => a)) volume := by
  apply (integrable_indicator_iff measurableSet_Ioc).mpr
  exact integrableOn_const measure_Ioc_lt_top.ne

theorem cert_integrable (hp : P.Nonempty) (T : Finset (Finset α)) :
    IntegrableOn (certSize P T) (Set.Ioc 0 1) volume := by
  rw [← integrable_indicator_iff measurableSet_Ioc,cert_partition hp]
  exact integrable_finsetSum _ (fun _ _ => band_integrable _ _ _)

theorem cert_identity (hp : P.Nonempty) (T : Finset (Finset α)) :
    (∫ ε in Set.Ioc (0:ℝ) 1, certSize P T ε) =
      ((∑ k ∈ range P.card, demand P T k : ℕ):ℝ)/P.card := by
  rw [← integral_indicator measurableSet_Ioc,cert_partition hp,
      integral_finsetSum _ (fun _ _ => band_integrable _ _ _),Nat.cast_sum,Finset.sum_div]
  apply sum_congr rfl
  intro k _
  rw [unitBand,integral_indicator_const _ measurableSet_Ioc,
    Real.volume_real_Ioc_of_le (div_le_div_of_nonneg_right (by linarith) (Nat.cast_nonneg _)),
    smul_eq_mul]
  ring

/-- 递归替换法仅凭内部测试可达到的积分预算。对完整球族没有这种前提。 -/
theorem Internal.integral_bound (h : Internal P T) (hp : P.Nonempty) :
    (∫ ε in Set.Ioc (0:ℝ) 1, certSize P T ε) ≤ 2*lg P.card := by
  let _ : Nonempty α := ⟨hp.choose⟩
  rw [cert_identity hp,div_le_iff₀ (Nat.cast_pos.mpr (card_pos.mpr hp))]
  linarith only [h.sum_bound P.card]

end
end EpsNets3D.Substitution
