module

public import EpsNetsAnalysis.Transversals.Proof17.FrameDepth

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

omit [FiniteDimensional ℝ E]

omit [DecidableEq A] in
theorem convex_tip (f : E →ₗ[ℝ] ℝ) (e : f x = 0) :
    Convex ℝ {y | y = x ∨ 0 < f y} := by
  intro a h b k l r u v w
  change a=x ∨ 0 < f a at h
  change b=x ∨ 0 < f b at k
  change _ = x ∨ 0 < f _
  rcases u.eq_or_lt with y|u
  · subst l;simp at w;simpa [w] using k
  rcases v.eq_or_lt with z|v
  · subst r;simp at w;simpa [w] using h
  rcases h with rfl|h <;> rcases k with rfl|k
  · left;rw [← add_smul,w,one_smul]
  all_goals right; simp only [map_add,map_smul,smul_eq_mul,e];positivity

theorem vertex_lifts (g : Chart d w S) (p0 : 1 ≤ d) (a : U ⊆ S)
    (b : shell w S ⊆ shell w U) (m : i ∈ U) (h : vertex w U i) : vertex w S i := by
  obtain ⟨f,k,u⟩ := h
  have l : w '' (U:Set A) ⊆ {y | y=w i ∨ 0 < f y} := by
    rintro _ ⟨j,r,rfl⟩
    exact (eq_or_ne j i).imp (congrArg w) (u j r)
  refine ⟨f,k,fun j r e => ?_⟩
  have t : w j=w i ∨ 0 < f (w j) := convexHull_min l (convex_tip f k) (b (site w r))
  exact t.resolve_left (mt (g.inj p0 r (a m)) e)

theorem skeleton (g : Chart d w S) (p0 : 1 ≤ d) :
    ∃ U ⊆ S, shell w S ⊆ shell w U ∧ ∀ i ∈ U, vertex w S i := by
  let L := S.powerset.filter (fun T => shell w S ⊆ shell w T)
  obtain ⟨U,l,r⟩ := exists_min_image L card ⟨S,mem_filter.mpr ⟨mem_powerset_self _,le_rfl⟩⟩
  obtain ⟨a,h⟩ := mem_filter.mp l
  have u := mem_powerset.mp a
  refine ⟨U,u,h,fun i m => vertex_lifts g p0 u h m ?_⟩
  have e : w i ∉ shell w (U.erase i) := by
    intro y
    have n : shell w U ⊆ shell w (U.erase i) :=
      hull_of fun j k => if s : j=i then s.symm ▸ y else site w (mem_erase.mpr ⟨s,k⟩)
    have q := r _ (mem_filter.mpr ⟨mem_powerset.mpr ((erase_subset i U).trans u),h.trans n⟩)
    exact (card_erase_lt_of_mem m).not_ge q
  obtain ⟨f,t,x,z⟩ := geometric_hahn_banach_point_closed (convex_convexHull ..)
    (((finite_toSet (U.erase i)).image w).isCompact_convexHull ℝ).isClosed e
  refine ⟨f.toLinearMap - (f (w i)) • g.base,?_,fun j k s => ?_⟩
  · simp [g.unit i (u m)]
  · have d := z (w j) (site w (mem_erase.mpr ⟨s,k⟩))
    simp [g.unit j (u k),sub_pos,x.trans d]

end
end EpsNets3D.Transversals.Records.Peel
