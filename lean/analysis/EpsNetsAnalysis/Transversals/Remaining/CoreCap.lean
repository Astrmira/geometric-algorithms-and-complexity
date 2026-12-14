module

public import EpsNetsAnalysis.Transversals.Remaining.PriceCap
public import EpsNetsAnalysis.Transversals.Remaining.DirectedBudget

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k h : ℕ}

theorem coord_sq {J : Type} [Fintype J] (x : Vec J) (j : J) :
    (x j)^2 ≤ sq x :=
  single_le_sum (f:=fun i => (x i)^2) (fun _ _ => _root_.sq_nonneg _) (mem_univ j)

theorem limit_cap {J I : Type} [Fintype I] [Fintype J] {H : ℤ}
    {x : I → Vec J} (p : ∀ i j, |x i j| ≤ H) :
    limit x ≤ 3+(Fintype.card I:ℤ)*(Fintype.card J*H^2) := by
  have u (i : I) : sq (x i) ≤ Fintype.card J*H^2 := by
    have v (j : J) : (x i j)^2 ≤ H^2 := by
      simpa using pow_le_pow_left₀ (abs_nonneg _) (p i j) 2
    simpa [sq] using sum_le_sum (s:=univ) fun j _ => v j
  apply add_le_add le_rfl
  simpa using sum_le_sum (s:=univ) fun i _ => u i

def vertexCap (n k : ℕ) := 3+(n:ℤ)*(9*(rail n k ^ 4)^2)
def factorCap (n k : ℕ) := vertexCap n k ^ 2 + vertexCap n k
def testCap (n k : ℕ) := 3+((k:ℤ)+n*n)*(9*priceCap n k ^2)
def coreCap (n k h : ℕ) :=
  factorCap n k + (factorCap n k)^2*(testCap n k + testCap n k ^2*(8*h))

theorem vertex_cap (g : Input n k) : g.b ≤ vertexCap n k := by
  simpa [Input.b,vertexCap] using limit_cap (point_box g)

theorem factor_cap (g : Input n k) : g.mult ≤ factorCap n k := by
  unfold Input.mult factorCap
  have u : 0 ≤ g.b := by linarith [g.big]
  exact add_le_add (pow_le_pow_left₀ u (vertex_cap g) _) (vertex_cap g)

theorem test_cap (g : Input n k) : g.multiplier ≤ testCap n k := by
  simpa [Input.multiplier,testCap,Check] using limit_cap (test_price g)

theorem Layout.cap_core {R : ℕ} {J T : Type} [Fintype J] (L : Layout R n k h J T)
    (x : Core n k T) : sq (L.core x) ≤ coreCap n k h := by
  have n0 : 0 ≤ testCap n k := by unfold testCap;positivity
  have n1 : 0 ≤ factorCap n k := L.input.mult_pos.le.trans (factor_cap _)
  unfold coreCap
  rcases x with u|⟨t,j,s⟩
  · refine le_add_of_le_of_nonneg ?_ (by positivity)
    exact (vertex_size L.input h u).2.le.trans (factor_cap _)
  apply le_add_of_nonneg_of_le n1
  simp only [Layout.core,demand,times_sq,join_sq,sq_nil,zero_add,sign_norm]
  have a := test_cap L.input
  have b := factor_cap L.input
  have c : sq (L.input.coeff t) ≤ testCap n k :=
    (limit_above _ _).le.trans a
  have f := L.input.mult_pos
  have e : 0 ≤ L.input.multiplier := by
    unfold Input.multiplier
    linarith [limit_ge L.input.coeff]
  have q := sq_nonneg (L.input.coeff t)
  gcongr

end
end EpsNets3D.Transversals.Parametric
