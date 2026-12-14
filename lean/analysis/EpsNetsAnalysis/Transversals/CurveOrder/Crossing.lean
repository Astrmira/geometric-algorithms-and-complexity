module

public import EpsNetsAnalysis.Transversals.CurveOrder.Meet
public import EpsNetsAnalysis.Transversals.CurveOrder.Signs
public import EpsNetsAnalysis.Transversals.CurveOrder.Place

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


theorem crossing (a : r.shows X₀ Y₀ U A) (c : t.shows X₀ Y₀ U B)
    (g : protect r.P r.Q X₀ Y₀ U ε) (q : protect t.P t.Q X₀ Y₀ U ε)
    (u : x ∈ Set.Ioo 0 ε) (v : y ∈ Set.Ioo 0 ε) (w : placed r t x y P)
    (m : i ∈ U) (l : i ∈ A) (d : i ∉ B) (p : j ∈ U) (f : j ∈ B) (h : j ∉ A)
    (s : X₀ i ≤ X₀ j) (e : X₀ i ∈ t.horiz) (b₁ : X₀ j ∈ r.horiz)
    (b₂ : Y₀ i ∈ t.vert) :
    Slice.index P (X₀ i) < Slice.index P (X₀ j) := by
  have b₃ := drop c m d e p f s
  have k := (a i m).1.mp l
  have j₀ := (c j p).1.mp f
  have b₄ := (a j p).2 _ k.2.1 b₃.le
  have inc : MonotoneOn (fun z => (t.P+C y).eval z) (Set.Icc (X₀ i) (X₀ j)) := by
    intro a l b h z
    have mono := t.inc (t.hx.out e j₀.1 l) (t.hx.out e j₀.1 h) z
    simpa only [eval_add,eval_C] using add_le_add_left mono y
  obtain ⟨z,⟨α,β⟩,j',b',c'⟩ := meet s b₃.le
    (r.rise.monotoneOn.mono (r.vy.out b₄ k.2.1)) inc
    (t.rise.mono (t.vy.out j₀.2.1 b₂)) (accept a g u m l)
    (reject a u p h b₁ b₄) (reject c v m d e b₂) (accept c q v p f)
  exact Slice.index_lt w.1 (α.trans β) α.le β.le (w.2.2 z j' b' c')

end
end EpsNets3D.Transversals.CurveOrder
