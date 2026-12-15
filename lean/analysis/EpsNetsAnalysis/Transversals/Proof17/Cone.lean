module

public import EpsNetsAnalysis.Transversals.Remaining.DrawFlags

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {V : Type} [AddCommGroup V] [Module ℝ V]
  {W Z : Submodule ℝ V} {U D : Set V}

/-- 相对开凸集。只用沿子空间中每条直线的小扰动。 -/
structure Patch (W : Submodule ℝ V) (U : Set V) : Prop where
  sub : U ⊆ W
  conv : Convex ℝ U
  move : ∀ x ∈ U, ∀ y ∈ W, ∀ᶠ t : ℝ in 𝓝 0, x + t • y ∈ U

theorem whole (W : Submodule ℝ V) : Patch W (W : Set V) :=
  ⟨Set.Subset.rfl, W.convex, fun _ hx _ hy =>
    Eventually.of_forall fun t => W.add_mem hx (W.smul_mem t hy)⟩

theorem Patch.both (a : Patch W U) (b : Patch Z D) : Patch (W ⊓ Z) (U ∩ D) :=
  ⟨fun _ h => ⟨a.sub h.1,b.sub h.2⟩, a.conv.inter b.conv,
    fun x hx y hy => (a.move x hx.1 y hy.1).and (b.move x hx.2 y hy.2)⟩

theorem Patch.more (a : Patch W U) (l : V →ₗ[ℝ] ℝ) : Patch W {x ∈ U | 0 < l x} := by
  refine ⟨fun _ h => a.sub h.1, a.conv.inter (convex_halfSpace_gt l.isLinear 0), ?_⟩
  intro x hx y hy
  have c : Continuous (fun t : ℝ => l (x+t • y)) := by simp only [map_add,map_smul,smul_eq_mul];fun_prop
  exact (a.move x hx.1 y hy).and (c.continuousAt.eventually (eventually_gt_nhds
    (show 0 < l (x+(0:ℝ) • y) by simpa using hx.2)))

theorem Patch.less (a : Patch W U) (l : V →ₗ[ℝ] ℝ) : Patch W {x ∈ U | l x < 0} := by
  simpa only [LinearMap.neg_apply, neg_pos] using a.more (-l)

theorem Patch.plane (a : Patch W U) (l : V →ₗ[ℝ] ℝ) :
    Patch (W ⊓ l.ker) {x ∈ U | l x = 0} := a.both (whole l.ker)

theorem Patch.span_le (a : Patch W U) (u : U.Nonempty) (s : U ⊆ Z) : W ≤ Z := by
  obtain ⟨x,hx⟩ := u
  intro y hy
  obtain ⟨t,ht,h⟩ := ((a.move x hx y hy).filter_mono (nhdsWithin_le_nhds (s:=Set.Ioi 0)) |>.and
    (show ∀ᶠ t : ℝ in 𝓝[>] 0, 0 < t from self_mem_nhdsWithin)).exists
  exact (Z.smul_mem_iff (ne_of_gt h)).mp ((Z.add_mem_iff_right (s hx)).mp (s ht))

theorem Patch.cross (a : Patch W U) (l : V →ₗ[ℝ] ℝ)
    (p : ∃ x ∈ U, 0 < l x) (q : ∃ x ∈ U, l x < 0) : ∃ x ∈ U, l x = 0 := by
  obtain ⟨x,hx,s⟩ := p
  obtain ⟨y,hy,t⟩ := q
  let d := l x - l y
  have z : 0 < d := by unfold d;linarith
  have r : -l y / d + l x / d = 1 := by
    rw [← add_div,show -l y + l x = d from by unfold d;ring,div_self z.ne']
  refine ⟨_,a.conv hx hy (div_nonneg (neg_nonneg.mpr t.le) z.le)
    (div_nonneg s.le z.le) r, ?_⟩
  simp only [map_add,map_smul,smul_eq_mul]
  ring

theorem Patch.sides (a : Patch W U) (l : V →ₗ[ℝ] ℝ)
    (p : ∃ x ∈ U, l x = 0) (n : ¬ W ≤ l.ker) :
    (∃ x ∈ U, 0 < l x) ∧ (∃ x ∈ U, l x < 0) := by
  obtain ⟨x,hx,s⟩ := p
  obtain ⟨y,hy,t⟩ := Set.not_subset.mp (show ¬ (W : Set V) ⊆ l.ker from n)
  have d : l y ≠ 0 := t
  obtain ⟨r,⟨u,w⟩,e⟩ := (((a.move x hx y hy).and (a.move x hx (-y) (W.neg_mem hy))).filter_mono
    (nhdsWithin_le_nhds (s:=Set.Ioi 0)) |>.and
    (show ∀ᶠ t : ℝ in 𝓝[>] 0, 0 < t from self_mem_nhdsWithin)).exists
  have f : l (x+r • y) = r*l y := by simp [s]
  have h : l (x+r • -y) = -(r*l y) := by simp [s]
  rcases lt_or_gt_of_ne (mul_ne_zero e.ne' d) with z|z
  · exact ⟨⟨_,w, by rw [h];exact neg_pos.mpr z⟩, ⟨_,u,by rw [f];exact z⟩⟩
  exact ⟨⟨_,u, by rw [f];exact z⟩, ⟨_,w,by rw [h];exact neg_neg_of_pos z⟩⟩

variable [FiniteDimensional ℝ V]

theorem rank_drop (l : V →ₗ[ℝ] ℝ) (n : ¬ W ≤ l.ker) :
    Module.finrank ℝ ↥(W ⊓ l.ker) + 1 = Module.finrank ℝ W := by
  obtain ⟨x,hx,q⟩ := Set.not_subset.mp (show ¬ (W : Set V) ⊆ l.ker from n)
  have m : l x ≠ 0 := q
  have r : (l.domRestrict W).range = ⊤ := by
    apply LinearMap.range_eq_top.mpr
    exact fun y => ⟨(y / l x) • (⟨x,hx⟩ : W),by
      change l ((y/l x) • x) = y
      rw [map_smul,smul_eq_mul,div_mul_cancel₀ _ m]⟩
  have z := (l.domRestrict W).finrank_range_add_finrank_ker
  rw [r,finrank_top,Module.finrank_self,LinearMap.ker_domRestrict,← W.finrank_map_subtype_eq,
    Submodule.map_comap_subtype,add_comm] at z
  exact z

end
end EpsNets3D.Transversals.Records.Fan
