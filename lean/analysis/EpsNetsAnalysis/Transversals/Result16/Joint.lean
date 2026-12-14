module

public import EpsNetsAnalysis.Transversals.Result16.Statement
public import EpsNetsAnalysis.Transversals.Result16.Order

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


theorem comparison (p : 0 < d) (q : 2 ≤ N) (g : 8 ≤ k)
    (b : T ≤ k)
    (u : ∀ {m n : ℕ}, T ≤ m → T ≤ n →
      ∀ (P : Fin n → Space m), Function.Injective P →
        (∀ z, gap (fromSite P z) ≤ (1+1/2)*totalBase m n) ∧
        ∀ o,gap (graph P o) ≤ (1+1/2)*totalBase m n)
    (P : Fin N → Space d) (h : Function.Injective P) :
    (∀ z, gap (fromSite P z) ≤ 2*(k:ℝ)^2*order d N) ∧
      ∀ o,gap (graph P o) ≤ 2*(k:ℝ)^2*order d N := by
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rw [Fintype.card_fin];exact q)
  by_cases c : k ≤ N
  · obtain ⟨Q,i,a,f⟩ := pad P h (le_max_left d k)
    obtain ⟨l,r⟩ := u (b.trans (Nat.cast_le.mpr (le_max_right d k))) (b.trans (Nat.cast_le.mpr c)) Q i
    have e : (1+1/2)*totalBase (max d k) N ≤ 2*(k:ℝ)^2*order d N := by
      have x := (simplified (p.trans_le (le_max_left d k))).trans (larger (N:=N) p (by omega : 1 ≤ k))
      have t := mul_nonneg (sq_nonneg (k:ℝ)) (le_trans (by norm_num) (basic p q))
      linarith
    exact ⟨fun z => by rw [a];exact (l z).trans e,fun o => by rw [f];exact (r o).trans e⟩
  have l := trivial_gaps h
  have m : (Fintype.card (Fin N):ℝ)^2 ≤ 2*(k:ℝ)^2*order d N := by
    rw [Fintype.card_fin]
    have y := pow_le_pow_left₀ (Nat.cast_nonneg N)
      (Nat.cast_le.mpr (le_of_not_ge c) : (N:ℝ) ≤ k) 2
    linarith only [y,mul_le_mul_of_nonneg_left (basic p q) (sq_nonneg (k:ℝ))]
  exact ⟨fun z => (l.1 z).2.trans m,fun o => (l.2 o).2.trans m⟩

theorem joint :
    ∃ c C : ℝ,0 < c ∧ 0 < C ∧ ∀ {d N : ℕ},0 < d → 2 ≤ N →
      Example d N (kappa d) (c*order d N) ((N:ℝ)^285) ∧
      (∀ P : Fin N → Space d,Function.Injective P →
        (∀ v,gap (fromSite P v) ≤ C*order d N) ∧
        ∀ u,gap (graph P u) ≤ C*order d N) := by
  obtain ⟨T,l,h⟩ := Window16.uniform_both (by norm_num : (0:ℝ)<1/2)
  obtain ⟨k,q⟩ := exists_nat_gt T
  have b : 8 ≤ k := by exact_mod_cast (l.trans q.le)
  have y : 0 < k := by omega
  have z := growth_pos
  refine ⟨min (growth/12) (1/(k:ℝ)^2),2*(k:ℝ)^2,lt_min (by positivity) (by positivity),by positivity,?_⟩
  intro d N p g
  constructor
  · by_cases a : d < k ∨ N < k
    · exact lower_small p g y a
    have t := (h (q.le.trans (Nat.cast_le.mpr (by omega : k ≤ d)))
      (q.le.trans (Nat.cast_le.mpr (by omega : k ≤ N)))).2.2
    refine t.mono le_rfl ?_ le_rfl
    have s := mul_le_mul_of_nonneg_right (min_le_left (growth/12) (1/(k:ℝ)^2))
      (le_trans (by norm_num) (basic p g))
    linarith only [s,reverse (N:=N) (by omega : 6 ≤ d)]
  apply comparison p g b q.le
  intro m n i j P v
  let _ := value_nontrivial l j
  obtain ⟨f,a⟩ := (h i j).1 P v (Fintype.card_fin n)
  refine ⟨?_,a⟩
  intro r
  have c := f r _ (i.trans (axes m)) (unpriced _ v r)
  rwa [base,min_self] at c

end
end EpsNets3D.Transversals.Navigation16
