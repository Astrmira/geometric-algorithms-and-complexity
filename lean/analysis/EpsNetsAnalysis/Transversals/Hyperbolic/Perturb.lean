module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

/-- 在闭球中允许暂取边界极限。严格正负号均保持，自覆盖由双曲面方程给出。 -/
structure Preserves (x : I → Space d) (f : I → ℝ × Space d) : Prop
    extends Configuration f where
  yes : ∀ i j, 0 < cost (x i) (x j) → compare (source _) f i j
  no : ∀ i j, cost (x i) (x j) < 0 → ¬compare (source _) f i j

theorem Configuration.self {f : I → ℝ × Space d} (h : Configuration f) (i : I) :
    compare (source _) f i i :=
  (h.form i).refl.trans_lt (base.lt (h.form i) (h.away i).symm)

theorem continuous_cost (i j : I) :
    Continuous (fun x : I → H => cost (x i) (x j)) := by
  have h : Continuous (fun x : I → H => ‖x i‖^2) := (continuous_apply _).norm.pow 2
  have k : Continuous (fun x : I → H => ‖x j‖^2) := (continuous_apply _).norm.pow 2
  exact (continuous_const.mul ((continuous_apply i).inner (continuous_apply j))).sub
    (h.mul (continuous_const.add k))

def Keep (x y : I → H) : Prop :=
  Function.Injective y ∧ Valid y ∧
  ∀ i j, (0 < cost (x i) (x j) → 0 < cost (y i) (y j)) ∧
    (cost (x i) (x j) < 0 → cost (y i) (y j) < 0)

theorem open_part [Fintype I] (h : Valid x) (t : Function.Injective x) :
    ∀ᶠ y in 𝓝 x, Keep x y := by
  have i : ∀ᶠ y in 𝓝 x,∀ i j,i ≠ j → y i ≠ y j := by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro j
    by_cases e : i=j
    · simp [e]
    have c : ContinuousAt (fun y : I → H => ‖y i-y j‖) x :=
      ((continuous_apply i).sub (continuous_apply j)).norm.continuousAt
    have a := continuousAt_const.eventually_lt c (norm_sub_pos_iff.mpr (t.ne e))
    exact a.mono fun _ u _ => norm_sub_pos_iff.mp u
  have n : ∀ᶠ y in 𝓝 x, Valid y :=
    eventually_all.mpr fun i => (continuous_apply i).continuousAt.eventually_ne (h i)
  filter_upwards [i,n,show ∀ᶠ y in 𝓝 x, ∀ i j,
      (0 < cost (x i) (x j) → 0 < cost (y i) (y j)) ∧
      (cost (x i) (x j) < 0 → cost (y i) (y j) < 0) from by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro j
    have c := (continuous_cost (H:=H) i j).continuousAt (x:=x)
    apply Eventually.and
    · by_cases a : 0 < cost (x i) (x j)
      · exact (continuousAt_const.eventually_lt c a).mono fun _ b _ => b
      simp [a]
    by_cases a : cost (x i) (x j) < 0
    · exact (c.eventually_lt continuousAt_const a).mono fun _ b _ => b
    simp [a]] with y l m q
  exact ⟨fun i j g => Classical.byContradiction fun p => l i j p g,m,q⟩

theorem interior [Fintype I] (h : Valid x) (t : Function.Injective x) (b : ∀ i, ‖x i‖ ≤ 1) :
    ∃ y, ∀ᶠ z in 𝓝 y, Keep x z ∧ inside z := by
  obtain ⟨U,u,s,a⟩ := mem_nhds_iff.mp (open_part h t)
  have c : ContinuousAt (fun r : ℝ => r • x) 1 := continuousAt_id.smul continuousAt_const
  have g : ∀ᶠ r : ℝ in 𝓝 1,r • x ∈ U ∧ 0 < r :=
    (c.eventually (s.eventually_mem (by simpa using a))).and (lt_mem_nhds zero_lt_one)
  obtain ⟨r,⟨j,l⟩,q⟩ := ((g.filter_mono (nhdsWithin_le_nhds (s:=Set.Iio 1))).and
    self_mem_nhdsWithin).exists
  have d : ∀ᶠ z in 𝓝 (r • x), ∀ i,disk (z i) := by
    apply eventually_all.mpr
    intro i
    apply (continuous_apply i).continuousAt.norm.eventually_lt continuousAt_const
    change ‖r • x i‖ < 1
    rw [norm_smul,Real.norm_eq_abs,abs_of_pos l]
    exact (mul_le_of_le_one_right l.le (b i)).trans_lt q
  refine ⟨r • x,?_⟩
  filter_upwards [s.eventually_mem j,d] with z m o
  have k : Keep x z := u m
  exact ⟨k,fun i => ⟨o i,k.2.1 i⟩⟩

theorem perturb [Fintype I] {x : I → Space d} (h : Valid x) (t : Function.Injective x)
    (b : ∀ i, ‖x i‖ ≤ 1) : ∃ f, Preserves x f := by
  obtain ⟨_,u⟩ := interior h t b
  obtain ⟨y,q,⟨p,_,l⟩,g⟩ := approximate u
  have o := matrix fun i => (g i).1
  refine ⟨_,config g p q,fun i j a => ?_,fun i j a => ?_⟩
  · rw [o];exact (l i j).1 a
  rw [o];exact ((l i j).2 a).not_gt

end
end EpsNets3D.Transversals.Hyp
