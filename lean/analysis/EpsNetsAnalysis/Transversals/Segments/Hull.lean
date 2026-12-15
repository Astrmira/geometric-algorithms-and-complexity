module

public import EpsNetsAnalysis.Transversals.Segments.Refine

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}

variable [Fintype J] {C : Form E} {w : J → ℝ} {m n : Mark D} {S : Finset (Mark D)}


/-- 只取可由同一线性得分严格选出的端点和。 -/
def vertex (C : Form E) (w : J → ℝ) (m : Mark D) : Form E :=
  C+∑ j,w j • turn (m.val j) (D j)

def low (C : Form E) (w : J → ℝ) (D : J → Form E) (x : E) :=
  C x+∑ j,w j * (-|D j x|)

theorem vertex_eval (m : Mark D) (x : E) :
    vertex C w m x=C x+∑ j,w j * flip (m.val j) (D j x) := by
  simp [vertex,LinearMap.sum_apply]

theorem min_le (p : ∀ j,0 < w j) (C : Form E) (m : Mark D) (x : E) :
    low C w D x ≤ vertex C w m x := by
  rw [vertex_eval,low]
  exact add_le_add_right (sum_le_sum fun j _ => mul_le_mul_of_nonneg_left (least _ _) (p j).le) _

theorem min_eq (p : ∀ j,0 < w j) :
    vertex C w m x=low C w D x ↔ Stable D m x := by
  rw [vertex_eval,low,add_right_inj,stable_iff]
  constructor
  · intro h j
    by_contra g
    have t := lt_of_le_of_ne (least _ _) (Ne.symm g)
    exact h.symm.not_lt (sum_lt_sum (fun i _ => mul_le_mul_of_nonneg_left (least _ _) (p i).le)
      ⟨j,mem_univ _,mul_lt_mul_of_pos_left t (p j)⟩)
  intro e
  exact sum_congr rfl fun j _ => by rw [e j]

theorem unique_vertex (p : ∀ j,0 < w j) (e : Generic D x) (b : Stable D m x)
    (g : n ≠ m) : vertex C w m x < vertex C w n x := by
  rw [(min_eq p).mpr b]
  exact lt_of_le_of_ne (min_le p C n x) fun z => g (alone e ((min_eq p).mp z.symm) b)

theorem optimal (p : ∀ j,0 < w j) (h : Touch (vertex C w) S x) (a : S.Nonempty) :
    low C w D x=0 := by
  obtain ⟨m,e⟩ := a
  obtain ⟨n,g⟩ := realize D x
  exact le_antisymm ((min_le p C m x).trans (h.zero e).le)
    ((h.nonneg n).trans ((min_eq p).mpr g).le)

theorem on_face (p : ∀ j,0 < w j) (h : Touch (vertex C w) S x) (a : S.Nonempty) :
    m ∈ S ↔ Stable D m x := by
  rw [← h.hit,← min_eq (C:=C) p,optimal p h a]

end
end EpsNets3D.Transversals.Segments
