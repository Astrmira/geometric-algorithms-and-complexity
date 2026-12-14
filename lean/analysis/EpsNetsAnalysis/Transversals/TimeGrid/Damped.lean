module

public import EpsNetsAnalysis.Transversals.TimeGrid.Slow
public import EpsNetsAnalysis.Transversals.TimeGrid.Approx

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


theorem Surface.damped (h : Surface F K) (v : 0 ≤ M) (w : 0 ≤ K) :
    Surface (slow M F) K := by
  refine ⟨?_,fun _ _ a c => (h.slide v a c).1,?_,?_,?_⟩
  · intro i j
    obtain ⟨k,r,e⟩ := minimum M F i j
    rw [e]
    exact add_nonneg (h.nonneg ..) (mul_nonneg v (sub_nonneg.mpr (Nat.cast_le.mpr r)))
  · intro i j t m
    obtain ⟨k,r,e⟩ := minimum M F i j
    rw [e]
    exact (slow_le M F t r).trans (add_le_add_left (h.down k m) _)
  · intro i j t m
    obtain ⟨k,r,e⟩ := minimum M F i t
    have p := slow_le M F j r
    unfold fee at e p
    linarith only [e,p,h.slope k m]
  intro a b c d l j
  obtain ⟨i,r,e⟩ := minimum M F a c
  obtain ⟨k,y,t⟩ := minimum M F b d
  rcases le_total i k with m|m
  · have x := slow_le M F c y
    have z := slow_le M F d r
    unfold fee at e t x z
    linarith only [e,t,x,z,h.corner m j]
  have x := slow_le M F c (r.trans l)
  have z := slow_le M F d (m.trans r)
  unfold fee at e t x z
  linarith only [e,t,x,z,w]

def fall (K : ℝ) (F : ℕ → ℕ → ℝ) (a b : ℕ) := F a a-F a b-K
def rise (K : ℝ) (F : ℕ → ℕ → ℝ) (a b : ℕ) := F b b-F a b-K

theorem balance (K : ℝ) (G : ℕ → ℕ → ℝ) (a b : ℕ) :
    G a a-G b b = fall K G a b-rise K G a b := by
  unfold fall rise
  ring

theorem Surface.costs (h : Surface F K) (v : 1 ≤ M) (w : 0 ≤ K) :
    Increment (fall K (slow M F)) K M ∧ Increment (rise K (slow M F)) K M := by
  have m : 0 ≤ M := by linarith
  have z := h.damped m w
  constructor
  · constructor
    · intro i j l
      unfold fall
      linarith only [z.down i l]
    · intro i j l
      unfold fall
      have t := mul_le_mul_of_nonneg_right v (sub_nonneg.mpr (Nat.cast_le.mpr l : (i:ℝ) ≤ j))
      linarith only [z.slope i l,t]
    intro i j k a b
    unfold fall
    linarith only [z.corner a b]
  constructor
  · intro i j l
    unfold rise
    linarith only [z.up l j]
  · intro i j l
    unfold rise
    linarith only [(h.slide m l j).2,w]
  intro i j k a b
  unfold rise
  linarith only [z.corner a b]

end
end EpsNets3D.Transversals.TimeGrid
