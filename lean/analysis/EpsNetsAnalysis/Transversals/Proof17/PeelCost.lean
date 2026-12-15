module

public import EpsNetsAnalysis.Transversals.Proof17.ProjectFace

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

theorem side_faces (g : Chart (d+1) w S) (h : Shield (d+1) k w S T) (t : p ∈ T) :
    ∃ y : A → LinearMap.ker g.base,
      Nonempty (Chart d y (S \ T)) ∧
      (counts d (k-(d+1)) y (S \ T)).card ≤ (sector (d+1) k w S T p).card := by
  obtain ⟨a,b,u⟩ := h.out p t
  have l : p ∉ S \ T := fun m => (Finset.mem_sdiff.mp m).2 t
  have z (i) (m : i ∈ S \ T) : 0 < a (w i) :=
    u i (Finset.mem_sdiff.mp m).1 (fun e => l (e ▸ m))
  let y := imageAt w (g.unit p (h.sub t)) a
  refine ⟨y,project g (h.sub t) b sdiff_subset l z,
    card_le_card_of_injOn (fun Q => insert p Q) (fun _ m => raise_face h t _ z m) ?_⟩
  have e (Q) (m : Q ∈ counts d (k-(d+1)) y (S \ T)) : p ∉ Q :=
    fun v => l ((counted.mp m).1 v)
  intro X b Y c q
  exact (erase_insert (e X b)).symm.trans
    ((congrArg (fun Q : Finset A => Q.erase p) q).trans (erase_insert (e Y c)))

omit [FiniteDimensional ℝ E] in
theorem peel (h : Shield d k w S T) {B : ℝ}
    (b : ∀ p ∈ T, B ≤ ((sector d k w S T p).card:ℝ)) :
    ((counts d (k-d) w (S \ T)).card:ℝ) + ((d:ℝ)+1)*B ≤ (counts d k w S).card := by
  let F := sector d k w S T
  let C := counts d (k-d) w (S \ T)
  have v : (T : Set A).PairwiseDisjoint F := by
    intro i _ j _ n
    exact disjoint_left.mpr fun Q r t =>
      n (singleton_inj.mp ((mem_filter.mp r).2.symm.trans (mem_filter.mp t).2))
  have u : Disjoint C (T.biUnion F) := by
    rw [disjoint_biUnion_right]
    refine fun i m => disjoint_left.mpr fun Q y r => ?_
    have g : i ∈ Q ∩ T := (mem_filter.mp r).2.symm ▸ mem_singleton_self i
    exact (Finset.mem_sdiff.mp ((counted.mp y).1 (mem_inter.mp g).1)).2 m
  have l : C ∪ T.biUnion F ⊆ counts d k w S := by
    intro Q r
    rcases mem_union.mp r with x|x
    · exact carry h x
    obtain ⟨i,_,b⟩ := mem_biUnion.mp x
    exact (mem_filter.mp b).1
  have y := Nat.cast_le (α:=ℝ) |>.mpr (card_le_card l)
  rw [card_union_of_disjoint u,card_biUnion v,Nat.cast_add,Nat.cast_sum] at y
  have z := sum_le_sum b
  rw [sum_const,nsmul_eq_mul,h.count,Nat.cast_succ] at z
  exact (add_le_add le_rfl z).trans y

end
end EpsNets3D.Transversals.Records.Peel
