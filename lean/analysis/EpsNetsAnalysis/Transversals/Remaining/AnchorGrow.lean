module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorRoom

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

theorem Trial.runs.enlarge (h : D.runs T) (inc : T ⊆ S)
    (ok : ∀ i ∈ S, i ∉ T → D.above (D.chosen T) i) :
    D.runs S ∧ D.chosen S = D.chosen T := by
  let u := D.chosen T
  have old := h.opt
  have hu : u ∈ D.room S := by
    refine ⟨old.1.1,fun i m j e => ?_⟩
    by_cases q : i ∈ T
    · exact old.1.2 i q j e
    exact (ok i m q j e).le
  have next : D.runs S := by
    obtain ⟨v,b,g⟩ := h
    let x (r : ℝ) := u+r • v
    have c : Tendsto x (𝓝[>] 0) (𝓝 u) := by
      have l : Continuous x := by unfold x;fun_prop
      simpa [ContinuousWithinAt,x] using l.continuousWithinAt (x:=0) (s:=Set.Ioi 0)
    have en : ∀ᶠ w in 𝓝 u, ∀ i ∈ S, i ∉ T → D.above w i := by
      refine (eventually_all_finset _).mpr fun i m => ?_
      by_cases q : i ∈ T
      · exact Eventually.of_forall fun _ f => (f q).elim
      exact (ok i m q).near.mono fun _ a _ => a
    obtain ⟨r,z,k⟩ := ((c.eventually en).and
      (show ∀ᶠ r : ℝ in 𝓝[>] 0, 0 < r from self_mem_nhdsWithin)).exists
    refine ⟨x r,fun j l => ?_,fun i m => ?_⟩
    · unfold x
      rw [inner_add_left,real_inner_smul_left]
      exact le_add_of_le_of_nonneg (hu.1 j l) (mul_nonneg k.le (zero_le_one.trans (b j l)))
    by_cases q : i ∈ T
    · intro j l
      unfold x
      rw [inner_add_left,real_inner_smul_left]
      exact add_pos_of_nonneg_of_pos (hu.2 i m j l) (mul_pos k (g i q j l))
    exact z i m q
  exact ⟨next,next.opt.unique (old.restrict
    (fun _ l => ⟨l.1,fun i q => l.2 i (inc q)⟩) hu)⟩

theorem Trial.runs.shrink (h : D.runs S) (inc : T ⊆ S)
    (ok : ∀ i ∈ S, i ∉ T → D.above (D.chosen S) i) :
    D.chosen S = D.chosen T := by
  apply Projects.unique _ (h.sub inc).opt
  refine h.opt.localize ⟨h.opt.1.1,fun i m => h.opt.1.2 i (inc m)⟩ (D.convex T) ?_
  have en : ∀ᶠ w in 𝓝 (D.chosen S), ∀ i ∈ S, i ∉ T → D.above w i := by
    refine (eventually_all_finset _).mpr fun i m => ?_
    by_cases q : i ∈ T
    · exact Eventually.of_forall fun _ f => (f q).elim
    exact (ok i m q).near.mono fun _ a _ => a
  refine en.mono fun w z a => ⟨a.1,fun i m j k => ?_⟩
  by_cases q : i ∈ T
  · exact a.2 i q j k
  exact (z i m q j k).le

end
end EpsNets3D.Transversals.Records
