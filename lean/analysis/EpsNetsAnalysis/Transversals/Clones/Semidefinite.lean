module

public import EpsNetsAnalysis.Transversals.Clones.Lift
public import EpsNetsAnalysis.Transversals.Clones.Constants
public import EpsNetsAnalysis.Transversals.Moments.Uniform

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

def part (z : V I → ℝ) (u : Bool) (i : I) := z (u,i)

theorem center (z : V I → ℝ) :
    lin (wt p q) z = p*(∑ i, part z false i) + q*(∑ i,part z true i) := by
  rw [lin,total,X,Z,mul_sum,mul_sum]
  rfl

theorem cross_row (z : V I → ℝ) (i : I) :
    (∑ j,pair p q a b (false,i) j*z j) =
    (∑ j,iso p a i j*part z false j)+b*(∑ j,part z true j) := by
  rw [total,X,Z,mul_sum]
  simp [pair,iso,part,wt]

theorem cross_row' (z : V I → ℝ) (i : I) :
    (∑ j,pair p q a b (true,i) j*z j) =
    (∑ j,iso q a i j*part z true j)+b*(∑ j,part z false j) := by
  rw [total,X,Z,mul_sum,add_comm]
  simp [pair,iso,part,wt]

theorem blocks (z : V I → ℝ) :
    quad (pair p q a b) z =
      quad (iso p a) (part z false) + quad (iso q a) (part z true) +
      2*b*(∑ i,part z false i)*(∑ i,part z true i) := by
  rw [quad,total,X,Z]
  simp_rw [cross_row,cross_row',mul_add]
  rw [sum_add_distrib,sum_add_distrib,←sum_mul,←sum_mul]
  unfold part quad
  ring

theorem aggregate (e : m = Fintype.card I) (h : 2 ≤ m) (r : Spec m p q a b)
    (g : ∀ s t : ℝ, 0 ≤ (p+(m-1)*a-m*p^2)*s^2 +
      2*m*(b-p*q)*s*t+(q+(m-1)*a-m*q^2)*t^2) :
    PSD (I:=V I) (wt p q) (pair p q a b) := by
  intro z
  rw [center,blocks,iso_form,iso_form]
  have v := sq_bound (part z false)
  have w := sq_bound (part z true)
  rw [←e] at v w
  apply le_of_mul_le_mul_left _ (show 0 < m by linarith)
  linarith only [
    mul_le_mul_of_nonneg_left v (sub_nonneg.mpr r.bound_a.2.1),
    mul_le_mul_of_nonneg_left w (sub_nonneg.mpr r.bound_a.2.2.1),
    g (∑ i,part z false i) (∑ i,part z true i)]

theorem sharp (e : m = Fintype.card I) (h : 2 ≤ m) :
    sa (Table I) = value m ∧ sdp (Table I) = value m := by
  have f := coefficients h
  exact identical (f.lift h e) (aggregate e h f (block_psd h))
    (sum_cost e) (by subst m;exact fun _ _ y => lower h y)

end
end EpsNets3D.Transversals.Clone
