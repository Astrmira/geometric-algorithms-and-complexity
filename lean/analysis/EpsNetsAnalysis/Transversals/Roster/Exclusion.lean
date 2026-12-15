module

public import EpsNetsAnalysis.Transversals.Roster.Stress

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open Finset FiniteBallTables

namespace Chart

variable {n m : ℕ} (c : Chart n m)

def bill (z : Fin n → ℝ) (i j : Fin n) : ℝ := 51 * (c.load i j : ℝ) * |z j|

theorem budget (ok : c.checked) (z : Fin n → ℝ) (j : Fin n) :
    1021 * (∑ i, c.bill z i j) ≤ 510 * ((c.D:ℝ) * |(c.w j:ℝ) * z j|) := by
  have q : 1021 * (zsum (fun i => c.load i j):ℝ) ≤ 10 * (c.D:ℝ) * |(c.w j:ℝ)| := by
    exact_mod_cast ok.1.2.2.2 j
  rw [zsum_eq] at q
  simp only [bill, ← sum_mul, ← mul_sum, abs_mul]
  linarith only [mul_le_mul_of_nonneg_right q (abs_nonneg (z j))]

theorem delta (P : Fin 21 → Fin 3 → ℝ) (a : Fin m → Fin 3 → ℝ)
    (b : Fin m → ℝ) (h : Fin 21 → ℝ) (i : Fin n) :
    c.raw P a b h i -
      c.raw ground a b (fun u => h u - ∑ k, a c.base k * (P u k - ground u k)) i =
      ∑ k, (a (c.trial i) k - a c.base k) * (P (c.loc i) k - ground (c.loc i) k) := by
  simp only [raw, sub_mul, mul_sub, sum_sub_distrib]
  ring

/-- 允许各测试有独立的仿射函数。每个站点的高度在全部测试中共享。 -/
theorem excludes (ok : c.checked) {P : Fin 21 → Fin 3 → ℝ}
    (small : ∀ u k, |P u k - ground u k| ≤ 51)
    (a : Fin m → Fin 3 → ℝ) (b : Fin m → ℝ) (h : Fin 21 → ℝ)
    (yes : ∀ i, 0 < c.raw P a b h i ↔
      hit (c.query (c.trial i)).1 (c.query (c.trial i)).2 (c.loc i)) :
    False := by
  let H := fun u => h u - ∑ k, a c.base k * (P u k - ground u k)
  let z := c.raw ground a b H
  have D : (0:ℝ) < c.D := by exact_mod_cast ok.1.1
  refine charge_obstruction (fun i => (c.w i:ℝ)*z i)
    (fun i => (c.w i:ℝ)*c.raw P a b h i) c.D D (c.bill z) ?_ ?_ ?_ ?_ (c.budget ok z)
  · simpa only [Int.cast_zero, zero_mul, sum_const_zero] using c.evaluate a b H ok.2.1
  · intro i
    have s := ok.1.2.2.1 i
    split at s
    · rename_i hp
      exact mul_nonneg (by exact_mod_cast s.le) ((yes i).mpr hp).le
    · rename_i hn
      exact mul_nonneg_of_nonpos_of_nonpos (by exact_mod_cast s.le)
        (le_of_not_gt (fun g => hn ((yes i).mp g)))
  · obtain ⟨i,t⟩ := ok.1.2.1
    have s := ok.1.2.2.1 i
    refine ⟨i,mul_pos (Int.cast_pos.mpr t) ((yes i).mpr ?_)⟩
    split at s
    · assumption
    exact (asymm t s).elim
  · intro i
    rw [← mul_sub, show c.raw P a b h i - z i = _ from c.delta P a b h i]
    have bound := charge_row (fun k => a (c.trial i) k - a c.base k)
      (fun k => P (c.loc i) k - ground (c.loc i) k) z (c.w i) c.D D
      (fun k j => c.dual (c.trial i) k j)
      (c.extract a b H ok (c.trial i)) (small (c.loc i))
    refine bound.trans_eq (sum_congr rfl fun j _ => ?_)
    simp only [bill, load, Int.cast_mul, zsum_eq, Int.cast_abs, mul_assoc]

end Chart

end
end EpsNets3D.Transversals.Roster
