module

public import EpsNetsAnalysis.Transversals.Remaining.DrawSeparate
public import Mathlib.Analysis.InnerProductSpace.Projection.Minimal

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open scoped RealInnerProductSpace
abbrev E := Space 3

def Projects (K : Set E) (u v : E) :=
  v ∈ K ∧ ∀ w ∈ K, ⟪u-v,w-v⟫ ≤ 0

variable {K L : Set E} {u a b : E}

theorem project_exists (e : K.Nonempty) (h : IsClosed K) (k : Convex ℝ K) (u : E) :
    ∃ v : E, Projects K u v := by
  obtain ⟨v,l,w⟩ := exists_norm_eq_iInf_of_complete_convex e h.isComplete k u
  exact ⟨v,l,(norm_eq_iInf_iff_real_inner_le_zero k l).mp w⟩

theorem Projects.unique (h : Projects K u a) (g : Projects K u b) : a = b := by
  have n := h.2 b g.1
  rw [← neg_sub a b,inner_neg_right] at n
  have v := g.2 a h.1
  have e : ⟪a-b,a-b⟫ ≤ 0 := by
    have z : u-b - (u-a) = a-b := by abel
    nth_rw 1 [← z]
    rw [inner_sub_left]
    linarith
  exact sub_eq_zero.mp (inner_self_eq_zero.mp (le_antisymm e real_inner_self_nonneg))

theorem Projects.restrict (h : Projects K u a) (s : L ⊆ K) (p : a ∈ L) :
    Projects L u a := ⟨p,fun x q => h.2 x (s q)⟩

theorem Projects.localize (h : Projects K u a) (p : a ∈ L) (k : Convex ℝ L)
    (e : ∀ᶠ x in 𝓝 a, x ∈ L → x ∈ K) : Projects L u a := by
  refine ⟨p,fun w t => ?_⟩
  have x : Tendsto (fun r : ℝ => a+r • (w-a)) (𝓝[>] 0) (𝓝 a) := by
    have q : Continuous (fun r : ℝ => a+r • (w-a)) := by fun_prop
    simpa [ContinuousWithinAt] using q.continuousWithinAt (x:=0) (s:=Set.Ioi 0)
  obtain ⟨r,f,g,z⟩ := ((x.eventually e).and
    ((show ∀ᶠ r : ℝ in 𝓝[>] 0, 0 < r from self_mem_nhdsWithin).and
      ((eventually_lt_nhds (show (0:ℝ) < 1 by norm_num)).filter_mono nhdsWithin_le_nhds))).exists
  have m : a+r • (w-a) ∈ L := by
    rw [show a+r • (w-a) = (1-r) • a + r • w by rw [sub_smul,one_smul,smul_sub]; abel]
    exact k p t (sub_nonneg.mpr z.le) g.le (by ring)
  have b := h.2 _ (f m)
  rw [add_sub_cancel_left,real_inner_smul_right] at b
  exact nonpos_of_mul_nonpos_right b g

end
end EpsNets3D.Transversals.Records
