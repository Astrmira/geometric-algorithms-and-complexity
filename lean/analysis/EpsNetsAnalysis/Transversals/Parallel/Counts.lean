module

public import EpsNetsAnalysis.Transversals.Parallel.Slab
public import EpsNetsAnalysis.NoAlternation

@[expose] public section

namespace EpsNets3D.Transversals.Parallel
noncomputable section
open scoped Classical
open Finset

variable {M g m h : ℕ} {z y : ℕ → ℝ} {t : ℝ}

def cdf (M : ℕ) (z : ℕ → ℝ) (t : ℝ) := ((range M).filter fun i => z i ≤ t).card

theorem cdf_iff (hz : Monotone z) :
    h < cdf M z t ↔ h < M ∧ z h ≤ t := by
  constructor
  · intro a
    by_contra b
    have p : ((range M).filter fun i => z i ≤ t) ⊆ range h := by
      intro i hi
      obtain ⟨si,ti⟩ := mem_filter.mp hi
      apply mem_range.mpr
      by_contra! e
      exact b ⟨lt_of_le_of_lt e (mem_range.mp si),(hz e).trans ti⟩
    have w := card_le_card p
    rw [card_range] at w
    exact a.not_ge w
  rintro ⟨a,b⟩
  have p : range (h+1) ⊆ ((range M).filter fun i => z i ≤ t) := by
    intro i hi
    have r : i ≤ h := Nat.le_of_lt_succ (mem_range.mp hi)
    exact mem_filter.mpr ⟨mem_range.mpr (r.trans_lt a),(hz r).trans b⟩
  have w := card_le_card p
  rw [card_range] at w
  exact w

theorem one_direction (hz : Monotone z) (hy : Monotone y)
    (controls : ∀ m : ℕ, g+2 ≤ m → m ≤ M →
     ∃ j : ℕ, m-g-1 ≤ j ∧ j ≤ m-2 ∧ y (j-1) < z (j+1)) :
    cdf M z t ≤ cdf M y t + (g+1) := by
  let a := cdf M z t
  have ha : a ≤ M := by
    simpa only [a,cdf,card_range] using
      card_le_card (filter_subset (fun i => z i ≤ t) (range M))
  by_cases h : g+2 ≤ a
  · obtain ⟨j,b,c,d⟩ := controls a h ha
    have e := ((cdf_iff hz).mp (show j+1 < cdf M z t by change j+1 < a; omega)).2
    have f := (cdf_iff (M := M) (h := j-1) (t:=t) hy).mpr
      ⟨by omega,d.le.trans e⟩
    change a ≤ _
    omega
  change a ≤ _
  omega

theorem interleave (hz : Monotone z) (hy : Monotone y)
    (shared : ∀ m : ℕ, g+2 ≤ m → m ≤ M →
     ∃ j : ℕ, m-g-1 ≤ j ∧ j ≤ m-2 ∧ ∃ c : ℝ,
       y (j-1) < c ∧ c < z (j+1) ∧ z (j-1) < c ∧ c < y (j+1)) :
    cdf M z t ≤ cdf M y t + (g+1) ∧ cdf M y t ≤ cdf M z t + (g+1) := by
  constructor
  · apply one_direction hz hy
    intro m hm hM
    obtain ⟨j,a,b,_,x,y,_⟩ := shared m hm hM
    exact ⟨j,a,b,x.trans y⟩
  apply one_direction hy hz
  intro m hm hM
  obtain ⟨j,a,b,_,_,_,x,y⟩ := shared m hm hM
  exact ⟨j,a,b,x.trans y⟩

end
end EpsNets3D.Transversals.Parallel
