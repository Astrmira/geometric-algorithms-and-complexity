module

public import EpsNetsAnalysis.Transversals.Remaining.SiteForm

@[expose] public section
namespace EpsNets3D.Transversals.FreeSites
open Finset Nav
open scoped Classical
noncomputable section

open Filter Topology
variable {I : Type} {d : ℕ} {v : I → Space d} {S T : Finset I}

theorem avoid_one {a : Form d} (h : a ≠ 0) {U : Set (Space d)}
    (u : IsOpen U) (b : U.Nonempty) : ∃ y ∈ U, eval a y ≠ 0 := by
  obtain ⟨x,p⟩ := b
  by_cases k : eval a x = 0
  · have e : a.1 ≠ 0 := by
      intro n
      have z : a.2 = 0 := by simpa [eval,n] using k
      exact h (Prod.ext n z)
    have r : Continuous (fun t : ℝ => x + t • a.1) := by fun_prop
    have f := (r.tendsto 0).mono_left (nhdsWithin_le_nhds (s:=Set.Ioi (0:ℝ)))
    have g : ∀ᶠ t : ℝ in 𝓝[>] 0, x + t • a.1 ∈ U := f (u.mem_nhds (by simpa using p))
    obtain ⟨t,ht,w⟩ := (g.and (show ∀ᶠ t : ℝ in 𝓝[>] 0, 0 < t from self_mem_nhdsWithin)).exists
    refine ⟨_,ht,?_⟩
    have q := mul_pos w (sq_pos_of_pos (norm_pos_iff.mpr e))
    rw [eval,inner_add_right,real_inner_smul_right,real_inner_self_eq_norm_sq]
    unfold eval at k
    linarith
  exact ⟨x,p,k⟩

theorem avoid (B : Finset (Form d)) {U : Set (Space d)}
    (u : IsOpen U) (e : U.Nonempty) : ∃ y ∈ U, ∀ a ∈ B, a ≠ 0 → eval a y ≠ 0 := by
  induction B using Finset.induction_on generalizing U with
  | empty => simpa [Set.Nonempty] using e
  | @insert a s _ ih =>
    by_cases h : a = 0
    · simpa [h] using ih u e
    have x : IsOpen {y | eval a y ≠ 0} := isOpen_ne_fun (eval_ct a) continuous_const
    obtain ⟨z,l,j⟩ := avoid_one h u e
    obtain ⟨w,⟨m,n⟩,t⟩ := ih (u.inter x) ⟨z,l,j⟩
    refine ⟨w,m,?_⟩
    intro b p v
    rcases mem_insert.mp p with rfl|q
    · exact n
    exact t _ q v

theorem independent_new (v : I → Space d) (S : Finset I) {U : Set (Space d)}
    (u : IsOpen U) (b : U.Nonempty) :
    ∃ y ∈ U, ∀ T ⊆ S, T.card ≤ d →
      ∃ a : Form d, eval a y ≠ 0 ∧ ∀ i ∈ T, eval a (v i) = 0 := by
  choose a p q using (fun T : {T : Finset I // T.card ≤ d} => vanish v T.val T.property)
  let all := S.powerset.filter fun T => T.card ≤ d
  let pick := fun T : all => a ⟨T.val,(mem_filter.mp T.property).2⟩
  obtain ⟨y,t,r⟩ := avoid (univ.image pick) u b
  refine ⟨y,t,fun T h k => ⟨a ⟨T,k⟩,?_,q ⟨T,k⟩⟩⟩
  exact r _ (mem_image_of_mem pick (mem_univ ⟨T,mem_filter.mpr ⟨mem_powerset.mpr h,k⟩⟩)) (p _)

end
end EpsNets3D.Transversals.FreeSites
