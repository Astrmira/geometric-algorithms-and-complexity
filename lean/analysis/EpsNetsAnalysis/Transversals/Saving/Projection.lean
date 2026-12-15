module

public import EpsNetsAnalysis.Transversals.Saving.Shapes
public import EpsNetsAnalysis.Transversals.Saving.Digits

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Polynomial Precision Real Filter
variable {I J : Type} {b N : ℕ} {U : Finset I} {V Y : I → ℝ}
  {w c : ℝ} {P : ℝ[X]}


open BandCover

theorem agree {R S : J → I → Prop} (e : ∀ j,∀ x ∈ U,R j x ↔ S j x)
    (p : 0 < N) (t : U.card=N) :
    (∑ r ∈ Icc 1 N,(smallestStrongNet R ((r:ℝ)/N) U:ℝ)) =
    (∑ r ∈ Icc 1 N,(smallestStrongNet S ((r:ℝ)/N) U:ℝ)) := by
  have g : traces R U=traces S U := by
    funext j
    ext x
    rw [trace_in,trace_in]
    exact e j x.val x.property
  apply sum_congr rfl
  intro r a
  rw [actual p (mem_Icc.mp a).1 t,actual p (mem_Icc.mp a).1 t,g]

/-- 柱面上的真实三维球测试只依赖样本点处的多项式值。 -/
theorem Integrated.on_cylinder (f : Integrated (2*b) c w N) (p : 0 < N) (h : 1 ≤ b)
    (g : P.natDegree ≤ b) {T : Finset (ℝ × ℝ × ℝ)} (t : T.card=N)
    (u : ∀ x ∈ T,x.2.2=P.eval x.2.1)
    (a : Spread T Prod.fst ((N:ℝ)^c)) (d : Spread T (fun x => x.2.1) ((N:ℝ)^c)) :
    (∑ r ∈ Icc 1 N,(smallestStrongNet ContinuousBall3.contains ((r:ℝ)/N) T:ℝ)) ≤
      w*N*log N^2/Multi.powerFee N := by
  have e : ∀ Q,∀ x ∈ T,ContinuousBall3.contains Q x ↔ projected P Q x := by
    intro Q x y
    unfold projected
    rw [←u x y]
  rw [agree e p t]
  exact f T _ _ _ t a d (cylinder h g)

def parabola : ℝ[X] := C (1/2)*X^2

theorem quadratic : parabola.natDegree ≤ 2 := by
  unfold parabola
  exact (natDegree_C_mul_le ..).trans (by simp)

theorem plane_cost (f : Integrated 4 (c+1) w N) (a : 0 < c) (v : 4 ≤ N) :
    Multi.LimitCost w N (Multi.planar c N) := by
  intro T
  exact f T.val _ _ _ T.property.1
    (digits v a (fun x h => (T.property.2 x h).1))
    (digits v a (fun x h => (T.property.2 x h).2)) (oval (by decide))

theorem space_cost (f : Integrated 4 (c+1) w N) (a : 0 < c) (v : 4 ≤ N) :
    Multi.LimitCost w N (Multi.spatial c N) := by
  intro T
  refine Integrated.on_cylinder (b:=2) f (by omega) (by decide) quadratic T.property.1 ?_
    (digits v a (fun x h => (T.property.2 x h).2.1))
    (digits v a (fun x h => (T.property.2 x h).2.2.1))
  intro x h
  have m := (T.property.2 x h).1
  unfold BinaryGrid.cylinder at m
  simp only [parabola,eval_mul,eval_C,eval_pow,eval_X]
  linarith only [m]

theorem costs (a : 0 < c) : ∃ w : ℝ,0 < w ∧ ∀ᶠ N : ℕ in atTop,
    Multi.LimitCost w N (Multi.planar c N) ∧ Multi.LimitCost w N (Multi.spatial c N) := by
  obtain ⟨w,h,u⟩ := integral 4 (c+1)
  refine ⟨w,h,?_⟩
  filter_upwards [u,eventually_ge_atTop 4] with N f v
  exact ⟨plane_cost f a v,space_cost f a v⟩

end
end EpsNets3D.Transversals.Saving
