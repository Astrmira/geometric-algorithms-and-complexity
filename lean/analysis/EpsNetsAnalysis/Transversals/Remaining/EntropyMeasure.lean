module

public import EpsNetsAnalysis.Transversals.Remaining.CompactHit

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob MeasureTheory
open scoped Classical
noncomputable section

variable {d h : ℕ} {X : Type} [TopologicalSpace X] [CompactSpace X]
  [MeasurableSpace X] [OpensMeasurableSpace X] {x : X → Point d}
  {f : X → Cube d h} {r : ℝ} (μ : Measure X) [IsProbabilityMeasure μ]

def sphereSet (x : X → Point d) (u : Point d × ℝ) := {i | sqdist (x i) u.1 ≤ u.2}

omit [CompactSpace X] [MeasurableSpace X] [OpensMeasurableSpace X] in
theorem closed_test (p : Continuous x) (u : Point d × ℝ) : IsClosed (sphereSet x u) := by
  apply isClosed_le _ continuous_const
  exact continuous_finsetSum _ fun i _ =>
    (((continuous_apply i).comp p).sub continuous_const).pow 2

abbrev HeavyBall (μ : Measure X) (x : X → Point d) (r : ℝ) :=
  {u : Point d × ℝ // 1/(2*r) ≤ μ.real (sphereSet x u)}

omit [CompactSpace X] in
theorem finite_closed (D : 1 ≤ d) (s : InScale d h r) (p : Continuous x)
    (m : Partitioned f) (fit : ∀ i, Inside (f i) (x i))
    (T : Finset (HeavyBall μ x r)) :
    ∃ U : Finset X, (U.card:ℝ) ≤ universal d*(r*(1+entropy (profile μ m).mass)) ∧
      ∀ u ∈ T, ∃ i ∈ U, i ∈ sphereSet x u.val := by
  let w := fun u : T => sphereSet x u.val.val
  obtain ⟨I,inst,P,g,e,hits⟩ := finite_model μ m (w:=w)
    (fun u => (closed_test p _).measurableSet)
  obtain ⟨U,b,h⟩ := finite_entropy_net (X:=x ∘ g) (f:=f ∘ g) D s P (fun i => fit (g i))
  rw [e] at b
  refine ⟨U.image g,(Nat.cast_le.mpr card_image_le).trans b,?_⟩
  intro u y
  let B := univ.filter fun i => g i ∈ w ⟨u,y⟩
  have mB : 1/(2*r) ≤ mass P B := u.property.trans (hits ⟨u,y⟩).ge
  have sh : ClosedTrace (x ∘ g) B := by
    refine ⟨u.val.1,u.val.2,fun i => ?_⟩
    simp only [B,mem_filter,mem_univ,true_and]
    rfl
  obtain ⟨i,l,t⟩ := h B sh mB
  exact ⟨g i,mem_image_of_mem _ l,(mem_filter.mp t).2⟩

def AllBalls (μ : Measure X) (x : X → Point d) (r : ℝ) (U : Finset X) :=
  ∀ (c : Point d) (ρ : ℝ),
    (1/r ≤ μ.real {i | sqdist (x i) c < ρ} → ∃ i ∈ U, sqdist (x i) c < ρ) ∧
    (1/r ≤ μ.real {i | sqdist (x i) c ≤ ρ} → ∃ i ∈ U, sqdist (x i) c ≤ ρ)

-- 连续坐标的紧支撑上，先同时满足所有闭球，再从内收缩处理开球的等号。
theorem entropy_measure (D : 1 ≤ d) (s : InScale d h r) (p : Continuous x)
    (m : Partitioned f) (fit : ∀ i, Inside (f i) (x i)) :
    ∃ U : Finset X, (U.card:ℝ) ≤ universal d*(r*(1+entropy (profile μ m).mass)) ∧
      AllBalls μ x r U := by
  have nn : Nonempty X := nonempty_of_isProbabilityMeasure μ
  have rp : 0 < r := zero_lt_one.trans_le s.1
  have e := (interval (profile μ m).nonneg (profile μ m).total).1
  have c := universal_pos D
  obtain ⟨U,w,hit⟩ := compact_net (fun u : HeavyBall μ x r => sphereSet x u.val)
    (fun _ => closed_test p _) (by positivity) (finite_closed μ D s p m fit)
  have small : 1/(2*r) < 1/r := one_div_lt_one_div_of_lt rp (by linarith)
  refine ⟨U,w,?_⟩
  intro a ρ
  constructor
  · intro h
    obtain ⟨b,l,v⟩ := shrink_open μ (fun i => sqdist (x i) a) (small.trans_le h)
    obtain ⟨i,t,u⟩ := hit ⟨(a,b),v⟩
    exact ⟨i,t,lt_of_le_of_lt u l⟩
  · exact fun h => hit ⟨(a,ρ),small.le.trans h⟩

end
end EpsNets3D.Transversals.GridEntropy
