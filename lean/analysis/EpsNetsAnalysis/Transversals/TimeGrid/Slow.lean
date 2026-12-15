module

public import EpsNetsAnalysis.Transversals.TimeGrid.Increment

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


structure Surface (F : ℕ → ℕ → ℝ) (K : ℝ) : Prop where
  nonneg : ∀ a b,0 ≤ F a b
  up : ∀ ⦃a b⦄,a ≤ b → ∀ c,F a c ≤ F b c
  down : ∀ a,∀ ⦃b c⦄,b ≤ c → F a c ≤ F a b
  slope : ∀ a,∀ ⦃b c⦄,b ≤ c → F a b - F a c ≤ (c:ℝ)-b+K
  corner : ∀ ⦃a b c d⦄,a ≤ b → c ≤ d →
    F b c + F a d ≤ F a c + F b d + K

def fee (F : ℕ → ℕ → ℝ) (M : ℝ) (i j k : ℕ) :=
  F k j + M*((i:ℝ)-k)

def slow (M : ℝ) (F : ℕ → ℕ → ℝ) (i j : ℕ) :=
  (range (i+1)).inf' (nonempty_range_iff.mpr (by omega)) (fee F M i j)

theorem slow_le (M : ℝ) (F : ℕ → ℕ → ℝ) (j : ℕ) (b : k ≤ i) :
    slow M F i j ≤ fee F M i j k :=
  inf'_le _ (mem_range.mpr (by omega))

theorem slow_self (M : ℝ) (F : ℕ → ℕ → ℝ) (i j : ℕ) :
    slow M F i j ≤ F i j := by simpa [fee] using slow_le M F j (le_refl i)

theorem minimum (M : ℝ) (F : ℕ → ℕ → ℝ) (i j : ℕ) :
    ∃ k,k ≤ i ∧ slow M F i j = fee F M i j k := by
  obtain ⟨k,p,r⟩ := exists_mem_eq_inf' (show (range (i+1)).Nonempty by simp)
    (fee F M i j)
  exact ⟨k,Nat.le_of_lt_succ (mem_range.mp p),r⟩

theorem transport (M : ℝ) (i j : ℕ) (e : ∀ k,k ≤ i → F k j=G k j) :
    slow M F i j=slow M G i j := by
  obtain ⟨k,b,v⟩ := minimum M F i j
  obtain ⟨l,c,w⟩ := minimum M G i j
  apply le_antisymm
  · rw [w]
    exact (slow_le M F j c).trans_eq (by rw [fee,fee,e _ c])
  rw [v]
  exact (slow_le M G j b).trans_eq (by rw [fee,fee,e _ b])

theorem Surface.slide (h : Surface F K) (v : 0 ≤ M) (a : i ≤ j) (t : ℕ) :
    slow M F i t ≤ slow M F j t ∧
      slow M F j t-slow M F i t ≤ M*((j:ℝ)-i) := by
  obtain ⟨b,r,e⟩ := minimum M F j t
  obtain ⟨c,u,w⟩ := minimum M F i t
  have y := mul_le_mul_of_nonneg_left (Nat.cast_le.mpr a) v
  constructor
  · rcases le_total b i with l|l
    · rw [e]
      exact (slow_le M F t l).trans (by unfold fee;linarith)
    rw [e]
    exact (slow_self M F i t).trans ((h.up l _).trans
      (le_add_of_nonneg_right (mul_nonneg v (sub_nonneg.mpr (Nat.cast_le.mpr r)))))
  have f := slow_le M F t (u.trans a)
  unfold fee at f w
  linarith only [f,w]

end
end EpsNets3D.Transversals.TimeGrid
