module

public import EpsNetsAnalysis.Transversals.Rank.Symmetric

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

def point (S : Finset I) : Exp I := LinearMap.proj S

omit [Fintype I] in
theorem point_eval (S : Finset I) (f : Act I) : point S f=f S := rfl

omit [Fintype I] in
theorem local_point (g : Act I) (t : ℕ) (l : 0 ≤ g S) : Local (point S) t g :=
  fun {_ _} _ _ => mul_nonneg l (sq_nonneg _)

theorem feasible_point (h : Cover R S) (c : Bool) (t : ℕ) :
    Relax R t c (point S) := by
  have e (j) : (req R j ∩ S).Nonempty := by
    obtain ⟨i,u,v⟩ := h j
    exact ⟨i,mem_inter.mpr ⟨mem_req.mpr v,u⟩⟩
  refine ⟨⟨rfl,fun _ => sq_nonneg _⟩,fun j => local_point _ _ ?_,fun i =>
    ⟨local_point _ _ ?_,local_point _ _ ?_⟩,?_⟩
  · rw [demand_apply,sub_nonneg]
    exact_mod_cast card_pos.mpr (e j)
  · rw [bit_apply];split <;> norm_num
  · rw [lit_apply];split <;> norm_num
  intro _ j f d _ _
  have u : ¬Disjoint (req R j) S := fun g => (e j).ne_empty (disjoint_iff_inter_eq_empty.mp g)
  simp [point_eval,miss_apply,u]

theorem attained (s : Solvable R) (t : ℕ) (c : Bool) :
    ∃ E,Relax R t c E ∧ E cost = (opt R:ℝ) := by
  obtain ⟨S,u,g⟩ := s.attains
  exact ⟨_,feasible_point u c t,by rw [point_eval,cost,g]⟩

omit [Fintype I] in
theorem Local.basic (u : Local E t g) (a : 1 ≤ t) : 0 ≤ E g := by
  simpa using u (Low.one 0) a

theorem moment_cost (E : Exp I) : E cost = ∑ i,E (bit i) := by rw [cost_sum,map_sum]

theorem Relax.feasible (h : Relax R t c E) (v : 1 ≤ t) :
    Feasible R (fun i => E (bit i)) := by
  refine ⟨fun i => Local.basic (h.box i).1 v,fun i => ?_,fun j => ?_⟩
  · have k := Local.basic (h.box i).2 v
    rwa [lit,map_sub,h.unit,sub_nonneg] at k
  have l := Local.basic (h.cover j) v
  rwa [demand,line,map_sub,map_sum,h.unit,sub_nonneg] at l

theorem Relax.lp (h : Relax R t c E) (v : 1 ≤ t) : Nav.lp R ≤ E cost := by
  rw [moment_cost]
  exact (h.feasible v).lp_le

theorem first [Nonempty J] (h : opt R = 1) (c : Bool) : level R c=1 := by
  refine le_antisymm (Exact.bound ?_ le_rfl) (level_spec ..).1
  intro E e
  rw [h,Nat.cast_one,moment_cost]
  exact (e.feasible le_rfl).total

end
end EpsNets3D.Transversals.Rank
