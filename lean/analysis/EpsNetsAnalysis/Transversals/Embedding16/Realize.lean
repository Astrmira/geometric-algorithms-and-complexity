module

public import EpsNetsAnalysis.Transversals.Embedding16.Sign
public import EpsNetsAnalysis.Transversals.Embedding16.Dominate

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


variable [Fintype V]

structure Realizes (R S : V → V → Prop) [Fintype Y] (P : V → Y → ℝ) : Prop where
  accepted : ∀ i j,R i j → 1 ≤ margin (P i) (P j)
  rejected : ∀ i j,¬S i j → margin (P i) (P j) ≤ -1

abbrev Initial (A B U : Type) := Coordinates A B U ⊕ Unit
abbrev Index (A B J W : Type) [Fintype A] [Fintype B] (T : Model r k X L) :=
  Site (Part A B) J W T

def start (H : ℝ) (D : Layout A B U J W) (T : Model r k X L) :
    Index A B J W T → Initial A B U → ℝ
  | .inl i => shortSite H (offers H D T i)
  | .inr z => longSite H (asks H D T z)

omit [DecidableEq A] [DecidableEq B] [Fintype W] in
theorem request_bound (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H)
    (z : Ask A B W T) : small H 22 (asks H D T z) := by
  rw [split_request]
  have p : 2 ≤ H := by linarith [h.high]
  exact ((D.axis_bound h z.1).scale (power_budget (by linarith) 20)).plus
    (residual_small h T c z) p

omit [Fintype W] in
theorem start_bound (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H)
    (i : Index A B J W T) : small H 132 (start H D T i) := by
  have p : 1 ≤ H := by linarith [h.high]
  have z := zero_le_one.trans p
  cases i with
  | inl i =>
    exact ((offers_small h T c i).mono p (by decide)).pair
      (fun _ => (power_budget z 50).mono p (by decide))
  | inr j =>
    exact ((request_bound h T c j).scale (power_budget z 110)).pair
      (fun _ => zero_budget z _)

omit [Fintype W] in
theorem realize (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H) (b : 1 ≤ H*r.μ)
    (a : D.spread) :
    Realizes (accepts T D.part) (admits T D.part) (start H D T) := by
  have p : 2 ≤ H := by linarith [h.high]
  constructor
  · rintro (i|x) (j|y) l
    · exact labels_join p h.total (offers_small h T c i) (offers_small h T c j)
    · have u := offer_sign h T c b i y
      rw [signed,ite_eq_left (show marked T D.part i y from l)] at u
      exact aimed p h.total (offers_small h T c i) u
    · exact False.elim l
    exact False.elim l
  rintro (i|x) (j|y) l
  · exact (l trivial).elim
  · have u := offer_sign h T c b i y
    rw [signed,ite_eq_right (show ¬marked T D.part i y from l)] at u
    exact false_aim p (by linarith only [u])
  · exact (l trivial).elim
  apply distant p
  rw [split_request,split_request]
  apply no_cross p h.total (D.axis_bound h _) (D.axis_bound h _)
    (residual_small h T c x) (residual_small h T c y)
  rw [margin,D.same,D.same]
  exact a x.1 y.1 l

end
end EpsNets3D.Transversals.Embedding16
