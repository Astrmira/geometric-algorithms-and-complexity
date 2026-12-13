module

public import EpsNetsAnalysis.Transversals.Thin.Repair

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

variable [Fintype X]

theorem Simple.sample (g : Simple M L) (a : 0 < m) (u : (L:ℝ) ≤ exp m)
    (I : Finset V) (n : ℕ) :
    ∃ J ⊆ I, price n*J.card + (lost M I m n J).card ≤ price (n+1)*I.card := by
  have t := chance_bounds n
  obtain ⟨J,s,e⟩ := exists_le I t.1.le t.2 (fun J => price n*J.card + (lost M I m n J).card)
  refine ⟨J,s,e.trans ?_⟩
  rw [avg_add,avg_mul,avg_size]
  linarith only [g.total a u I n,mul_le_mul_of_nonneg_right (charge n)
    (Nat.cast_nonneg (α:=ℝ) I.card)]

theorem Simple.iterate (g : Simple M L) (a : 0 < m) (u : (L:ℝ) ≤ exp m)
    (I : Finset V) (n : ℕ) :
    ∃ T, Hits M I (threshold m n) T ∧ (T.card:ℝ) ≤ price n*I.card := by
  induction n generalizing I with
  | zero =>
    refine ⟨I,⟨Subset.refl _,fun x v => ?_⟩,?_⟩
    · obtain ⟨i,b⟩ := card_pos.mp ((threshold_pos a _).trans_le v)
      exact ⟨i,in_row.mp b⟩
    norm_num [price,tol]
    linarith [Nat.cast_nonneg (α:=ℝ) I.card]
  | succ n ih =>
    obtain ⟨J,s,w⟩ := g.sample a u I n
    obtain ⟨H,h,c⟩ := ih J
    obtain ⟨T,p,d⟩ := Hits.repair a s h
    refine ⟨T,p,?_⟩
    exact (Nat.cast_le.mpr d).trans (by rw [Nat.cast_add]; linarith only [w,c])

/-- 单一门槛命中界。L 为所有子族的恰好二元迹的线性系数，m 只需压住其对数。 -/
theorem Simple.net (g : Simple M L) (a : 0 < m) (u : (L:ℝ) ≤ exp m)
    (I : Finset V) (q : 0 < k) :
    ∃ T, Hits M I k T ∧ T.card*k ≤ 2^86*m*I.card := by
  by_cases t : k < 2^80*m
  · refine ⟨I,⟨Subset.refl _,fun x v => ?_⟩,?_⟩
    · obtain ⟨i,b⟩ := card_pos.mp (q.trans_le v)
      exact ⟨i,in_row.mp b⟩
    rw [mul_comm I.card]
    exact Nat.mul_le_mul_right _ (t.le.trans (Nat.mul_le_mul_right _ (by decide)))
  have z : ∃ n, k < threshold m n := by
    refine ⟨k,?_⟩
    apply (Nat.lt_two_pow_self (n:=k)).trans_le
    exact (Nat.pow_le_pow_left (by decide : 2 ≤ 16) k).trans
      (Nat.le_mul_of_pos_left _ (by positivity))
  obtain ⟨n,w,v⟩ : ∃ n, threshold m n ≤ k ∧ k < threshold m (n+1) := by
    have h := Nat.find_spec z
    generalize e : Nat.find z = i at h
    cases i with
    | zero => exact (t (by simpa [threshold] using h)).elim
    | succ i => exact ⟨i,le_of_not_gt (Nat.find_min z (show i < Nat.find z by omega)),h⟩
  obtain ⟨T,h,c⟩ := g.iterate a u I n
  refine ⟨T,⟨h.1,fun x v => h.2 x (w.trans v)⟩,?_⟩
  have d : (T.card:ℝ)*16^n ≤ 4*I.card := by
    rw [price,div_mul_eq_mul_div] at c
    apply ((le_div_iff₀ (by positivity)).mp c).trans
    exact mul_le_mul_of_nonneg_right (sub_le_self _ (tol_bounds n).1.le) (Nat.cast_nonneg _)
  have e : T.card*16^n ≤ 4*I.card := by exact_mod_cast d
  rw [threshold,pow_succ 16 n] at v
  linarith only [Nat.mul_le_mul_right (2^80*m*16) e,Nat.mul_le_mul_left T.card v.le]

end
end EpsNets3D.Transversals.Thin
