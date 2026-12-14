module

public import EpsNetsAnalysis.Transversals.Segments.Signs

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}


variable [Fintype J] {m n : Mark D}

def tests (D : J → Form E) := univ.image D ∪ univ.image (fun j => -(D j))

theorem sign_preserved (p : ∀ f ∈ tests D,0 < f x → 0 < f y)
    (j : J) (h : D j x ≠ 0) : sign (D j y)=sign (D j x) := by
  rcases lt_or_gt_of_ne h with a|a
  · have b := p _ (mem_union_right _ (mem_image_of_mem (fun i => -D i) (mem_univ j)))
      (neg_pos.mpr a)
    have g : D j y < 0 := neg_pos.mp b
    simp [sign,g.not_gt,a.not_gt]
  have b := p _ (mem_union_left _ (mem_image_of_mem D (mem_univ j))) a
  simp [sign,a,b]

theorem realize (D : J → Form E) (x : E) : ∃ m : Mark D,Stable D m x := by
  obtain ⟨z,_,p,q⟩ := move ⊤ x Submodule.mem_top (tests D) (univ.image D)
  have g : Generic D z := by
    intro j h
    apply q _ (mem_image_of_mem D (mem_univ j))
    by_contra! e
    exact h (LinearMap.ext fun y => e y Submodule.mem_top)
  exact ⟨⟨_,z,g,fun j => rfl⟩,sign_preserved p⟩

theorem lex (D : J → Form E) (x y : E) :
    ∃ m : Mark D,Stable D m x ∧
      ∀ j,D j x=0 → flip (m.val j) (D j y)= -|D j y| := by
  obtain ⟨t,a,p⟩ := close x y (tests D)
  obtain ⟨m,b⟩ := realize D (x+t • y)
  refine ⟨m,?_,?_⟩
  · intro j h
    have w : D j (x+t • y) ≠ 0 := by
      rcases lt_or_gt_of_ne h with z|z
      · exact (neg_pos.mp (p _ (mem_union_right _
          (mem_image_of_mem (fun i => -D i) (mem_univ j))) (neg_pos.mpr z))).ne
      exact (p _ (mem_union_left _ (mem_image_of_mem D (mem_univ j))) z).ne'
    exact (b j w).trans (sign_preserved p j h)
  intro j h
  by_cases r : D j y=0
  · simp [r,flip]
  have o : D j (x+t • y)=t*D j y := by rw [map_add,map_smul,h,zero_add,smul_eq_mul]
  have u : sign (t*D j y)=sign (D j y) := by simp [sign,mul_pos_iff_of_pos_left a]
  rw [b j (by rw [o];exact mul_ne_zero a.ne' r),o,u,best]

omit [Fintype J] in
theorem alone (p : Generic D x) (a : Stable D m x) (b : Stable D n x) : m=n := by
  apply Subtype.ext
  funext j
  by_cases g : D j=0
  · obtain ⟨u,_,s⟩ := marked m
    obtain ⟨v,_,t⟩ := marked n
    rw [s,t,g]
    simp
  exact (a j (p j g)).trans (b j (p j g)).symm

end
end EpsNets3D.Transversals.Segments
