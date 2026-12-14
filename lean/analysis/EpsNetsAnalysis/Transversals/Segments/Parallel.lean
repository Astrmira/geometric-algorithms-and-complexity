module

public import EpsNetsAnalysis.Transversals.Segments.Hull

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}

variable [Fintype J] {C : Form E} {w : J → ℝ} {m n : Mark D} {S : Finset (Mark D)}


/-- 给定方向在整个辅助接触集上消失，则它也在所有平行于该面的生成段上消失。 -/
theorem parallel (p : ∀ j,0 < w j) (h : Touch (vertex C w) S x) (a : S.Nonempty)
    (z : ∀ m ∈ S,vertex C w m y=0) (j : J) (e : D j x=0) : D j y=0 := by
  obtain ⟨m,u,v⟩ := lex D x y
  obtain ⟨n,t,l⟩ := lex D x (-y)
  have high (i) (b : D i x=0) : flip (n.val i) (D i y)=|D i y| := by
    have o := l i b
    rw [map_neg,abs_neg] at o
    cases d : n.val i <;> simp [d,flip] at o ⊢ <;> linarith
  have b (i) : flip (m.val i) (D i y) ≤ flip (n.val i) (D i y) := by
    by_cases r : D i x=0
    · rw [v i r,high i r];exact neg_le_self (abs_nonneg _)
    rw [u i r,t i r]
  have eq := (z m ((on_face p h a).mpr u)).trans (z n ((on_face p h a).mpr t)).symm
  rw [vertex_eval,vertex_eval,add_right_inj] at eq
  by_contra g
  apply eq.not_lt
  refine sum_lt_sum (fun i _ => mul_le_mul_of_nonneg_left (b i) (p i).le)
    ⟨j,mem_univ _,mul_lt_mul_of_pos_left ?_ (p j)⟩
  rw [v j e,high j e]
  linarith only [abs_pos.mpr g]

end
end EpsNets3D.Transversals.Segments
