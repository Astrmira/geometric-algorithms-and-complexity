module

public import EpsNetsAnalysis.Transversals.CurveOrder.Branch

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}

variable {X₀ Y₀ F G : I → ℝ} {A B S U : Finset I} {i j : I}

variable {r t : Branch b} {ε : ℝ}


theorem accept (h : r.shows X₀ Y₀ U A) (p : protect r.P r.Q X₀ Y₀ U ε)
    (e : x ∈ Set.Ioo 0 ε) (a : i ∈ U) (c : i ∈ A) :
    (r.P+C x).eval (X₀ i)+r.Q.eval (Y₀ i) < 0 := by
  rw [eval_add,eval_C]
  linarith only [p i a (((h i a).1.mp c).2.2),e.2]

theorem reject (h : r.shows X₀ Y₀ U A) (e : x ∈ Set.Ioo 0 ε)
    (a : i ∈ U) (c : i ∉ A) (u : X₀ i ∈ r.horiz) (v : Y₀ i ∈ r.vert) :
    0 < (r.P+C x).eval (X₀ i)+r.Q.eval (Y₀ i) := by
  have m := le_of_not_gt (show ¬(r.P.eval (X₀ i)+r.Q.eval (Y₀ i) < 0) from
    fun l => c ((h i a).1.mpr ⟨u,v,l⟩))
  rw [eval_add,eval_C]
  linarith only [m,e.1]

theorem drop (h : r.shows X₀ Y₀ U A) (a : i ∈ U) (c : i ∉ A) (u : X₀ i ∈ r.horiz)
    (m : j ∈ U) (y : j ∈ A) (l : X₀ i ≤ X₀ j) : Y₀ j < Y₀ i := by
  obtain ⟨w,t,p⟩ := (h j m).1.mp y
  by_contra! k
  have v := (h i a).2 _ t k
  exact c ((h i a).1.mpr ⟨u,v,(add_le_add (r.inc u w l)
    (r.rise.monotoneOn v t k)).trans_lt p⟩)

theorem middle {k : I} (h : r.shows X₀ Y₀ U A) (a : i ∈ U) (c : i ∈ A)
    (m : k ∈ U) (y : k ∈ A) (l : X₀ i ≤ X₀ j) (z : X₀ j ≤ X₀ k) :
    X₀ j ∈ r.horiz :=
  r.hx.out ((h _ a).1.mp c).1 ((h _ m).1.mp y).1 ⟨l,z⟩

end
end EpsNets3D.Transversals.CurveOrder
