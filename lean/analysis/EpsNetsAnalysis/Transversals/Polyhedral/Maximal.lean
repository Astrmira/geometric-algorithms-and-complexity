module

public import EpsNetsAnalysis.Transversals.Polyhedral.Facet

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]

variable {P : I → Form E} {s u : Finset I} {i : I} {x y c : E} {d : ℕ}


def ProperFace (P : I → Form E) (s : Finset I) :=
  (∃ i,i ∉ s) ∧ ∃ x,Touch P s x

def MaxFace (P : I → Form E) (s : Finset I) :=
  ProperFace P s ∧ ∀ u,ProperFace P u → s ⊆ u → s=u

theorem proper_iff (g : Full P) (a : Touch P s x) : x ≠ 0 ↔ ∃ i,i ∉ s := by
  constructor
  · intro h
    by_contra! w
    exact h (g x (fun i => a.zero (w i)))
  rintro ⟨i,e⟩ rfl
  exact (a.strict e).ne' (map_zero _)

/-- 满维时，秩定义恰好给出按包含关系极大的真支撑面。 -/
theorem facet_iff [Fintype I] (g : Full P) : Facet P s ↔ MaxFace P s := by
  constructor
  · rintro ⟨x,h⟩
    refine ⟨⟨(proper_iff g h.toTouch).mp h.proper,x,h.toTouch⟩,?_⟩
    rintro u ⟨q,y,t⟩
    exact h.maximal t ((proper_iff g t).mpr q)
  rintro ⟨⟨⟨i,d⟩,x,t⟩,a⟩
  refine ⟨x,t,(proper_iff g t).mpr ⟨i,d⟩,?_⟩
  intro y b
  let u := univ \ s
  obtain ⟨j,e,m⟩ := exists_max_image u (fun l => P l y/P l x)
    ⟨i,mem_sdiff.mpr ⟨mem_univ _,d⟩⟩
  let r := P j y/P j x
  let v := r • x-y
  have z (l) (o : l ∈ s) : P l v=0 := by simp [v,t.zero o,b l o]
  have h : Touch P (univ.filter (fun l => P l v=0)) v := by
    refine ⟨fun l => ?_,by simp⟩
    by_cases f : l ∈ s
    · exact (z l f).ge
    rw [show v=r • x-y from rfl,map_sub,map_smul,smul_eq_mul,sub_nonneg]
    exact (div_le_iff₀ (t.strict f)).mp (m l (mem_sdiff.mpr ⟨mem_univ _,f⟩))
  refine ⟨r,Eq.symm (sub_eq_zero.mp ?_)⟩
  by_contra w
  have n : v ≠ 0 := w
  have l := a _ ⟨(proper_iff g h).mp n,v,h⟩
    (fun k f => (h.hit k).mp (z k f))
  have o := (mem_sdiff.mp e).2
  apply o
  rw [l,← h.hit]
  simp only [v,map_sub,map_smul,smul_eq_mul,r,div_mul_cancel₀ _ (t.strict o).ne',sub_self]

end
end EpsNets3D.Transversals.Polyhedral
