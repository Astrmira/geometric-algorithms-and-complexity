module

public import EpsNetsAnalysis.TwoB.SmoothNodes

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff

variable {P : (ℝ → ℝ) → Prop} {a b : ℝ}

theorem localProperty.shrink (h : localProperty P a b) (n : ℕ) {δ : ℝ} (d : 0 < δ) :
    ∃ g : ℝ → ℝ, ContDiff ℝ ∞ g ∧ (∀ t, t ∉ Set.Ioo a b → g t = 0) ∧
      (∀ k ≤ n, ∀ x, ‖iteratedFDeriv ℝ k g x‖ ≤ δ) ∧
      ∀ F : ℝ → ℝ, Set.EqOn F g (Set.Ioo a b) → P F := by
  obtain ⟨f,w,q,z⟩ := h
  have c : HasCompactSupport f :=
    HasCompactSupport.intro (isCompact_Icc (a := a) (b := b))
      (fun t e => q t fun m => e ⟨m.1.le,m.2.le⟩)
  obtain ⟨r,p,v⟩ := (z.and (scale_derivatives f w c n d)).exists
  refine ⟨r • f,w.const_smul r,fun t e => ?_, fun k m => v ⟨k,by omega⟩,p⟩
  simp only [Pi.smul_apply,q t e,smul_zero]

theorem nested_intervals (P : ℕ → (ℝ → ℝ) → Prop)
    (h : ∀ n b, 0 < b → ∃ a, 0 < a ∧ a < b ∧ localProperty (P n) a b) :
    ∃ b : ℕ → ℝ, StrictAnti b ∧ (∀ i, 0 < b i) ∧ ∀ i, localProperty (P i) (b (i+1)) (b i) := by
  let R := {x : ℝ // 0 < x}
  have q : ∀ n (b : R), ∃ a : R, a.val < b.val ∧ localProperty (P n) a.val b.val := by
    intro n b
    obtain ⟨a,w,z,t⟩ := h n _ b.property
    exact ⟨⟨a,w⟩,z,t⟩
  choose next hnext using q
  let b : ℕ → R := Nat.rec (motive := fun _ => R) ⟨1,zero_lt_one⟩ next
  exact ⟨fun n => (b n).val, strictAnti_nat_of_succ_lt (fun n => (hnext n (b n)).1),
    fun i => (b i).property, fun i => (hnext i (b i)).2⟩

theorem distinct_intervals {b : ℕ → ℝ} (w : StrictAnti b) {i j : ℕ} {x : ℝ}
    (a : x ∈ Set.Ioo (b (i+1)) (b i)) (e : j ≠ i) : x ∉ Set.Ioo (b (j+1)) (b j) := by
  intro v
  rcases lt_or_gt_of_ne e with m|m
  · exact a.2.not_ge ((w.antitone (show j+1 ≤ i from m)).trans v.1.le)
  exact v.2.not_ge ((w.antitone (show i+1 ≤ j from m)).trans a.1.le)

/-- 每项性质能在任意小的正区间内实现，并允许事后任意减小振幅。
    由此得到一个同时实现所有性质、在非正半轴恒为零的光滑函数。 -/
theorem assemble (P : ℕ → (ℝ → ℝ) → Prop)
    (h : ∀ n b, 0 < b → ∃ a, 0 < a ∧ a < b ∧ localProperty (P n) a b) :
    ∃ F : ℝ → ℝ, ContDiff ℝ ∞ F ∧ (∀ t ≤ 0, F t = 0) ∧ ∀ i, P i F := by
  obtain ⟨b,w,p,z⟩ := nested_intervals P h
  let δ (n : ℕ) := (1/2 : ℝ)^n
  have m : Summable δ := summable_geometric_of_lt_one (by norm_num : (0:ℝ) ≤ 1/2) (by norm_num)
  have d (n) : 0 < δ n := by unfold δ; positivity
  choose g c q v u using (fun n => (z n).shrink n (d n))
  refine ⟨fun t => ∑' n, g n t, ?_, ?_, ?_⟩
  · refine contDiff_tsum_of_eventually (f := g) (v := fun _ => δ) c (fun _ _ => m) ?_
    intro i _
    simp only [Nat.cofinite_eq_atTop,Filter.eventually_atTop]
    exact ⟨i, fun n a => v n i a⟩
  · intro t a
    have y (n) : g n t = 0 := q n t (fun e => (p _).not_ge (e.1.le.trans a))
    simp only [y,tsum_zero]
  intro i
  refine u i _ (fun x a => ?_)
  exact tsum_eq_single i (fun j e => q j x (distinct_intervals w a e))

end
end EpsNets3D.TwoB.Patch
