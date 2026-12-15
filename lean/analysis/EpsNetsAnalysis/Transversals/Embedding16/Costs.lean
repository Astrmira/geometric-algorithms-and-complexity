module

public import EpsNetsAnalysis.Transversals.Embedding16.Vectors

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


theorem lens_bound (T : Model r k X L) (c : r.b^k ≤ H) (i : L) :
    (T.E i).short H := by
  obtain ⟨a,b,d,e⟩ := T.short i
  exact ⟨a.trans c,b.trans c,d.trans c,e.trans c⟩

omit [DecidableEq A] [DecidableEq B] in
theorem input_small (T : Model r k X L) (p : 2 ≤ H) (c : r.b^k ≤ H)
    (x : Test (Part A B) T) (b : B) : small H 2 (localInput T x b) :=
  fun _ => private_bound p ((T.vertical _).trans c) _

omit [Fintype A] in
theorem test_small (T : Model r k X L) (p : 2 ≤ H) (c : r.b^k ≤ H)
    (a : A) (l : L) : small H 5 (localTest H T a l) :=
  small_place (by linarith) ((side_bound p (lens_bound T c l)).scale
    (one_budget (abs_of_pos (by linarith : 0 < H)).le)) _

theorem front_small (p : 2 ≤ H) {E : Lens} (a : E.short H) (b : budget H 45 s) :
    small H 46 (front H E s) := by
  have l : 0 ≤ H := by linarith
  have z : small H 45 ![s,0,0] := by
    intro i
    fin_cases i
    · exact b
    · exact zero_budget l _
    exact zero_budget l _
  exact ((out_bound p a).scale (one_budget (abs_of_nonneg l).le)).plus z p

omit [Fintype B] in
theorem block_small {x : V → ℝ} (l : 0 ≤ H) (b : B) (e : small H n x) :
    small H n (singleBlock b x) := by
  intro i
  rw [singleBlock]
  split
  · exact e _
  exact zero_budget l _

omit [Fintype W] in
theorem offers_small (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H)
    (i : Tok A B J L) : small H 46 (offers H D T i) := by
  have a := h.pos i.1.1 i.2.1
  have p : 2 ≤ H := by linarith [h.high]
  have z : 0 ≤ H := by linarith
  have b := test_small T p c i.1.2 i.2.2
  have y := tag_small h.places i.2.1
  refine (front_small p (lens_bound T c _) (offset_small p h.slots a b y)).pair ?_
  apply small.pair (fun _ => zero_budget z 46)
  exact block_small z _ ((label_small p a b y).mono (by linarith) (by decide))

end
end EpsNets3D.Transversals.Embedding16
