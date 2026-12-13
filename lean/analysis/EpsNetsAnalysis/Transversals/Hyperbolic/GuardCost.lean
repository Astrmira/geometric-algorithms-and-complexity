module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Guard

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {R : I → J → Prop} {U : I → Space (d+1)} {p : J → Space (d+1)}

variable [Fintype I] [Fintype J]

omit [Fintype I] [Fintype J] in
theorem with_guard (s : Solvable R) : Solvable (addGuard R) := by
  intro j
  obtain ⟨i,h⟩ := s j
  exact ⟨.inl i,h⟩

omit [Fintype J] in
theorem remove (s : Solvable R) : opt R ≤ opt (addGuard R) := by
  obtain ⟨S,t,e⟩ := (with_guard s).attains
  have v : Cover R S.toLeft := by
    intro j
    obtain ⟨i,b,g⟩ := t j
    cases i with
    | inl i => exact ⟨i,mem_toLeft.mpr b,g⟩
    | inr i => exact False.elim g
  have k := card_toLeft_add_card_toRight (u:=S)
  exact v.opt_le.trans (by omega)

theorem guard_cost {f : Candidate I ⊕ J → ℝ × Space d} (s : Solvable R)
    (h : Induced (addGuard R) serves f) :
    opt R ≤ opt (compare (source _) f) ∧ opt (compare (source _) f) ≤ opt R+1 ∧
      lp (compare (source _) f) ≤ lp R+1 := by
  refine ⟨(remove s).trans (h.lower (with_guard s)),?_,?_⟩
  · obtain ⟨S,t,e⟩ := s.attains
    let B : Finset (Candidate I) := insert (.inr ()) (S.image Sum.inl)
    have b : Cover (addGuard R) B := by
      intro j
      obtain ⟨i,k,a⟩ := t j
      exact ⟨.inl i,mem_insert_of_mem (mem_image_of_mem _ k),a⟩
    have l : Cover serves B := fun _ => ⟨.inr (),mem_insert_self _ _,rfl⟩
    refine (h.upper b l).trans ?_
    unfold B
    rw [card_insert_of_notMem (by simp),card_image_of_injective _ Sum.inl_injective,e]
  obtain ⟨w,t,e⟩ := s.optimal
  let W : Candidate I → ℝ := Sum.elim w (fun _ => 1)
  have b : ∀ i,0 ≤ W i := by rintro (i|i);exact t.lo _;exact zero_le_one
  have c : ∀ i,W i ≤ 1 := by rintro (i|i);exact t.hi _;exact le_rfl
  have a : Feasible (addGuard R) W := by
    refine ⟨b,c,?_⟩
    intro j
    have u := t.hit j
    rw [load,sum_filter] at u
    rw [load,sum_filter,Fintype.sum_sum_type]
    apply u.trans_eq
    simp [addGuard,W]
    apply sum_congr rfl
    intro i _
    by_cases r : R i j <;> simp [r]
  have l : Feasible serves W := by
    refine ⟨b,c,fun j => ?_⟩
    exact (show (1:ℝ) ≤ W (.inr ()) from le_rfl).trans
      (single_le_sum (fun i _ => b i) (mem_filter.mpr ⟨mem_univ _,rfl⟩))
  refine (h.lp a l).trans_eq ?_
  rw [Fintype.sum_sum_type]
  simp [W,e]

end
end EpsNets3D.Transversals.Hyp
