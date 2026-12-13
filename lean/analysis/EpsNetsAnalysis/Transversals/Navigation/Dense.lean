module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {u v : H}

open Filter Topology
variable {d : ℕ}

/-- 有限坐标的有理性。 -/
def Rational (u : Space d) := ∀ j, ∃ q : ℚ, (q:ℝ)=u j

def realize (q : Fin d → ℚ) : Space d := WithLp.toLp 2 (fun j => (q j:ℝ))

theorem dense (d : ℕ) : DenseRange (@realize d) := by
  have h : DenseRange (@WithLp.toLp 2 (Fin d → ℝ)) :=
    (show Function.Surjective (@WithLp.toLp 2 (Fin d → ℝ)) from fun x => ⟨x.ofLp,rfl⟩).denseRange
  exact h.comp (DenseRange.piMap (f:=fun _ : Fin d => ((↑) : ℚ → ℝ))
    fun _ => Rat.denseRange_cast) (PiLp.continuous_toLp 2 _)

theorem approximate {P : (I → Space d) → Prop} {x : I → Space d} (e : ∀ᶠ y in 𝓝 x,P y) :
    ∃ y, (∀ i, Rational (y i)) ∧ P y := by
  have h := DenseRange.piMap (f:=fun _ : I => @realize d) (fun _ => dense d)
  obtain ⟨q,t⟩ := h.mem_nhds (s:={y | P y}) e
  exact ⟨fun i => realize (q i),fun i j => ⟨q i j,rfl⟩,t⟩

def Signs (R : I → I → Prop) (x : I → H) :=
  ∀ i j, if R i j then ‖x i‖^2 < 2*inner ℝ (x i) (x j)
    else 2*inner ℝ (x i) (x j) < ‖x i‖^2

theorem Signs.table {R : I → I → Prop} (e : Signs R x) : Eucl x = R := by
  funext i j
  have l := e i j
  by_cases a : R i j
  · rw [ite_eq_left a] at l
    exact propext (iff_of_true l a)
  rw [ite_eq_right a] at l
  exact propext (iff_of_false l.not_gt a)

theorem Signs.valid {R : I → I → Prop} (e : Signs R x) : Valid x := by
  intro i g
  have a := e i i
  rw [g] at a
  split at a <;> norm_num at a

theorem Signs.stable [Fintype I] {R : I → I → Prop} (e : Signs R x) :
    ∀ᶠ y in 𝓝 x, Signs R y := by
  unfold Signs
  apply eventually_all.mpr
  intro i
  apply eventually_all.mpr
  intro j
  have a := e i j
  have b : ContinuousAt (fun y : I → H => ‖y i‖^2) x := ((continuous_apply i).norm.pow 2).continuousAt
  have c : ContinuousAt (fun y : I → H => 2*inner ℝ (y i) (y j)) x := by fun_prop
  by_cases h : R i j
  · simp only [h,↓reduceIte] at a ⊢
    exact b.eventually_lt c a
  simp only [h,↓reduceIte] at a ⊢
  exact c.eventually_lt b a

theorem inner_sum (x y : Space d) : inner ℝ x y = ∑ i,x i*y i := by
  rw [PiLp.inner_apply]
  simp [mul_comm]

theorem pole_twice (a : u ≠ 0) : pole (pole u) = u := by
  have h := norm_pos_iff.mpr a
  rw [pole,pole,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity),smul_smul]
  convert one_smul ℝ u using 2
  field_simp

theorem pole_ne (a : u ≠ 0) : pole u ≠ 0 :=
  smul_ne_zero (inv_ne_zero (sq_pos_of_pos (norm_pos_iff.mpr a)).ne') a

end
end EpsNets3D.Transversals.Nav
