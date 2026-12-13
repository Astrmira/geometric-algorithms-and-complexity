module

public import EpsNetsAnalysis.Transversals.Energy.Lift

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [FiniteDimensional ℝ H]

theorem simplex (p : x ∈ convexHull ℝ (P:Set H)) :
    ∃ A ⊆ P, A.card ≤ finrank ℝ H+1 ∧ AffineIndependent ℝ ((↑) : A → H) ∧
      x ∈ convexHull ℝ (A:Set H) := by
  rw [convexHull_eq_union] at p
  obtain ⟨T,a⟩ := Set.mem_iUnion.mp p
  obtain ⟨e,b⟩ := Set.mem_iUnion.mp a
  obtain ⟨j,g⟩ := Set.mem_iUnion.mp b
  have h := Flat.acard j
  rw [Fintype.card_coe] at h
  exact ⟨T,e,h,j,g⟩

theorem max_energy (h : (0:H) ∈ convexHull ℝ (P:Set H)) :
    ∃ (A : Finset H) (R : ℝ), A ⊆ P ∧ A.card ≤ finrank ℝ H+1 ∧
      (0,R) ∈ hull A ∧ ∀ B ⊆ P,B.card ≤ finrank ℝ H+1 →
        ∀ p ∈ hull B,p.1=0 → p.2 ≤ R := by
  let L := P.powerset.filter (fun A => A.card ≤ finrank ℝ H+1)
  let T := (⋃ A ∈ L, hull A) ∩ {p : H × ℝ | p.1=0}
  have l : IsCompact T :=
    (L.isCompact_biUnion fun A _ => compact A).inter_right
      (isClosed_eq continuous_fst continuous_const)
  obtain ⟨B,u,s,_,a⟩ := simplex h
  obtain ⟨r,b⟩ := section_at_zero a
  have w : T.Nonempty :=
    ⟨(0,r),Set.mem_iUnion₂.mpr ⟨B,mem_filter.mpr ⟨mem_powerset.mpr u,s⟩,b⟩,rfl⟩
  obtain ⟨⟨x,R⟩,⟨y,z⟩,t⟩ := l.exists_isMaxOn w continuous_snd.continuousOn
  change x=0 at z
  subst x
  obtain ⟨A,g,e⟩ := Set.mem_iUnion₂.mp y
  obtain ⟨k,m⟩ := mem_filter.mp g
  exact ⟨A,R,mem_powerset.mp k,m,e,fun D f o j d n =>
    t ⟨Set.mem_iUnion₂.mpr ⟨D,mem_filter.mpr ⟨mem_powerset.mpr f,o⟩,d⟩,n⟩⟩

theorem span_eq {u : I → H} [Fintype I]
    (h : AffineIndependent ℝ u) (a : Fintype.card I=finrank ℝ H+1)
    (v : ∀ i, inner ℝ (u i) x = 0) : x=0 := by
  have t := h.vectorSpan_eq_top_of_card_eq_finrank_add_one a
  obtain ⟨i⟩ : Nonempty I := Fintype.card_pos_iff.mp (by omega)
  rw [vectorSpan_range_eq_span_range_vsub_right ℝ _ i] at t
  have l : x ∈ Submodule.span ℝ (Set.range (fun j => u j -ᵥ u i)) := by rw [t];trivial
  have z : inner ℝ x x = 0 := by
    refine Submodule.span_induction (p:=fun y _ => inner ℝ y x=0) ?_ (inner_zero_left _) ?_ ?_ l
    · rintro _ ⟨j,rfl⟩;simp [inner_sub_left,v]
    · intro a b _ _ g k;rw [inner_add_left,g,k,zero_add]
    intro a b _ g;rw [real_inner_smul_left,g,mul_zero]
  exact inner_self_eq_zero.mp z

end
end EpsNets3D.Transversals.Energy
