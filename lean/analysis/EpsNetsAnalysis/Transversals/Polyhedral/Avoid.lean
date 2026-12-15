module

public import Mathlib.LinearAlgebra.FiniteDimensional.Lemmas
public import Mathlib.LinearAlgebra.Basis.VectorSpace
public import Mathlib.Analysis.SpecialFunctions.Log.Basic
public import Mathlib.Tactic.FunProp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]


abbrev Form (E : Type) [AddCommGroup E] [Module ℝ E] := E →ₗ[ℝ] ℝ

/-- 只沿直线使用连续性，因此向量空间本身不需要指定拓扑。 -/
theorem tilt (x y : E) (P : Finset (Form E)) :
    ∀ᶠ t in 𝓝 (0:ℝ),∀ f ∈ P,0 < f x → 0 < f (x+t • y) := by
  refine (Finset.eventually_all _).mpr ?_
  intro f _
  by_cases g : 0 < f x
  · have h : ContinuousAt (fun t : ℝ => f (x+t • y)) 0 := by
      simp only [map_add,map_smul,smul_eq_mul]
      fun_prop
    have p : 0 < f (x+(0:ℝ) • y) := by simpa using g
    exact (continuousAt_const.eventually_lt h p).mono fun _ e _ => e
  exact Eventually.of_forall fun _ e => (g e).elim

theorem close (x y : E) (P : Finset (Form E)) :
    ∃ t : ℝ,0 < t ∧ ∀ f ∈ P,0 < f x → 0 < f (x+t • y) :=
  (Eventually.and (self_mem_nhdsWithin : ∀ᶠ t in 𝓝[>] (0:ℝ),0 < t)
    ((tilt x y P).filter_mono nhdsWithin_le_nhds)).exists

theorem move (D : Submodule ℝ E) (x : E) (p : x ∈ D) (P T : Finset (Form E)) :
    ∃ v ∈ D,(∀ f ∈ P,0 < f x → 0 < f v) ∧
      ∀ f ∈ T,(∃ y ∈ D,f y ≠ 0) → f v ≠ 0 := by
  induction T using Finset.induction_on with
  | empty => exact ⟨x,p,fun f _ e => e,by simp⟩
  | insert f T _ ih =>
    obtain ⟨u,a,b,c⟩ := ih
    by_cases m : f u=0 ∧ ∃ y ∈ D,f y ≠ 0
    · obtain ⟨z,y,h,q⟩ := m
      obtain ⟨t,r,g⟩ := close u y (P ∪ T ∪ T.image (fun k => -k))
      refine ⟨_,D.add_mem a (D.smul_mem _ h),fun j o v =>
        g j (mem_union_left _ (mem_union_left _ o)) (b j o v),?_⟩
      intro j o v
      rcases mem_insert.mp o with rfl|l
      · rw [map_add,map_smul,smul_eq_mul,z,zero_add]
        exact mul_ne_zero r.ne' q
      rcases lt_or_gt_of_ne (c j l v) with w|w
      · have s := g (-j) (mem_union_right _ (mem_image_of_mem _ l)) (neg_pos.mpr w)
        exact (neg_pos.mp s).ne
      exact (g j (mem_union_left _ (mem_union_right _ l)) w).ne'
    refine ⟨u,a,b,?_⟩
    intro j o v
    rcases mem_insert.mp o with rfl|l
    · exact fun w => m ⟨w,v⟩
    exact c j l v

theorem avoid [Fintype J] (D : Submodule ℝ E) (M : J → Submodule ℝ E) :
    ∃ x ∈ D,∀ j,x ∈ M j → D ≤ M j := by
  have e (j) : ∃ f : Form E,M j ≤ LinearMap.ker f ∧
      (¬ D ≤ M j → ∃ y ∈ D,f y ≠ 0) := by
    by_cases d : D ≤ M j
    · exact ⟨0,by simp,fun h => (h d).elim⟩
    obtain ⟨y,t,z⟩ := IsConcreteLE.not_le_iff_exists.mp d
    obtain ⟨f,a,b⟩ := Submodule.exists_le_ker_of_notMem z
    exact ⟨f,b,fun _ => ⟨y,t,a⟩⟩
  choose f m g using e
  obtain ⟨x,p,_,v⟩ := move D 0 D.zero_mem ∅ (univ.image f)
  refine ⟨x,p,fun j l => ?_⟩
  by_contra h
  exact v _ (mem_image_of_mem f (mem_univ j)) (g j h) (m j l)

end
end EpsNets3D.Transversals.Polyhedral
