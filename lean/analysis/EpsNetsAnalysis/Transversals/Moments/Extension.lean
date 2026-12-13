module

public import EpsNetsAnalysis.Transversals.Moments.Order

@[expose] public section

namespace EpsNets3D.Transversals.Moment
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I J : Type} [Fintype I] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {a b p q x y : ℝ} {m k : ℕ}

variable {K : Type} [Fintype K] {T : K → J → Prop} {e : I → K}

def fill (e : I → K) (w : I → ℝ) (i : K) :=
  if h : i ∈ Set.range e then w h.choose else 0

def embed (e : I → K) (Y : I → I → ℝ) (i j : K) :=
  fill e (fun a => fill e (Y a) j) i

theorem at_val (g : Function.Injective e) (w : I → ℝ) (i : I) :
    fill e w (e i) = w i := by
  have h : e i ∈ Set.range e := ⟨i,rfl⟩
  rw [fill,dite_eq_left h,g h.choose_spec]

theorem at_row (g : Function.Injective e) (Y : I → I → ℝ) (i : I) (j : K) :
    embed e Y (e i) j = fill e (Y i) j :=
  at_val g _ _

theorem at_other (w : I → ℝ) {i : K} (h : i ∉ Set.range e) : fill e w i = 0 := by
  rw [fill,dite_eq_right h]

theorem zero_row (Y : I → I → ℝ) {i : K} (h : i ∉ Set.range e) (j : K) :
    embed e Y i j = 0 := at_other _ h

theorem fill_sum (g : Function.Injective e) (w : I → ℝ) :
    ∑ i,fill e w i = ∑ i,w i :=
  (Fintype.sum_of_injective e g _ _ (fun _ h => at_other w h)
    (fun i => (at_val g w i).symm)).symm

theorem fill_load (g : Function.Injective e) (w : I → ℝ) (j : J) :
    load T (fill e w) j = load (fun i => T (e i)) w j := by
  rw [load,load,sum_filter,sum_filter]
  symm
  apply Fintype.sum_of_injective e g
  · intro i h
    simp [at_other w h]
  intro i
  simp [at_val g]

theorem fill_feasible (g : Function.Injective e) (f : Feasible (fun i => T (e i)) w) :
    Feasible T (fill e w) := by
  refine ⟨fun i => ?_,fun i => ?_,fun j => by rw [fill_load g];exact f.hit j⟩
  · unfold fill;split;exact f.lo _;exact le_rfl
  unfold fill;split;exact f.hi _;exact zero_le_one

end
end EpsNets3D.Transversals.Moment
