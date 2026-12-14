module

public import EpsNetsAnalysis.Transversals.Embedding16.Costs

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}

variable [Fintype A] [Fintype B] [Fintype U] [Fintype J] [Fintype W]

variable [DecidableEq B] [DecidableEq A] [Fintype X] [Fintype L]
  {D : Layout A B U J W} {T : Model r k X L}


omit [Fintype W] in
theorem offer_sign (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H)
    (b : 1 ≤ H*r.μ) (i : Tok A B J L) (z : Ask A B W T) :
    1 ≤ signed (marked T D.part i z) (dot (offers H D T i) (asks H D T z)) := by
  have p : 2 ≤ H := by linarith [h.high]
  have q : 0 < H := by linarith
  rw [offer_dot,marked,Layout.part]
  by_cases e : D.use z.1 i.1.1=i.2.1
  · rw [Layout.view,e,right_dot (by positivity),test_dot]
    simp only [signed,true_and]
    have l := T.strict z.2.val.1 (z.2.val.2 i.1) i.2.2
    unfold signed at l
    split at l
    next m =>
      rw [ite_eq_left m]
      exact b.trans (mul_le_mul_of_nonneg_left l q.le)
    next m =>
      rw [ite_eq_right m,←mul_neg]
      exact b.trans (mul_le_mul_of_nonneg_left l q.le)
  rw [signed,ite_eq_right (fun m => e m.1)]
  apply le_neg.mpr
  apply wrong_dot p h.slots (h.pos _ _) (h.pos _ _) (test_small _ p c _ _) (input_small _ p c _ _)
    (tag_gap (Ne.symm e))
  have f : (Fintype.card (Fin 3):ℝ) ≤ H := by simp;linarith [h.high]
  have y := (out_bound p (lens_bound T c i.2.2)).dot
    (common_bound p ((T.horizontal z.2.val.1).trans c)) f
  exact ((one_budget (abs_of_pos q).le).mul y).add
    ((test_small T p c _ _).dot (input_small T p c _ _) h.slots) p

def residual (H : ℝ) (D : Layout A B U J W) (T : Model r k X L) (z : Ask A B W T) :
    Coordinates A B U → ℝ :=
  pair (common (T.f z.2.val.1)) (pair 0 (fun i =>
    spill (H^20) (D.view z.1 i.1) (localInput T z.2 i.1) (tag (D.use z.1 i.1)) i.2))

omit [DecidableEq A] [DecidableEq B] [Fintype W] [Fintype U] in
theorem split_request (H : ℝ) (D : Layout A B U J W) (T : Model r k X L) (z : Ask A B W T) :
    asks H D T z = H^20 • D.axisPart z.1 + residual H D T z := by
  ext i
  rcases i with i|i|⟨b,i⟩ <;> simp [asks,Layout.axisPart,residual,pair,query_split]

omit [DecidableEq A] [DecidableEq B] [Fintype W] in
theorem residual_small (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H)
    (z : Ask A B W T) : small H 6 (residual H D T z) := by
  have p : 2 ≤ H := by linarith [h.high]
  have a : 0 ≤ H := by linarith
  refine ((common_bound p ((T.horizontal _).trans c)).mono (by linarith) (by decide)).pair ?_
  apply small.pair (fun _ => zero_budget a 6)
  exact fun i => spill_small p h.slots (h.pos _ _) (input_small T p c _ _) (tag_small h.places _) _

end
end EpsNets3D.Transversals.Embedding16
