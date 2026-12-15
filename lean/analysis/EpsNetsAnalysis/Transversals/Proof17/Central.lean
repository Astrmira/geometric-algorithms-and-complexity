module

public import EpsNetsAnalysis.Transversals.Proof17.VertexHull

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

theorem Caratheodory (g : Chart d w S) (a : U ⊆ S) (y : x ∈ shell w U) :
    ∃ T ⊆ U, T.card ≤ d+1 ∧ x ∈ shell w T := by
  rw [shell,convexHull_eq_union] at y
  obtain ⟨B,h,o,e⟩ := Set.mem_iUnion.mp y |>.imp fun B z =>
    (Set.mem_iUnion.mp z).imp fun _ p => Set.mem_iUnion.mp p
  have t (i : B) : g.base i.val = 1 := by
    obtain ⟨j,m,wj⟩ := h i.property
    rw [← wj,g.unit j (a m)]
  have k : LinearIndependent ℝ (Subtype.val : B → E) := by
    refine Fintype.linearIndependent_iff.mpr fun f l i => ?_
    have z := congrArg g.base l
    simp only [map_zero,map_sum,map_smul,smul_eq_mul,t,mul_one] at z
    exact affineIndependent_iff.mp o univ f z l i (mem_univ _)
  have u := k.fintype_card_le_finrank
  rw [Fintype.card_coe,g.rank] at u
  choose j b r using fun i : B => h i.property
  refine ⟨univ.image j,?_,(card_image_le.trans (by simpa)),?_⟩
  · intro i l
    obtain ⟨q,_,rfl⟩ := mem_image.mp l
    exact b q
  exact convexHull_mono (s:=(B:Set E)) (t:=w '' ((univ.image j:Set A))) (fun p m =>
    ⟨j ⟨p,m⟩,mem_image_of_mem j (mem_univ _),r ⟨p,m⟩⟩) e

theorem center (g : Chart d w S) (y : (d+2)*k < S.card) :
    ∃ x ∈ shell w S, ∀ D ⊆ S, D.card ≤ k → x ∈ shell w (S \ D) := by
  let B := S.powerset.filter fun D => D.card ≤ k
  let F := fun D => shell w (S \ D)
  have h : (⋂ D ∈ B, F D).Nonempty := by
    refine Convex.helly_theorem' (𝕜:=ℝ) (fun _ _ => convex_convexHull ..) ?_
    intro I b z
    have l : (I.biUnion id).card < S.card := by
      refine card_biUnion_le.trans_lt (lt_of_le_of_lt ?_ y)
      refine le_trans (b:=∑ _ ∈ I,k) (sum_le_sum fun D m => (mem_filter.mp (b m)).2) ?_
      rw [sum_const,smul_eq_mul]
      rw [g.rank] at z
      exact Nat.mul_le_mul_right _ (by omega)
    obtain ⟨p,a,n⟩ := exists_mem_notMem_of_card_lt_card l
    exact ⟨w p,Set.mem_iInter₂.mpr fun D m =>
      site w (mem_sdiff.mpr ⟨a,fun s => n (mem_biUnion.mpr ⟨D,m,s⟩)⟩)⟩
  obtain ⟨x,m⟩ := h
  have c (D) (t : D ⊆ S) (u : D.card ≤ k) : x ∈ shell w (S \ D) :=
    Set.mem_iInter₂.mp m D (mem_filter.mpr ⟨mem_powerset.mpr t,u⟩)
  exact ⟨x,by simpa using c ∅ (empty_subset _) (by simp),c⟩

end
end EpsNets3D.Transversals.Records.Peel
